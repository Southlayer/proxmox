# Interface: PrefixEntryUpdate

Defined in: [src/resources/sdn/prefix-entries.ts:11](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/prefix-entries.ts#L11)

Explicit partial update of an existing prefix-list sequence; omissions remain unmanaged.

## Extends

- `Partial`\<[`PrefixPolicyEntry`](PrefixPolicyEntry.md)\>

## Properties

### action?

> `optional` **action?**: `"permit"` \| `"deny"`

Defined in: [src/resources/sdn/routing.ts:19](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/routing.ts#L19)

Permit or deny the prefix.

#### Inherited from

[`PrefixPolicyEntry`](PrefixPolicyEntry.md).[`action`](PrefixPolicyEntry.md#action)

***

### delete?

> `optional` **delete?**: readonly (`"le"` \| `"ge"` \| `"seq"`)[]

Defined in: [src/resources/sdn/prefix-entries.ts:13](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/prefix-entries.ts#L13)

Explicit optional fields to remove, never combined with supplied values.

***

### ge?

> `optional` **ge?**: `number`

Defined in: [src/resources/sdn/routing.ts:22](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/routing.ts#L22)

Minimum matching prefix length.

#### Inherited from

[`PrefixPolicyEntry`](PrefixPolicyEntry.md).[`ge`](PrefixPolicyEntry.md#ge)

***

### le?

> `optional` **le?**: `number`

Defined in: [src/resources/sdn/routing.ts:21](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/routing.ts#L21)

Maximum matching prefix length.

#### Inherited from

[`PrefixPolicyEntry`](PrefixPolicyEntry.md).[`le`](PrefixPolicyEntry.md#le)

***

### prefix?

> `optional` **prefix?**: `string`

Defined in: [src/resources/sdn/routing.ts:20](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/routing.ts#L20)

IPv4/IPv6 native prefix.

#### Inherited from

[`PrefixPolicyEntry`](PrefixPolicyEntry.md).[`prefix`](PrefixPolicyEntry.md#prefix)

***

### seq?

> `optional` **seq?**: `number`

Defined in: [src/resources/sdn/routing.ts:23](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/routing.ts#L23)

Native sequence, 1–4294967295.

#### Inherited from

[`PrefixPolicyEntry`](PrefixPolicyEntry.md).[`seq`](PrefixPolicyEntry.md#seq)
