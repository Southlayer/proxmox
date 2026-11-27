# Interface: CephPGState

Defined in: [src/resources/ceph/types.ts:49](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/types.ts#L49)

One native PG state combination, such as active+clean.

## Properties

### count

> **count**: `number`

Defined in: [src/resources/ceph/types.ts:51](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/types.ts#L51)

Source-reported PG count.

---

### raw

> **raw**: `Readonly`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/ceph/types.ts:52](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/types.ts#L52)

Complete native state entry.

---

### state

> **state**: `string`

Defined in: [src/resources/ceph/types.ts:50](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/types.ts#L50)

Native state name; combined states remain combined.
