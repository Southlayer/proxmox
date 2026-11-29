import { mkdtempSync, writeFileSync, readFileSync } from "node:fs";
import assert from "node:assert/strict";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { execFileSync } from "node:child_process";

const directory = mkdtempSync(join(tmpdir(), "pvekit-consumer-"));
const packed = JSON.parse(
  execFileSync("npm", ["pack", "--json", "--pack-destination", directory], {
    encoding: "utf8",
  }),
);
for (const file of packed[0].files) {
  assert.notEqual(
    file.path.split("/").at(-1),
    "AGENTS.md",
    "Local agent instructions must not ship.",
  );
  assert.ok(
    !/(^|\/)(\.env(?:\.[^/]*)?|\.idea|tests|node_modules)(\/|$)|\.(?:pem|key|p12|pfx|crt|cer|csr)$|\.log$/.test(
      file.path,
    ),
    `Unexpected package entry: ${file.path}`,
  );
}
// README documentation links must resolve inside the actual tarball, not just the source checkout.
const publishedFiles = new Set(packed[0].files.map((file) => file.path));
const readme = readFileSync("README.md", "utf8");
for (const match of readme.matchAll(/(?<!!)\[[^\]]+\]\(([^)]+)\)/g)) {
  const target = match[1];
  if (/^https?:|^#/.test(target)) {
    continue;
  }
  const path = decodeURIComponent(
    new URL(target, "https://package.invalid/README.md").pathname.slice(1),
  );
  assert.ok(
    publishedFiles.has(path),
    `README link is absent from the package: ${path}`,
  );
}
execFileSync("npm", [
  "install",
  "--ignore-scripts",
  "--no-audit",
  "--prefix",
  directory,
  join(directory, packed[0].filename),
]);
const installedRoot = join(directory, "node_modules/@southlayer/proxmox");
// Detect private key material even when disguised with an ordinary source/document suffix.
for (const file of packed[0].files) {
  if (/\.(?:js|ts|json|md)$/.test(file.path)) {
    const content = readFileSync(join(installedRoot, file.path), "utf8");
    assert.ok(
      !/-----BEGIN (?:[A-Z0-9]+ )?PRIVATE KEY-----/.test(content),
      `Private key material in ${file.path}`,
    );
  }
}
writeFileSync(
  join(directory, "consumer.mjs"),
  String.raw`import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { ProxmoxClient, auth, ProxmoxError, ProxmoxValidationError, ProxmoxTask, ProxmoxTaskFailureError } from '@southlayer/proxmox';
import * as tasks from '@southlayer/proxmox/tasks';
import * as qemu from '@southlayer/proxmox/qemu';
import * as cloudInit from '@southlayer/proxmox/cloud-init';
import * as guestAgent from '@southlayer/proxmox/guest-agent';
import * as sdn from '@southlayer/proxmox/sdn';
import * as firewall from '@southlayer/proxmox/firewall';
import * as storage from '@southlayer/proxmox/storage';
import * as backups from '@southlayer/proxmox/backups';
import * as ceph from '@southlayer/proxmox/ceph';
const commonjs = createRequire(import.meta.url)('@southlayer/proxmox');
assert.equal(commonjs.ProxmoxClient, ProxmoxClient);
assert.equal(commonjs.ProxmoxError, ProxmoxError);
assert.equal(commonjs.ProxmoxValidationError, ProxmoxValidationError);
assert.equal(tasks.ProxmoxTask, ProxmoxTask);
assert.equal(tasks.ProxmoxTaskFailureError, ProxmoxTaskFailureError);
assert.equal(qemu.VMConfigBuilder, commonjs.VMConfigBuilder);
assert.equal(qemu.VirtualMachine, commonjs.VirtualMachine);
assert.equal(cloudInit.CloudInitBuilder, commonjs.CloudInitBuilder);
assert.equal(guestAgent.GuestAgent, commonjs.GuestAgent);
assert.equal(sdn.SDN, commonjs.SDN);
assert.equal(firewall.Firewall, commonjs.Firewall);
assert.equal(storage.StorageDefinitions, commonjs.StorageDefinitions);
assert.equal(storage.StorageDefinition, commonjs.StorageDefinition);
assert.equal(storage.Storage, commonjs.Storage);
assert.equal(backups.BackupJob, commonjs.BackupJob);
assert.equal(ceph.Ceph, commonjs.Ceph);
assert.equal(backups.VMBackup, commonjs.VMBackup);
assert.equal(storage.StorageVolume, commonjs.StorageVolume);
assert.equal(firewall.FirewallRuleBuilder, commonjs.FirewallRuleBuilder);
assert.equal(cloudInit.CloudInitDeploymentError, commonjs.CloudInitDeploymentError);
const cloudConfig = new cloudInit.CloudInitBuilder().username('debian').dns(['1.1.1.1'])
  .network(0, {ipv4:{mode:'dhcp'}, ipv6:{mode:'auto'}}).build();
assert.equal(cloudConfig.native.username, 'debian');
const custom = new cloudInit.CloudInitBuilder().packages(['curl']).script('#!/bin/sh\necho guest\n');
assert.ok(custom.toYaml().startsWith('#cloud-config'));
assert.ok(custom.toMime().startsWith('MIME-Version: 1.0'));
const config = new qemu.VMConfigBuilder().cpu(qemu.cpu.host(2)).memory(qemu.memory.gib(2))
  .disk(qemu.disk.scsi(0, {storage:'local-lvm', size:'20G'})).interface(qemu.nic.virtio(0, {firewall:false})).build();
assert.equal(config.scsi0, 'local-lvm:20');
assert.equal(config.net0, 'virtio,firewall=0');
let requests = 0;
const client = new ProxmoxClient({
  endpoint: 'https://example.invalid',
  auth: auth.token({ id: 'sdk@pve!fixture', secret: 'fixture' }),
  transport: {
    /** Counts calls without allowing external network traffic. */
    async request() {
      requests++;
      return null;
    }
  }
});
const node = client.nodes.get('pve01');
const task = client.tasks.fromUPID('UPID:pve01:00000001:00000001:65000000:vzdump:100:sdk@pve:');
assert.equal(task instanceof ProxmoxTask, true);
assert.equal(node.name, 'pve01');
assert.equal(node.qemu.get(100) instanceof qemu.VirtualMachine, true);
void node.qemu.get(100).disks.get('scsi0');
void node.qemu.get(100).interfaces.get(0);
void node.qemu.get(100).snapshots.get('before-update');
assert.equal(node.qemu.get(100).cloudInit instanceof cloudInit.CloudInit, true);
void node.storage.get("local").content;
assert.equal(node.ceph instanceof ceph.Ceph,true);
void client.qemu;
assert.equal(client.cluster, client.cluster);
const watch = task.watch();
await watch.return();
assert.equal(requests, 0);
await client.close();
assert.throws(() => auth.token({ id: 'invalid', secret: 'fixture' }), ProxmoxValidationError);
if (typeof ProxmoxClient !== 'function' || !auth.token) {
  throw Error('Missing exports');
}
`,
);
writeFileSync(
  join(directory, "consumer.cjs"),
  `const assert = require('node:assert/strict');
const { ProxmoxClient, auth, ProxmoxTask } = require('@southlayer/proxmox');
assert.equal(require('@southlayer/proxmox/tasks').ProxmoxTask, ProxmoxTask);
const qemu = require('@southlayer/proxmox/qemu');
assert.equal(require('@southlayer/proxmox/ceph').Ceph, require('@southlayer/proxmox').Ceph);
const cloudInit = require('@southlayer/proxmox/cloud-init');
assert.equal(require('@southlayer/proxmox/storage').Storage, require('@southlayer/proxmox').Storage);
assert.equal(require('@southlayer/proxmox/backups').BackupJob, require('@southlayer/proxmox').BackupJob);
assert.equal(require('@southlayer/proxmox/guest-agent').GuestAgent, require('@southlayer/proxmox').GuestAgent);
assert.equal(require('@southlayer/proxmox/sdn').SDN, require('@southlayer/proxmox').SDN);
assert.equal(require('@southlayer/proxmox/firewall').Firewall, require('@southlayer/proxmox').Firewall);
assert.equal(cloudInit.CloudInitBuilder, require('@southlayer/proxmox').CloudInitBuilder);
assert.equal(new cloudInit.CloudInitBuilder().username('debian').build().native.username, 'debian');
assert.equal(qemu.VMConfigBuilder, require('@southlayer/proxmox').VMConfigBuilder);
assert.equal(new qemu.VMConfigBuilder().memory(qemu.memory.gib(1)).build().memory, 1024);
if (typeof ProxmoxClient !== 'function' || !auth.token) {
  throw Error('Missing exports');
}
`,
);
writeFileSync(
  join(directory, "consumer.mts"),
  `import { ProxmoxClient, auth, ProxmoxValidationError, type Transport, type ApiPath, type NodeStatus, type ProxmoxVersion, type ClusterResource } from '@southlayer/proxmox';
import { type TaskEvent, type TaskStatus, ProxmoxTask } from '@southlayer/proxmox/tasks';
import { VMConfigBuilder, cpu, disk, nic, memory, type VMConfig, type VirtualMachine, qemuCloneProgress } from '@southlayer/proxmox/qemu';
import { CloudInitBuilder, type CloudInitConfiguration, type SnippetProvider } from '@southlayer/proxmox/cloud-init';
import { GuestAgent, GuestProcess, type GuestOSInfo, type GuestProcessStatus, type GuestFileContent } from '@southlayer/proxmox/guest-agent';
import { SDN, type ZoneConfiguration, type ControllerConfiguration, type SubnetConfiguration } from '@southlayer/proxmox/sdn';
import { Firewall, FirewallRuleBuilder, type FirewallRuleConfiguration } from '@southlayer/proxmox/firewall';
import { type StorageConfiguration, type StorageStatus, type StorageUpload } from '@southlayer/proxmox/storage';
import { type BackupJob, backupProgress, restoreProgress } from '@southlayer/proxmox/backups';
import { type CephStatus, type Ceph } from '@southlayer/proxmox/ceph';
import type { NativeOptions, NativeDeviceConfiguration, QemuProgressEvidence } from '@southlayer/proxmox/qemu';
import type { BackupProgressEvidence } from '@southlayer/proxmox/backups';
import type { PartialBackendSettings } from '@southlayer/proxmox/storage';
import type { SDNLockReference } from '@southlayer/proxmox/sdn';
const nativeOptions: NativeOptions = {};
const nativeDevice: NativeDeviceConfiguration = {raw:'scsi0',properties:{}};
const qemuEvidence: QemuProgressEvidence | null = null;
const backupEvidence: BackupProgressEvidence | null = null;
const storagePatch: PartialBackendSettings<StorageConfiguration> = {type:'pbs',namespace:'tenant'};
const lockReference: SDNLockReference = {type:'sdn-lock'};

const storageConfig: StorageConfiguration = {id:'pbs',type:'pbs',server:'pbs.example',datastore:'backup',content:['backup']};
const uploadConfig: StorageUpload = {path:'./debian.iso',filename:'debian.iso',content:'iso',overwrite:true};
// @ts-expect-error PBS storage cannot accept LVM-specific settings.
const wrongStorage: StorageConfiguration = {id:'pbs',type:'pbs',server:'pbs.example',datastore:'backup',vgname:'pve'};
// @ts-expect-error Upload destination replacement must be explicitly acknowledged.
const unsafeUpload: StorageUpload = {path:'./debian.iso',filename:'debian.iso',content:'iso'};
const path: ApiPath = '/version';
const client = new ProxmoxClient({
  endpoint: 'https://example.invalid',
  auth: auth.ticket({ticket:'fixture'})
});
const response: Promise<unknown> = client.raw.get(path);
const version: Promise<ProxmoxVersion> = client.version();
const nodeStatus: Promise<NodeStatus> = client.nodes.get('pve01').status();
const hostNetwork = client.nodes.get('pve01').network;
const hostInterfaces = hostNetwork.list();
const bridgeUpdate: Promise<void> = hostNetwork.get('vmbr1').update({type:'bridge',bridge_ports:[]});
const resources: Promise<ClusterResource[]> = client.cluster.guests();
const config: VMConfig = new VMConfigBuilder().cpu(cpu.host(4)).memory(memory.gib(8))
  .disk(disk.scsi(0, {storage:'local', size:'40GiB'})).interface(nic.virtio(0)).build();
const vm: VirtualMachine = client.nodes.get('pve01').qemu.get(100);
const cephStatus: Promise<CephStatus> = client.nodes.get("pve01").ceph.status();
const poolTask: Promise<ProxmoxTask> = client.nodes.get("pve01").ceph.pools.create({name:'vm-nvme',size:3,minSize:2});
const filesystemTask: Promise<ProxmoxTask> = client.nodes.get("pve01").ceph.filesystems.create({name:'shared',pgNum:128});
const flagTask: Promise<ProxmoxTask> = client.nodes.get("pve01").ceph.flags.update({noout:true});
const osdTask: Promise<ProxmoxTask> = client.nodes.get("pve01").ceph.osds.create({destroy:true,device:'/dev/sdX',walDevice:'/dev/nvme0n1',walSizeGiB:0.5});
// @ts-expect-error OSD physical-device initialization requires explicit acknowledgement.
client.nodes.get("pve01").ceph.osds.create({device:'/dev/sdX'});
const monitorTask: Promise<ProxmoxTask> = client.nodes.get("pve01").ceph.monitors.create({id:'pve02',addresses:['192.0.2.2']});
// @ts-expect-error Manager creation cannot accept monitor address configuration.
client.nodes.get("pve01").ceph.managers.create({id:'pve02',addresses:['192.0.2.2']});
const storageStatus: Promise<StorageStatus> = client.nodes.get('pve01').storage.get('local').status();
const job: Promise<BackupJob> = client.backups.jobs.create({id:'daily',storage:'backup',all:true,schedule:'02:00'});
const backupTask: Promise<ProxmoxTask | null> = vm.backup.create({storage:'backup',mode:'snapshot',compression:'zstd'});
const restoreTask: Promise<ProxmoxTask> = client.nodes.get('pve01').qemu.restore({vmid:205,archive:'backup:backup/vm/100/date',unique:true});
// @ts-expect-error Restore cannot request an implicit start.
client.nodes.get('pve01').qemu.restore({vmid:205,archive:'backup:backup/vm/100/date',start:true});
const agent: GuestAgent = vm.agent;
const network: SDN = client.sdn;
const firewallHandle: Firewall = vm.firewall;
const firewallRule: FirewallRuleConfiguration = new FirewallRuleBuilder().direction('in').action('ACCEPT').match({protocol:'tcp',destinationPort:'443'}).build();
const zone: ZoneConfiguration = {id:'private',type:'vxlan',peers:['192.0.2.1']};
const controller: ControllerConfiguration = {id:'bgp01',type:'bgp',asn:64512,node:'pve01',peers:['192.0.2.2']};
const subnet: SubnetConfiguration = {cidr:'2001:db8::/64',gateway:'2001:db8::1'};
// @ts-expect-error VLAN zones cannot accept VXLAN peers.
const invalidZone: ZoneConfiguration = {id:'bad01',type:'vlan',bridge:'vmbr0',peers:['192.0.2.1']};
const guestOS: Promise<GuestOSInfo> = agent.osInfo();
const processHandle: GuestProcess = agent.fromPID(42);
const guestResult: Promise<GuestProcessStatus> = processHandle.wait({timeoutMs:1000,throwOnNonZero:true});
const guestFile: Promise<GuestFileContent<Uint8Array>> = agent.files.readBinary('/example');
const update: Promise<ProxmoxTask | null> = vm.configure(config);
const create: Promise<ProxmoxTask> = client.nodes.get('pve01').qemu.create(101, config, {pool:'dev'});
const resize: Promise<ProxmoxTask> = vm.disks.get('scsi0').resize({mode:'grow',size:'1G'});
const cloudConfig: CloudInitConfiguration = new CloudInitBuilder().username('debian')
  .network(0, {ipv4:{address:'192.0.2.100/24',gateway:'192.0.2.1'},ipv6:{mode:'auto'}})
  .dns(['1.1.1.1']).packages(['curl']).runCommand('systemctl','enable','docker').build();
const provider: SnippetProvider = {
  /** Compile-only adapter example; no content is deployed by this consumer. */
  async write(request) { return request.storage + ':snippets/' + request.name; }
};
const configured: Promise<ProxmoxTask | null> = vm.cloudInit.configure(cloudConfig, {provider,storage:'local',allowUserDataReplacement:true});
const regenerated: Promise<void> = vm.cloudInit.regenerate();
// @ts-expect-error Automatic addressing cannot also specify a static gateway.
new CloudInitBuilder().network(0, {ipv4:{mode:'dhcp',gateway:'192.0.2.1'}});
// @ts-expect-error Unknown NIC models must not silently bypass the typed API.
nic.virtio(0, {model:'imaginary'});
// @ts-expect-error Destructive disk removal requires explicit consent.
vm.disks.get('scsi0').remove({destroy:false});
const task: ProxmoxTask = client.tasks.fromUPID('UPID:pve01:00000001:00000001:65000000:vzdump:100:sdk@pve:');
const status: Promise<TaskStatus> = task.status();
const events: AsyncIterableIterator<TaskEvent> = task.watch({ interval: 2000, timeoutMs: 300000 });
const finished: Promise<TaskStatus> = task.wait({
  parser: qemuCloneProgress,
  onProgress(progress) {
    const percent: number | null = progress.percent;
    const phase: number | undefined = progress.phasePercent;
  }
});
// This is a compile-only consumer; no request runs.
void client.close();
`,
);
writeFileSync(
  join(directory, "consumer.cts"),
  `import sdk = require('@southlayer/proxmox');
import tasks = require('@southlayer/proxmox/tasks');
import storage = require('@southlayer/proxmox/storage');
import backups = require('@southlayer/proxmox/backups');
import ceph = require('@southlayer/proxmox/ceph');
const cephType: typeof sdk.Ceph = ceph.Ceph;
const storageType: typeof sdk.Storage = storage.Storage;
const backupType: typeof sdk.BackupJob = backups.BackupJob;
import qemu = require('@southlayer/proxmox/qemu');
import cloudInit = require('@southlayer/proxmox/cloud-init');
const cloudConfig: cloudInit.CloudInitConfiguration = new cloudInit.CloudInitBuilder().username('debian').build();
const config: qemu.VMConfig = new qemu.VMConfigBuilder().memory(qemu.memory.gib(1)).build();
const authentication: sdk.Authentication = sdk.auth.token({ id: 'sdk@pve!fixture', secret: 'fixture' });
const path: sdk.ApiPath = ['version'];
const taskType: typeof sdk.ProxmoxTask = tasks.ProxmoxTask;
const nativeOptions: qemu.NativeOptions = {};
const nativeDevice: qemu.NativeDeviceConfiguration = {raw:'scsi0',properties:{}};
const qemuEvidence: qemu.QemuProgressEvidence | null = null;
const backupEvidence: backups.BackupProgressEvidence | null = null;
const storagePatch: storage.PartialBackendSettings<storage.StorageConfiguration> = {type:'pbs',namespace:'tenant'};
const lockReference: sdk.SDNLockReference = {type:'sdn-lock'};

`,
);
for (const file of ["consumer.mjs", "consumer.cjs"]) {
  execFileSync(process.execPath, [join(directory, file)]);
}
// Documentation owns the classic compiler alias; SDK consumers are checked with native TypeScript 7.
execFileSync(
  process.execPath,
  [
    resolve("node_modules/@typescript/native/bin/tsc"),
    "--strict",
    "--ignoreConfig",
    "--noEmit",
    "--module",
    "NodeNext",
    "--target",
    "ES2024",
    join(directory, "consumer.mts"),
    join(directory, "consumer.cts"),
  ],
  { cwd: directory, stdio: "inherit" },
);
const metadata = JSON.parse(
  readFileSync(join(installedRoot, "package.json"), "utf8"),
);
// Exercise every declared subpath in the installed artifact, including newly added resources.
const subpaths = Object.keys(metadata.exports).map((path) =>
  path === "." ? metadata.name : metadata.name + path.slice(1),
);
writeFileSync(
  join(directory, "all-exports.mjs"),
  `import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
for (const specifier of ${JSON.stringify(subpaths)}) {
  const esm = await import(specifier);
  const commonjs = require(specifier);
  for (const name of Object.keys(esm)) {
    assert.equal(commonjs[name], esm[name], specifier + ':' + name);
  }
}
`,
);
execFileSync(process.execPath, [join(directory, "all-exports.mjs")]);
const typedFeatures = `import { ProxmoxClient, CloudInitBuilder, VMConfigBuilder, LXCConfigBuilder } from '@southlayer/proxmox';
import { PlacementPolicyBuilder } from '@southlayer/proxmox/placement';
import type { VmMetrics, VmHistoryPoint } from '@southlayer/proxmox/metrics';
/** Compiles public workflows against the installed declarations without issuing any requests. */
export async function typedWorkflow(client: ProxmoxClient): Promise<void> {
  const vm = client.nodes.get('pve01').qemu.get(100);
  const current: VmMetrics = await vm.metrics.current();
  const history: VmHistoryPoint[] = await vm.metrics.history({timeframe:'hour',cf:'AVERAGE'});
  for await (const sample of vm.metrics.watch({interval:2000})) { void sample.cpu.averageUsage; break; }
  const policy = new PlacementPolicyBuilder().cpuOvercommit(3).reserveMemory(8192).build();
  const candidates = await client.placement.find({cores:4,memory:16384,storage:'100GiB'},policy);
  await client.access.domains.create('directory',{type:'ldap',server1:'ldap.invalid',base_dn:'dc=invalid',user_attr:'uid'});
  await client.access.roles.configure('Observer',{privs:'VM.Audit',append:true});
  await client.nodes.get('pve01').lxc.get(200).snapshots.create('before-update');
  const config = new LXCConfigBuilder().interface(0,{name:'eth0',ipv4:'dhcp',ipv6:'auto'}).rootfs({storage:'local',size:'8GiB'}).build();
  const hardware = new VMConfigBuilder().pci(0,{mapping:'gpu',pcie:true}).usb(0,{host:'spice'}).build();
  const cloud = new CloudInitBuilder().username('debian').build();
  const fleet = new (await import('@southlayer/proxmox/fleet')).ProxmoxFleet();
  fleet.register('primary',client,{region:'application-region'});
  await fleet.placement.find({cores:1,memory:1024,storage:'1GiB',region:'application-region'});
  const configurationPlan = await vm.config.plan({cores:4});
  await vm.config.apply(configurationPlan);
  await client.bulk.execute([vm],async guest => guest.status(),{concurrency:1});
  const topology = await fleet.topology.get(); void topology.toJSON();
  await client.templates.find('qemu',9000);
  await client.images.list({node:'pve01',storage:'local',content:'iso'});
  await fleet.inventory.templates({region:'application-region'});
  await client.sdn.prefixLists.createPrefixList('public',[{action:'permit',prefix:'192.0.2.0/24'}]);
  const prefix = client.sdn.prefixLists.prefixEntries('public');
  await prefix.configure(10,{delete:['le']});
  await client.sdn.routeMaps.configureEntry('outbound',10,{delete:['call']});
  await client.sdn.routeMaps.info('outbound',{pending:true});
  await client.sdn.controllers.create({id:'isis01',type:'isis',node:'pve01','isis-domain':'underlay','isis-net':'49.0001.0000.0001.00','isis-ifaces':['eno1']});
  const shared: import('@southlayer/proxmox/placement').StorageCapacity = {id:'rbd',backend:'rbd',shared:true,sharedIdentity:'verified-fsid/pool'};
  const reservation: import('@southlayer/proxmox/placement').PlacementReservation = {cluster:'primary',node:'pve01',sharedStorageIdentity:'verified-fsid/pool',storageBytes:1024};
  void shared; void reservation;
  await fleet.close();
  void current; void history; void candidates; void config; void hardware; void cloud;
}
`;
for (const extension of ["mts", "cts"]) {
  writeFileSync(join(directory, `typed-features.${extension}`), typedFeatures);
}
const declarationImports = subpaths
  .map(
    (specifier, index) =>
      `import * as entry${index} from ${JSON.stringify(specifier)};\nvoid entry${index};`,
  )
  .join("\n");
