# Interface: GuestOSInfo

Defined in: [src/resources/guest-agent/types.ts:21](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/types.ts#L21)

Guest OS fields are optional rather than invented from hypervisor metadata.

## Extends

- [`GuestRecord`](GuestRecord.md)

## Properties

### id?

> `optional` **id?**: `string`

Defined in: [src/resources/guest-agent/types.ts:23](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/types.ts#L23)

OS identifier.

---

### kernelRelease?

> `optional` **kernelRelease?**: `string`

Defined in: [src/resources/guest-agent/types.ts:29](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/types.ts#L29)

Native kernel release.

---

### kernelVersion?

> `optional` **kernelVersion?**: `string`

Defined in: [src/resources/guest-agent/types.ts:35](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/types.ts#L35)

Native kernel version.

---

### machine?

> `optional` **machine?**: `string`

Defined in: [src/resources/guest-agent/types.ts:37](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/types.ts#L37)

Guest machine architecture.

---

### name?

> `optional` **name?**: `string`

Defined in: [src/resources/guest-agent/types.ts:25](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/types.ts#L25)

OS display name.

---

### prettyName?

> `optional` **prettyName?**: `string`

Defined in: [src/resources/guest-agent/types.ts:31](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/types.ts#L31)

Human-readable OS release.

---

### raw

> **raw**: `Readonly`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/guest-agent/types.ts:4](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/types.ts#L4)

Exact native fields; potentially sensitive, never automatically logged.

#### Inherited from

[`GuestRecord`](GuestRecord.md).[`raw`](GuestRecord.md#raw)

---

### variant?

> `optional` **variant?**: `string`

Defined in: [src/resources/guest-agent/types.ts:39](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/types.ts#L39)

OS variant display name.

---

### variantId?

> `optional` **variantId?**: `string`

Defined in: [src/resources/guest-agent/types.ts:41](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/types.ts#L41)

Machine-readable OS variant.

---

### version?

> `optional` **version?**: `string`

Defined in: [src/resources/guest-agent/types.ts:27](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/types.ts#L27)

Native version string.

---

### versionId?

> `optional` **versionId?**: `string`

Defined in: [src/resources/guest-agent/types.ts:33](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/types.ts#L33)

Machine-readable OS version.
