# Interface: SDNWriteOptions

Defined in: [src/resources/sdn/requests.ts:25](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/sdn/requests.ts#L25)

Optional optimistic concurrency and explicit native property removal.

## Extends

- [`SDNMutationOptions`](SDNMutationOptions.md)

## Properties

### delete?

> `optional` **delete?**: `string`

Defined in: [src/resources/sdn/requests.ts:29](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/sdn/requests.ts#L29)

Native property names to remove; cannot overlap supplied properties.

---

### digest?

> `optional` **digest?**: `string`

Defined in: [src/resources/sdn/requests.ts:27](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/sdn/requests.ts#L27)

Native section digest; reads and writes are not an isolated transaction.

---

### lockToken?

> `optional` **lockToken?**: `string`

Defined in: [src/resources/sdn/locking.ts:10](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/sdn/locking.ts#L10)

Opaque native SDN concurrency token. Keep it out of application logs.

#### Inherited from

[`SDNMutationOptions`](SDNMutationOptions.md).[`lockToken`](SDNMutationOptions.md#locktoken)

---

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [src/shared/data.ts:7](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/shared/data.ts#L7)

Cancels local I/O without cancelling remote operations.

#### Inherited from

[`SDNMutationOptions`](SDNMutationOptions.md).[`signal`](SDNMutationOptions.md#signal)
