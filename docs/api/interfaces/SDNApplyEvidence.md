# Interface: SDNApplyEvidence

Defined in: [src/resources/sdn/apply-evidence.ts:51](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/sdn/apply-evidence.ts#L51)

Parent and current node evidence, deliberately not a cluster deployment success assertion.

## Properties

### attemptedNodes

> **attemptedNodes**: readonly `string`[]

Defined in: [src/resources/sdn/apply-evidence.ts:57](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/sdn/apply-evidence.ts#L57)

Nodes with exact native reload-attempt log evidence.

---

### attemptsComplete

> **attemptsComplete**: `boolean`

Defined in: [src/resources/sdn/apply-evidence.ts:59](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/sdn/apply-evidence.ts#L59)

True only for complete bounded terminal parent logs.

---

### nodes

> **nodes**: readonly [`SDNNodeApplyEvidence`](SDNNodeApplyEvidence.md)[]

Defined in: [src/resources/sdn/apply-evidence.ts:61](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/sdn/apply-evidence.ts#L61)

Current, non-atomic per-node observations.

---

### parent?

> `optional` **parent?**: [`TaskStatus`](TaskStatus.md)

Defined in: [src/resources/sdn/apply-evidence.ts:53](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/sdn/apply-evidence.ts#L53)

Native parent status; its success alone says nothing about child reload outcomes.

---

### parentErrorCode?

> `optional` **parentErrorCode?**: [`ErrorCode`](../type-aliases/ErrorCode.md)

Defined in: [src/resources/sdn/apply-evidence.ts:55](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/sdn/apply-evidence.ts#L55)

Parent status/log failure, without remote text.

---

### partial

> **partial**: `boolean`

Defined in: [src/resources/sdn/apply-evidence.ts:63](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/sdn/apply-evidence.ts#L63)

Mix of currently available and non-available node observations; not historical worker correlation.
