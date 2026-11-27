# Type Alias: TaskEvent

> **TaskEvent** = \{ `data`: [`TaskStatus`](../interfaces/TaskStatus.md); `type`: `"status"`; \} \| \{ `data`: [`TaskProgress`](../interfaces/TaskProgress.md); `type`: `"progress"`; \} \| \{ `data`: [`TaskLogLine`](../interfaces/TaskLogLine.md); `type`: `"log"`; \} \| \{ `data`: `number`; `type`: `"log-reset"`; \} \| \{ `type`: `"logs-unavailable"`; \} \| \{ `data`: [`TaskStatus`](../interfaces/TaskStatus.md); `type`: `"terminal"`; \}

Defined in: [src/tasks/monitor-types.ts:84](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/tasks/monitor-types.ts#L84)

Bounded watcher event stream; log reset/unavailability are explicit, never silently hidden.

## Union Members

### Type Literal

\{ `data`: [`TaskStatus`](../interfaces/TaskStatus.md); `type`: `"status"`; \}

#### data

> **data**: [`TaskStatus`](../interfaces/TaskStatus.md)

Current task state.

#### type

> **type**: `"status"`

Event discriminator.

***

### Type Literal

\{ `data`: [`TaskProgress`](../interfaces/TaskProgress.md); `type`: `"progress"`; \}

#### data

> **data**: [`TaskProgress`](../interfaces/TaskProgress.md)

Reliable or unknown progress.

#### type

> **type**: `"progress"`

Event discriminator.

***

### Type Literal

\{ `data`: [`TaskLogLine`](../interfaces/TaskLogLine.md); `type`: `"log"`; \}

#### data

> **data**: [`TaskLogLine`](../interfaces/TaskLogLine.md)

Sensitive native line.

#### type

> **type**: `"log"`

Event discriminator.

***

### Type Literal

\{ `data`: `number`; `type`: `"log-reset"`; \}

#### data

> **data**: `number`

New zero-based cursor.

#### type

> **type**: `"log-reset"`

Event discriminator.

***

### Type Literal

\{ `type`: `"logs-unavailable"`; \}

#### type

> **type**: `"logs-unavailable"`

Native log content is currently unavailable.

***

### Type Literal

\{ `data`: [`TaskStatus`](../interfaces/TaskStatus.md); `type`: `"terminal"`; \}

#### data

> **data**: [`TaskStatus`](../interfaces/TaskStatus.md)

Final evidence, including failed/unknown.

#### type

> **type**: `"terminal"`

Event discriminator.
