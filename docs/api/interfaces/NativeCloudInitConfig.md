# Interface: NativeCloudInitConfig

Defined in: [src/resources/cloud-init/types.ts:46](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/cloud-init/types.ts#L46)

Typed native Cloud-Init configuration with decoded public keys and structured addressing.

## Properties

### custom?

> `optional` **custom?**: [`SnippetReferences`](SnippetReferences.md)

Defined in: [src/resources/cloud-init/types.ts:64](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/cloud-init/types.ts#L64)

Existing snippet volume references.

***

### dns?

> `optional` **dns?**: readonly `string`[]

Defined in: [src/resources/cloud-init/types.ts:54](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/cloud-init/types.ts#L54)

DNS server IP addresses.

***

### networks?

> `optional` **networks?**: `Readonly`\<`Record`\<`number`, [`CloudInitNetwork`](CloudInitNetwork.md)\>\>

Defined in: [src/resources/cloud-init/types.ts:58](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/cloud-init/types.ts#L58)

net0–net31 addressing, keyed by canonical decimal index.

***

### password?

> `optional` **password?**: `string`

Defined in: [src/resources/cloud-init/types.ts:50](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/cloud-init/types.ts#L50)

Sensitive native password/hash; prefer public-key authentication. Never automatically logged.

***

### searchDomains?

> `optional` **searchDomains?**: readonly `string`[]

Defined in: [src/resources/cloud-init/types.ts:56](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/cloud-init/types.ts#L56)

DNS search domains.

***

### sshKeys?

> `optional` **sshKeys?**: readonly `string`[]

Defined in: [src/resources/cloud-init/types.ts:52](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/cloud-init/types.ts#L52)

Decoded OpenSSH public keys; serialized once into native URL-encoded sshkeys.

***

### type?

> `optional` **type?**: `"nocloud"` \| `"configdrive2"` \| `"opennebula"`

Defined in: [src/resources/cloud-init/types.ts:60](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/cloud-init/types.ts#L60)

Datasource image format; guest compatibility is application-specific.

***

### upgrade?

> `optional` **upgrade?**: `boolean`

Defined in: [src/resources/cloud-init/types.ts:62](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/cloud-init/types.ts#L62)

Native automatic package upgrade flag.

***

### username?

> `optional` **username?**: `string`

Defined in: [src/resources/cloud-init/types.ts:48](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/cloud-init/types.ts#L48)

Guest username, not a Proxmox authentication identity.
