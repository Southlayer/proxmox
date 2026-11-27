# Interface: BackupPruneOptions

Defined in: [src/resources/backups/types.ts:70](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/backups/types.ts#L70)

Native prune selection. Preview is not a reservation of the subsequent deletion set.

## Extends

- [`ReadOptions`](ReadOptions.md)

## Properties

### retention?

> `optional` **retention?**: [`BackupRetention`](BackupRetention.md)

Defined in: [src/resources/backups/types.ts:71](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/backups/types.ts#L71)

Explicit retention override; required for destructive prune.

***

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [src/shared/data.ts:7](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/shared/data.ts#L7)

Cancels local I/O without cancelling remote operations.

#### Inherited from

[`ReadOptions`](ReadOptions.md).[`signal`](ReadOptions.md#signal)

***

### type?

> `optional` **type?**: `"qemu"` \| `"lxc"`

Defined in: [src/resources/backups/types.ts:73](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/backups/types.ts#L73)

Optional native guest type.

***

### vmid?

> `optional` **vmid?**: `number`

Defined in: [src/resources/backups/types.ts:72](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/backups/types.ts#L72)

Optional guest filter.
