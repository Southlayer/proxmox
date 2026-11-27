# Interface: FirewallOptionsInfo

Defined in: [src/resources/firewall/types.ts:121](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/firewall/types.ts#L121)

Native options response; absent settings do not acquire SDK defaults.

## Properties

### digest?

> `optional` **digest?**: `string`

Defined in: [src/resources/firewall/types.ts:135](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/firewall/types.ts#L135)

Native digest when reported.

---

### enabled?

> `optional` **enabled?**: `boolean`

Defined in: [src/resources/firewall/types.ts:123](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/firewall/types.ts#L123)

Native activation flag when reported; no effective policy is inferred.

---

### ipFilter?

> `optional` **ipFilter?**: `boolean`

Defined in: [src/resources/firewall/types.ts:133](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/firewall/types.ts#L133)

Guest IP filtering flag when reported.

---

### macFilter?

> `optional` **macFilter?**: `boolean`

Defined in: [src/resources/firewall/types.ts:131](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/firewall/types.ts#L131)

Guest MAC filtering flag when reported.

---

### policyForward?

> `optional` **policyForward?**: `string`

Defined in: [src/resources/firewall/types.ts:129](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/firewall/types.ts#L129)

Explicit native forwarding policy, if configured.

---

### policyIn?

> `optional` **policyIn?**: `string`

Defined in: [src/resources/firewall/types.ts:125](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/firewall/types.ts#L125)

Explicit native inbound policy, if configured.

---

### policyOut?

> `optional` **policyOut?**: `string`

Defined in: [src/resources/firewall/types.ts:127](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/firewall/types.ts#L127)

Explicit native outbound policy, if configured.

---

### raw

> **raw**: `Readonly`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/firewall/types.ts:137](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/firewall/types.ts#L137)

All native fields, including version/backend-specific settings.
