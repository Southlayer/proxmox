# Class: Node

Defined in: [src/resources/nodes/nodes.ts:94](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/nodes.ts#L94)

Lightweight node scope with explicitly requested host and VM operations.

## Constructors

### Constructor

> **new Node**(`raw`, `name`, `getTasks`): `Node`

Defined in: [src/resources/nodes/nodes.ts:180](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/nodes.ts#L180)

Creates a local handle without network activity.

#### Parameters

##### raw

[`RawApi`](RawApi.md)

Shared authenticated native access.

##### name

`string`

Valid cluster node name.

##### getTasks

() => [`Tasks`](Tasks.md)

Lazy client-local task resolver.

#### Returns

`Node`

## Properties

### name

> `readonly` **name**: `string`

Defined in: [src/resources/nodes/nodes.ts:183](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/nodes.ts#L183)

Stable node name; handle creation does not prove remote existence.

## Accessors

### backups

#### Get Signature

> **get** **backups**(): [`NodeBackups`](NodeBackups.md)

Defined in: [src/resources/nodes/nodes.ts:128](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/nodes.ts#L128)

Lazy explicit backup submission for this node, separate from cluster schedules.

##### Returns

[`NodeBackups`](NodeBackups.md)

***

### ceph

#### Get Signature

> **get** **ceph**(): [`Ceph`](Ceph.md)

Defined in: [src/resources/nodes/nodes.ts:118](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/nodes.ts#L118)

Lazy Ceph administration through this requesting node; distributed status is cluster-wide.

##### Returns

[`Ceph`](Ceph.md)

***

### certificates

#### Get Signature

> **get** **certificates**(): [`Certificates`](../certificates/classes/Certificates.md)

Defined in: [src/resources/nodes/nodes.ts:100](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/nodes.ts#L100)

Explicit certificate management; access performs no I/O or renewal.

##### Returns

[`Certificates`](../certificates/classes/Certificates.md)

***

### console

#### Get Signature

> **get** **console**(): [`Consoles`](../console/classes/Consoles.md)

Defined in: [src/resources/nodes/nodes.ts:108](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/nodes.ts#L108)

Native console creation; caller owns authenticated connection and cleanup.

##### Returns

[`Consoles`](../console/classes/Consoles.md)

***

### devices

#### Get Signature

> **get** **devices**(): [`NodeDevices`](../hardware/classes/NodeDevices.md)

Defined in: [src/resources/nodes/nodes.ts:96](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/nodes.ts#L96)

Native PCI/USB discovery, separate from the existing hardware() CPU method.

##### Returns

[`NodeDevices`](../hardware/classes/NodeDevices.md)

***

### firewall

#### Get Signature

> **get** **firewall**(): [`Firewall`](Firewall.md)

Defined in: [src/resources/nodes/nodes.ts:147](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/nodes.ts#L147)

Lazy node firewall; no automatic activation or host network reload.

##### Returns

[`Firewall`](Firewall.md)

***

### lxc

#### Get Signature

> **get** **lxc**(): [`LXC`](LXC.md)

Defined in: [src/resources/nodes/nodes.ts:113](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/nodes.ts#L113)

Lazy native container collection; construction performs no I/O.

##### Returns

[`LXC`](LXC.md)

***

### metrics

#### Get Signature

> **get** **metrics**(): [`Metrics`](Metrics.md)

Defined in: [src/resources/nodes/nodes.ts:104](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/nodes.ts#L104)

Explicit native historical data access; no collection starts on access.

##### Returns

[`Metrics`](Metrics.md)

***

### network

#### Get Signature

> **get** **network**(): [`HostNetwork`](HostNetwork.md)

Defined in: [src/resources/nodes/nodes.ts:156](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/nodes.ts#L156)

Lazy host network configuration. Applying changes is explicit and can disconnect this node.

##### Returns

[`HostNetwork`](HostNetwork.md)

***

### qemu

#### Get Signature

> **get** **qemu**(): [`Qemu`](Qemu.md)

Defined in: [src/resources/nodes/nodes.ts:164](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/nodes.ts#L164)

Returns inert QEMU access sharing the client task registry and transport.

##### Returns

[`Qemu`](Qemu.md)

***

### storage

#### Get Signature

> **get** **storage**(): [`NodeStorages`](NodeStorages.md)

Defined in: [src/resources/nodes/nodes.ts:137](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/nodes.ts#L137)

Lazy node-local storage availability/content; cluster definitions live at client.storage.

##### Returns

[`NodeStorages`](NodeStorages.md)

***

### tasks

#### Get Signature

> **get** **tasks**(): [`NodeTasks`](NodeTasks.md)

Defined in: [src/resources/nodes/nodes.ts:170](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/nodes.ts#L170)

Returns node-scoped task history lazily using shared client task access.

##### Returns

[`NodeTasks`](NodeTasks.md)

## Methods

### hardware()

> **hardware**(`options?`): `Promise`\<[`CpuInfo`](../interfaces/CpuInfo.md)\>

Defined in: [src/resources/nodes/nodes.ts:213](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/nodes.ts#L213)

Reads CPU hardware metadata from the verified status endpoint.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

Local cancellation.

#### Returns

`Promise`\<[`CpuInfo`](../interfaces/CpuInfo.md)\>

CPU model/socket/core/thread information; does not enumerate PCI or disks.

***

### info()

> **info**(`options?`): `Promise`\<[`NodeInfo`](../interfaces/NodeInfo.md) \| `undefined`\>

Defined in: [src/resources/nodes/nodes.ts:193](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/nodes.ts#L193)

Retrieves this node's discovery entry without probing the host.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

Local cancellation.

#### Returns

`Promise`\<[`NodeInfo`](../interfaces/NodeInfo.md) \| `undefined`\>

Entry if listed; absence is not an authorization-independent existence check.

***

### status()

> **status**(`options?`): `Promise`\<[`NodeStatus`](../interfaces/NodeStatus.md)\>

Defined in: [src/resources/nodes/nodes.ts:203](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/nodes.ts#L203)

Reads host status, utilization and CPU metadata; requires Sys.Audit on this node.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

Local cancellation.

#### Returns

`Promise`\<[`NodeStatus`](../interfaces/NodeStatus.md)\>

Validated status with bytes/seconds/CPU ratio kept in native units.
