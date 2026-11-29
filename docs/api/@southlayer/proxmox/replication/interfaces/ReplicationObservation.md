# Interface: ReplicationObservation

Defined in: [src/resources/replication/index.ts:24](https://github.com/Southlayer/proxmox/blob/main/src/resources/replication/index.ts#L24)

Native synchronization evidence; zero timestamps explicitly mean no run/due date.

## Properties

### consecutiveFailures?

> `optional` **consecutiveFailures?**: `number`

Defined in: [src/resources/replication/index.ts:34](https://github.com/Southlayer/proxmox/blob/main/src/resources/replication/index.ts#L34)

Consecutive failed runs, not total lifetime failures.

***

### durationSeconds?

> `optional` **durationSeconds?**: `number`

Defined in: [src/resources/replication/index.ts:36](https://github.com/Southlayer/proxmox/blob/main/src/resources/replication/index.ts#L36)

Last run duration in seconds.

***

### error?

> `optional` **error?**: `string`

Defined in: [src/resources/replication/index.ts:39](https://github.com/Southlayer/proxmox/blob/main/src/resources/replication/index.ts#L39)

Native last-failure message, sensitive caller-owned data.

***

### id

> **id**: `string`

Defined in: [src/resources/replication/index.ts:25](https://github.com/Southlayer/proxmox/blob/main/src/resources/replication/index.ts#L25)

Stable native job identity.

***

### lastAttemptStart?

> `optional` **lastAttemptStart?**: `number`

Defined in: [src/resources/replication/index.ts:30](https://github.com/Southlayer/proxmox/blob/main/src/resources/replication/index.ts#L30)

Last attempted run start, Unix seconds; zero means none.

***

### lastSuccessfulStart?

> `optional` **lastSuccessfulStart?**: `number`

Defined in: [src/resources/replication/index.ts:28](https://github.com/Southlayer/proxmox/blob/main/src/resources/replication/index.ts#L28)

Last successful run start, Unix seconds; zero means none.

***

### nextScheduledStart?

> `optional` **nextScheduledStart?**: `number`

Defined in: [src/resources/replication/index.ts:32](https://github.com/Southlayer/proxmox/blob/main/src/resources/replication/index.ts#L32)

Next scheduled start, Unix seconds; zero means none due.

***

### node

> **node**: `string`

Defined in: [src/resources/replication/index.ts:26](https://github.com/Southlayer/proxmox/blob/main/src/resources/replication/index.ts#L26)

Node serving this observation.

***

### pid?

> `optional` **pid?**: `number`

Defined in: [src/resources/replication/index.ts:37](https://github.com/Southlayer/proxmox/blob/main/src/resources/replication/index.ts#L37)

Native current process ID when provided; not a UPID task reference.

***

### raw

> **raw**: `Readonly`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/replication/index.ts:41](https://github.com/Southlayer/proxmox/blob/main/src/resources/replication/index.ts#L41)

Original evidence, including native source/target and future fields.

***

### timestamp

> **timestamp**: `number`

Defined in: [src/resources/replication/index.ts:27](https://github.com/Southlayer/proxmox/blob/main/src/resources/replication/index.ts#L27)

Local Unix milliseconds.
