# Interface: FirewallRuleInfo

Defined in: [src/resources/firewall/types.ts:69](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/firewall/types.ts#L69)

Normalized rule identity and native evidence, including digests and future fields.

## Properties

### action

> **action**: `string`

Defined in: [src/resources/firewall/types.ts:75](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/firewall/types.ts#L75)

Native action or security group name.

---

### destination?

> `optional` **destination?**: `string`

Defined in: [src/resources/firewall/types.ts:85](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/firewall/types.ts#L85)

Native destination expression, if supplied.

---

### digest?

> `optional` **digest?**: `string`

Defined in: [src/resources/firewall/types.ts:79](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/firewall/types.ts#L79)

Native list digest, when provided.

---

### direction

> **direction**: `string`

Defined in: [src/resources/firewall/types.ts:73](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/firewall/types.ts#L73)

Native rule type.

---

### enabled?

> `optional` **enabled?**: `boolean`

Defined in: [src/resources/firewall/types.ts:77](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/firewall/types.ts#L77)

Native enable flag when reported.

---

### position

> **position**: `number`

Defined in: [src/resources/firewall/types.ts:71](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/firewall/types.ts#L71)

Zero-based position; concurrent inserts/reordering can invalidate it.

---

### protocol?

> `optional` **protocol?**: `string`

Defined in: [src/resources/firewall/types.ts:81](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/firewall/types.ts#L81)

Native protocol, if supplied.

---

### raw

> **raw**: `Readonly`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/firewall/types.ts:87](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/firewall/types.ts#L87)

All native fields, including future matches and validation metadata.

---

### source?

> `optional` **source?**: `string`

Defined in: [src/resources/firewall/types.ts:83](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/firewall/types.ts#L83)

Native source expression, if supplied.
