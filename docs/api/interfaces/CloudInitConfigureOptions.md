# Interface: CloudInitConfigureOptions

Defined in: [src/resources/cloud-init/types.ts:91](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/cloud-init/types.ts#L91)

Explicit acknowledgement for user-data replacement; no VM starts or restarts automatically.

## Extends

- [`ConfigUpdateOptions`](ConfigUpdateOptions.md)

## Properties

### allowUserDataReplacement?

> `optional` **allowUserDataReplacement?**: `boolean`

Defined in: [src/resources/cloud-init/types.ts:99](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/cloud-init/types.ts#L99)

Required for custom user-data/references; application accepts replacement of existing generated identity.

---

### digest?

> `optional` **digest?**: `string`

Defined in: [src/resources/qemu/types.ts:138](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/types.ts#L138)

Expected SHA1 config digest; rejects concurrent changes remotely.

#### Inherited from

[`ConfigUpdateOptions`](ConfigUpdateOptions.md).[`digest`](ConfigUpdateOptions.md#digest)

---

### provider?

> `optional` **provider?**: [`SnippetProvider`](SnippetProvider.md)

Defined in: [src/resources/cloud-init/types.ts:95](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/cloud-init/types.ts#L95)

Optional explicit exclusive snippet deployment adapter; no SSH/provider implementation is bundled.

---

### replaceCustom?

> `optional` **replaceCustom?**: readonly (`"network"` \| `"meta"` \| `"user"` \| `"vendor"`)[]

Defined in: [src/resources/cloud-init/types.ts:93](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/cloud-init/types.ts#L93)

Explicitly stop referencing selected custom families and use native generated data; never deletes remote files.

---

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [src/resources/qemu/requests.ts:25](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/requests.ts#L25)

Local cancellation only; does not undo a submitted write.

#### Inherited from

[`ConfigUpdateOptions`](ConfigUpdateOptions.md).[`signal`](ConfigUpdateOptions.md#signal)

---

### storage?

> `optional` **storage?**: `string`

Defined in: [src/resources/cloud-init/types.ts:97](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/cloud-init/types.ts#L97)

Explicit snippets-capable destination storage for new payloads.
