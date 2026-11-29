# Interface: ConfigurationChange

Defined in: [src/resources/declarative/index.ts:16](https://github.com/Southlayer/proxmox/blob/main/src/resources/declarative/index.ts#L16)

One managed property; omitted desired properties are never deleted.

## Properties

### category?

> `optional` **category?**: `"storage"` \| `"network"` \| `"metadata"` \| `"hardware"`

Defined in: [src/resources/declarative/index.ts:23](https://github.com/Southlayer/proxmox/blob/main/src/resources/declarative/index.ts#L23)

Option family for explicit operational review.

***

### desired?

> `optional` **desired?**: `unknown`

Defined in: [src/resources/declarative/index.ts:21](https://github.com/Southlayer/proxmox/blob/main/src/resources/declarative/index.ts#L21)

Explicit desired value, potentially sensitive.

***

### key

> **key**: `string`

Defined in: [src/resources/declarative/index.ts:17](https://github.com/Southlayer/proxmox/blob/main/src/resources/declarative/index.ts#L17)

Native field identity.

***

### kind

> **kind**: `"removed"` \| `"added"` \| `"modified"` \| `"unchanged"`

Defined in: [src/resources/declarative/index.ts:18](https://github.com/Southlayer/proxmox/blob/main/src/resources/declarative/index.ts#L18)

Explicit desired presence transition.

***

### limitations?

> `optional` **limitations?**: readonly `string`[]

Defined in: [src/resources/declarative/index.ts:25](https://github.com/Southlayer/proxmox/blob/main/src/resources/declarative/index.ts#L25)

Native planning limitations, never fabricated hotplug guarantees.

***

### observed?

> `optional` **observed?**: `unknown`

Defined in: [src/resources/declarative/index.ts:20](https://github.com/Southlayer/proxmox/blob/main/src/resources/declarative/index.ts#L20)

Original native value, potentially sensitive.

***

### potentiallyDestructive?

> `optional` **potentiallyDestructive?**: `boolean`

Defined in: [src/resources/declarative/index.ts:26](https://github.com/Southlayer/proxmox/blob/main/src/resources/declarative/index.ts#L26)

Removing a configured field may disrupt the resource; no automatic destructive action is inferred.

***

### restart

> **restart**: `"unknown"`

Defined in: [src/resources/declarative/index.ts:22](https://github.com/Southlayer/proxmox/blob/main/src/resources/declarative/index.ts#L22)

Restart/hotplug depends on resource status/capabilities; never guessed.
