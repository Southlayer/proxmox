import { ProxmoxFleet, VMProvisioningBuilder, cpu, memory } from "../dist/index.js";

/** Builds a caller-owned Fleet registry without connecting; placement exclusions do not restrict administration. */
export function createFleet(frankfurtClient, amsterdamClient) {
  const fleet = new ProxmoxFleet(2);
  fleet.register("fra1", frankfurtClient, {
    region: "eu-central-1", location: "Frankfurt", labels: { tier: "enterprise" },
    placement: { excludeNodes: ["pve03", "pve04"] },
  });
  fleet.register("ams1", amsterdamClient, { region: "eu-west-1", location: "Amsterdam" });
  return fleet;
}

/** Collects read-only regional capacity, templates and dependency evidence; partial failures remain explicit. */
export async function inspectRegion(fleet, signal) {
  const options = { region: "eu-central-1", signal };
  const metrics = await fleet.metrics.current(options);
  const templates = await fleet.inventory.templates(options);
  const candidates = await fleet.placement.find({ cores: 4, memory: memory.gib(16), storage: "100GiB", ...options });
  const topology = await fleet.topology.get({ ...options, include: ["guests", "storage", "sdn", "fabrics"] });
  return { metrics, templates, candidates, graph: topology.toJSON(), impact: topology.impact({ cluster: "fra1", type: "node", id: "pve01" }) };
}

/** Performs explicitly requested provisioning on an application-selected candidate; this function submits remote writes on wait(). */
export async function provisionSelected(fleet, candidate, { vmid, template, signal }) {
  const requirements = { cores: 4, memory: memory.gib(16), storage: "100GiB", signal };
  await fleet.placement.revalidate(candidate, requirements);
  const node = fleet.clusters.get(candidate.cluster).nodes.get(candidate.node);
  const plan = new VMProvisioningBuilder()
    .template(template).vmid(vmid).name("web-01")
    .cpu(cpu.host(4)).memory(memory.gib(16))
    .diskSize("scsi0", "100GiB").start(false).build();
  const execution = node.qemu.provision(plan);
  await execution.preflight({ signal });
  // Preflight is a snapshot, not a reservation. Applications persist the checkpoint explicitly.
  await execution.wait({ signal });
  return execution.checkpoint();
}

/** Plans only managed properties without applying them or restarting a guest. */
export async function previewConfiguration(vm, signal) {
  const desired = { cores: 8, memory: memory.gib(16) };
  return { diff: await vm.config.diff(desired, { signal }), plan: await vm.config.plan(desired, { signal }) };
}

/** Explicit inferred subscription; caller cancellation or consumer break releases local reads/timers. */
export async function observeFleet(fleet, onEvent, signal) {
  for await (const event of fleet.events.watch({ resources: ["qemu", "lxc", "node"], interval: 2000, signal })) {
    await onEvent(event);
  }
}
