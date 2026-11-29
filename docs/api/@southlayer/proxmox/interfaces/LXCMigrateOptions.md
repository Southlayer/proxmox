# Interface: LXCMigrateOptions

Defined in: src/resources/lxc/container.ts:35

Migration placement; native HA may handle managed container migration.

## Extends

- [`ReadOptions`](ReadOptions.md)

## Properties

### bwlimit?

> `optional` **bwlimit?**: `number`

Defined in: src/resources/lxc/container.ts:39

Bandwidth limit in KiB/s.

***

### restart?

> `optional` **restart?**: `boolean`

Defined in: src/resources/lxc/container.ts:37

Restart container migration, rather than live QEMU migration.

***

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [src/shared/data.ts:7](https://github.com/Southlayer/proxmox/blob/main/src/shared/data.ts#L7)

Cancels local I/O without cancelling remote operations.

#### Inherited from

[`ReadOptions`](ReadOptions.md).[`signal`](ReadOptions.md#signal)

***

### target

> **target**: `string`

Defined in: src/resources/lxc/container.ts:36

Required destination node.

***

### target-storage?

> `optional` **target-storage?**: `string`

Defined in: src/resources/lxc/container.ts:40

Destination storage mapping.

***

### timeout?

> `optional` **timeout?**: `number`

Defined in: src/resources/lxc/container.ts:38

Restart timeout in seconds.
