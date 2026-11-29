# Interface: ConfigurationPlanningOptions

Defined in: [src/resources/declarative/views.ts:6](https://github.com/Southlayer/proxmox/blob/main/src/resources/declarative/views.ts#L6)

Configuration comparison view and explicit managed removals.

## Extends

- [`ReadOptions`](../../interfaces/ReadOptions.md)

## Properties

### remove?

> `optional` **remove?**: readonly `string`[]

Defined in: [src/resources/declarative/views.ts:9](https://github.com/Southlayer/proxmox/blob/main/src/resources/declarative/views.ts#L9)

Explicit configuration properties to remove; disk/rootfs/mount removals stay prohibited.

***

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [src/shared/data.ts:7](https://github.com/Southlayer/proxmox/blob/main/src/shared/data.ts#L7)

Cancels local I/O without cancelling remote operations.

#### Inherited from

[`ReadOptions`](../../interfaces/ReadOptions.md).[`signal`](../../interfaces/ReadOptions.md#signal)

***

### view?

> `optional` **view?**: `"active"` \| `"pending"` \| `"desired"`

Defined in: [src/resources/declarative/views.ts:7](https://github.com/Southlayer/proxmox/blob/main/src/resources/declarative/views.ts#L7)

Active, effective desired (default), or explicit native pending projection.
