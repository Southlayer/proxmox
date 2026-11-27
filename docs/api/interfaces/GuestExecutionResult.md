# Interface: GuestExecutionResult

Defined in: [src/resources/guest-agent/execution.ts:15](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/execution.ts#L15)

Terminal exec result with the acknowledged PID for explicit retention release or later inspection.

## Extends

- [`GuestProcessStatus`](GuestProcessStatus.md)

## Properties

### exitCode?

> `optional` **exitCode?**: `number`

Defined in: [src/resources/guest-agent/process-contract.ts:15](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/process-contract.ts#L15)

Native exit code when normally terminated.

#### Inherited from

[`GuestProcessStatus`](GuestProcessStatus.md).[`exitCode`](GuestProcessStatus.md#exitcode)

---

### exited

> **exited**: `boolean`

Defined in: [src/resources/guest-agent/process-contract.ts:13](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/process-contract.ts#L13)

Whether the agent reports that execution ended.

#### Inherited from

[`GuestProcessStatus`](GuestProcessStatus.md).[`exited`](GuestProcessStatus.md#exited)

---

### pid

> **pid**: `number`

Defined in: [src/resources/guest-agent/execution.ts:17](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/execution.ts#L17)

Acknowledged native guest PID; raw remains the exact exec-status response.

---

### raw

> **raw**: `Readonly`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/guest-agent/process-contract.ts:27](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/process-contract.ts#L27)

Sensitive native response, never logged by the SDK.

#### Inherited from

[`GuestProcessStatus`](GuestProcessStatus.md).[`raw`](GuestProcessStatus.md#raw)

---

### signal?

> `optional` **signal?**: `number`

Defined in: [src/resources/guest-agent/process-contract.ts:17](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/process-contract.ts#L17)

Native signal or Windows exception code, when provided.

#### Inherited from

[`GuestProcessStatus`](GuestProcessStatus.md).[`signal`](GuestProcessStatus.md#signal)

---

### stderr?

> `optional` **stderr?**: `string`

Defined in: [src/resources/guest-agent/process-contract.ts:21](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/process-contract.ts#L21)

Plain text already decoded by Proxmox.

#### Inherited from

[`GuestProcessStatus`](GuestProcessStatus.md).[`stderr`](GuestProcessStatus.md#stderr)

---

### stderrTruncated?

> `optional` **stderrTruncated?**: `boolean`

Defined in: [src/resources/guest-agent/process-contract.ts:25](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/process-contract.ts#L25)

Native error capture truncation, if reported.

#### Inherited from

[`GuestProcessStatus`](GuestProcessStatus.md).[`stderrTruncated`](GuestProcessStatus.md#stderrtruncated)

---

### stdout?

> `optional` **stdout?**: `string`

Defined in: [src/resources/guest-agent/process-contract.ts:19](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/process-contract.ts#L19)

Plain text already decoded by Proxmox; never Base64-decoded again.

#### Inherited from

[`GuestProcessStatus`](GuestProcessStatus.md).[`stdout`](GuestProcessStatus.md#stdout)

---

### stdoutTruncated?

> `optional` **stdoutTruncated?**: `boolean`

Defined in: [src/resources/guest-agent/process-contract.ts:23](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/process-contract.ts#L23)

Native output capture truncation, if reported.

#### Inherited from

[`GuestProcessStatus`](GuestProcessStatus.md).[`stdoutTruncated`](GuestProcessStatus.md#stdouttruncated)
