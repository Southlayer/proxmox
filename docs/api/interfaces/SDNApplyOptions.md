# Interface: SDNApplyOptions

Defined in: [src/resources/sdn/locking.ts:13](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/sdn/locking.ts#L13)

Explicit shared configuration apply/rollback controls.

## Extends

- [`SDNMutationOptions`](SDNMutationOptions.md)

## Properties

### lockToken?

> `optional` **lockToken?**: `string`

Defined in: [src/resources/sdn/locking.ts:10](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/sdn/locking.ts#L10)

Opaque native SDN concurrency token. Keep it out of application logs.

#### Inherited from

[`SDNMutationOptions`](SDNMutationOptions.md).[`lockToken`](SDNMutationOptions.md#locktoken)

***

### releaseLock?

> `optional` **releaseLock?**: `boolean`

Defined in: [src/resources/sdn/locking.ts:15](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/sdn/locking.ts#L15)

Native default true when a lock token is supplied; false retains the lock after the operation.

***

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [src/shared/data.ts:7](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/shared/data.ts#L7)

Cancels local I/O without cancelling remote operations.

#### Inherited from

[`SDNMutationOptions`](SDNMutationOptions.md).[`signal`](SDNMutationOptions.md#signal)
