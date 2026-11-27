# Interface: CloudInitConfiguration

Defined in: [src/resources/cloud-init/types.ts:67](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/cloud-init/types.ts#L67)

Builder/plain-object snapshot; payloads require an explicit provider before native configuration.

## Properties

### cloudConfig?

> `optional` **cloudConfig?**: `Readonly`\<`Record`\<`string`, [`CloudConfigValue`](../type-aliases/CloudConfigValue.md)\>\>

Defined in: [src/resources/cloud-init/types.ts:71](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/cloud-init/types.ts#L71)

Generated JSON-compatible cloud-config directives, kept separate from opaque YAML.

---

### commands?

> `optional` **commands?**: readonly (readonly `string`[])[]

Defined in: [src/resources/cloud-init/types.ts:69](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/cloud-init/types.ts#L69)

Ordered literal guest commands; generated runner stops at the first nonzero exit.

---

### metaData?

> `optional` **metaData?**: `string`

Defined in: [src/resources/cloud-init/types.ts:79](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/cloud-init/types.ts#L79)

Custom provider-specific metadata.

---

### native

> **native**: [`NativeCloudInitConfig`](NativeCloudInitConfig.md)

Defined in: [src/resources/cloud-init/types.ts:73](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/cloud-init/types.ts#L73)

Native settings remain separate from custom payload bytes.

---

### networkData?

> `optional` **networkData?**: `string`

Defined in: [src/resources/cloud-init/types.ts:77](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/cloud-init/types.ts#L77)

Custom network-data, replacing generated addressing.

---

### userData?

> `optional` **userData?**: `string`

Defined in: [src/resources/cloud-init/types.ts:75](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/cloud-init/types.ts#L75)

Custom user-data, replacing automatically generated user-data.

---

### vendorData?

> `optional` **vendorData?**: `string`

Defined in: [src/resources/cloud-init/types.ts:81](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/cloud-init/types.ts#L81)

Custom vendor-data; support varies by datasource/guest.
