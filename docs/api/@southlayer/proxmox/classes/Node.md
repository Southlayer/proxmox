# Class: Node

Defined in: [src/resources/nodes/nodes.ts:95](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/nodes.ts#L95)

Lightweight node scope with explicitly requested host and VM operations.

## Constructors

### Constructor

> **new Node**(`raw`, `name`, `getTasks`): `Node`

Defined in: [src/resources/nodes/nodes.ts:190](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/nodes.ts#L190)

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

Defined in: [src/resources/nodes/nodes.ts:193](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/nodes.ts#L193)

Stable node name; handle creation does not prove remote existence.

## Accessors

### backups

#### Get Signature

> **get** **backups**(): [`NodeBackups`](NodeBackups.md)

Defined in: [src/resources/nodes/nodes.ts:138](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/nodes.ts#L138)

Lazy explicit backup submission for this node, separate from cluster schedules.

##### Returns

[`NodeBackups`](NodeBackups.md)

***

### ceph

#### Get Signature

> **get** **ceph**(): [`Ceph`](Ceph.md)

Defined in: [src/resources/nodes/nodes.ts:128](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/nodes.ts#L128)

Lazy Ceph administration through this requesting node; distributed status is cluster-wide.

##### Returns

[`Ceph`](Ceph.md)

***

### certificates

#### Get Signature

> **get** **certificates**(): [`Certificates`](../certificates/classes/Certificates.md)

Defined in: [src/resources/nodes/nodes.ts:105](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/nodes.ts#L105)

Explicit certificate management; access performs no I/O or renewal.

##### Returns

[`Certificates`](../certificates/classes/Certificates.md)

***

### console

#### Get Signature

> **get** **console**(): [`Consoles`](../console/classes/Consoles.md)

Defined in: [src/resources/nodes/nodes.ts:118](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/nodes.ts#L118)

Native console creation; caller owns authenticated connection and cleanup.

##### Returns

[`Consoles`](../console/classes/Consoles.md)

***

### devices

#### Get Signature

> **get** **devices**(): [`NodeDevices`](../hardware/classes/NodeDevices.md)

Defined in: [src/resources/nodes/nodes.ts:101](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/nodes.ts#L101)

Native PCI/USB discovery, separate from the existing hardware() CPU method.

##### Returns

[`NodeDevices`](../hardware/classes/NodeDevices.md)

***

### firewall

#### Get Signature

> **get** **firewall**(): [`Firewall`](Firewall.md)

Defined in: [src/resources/nodes/nodes.ts:157](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/nodes.ts#L157)

Lazy node firewall; no automatic activation or host network reload.

##### Returns

[`Firewall`](Firewall.md)

***

### lxc

#### Get Signature

> **get** **lxc**(): [`LXC`](LXC.md)

Defined in: [src/resources/nodes/nodes.ts:123](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/nodes.ts#L123)

Lazy native container collection; construction performs no I/O.

##### Returns

[`LXC`](LXC.md)

***

### metrics

#### Get Signature

> **get** **metrics**(): [`NodeMetrics`](NodeMetrics.md)

Defined in: [src/resources/nodes/nodes.ts:109](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/nodes.ts#L109)

Explicit native historical data access; no collection starts on access.

##### Returns

[`NodeMetrics`](NodeMetrics.md)

***

### network

#### Get Signature

> **get** **network**(): [`HostNetwork`](HostNetwork.md)

Defined in: [src/resources/nodes/nodes.ts:166](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/nodes.ts#L166)

Lazy host network configuration. Applying changes is explicit and can disconnect this node.

##### Returns

[`HostNetwork`](HostNetwork.md)

***

### qemu

#### Get Signature

> **get** **qemu**(): [`Qemu`](Qemu.md)

Defined in: [src/resources/nodes/nodes.ts:174](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/nodes.ts#L174)

Returns inert QEMU access sharing the client task registry and transport.

##### Returns

[`Qemu`](Qemu.md)

***

### storage

#### Get Signature

> **get** **storage**(): [`NodeStorages`](NodeStorages.md)

Defined in: [src/resources/nodes/nodes.ts:147](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/nodes.ts#L147)

Lazy node-local storage availability/content; cluster definitions live at client.storage.

##### Returns

[`NodeStorages`](NodeStorages.md)

***

### system

#### Get Signature

> **get** **system**(): [`NodeSystem`](NodeSystem.md)

Defined in: [src/resources/nodes/nodes.ts:97](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/nodes.ts#L97)

Explicit host services/DNS/time/logs/power administration.

##### Returns

[`NodeSystem`](NodeSystem.md)

***

### tasks

#### Get Signature

> **get** **tasks**(): [`NodeTasks`](NodeTasks.md)

Defined in: [src/resources/nodes/nodes.ts:180](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/nodes.ts#L180)

Returns node-scoped task history lazily using shared client task access.

##### Returns

[`NodeTasks`](NodeTasks.md)

## Methods

### hardware()

> **hardware**(`options?`): `Promise`\<[`CpuInfo`](../interfaces/CpuInfo.md)\>

Defined in: [src/resources/nodes/nodes.ts:223](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/nodes.ts#L223)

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

Defined in: [src/resources/nodes/nodes.ts:203](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/nodes.ts#L203)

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

Defined in: [src/resources/nodes/nodes.ts:213](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/nodes.ts#L213)

Reads host status, utilization and CPU metadata; requires Sys.Audit on this node.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

Local cancellation.

#### Returns

`Promise`\<[`NodeStatus`](../interfaces/NodeStatus.md)\>

Validated status with bytes/seconds/CPU ratio kept in native units.
