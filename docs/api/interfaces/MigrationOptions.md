# Interface: MigrationOptions

Defined in: [src/resources/qemu/types.ts:164](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/types.ts#L164)

Explicit cluster migration; saved source handles remain unchanged after completion.

## Extends

- `NativeOptions`

## Properties

### bwlimit?

> `optional` **bwlimit?**: `number`

Defined in: [src/resources/qemu/types.ts:174](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/types.ts#L174)

Bandwidth limit in KiB/s.

---

### online?

> `optional` **online?**: `boolean`

Defined in: [src/resources/qemu/types.ts:168](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/types.ts#L168)

Allow live migration of running guests.

---

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [src/resources/qemu/requests.ts:25](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/requests.ts#L25)

Local cancellation only; does not undo a submitted write.

#### Inherited from

`NativeOptions.signal`

---

### target

> **target**: `string`

Defined in: [src/resources/qemu/types.ts:166](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/types.ts#L166)

Destination cluster node.

---

### targetstorage?

> `optional` **targetstorage?**: `string`

Defined in: [src/resources/qemu/types.ts:172](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/types.ts#L172)

Native target storage or storage mapping string.

---

### with-local-disks?

> `optional` **with-local-disks?**: `boolean`

Defined in: [src/resources/qemu/types.ts:170](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/types.ts#L170)

Include local disks in live migration.
