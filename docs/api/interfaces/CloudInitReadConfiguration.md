# Interface: CloudInitReadConfiguration

Defined in: [src/resources/cloud-init/types.ts:84](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/cloud-init/types.ts#L84)

Native read result preserves unnormalized native values and masked password semantics.

## Properties

### digest?

> `optional` **digest?**: `string`

Defined in: [src/resources/cloud-init/types.ts:88](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/cloud-init/types.ts#L88)

VM configuration digest when available.

---

### raw

> **raw**: `Readonly`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/cloud-init/types.ts:86](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/cloud-init/types.ts#L86)

Complete native Cloud-Init fields, including future fields; potentially sensitive.
