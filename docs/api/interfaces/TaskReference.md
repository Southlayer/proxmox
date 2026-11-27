# Interface: TaskReference

Defined in: [src/tasks/types.ts:23](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/tasks/types.ts#L23)

Stable, credential-free task identity suitable for persistence.

## Properties

### node

> **node**: `string`

Defined in: [src/tasks/types.ts:29](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/tasks/types.ts#L29)

Execution node, verified against the UPID.

---

### upid

> **upid**: `string`

Defined in: [src/tasks/types.ts:27](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/tasks/types.ts#L27)

Native UPID.

---

### version

> **version**: `1`

Defined in: [src/tasks/types.ts:25](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/tasks/types.ts#L25)

Reference format version.
