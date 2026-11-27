# Interface: TaskProgressContext

Defined in: [src/tasks/monitor-types.ts:44](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/tasks/monitor-types.ts#L44)

Inputs to a pure, operation-specific parser; never an unbounded full log.

## Properties

### logs

> **logs**: readonly `Readonly`\<[`TaskLogLine`](TaskLogLine.md)\>[]

Defined in: [src/tasks/monitor-types.ts:50](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/tasks/monitor-types.ts#L50)

One bounded log page; parsers must not assume it contains the entire operation.

---

### reference

> **reference**: `Readonly`\<[`TaskReference`](TaskReference.md)\>

Defined in: [src/tasks/monitor-types.ts:46](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/tasks/monitor-types.ts#L46)

Stable task identity.

---

### status

> **status**: `Readonly`\<[`TaskStatus`](TaskStatus.md)\>

Defined in: [src/tasks/monitor-types.ts:48](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/tasks/monitor-types.ts#L48)

Current reliable native status.
