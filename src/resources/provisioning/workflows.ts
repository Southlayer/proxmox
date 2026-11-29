import type { Qemu } from "../qemu/collection.js";
import type { LXC } from "../lxc/collection.js";
import { serializeConfig, validateDeviceKey } from "../qemu/configuration.js";
import { serializeLXC } from "../lxc/configuration.js";
import { serializeNative } from "../cloud-init/native.js";
import { firewallRuleParameters } from "../firewall/validation.js";
import { validateGuestWaitOptions } from "../guest-agent/polling.js";
import { storageBytes } from "../qemu/units.js";
import { validateVmid } from "../../shared/data.js";
import { operationParameters } from "../qemu/requests.js";
import { throwValidationError } from "../../errors.js";
import { ProvisioningExecution } from "./execution.js";
import type { ProvisioningStep } from "./execution.js";
import type { VMProvisioningPlan, LXCProvisioningPlan } from "./types.js";
/** Validates every local VM stage before a clone can be submitted. */
export function validateVMProvisioning(plan: VMProvisioningPlan): void {
  validateVmid(plan.vmid);
  validateVmid(plan.template);
  serializeConfig(plan.config);
  if (
    plan.vmid === plan.template ||
    (plan.start !== undefined && typeof plan.start !== "boolean") ||
    (plan.readiness && !plan.start)
  ) {
    throwValidationError("parameters", "format");
  }
  operationParameters(
    plan.clone ?? {},
    {
      name: "string",
      description: "string",
      full: "boolean",
      storage: "string",
      pool: "string",
      snapname: "string",
      format: ["raw", "qcow2", "vmdk"],
      bwlimit: "integer",
    },
    false,
  );
  if (plan.disks !== undefined) {
    if (
      !Array.isArray(plan.disks) ||
      new Set(plan.disks.map((disk) => disk.slot)).size !== plan.disks.length
    ) {
      throwValidationError("parameters", "format");
    }
    for (const disk of plan.disks) {
      validateDeviceKey(disk.slot);
      storageBytes(disk.size);
    }
  }
  if (plan.cloudInit) {
    serializeNative(plan.cloudInit);
  }
  if (plan.cloudInitDrive) {
    validateDeviceKey(plan.cloudInitDrive.slot);
    if (!/^[a-z][a-z0-9_-]*$/i.test(plan.cloudInitDrive.storage)) {
      throwValidationError("parameters", "format");
    }
  }
  if (plan.firewall !== undefined) {
    if (!Array.isArray(plan.firewall)) {
      throwValidationError("parameters", "type");
    }
    for (const rule of plan.firewall) {
      firewallRuleParameters(rule, "vm", true);
    }
  }
  if (plan.readiness) {
    validateGuestWaitOptions(plan.readiness);
  }
}
/** Creates explicit preflight/clone/configuration/storage/init/firewall/start/readiness stages. */
export function provisionVM(
  qemu: Qemu,
  plan: VMProvisioningPlan,
): ProvisioningExecution {
  validateVMProvisioning(plan);
  const snapshot = structuredClone(plan);
  const target = qemu.get(snapshot.vmid);
  const steps: ProvisioningStep[] = [
    {
      id: "preflight",
      kind: "read",
      run: async (options) => {
        const source = await qemu
          .get(snapshot.template)
          .config.desired(options);
        if (source.raw.template !== 1 && source.raw.template !== true) {
          throwValidationError("parameters", "format");
        }
        await qemu.assertVmidAvailable(snapshot.vmid, options);
        const effective = {
          ...source.raw,
          ...serializeConfig(snapshot.config),
        };
        if (
          snapshot.cloudInitDrive &&
          Object.hasOwn(effective, snapshot.cloudInitDrive.slot)
        ) {
          throwValidationError("parameters", "format");
        }
        for (const disk of snapshot.disks ?? []) {
          const value = effective[disk.slot];
          const size =
            typeof value === "string"
              ? /(?:^|,)size=([^,]+)/.exec(value)?.[1]
              : undefined;
          if (!size) {
            throwValidationError("parameters", "required");
          }
          // Native compound one-letter units are binary, matching the existing shared size serializer.
          const current = storageBytes(
            size as import("../qemu/units.js").StorageSize,
          );
          if (storageBytes(disk.size) < current) {
            throwValidationError("parameters", "range");
          }
        }
      },
    },
    {
      id: "clone",
      run: async (options, context) =>
        context.wait(
          await qemu
            .get(snapshot.template)
            .clone({ ...snapshot.clone, newid: snapshot.vmid, ...options }),
        ),
    },
    {
      id: "configure",
      run: async (options, context) => {
        const task = await target.configure(snapshot.config, options);
        if (task) {
          await context.wait(task);
        }
      },
    },
  ];
  for (const disk of snapshot.disks ?? []) {
    steps.push({
      id: `resize:${disk.slot}`,
      run: async (options, context) =>
        context.wait(
          await target.disks
            .get(disk.slot)
            .resize({ size: disk.size, mode: "absolute" }, options),
        ),
    });
  }
  if (snapshot.cloudInitDrive) {
    const drive = snapshot.cloudInitDrive;
    steps.push({
      id: "cloud-init-drive",
      run: async (options, context) => {
        const task = await target.cloudInit.attachDrive(
          drive.slot,
          drive.storage,
          options,
        );
        if (task) {
          await context.wait(task);
        }
      },
    });
  }
  if (snapshot.cloudInit) {
    const config = snapshot.cloudInit;
    steps.push({
      id: "cloud-init",
      run: async (options, context) => {
        const task = await target.cloudInit.configure(config, {
          ...options,
          ...(snapshot.allowUserDataReplacement === undefined
            ? {}
            : { allowUserDataReplacement: snapshot.allowUserDataReplacement }),
        });
        if (task) {
          await context.wait(task);
        }
        await target.cloudInit.regenerate(options);
      },
    });
  }
  // Native rule creation prepends; reverse submission preserves the explicitly requested final order.
  for (const [index, rule] of [...(snapshot.firewall ?? [])]
    .reverse()
    .entries()) {
    steps.push({
      id: `firewall:${index}`,
      run: async (options) => target.firewall.rules.create(rule, options),
    });
  }
  if (snapshot.start) {
    steps.push({
      id: "start",
      run: async (options, context) =>
        context.wait(await target.start(options)),
    });
  }
  if (snapshot.readiness) {
    const settings = snapshot.readiness;
    steps.push({
      id: "guest-agent-ready",
      kind: "read",
      run: async (options) =>
        target.agent.waitUntilReady({ ...settings, ...options }),
    });
  }
  return new ProvisioningExecution(steps, {
    identity: JSON.stringify(["qemu", qemu.nodeName, snapshot.vmid]),
    ...(snapshot.executionId ? { executionId: snapshot.executionId } : {}),
  });
}
/** Validates native LXC-specific create/clone modes without QEMU or Cloud-Init assumptions. */
export function validateLXCProvisioning(plan: LXCProvisioningPlan): void {
  validateVmid(plan.vmid);
  serializeLXC(plan.config);
  if (
    Boolean(plan.create) === Boolean(plan.clone) ||
    (plan.start !== undefined && typeof plan.start !== "boolean")
  ) {
    throwValidationError("parameters", "format");
  }
  if (plan.create) {
    operationParameters(
      plan.create,
      {
        ostemplate: "string",
        storage: "string",
        pool: "string",
        password: "string",
        "ssh-public-keys": "string",
        restore: "boolean",
        unique: "boolean",
      },
      false,
    );
    if (!plan.create.ostemplate) {
      throwValidationError("parameters", "required");
    }
  }
  if (plan.clone) {
    validateVmid(plan.clone.vmid);
    if (plan.clone.vmid === plan.vmid) {
      throwValidationError("parameters", "format");
    }
    operationParameters(
      plan.clone.options ?? {},
      {
        hostname: "string",
        full: "boolean",
        storage: "string",
        pool: "string",
        description: "string",
        snapname: "string",
        bwlimit: "number",
      },
      false,
    );
  }
}
/** Creates a finite native LXC template-create or clone/configure/start workflow, never destructive rollback. */
export function provisionLXC(
  lxc: LXC,
  plan: LXCProvisioningPlan,
): ProvisioningExecution {
  validateLXCProvisioning(plan);
  const snapshot = structuredClone(plan);
  const steps: ProvisioningStep[] = [
    {
      id: "preflight",
      kind: "read",
      run: async (options) => {
        await lxc.assertVmidAvailable(snapshot.vmid, options);
      },
    },
  ];
  if (snapshot.clone) {
    const clone = snapshot.clone;
    steps.push({
      id: "clone",
      run: async (options, context) =>
        context.wait(
          await lxc
            .get(clone.vmid)
            .clone(snapshot.vmid, { ...clone.options, ...options }),
        ),
    });
    steps.push({
      id: "configure",
      run: async (options) => {
        await lxc.get(snapshot.vmid).configure(snapshot.config, options);
      },
    });
  }
  if (snapshot.create) {
    const create = snapshot.create;
    steps.push({
      id: "create",
      run: async (options, context) =>
        context.wait(
          await lxc.create(snapshot.vmid, snapshot.config, {
            ...create,
            ...options,
          }),
        ),
    });
  }
  if (snapshot.start) {
    steps.push({
      id: "start",
      run: async (options, context) =>
        context.wait(await lxc.get(snapshot.vmid).start(options)),
    });
  }
  return new ProvisioningExecution(steps, {
    identity: JSON.stringify(["lxc", lxc.nodeName, snapshot.vmid]),
    ...(snapshot.executionId ? { executionId: snapshot.executionId } : {}),
  });
}