for (const extension of ["mts", "cts"]) {
  writeFileSync(
    join(directory, `all-exports.${extension}`),
    declarationImports,
  );
}
execFileSync(
  process.execPath,
  [
    resolve("node_modules/@typescript/native/bin/tsc"),
    "--strict",
    "--ignoreConfig",
    "--noEmit",
    "--module",
    "NodeNext",
    "--target",
    "ES2024",
    join(directory, "all-exports.mts"),
    join(directory, "all-exports.cts"),
    join(directory, "typed-features.mts"),
    join(directory, "typed-features.cts"),
  ],
  { cwd: directory, stdio: "inherit" },
);
for (const target of Object.values(metadata.exports)) {
  assert.ok(readFileSync(join(installedRoot, target.types), "utf8").length > 0);
  assert.ok(
    readFileSync(join(installedRoot, target.default), "utf8").length > 0,
  );
}
assert.equal(metadata.version, "0.1.3");
assert.notStrictEqual(metadata.private, true);
assert.strictEqual(metadata.publishConfig?.access, "public");
assert.strictEqual(metadata.name, "@southlayer/proxmox");
assert.equal(metadata.license, "MIT");
assert.ok(
  readFileSync(join(installedRoot, "LICENSE"), "utf8").startsWith(
    "MIT License",
  ),
);
assert.deepEqual(metadata.dependencies ?? {}, {});
const clientDeclarations = readFileSync(
  join(installedRoot, "dist/core/client.d.ts"),
  "utf8",
);
assert.ok(clientDeclarations.includes("@param path"));
assert.ok(clientDeclarations.includes("@returns"));
const authDeclarations = readFileSync(
  join(installedRoot, "dist/auth/credentials.d.ts"),
  "utf8",
);
assert.ok(authDeclarations.includes("@example"));
const taskDeclarations = readFileSync(
  join(installedRoot, "dist/tasks/task.d.ts"),
  "utf8",
);
assert.ok(taskDeclarations.includes("@param options"));
assert.ok(taskDeclarations.includes("AsyncIterableIterator<TaskEvent>"));
const builderDeclarations = readFileSync(
  join(installedRoot, "dist/resources/qemu/builder.d.ts"),
  "utf8",
);
assert.ok(builderDeclarations.includes("@example"));
assert.ok(builderDeclarations.includes("defensive snapshot"));
console.log(
  `Packed ESM, CommonJS and TypeScript consumers passed in ${directory}`,
);
