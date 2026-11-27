# Interface: CephOSDDeleteOptions

Defined in: [src/resources/ceph/osd-types.ts:56](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/osd-types.ts#L56)

Destructive OSD removal, separate from marking out or stopping its daemon.

## Extends

- [`ReadOptions`](ReadOptions.md)

## Properties

### cleanup?

> `optional` **cleanup?**: `boolean`

Defined in: [src/resources/ceph/osd-types.ts:58](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/osd-types.ts#L58)

Explicitly allow native LV/device cleanup; default false preserves underlying LVs for inspection.

---

### destroy

> **destroy**: `true`

Defined in: [src/resources/ceph/osd-types.ts:57](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/osd-types.ts#L57)

Acknowledge irreversible OSD removal and possible data loss.

---

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [src/shared/data.ts:7](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/shared/data.ts#L7)

Cancels local I/O without cancelling remote operations.

#### Inherited from

[`ReadOptions`](ReadOptions.md).[`signal`](ReadOptions.md#signal)
