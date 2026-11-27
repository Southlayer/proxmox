# Interface: TaskMonitoringOptions

Defined in: [src/tasks/monitor-types.ts:129](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/tasks/monitor-types.ts#L129)

Client-local bounded monitoring capacity; transport concurrency is configured separately.

## Properties

### maxActiveTasks?

> `optional` **maxActiveTasks?**: `number`

Defined in: [src/tasks/monitor-types.ts:131](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/tasks/monitor-types.ts#L131)

Maximum active tasks, default 32; supported range 1–4096.

---

### maxObserversPerTask?

> `optional` **maxObserversPerTask?**: `number`

Defined in: [src/tasks/monitor-types.ts:133](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/tasks/monitor-types.ts#L133)

Maximum observers per task, default 64; supported range 1–1024.
