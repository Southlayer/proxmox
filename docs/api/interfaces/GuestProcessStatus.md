# Interface: GuestProcessStatus

Defined in: [src/resources/guest-agent/process-contract.ts:11](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/process-contract.ts#L11)

One direct exec-status response; absent fields are never synthesized.

## Extended by

- [`GuestExecutionResult`](GuestExecutionResult.md)

## Properties

### exitCode?

> `optional` **exitCode?**: `number`

Defined in: [src/resources/guest-agent/process-contract.ts:15](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/process-contract.ts#L15)

Native exit code when normally terminated.

---

### exited

> **exited**: `boolean`

Defined in: [src/resources/guest-agent/process-contract.ts:13](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/process-contract.ts#L13)

Whether the agent reports that execution ended.

---

### raw

> **raw**: `Readonly`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/guest-agent/process-contract.ts:27](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/process-contract.ts#L27)

Sensitive native response, never logged by the SDK.

---

### signal?

> `optional` **signal?**: `number`

Defined in: [src/resources/guest-agent/process-contract.ts:17](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/process-contract.ts#L17)

Native signal or Windows exception code, when provided.

---

### stderr?

> `optional` **stderr?**: `string`

Defined in: [src/resources/guest-agent/process-contract.ts:21](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/process-contract.ts#L21)

Plain text already decoded by Proxmox.

---

### stderrTruncated?

> `optional` **stderrTruncated?**: `boolean`

Defined in: [src/resources/guest-agent/process-contract.ts:25](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/process-contract.ts#L25)

Native error capture truncation, if reported.

---

### stdout?

> `optional` **stdout?**: `string`

Defined in: [src/resources/guest-agent/process-contract.ts:19](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/process-contract.ts#L19)

Plain text already decoded by Proxmox; never Base64-decoded again.

---

### stdoutTruncated?

> `optional` **stdoutTruncated?**: `boolean`

Defined in: [src/resources/guest-agent/process-contract.ts:23](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/process-contract.ts#L23)

Native output capture truncation, if reported.
