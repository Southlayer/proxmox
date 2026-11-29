# Interface: ConfigurationChange

Defined in: [src/resources/declarative/index.ts:15](https://github.com/Southlayer/proxmox/blob/main/src/resources/declarative/index.ts#L15)

One managed property; omitted desired properties are never deleted.

## Properties

### desired?

> `optional` **desired?**: `unknown`

Defined in: [src/resources/declarative/index.ts:20](https://github.com/Southlayer/proxmox/blob/main/src/resources/declarative/index.ts#L20)

Explicit desired value, potentially sensitive.

***

### key

> **key**: `string`

Defined in: [src/resources/declarative/index.ts:16](https://github.com/Southlayer/proxmox/blob/main/src/resources/declarative/index.ts#L16)

Native field identity.

***

### kind

> **kind**: `"removed"` \| `"added"` \| `"modified"` \| `"unchanged"`

Defined in: [src/resources/declarative/index.ts:17](https://github.com/Southlayer/proxmox/blob/main/src/resources/declarative/index.ts#L17)

Explicit desired presence transition.

***

### observed?

> `optional` **observed?**: `unknown`

Defined in: [src/resources/declarative/index.ts:19](https://github.com/Southlayer/proxmox/blob/main/src/resources/declarative/index.ts#L19)

Original native value, potentially sensitive.

***

### restart

> **restart**: `"unknown"`

Defined in: [src/resources/declarative/index.ts:21](https://github.com/Southlayer/proxmox/blob/main/src/resources/declarative/index.ts#L21)

Restart/hotplug depends on resource status/capabilities; never guessed.
