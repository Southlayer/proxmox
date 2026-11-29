# Interface: LXCCreateOptions

Defined in: src/resources/lxc/collection.ts:20

Explicit creation inputs; no implicit guest start, HA registration or overwrite.

## Extends

- [`ReadOptions`](ReadOptions.md)

## Properties

### ostemplate

> **ostemplate**: `string`

Defined in: src/resources/lxc/collection.ts:21

Qualified template or backup volume; restore additionally requires restore=true.

***

### password?

> `optional` **password?**: `string`

Defined in: src/resources/lxc/collection.ts:24

Initial root password; sensitive, never logged by the SDK.

***

### pool?

> `optional` **pool?**: `string`

Defined in: src/resources/lxc/collection.ts:23

Target resource pool.

***

### restore?

> `optional` **restore?**: `boolean`

Defined in: src/resources/lxc/collection.ts:26

Restore from an archive instead of extracting an OS template.

***

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [src/shared/data.ts:7](https://github.com/Southlayer/proxmox/blob/main/src/shared/data.ts#L7)

Cancels local I/O without cancelling remote operations.

#### Inherited from

[`ReadOptions`](ReadOptions.md).[`signal`](ReadOptions.md#signal)

***

### ssh-public-keys?

> `optional` **ssh-public-keys?**: `string`

Defined in: src/resources/lxc/collection.ts:25

Literal OpenSSH public keys separated by newlines.

***

### storage?

> `optional` **storage?**: `string`

Defined in: src/resources/lxc/collection.ts:22

Target storage.

***

### unique?

> `optional` **unique?**: `boolean`

Defined in: src/resources/lxc/collection.ts:27

Generate new guest identity during restore.
