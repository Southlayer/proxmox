# Interface: FirewallMacro

Defined in: [src/resources/firewall/firewall.ts:19](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/firewall/firewall.ts#L19)

Native predefined firewall macro metadata.

## Properties

### description?

> `optional` **description?**: `string`

Defined in: [src/resources/firewall/firewall.ts:23](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/firewall/firewall.ts#L23)

Native description, when reported.

---

### name

> **name**: `string`

Defined in: [src/resources/firewall/firewall.ts:21](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/firewall/firewall.ts#L21)

Native macro name, selected explicitly in rule configurations.

---

### raw

> **raw**: `Readonly`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/firewall/firewall.ts:25](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/firewall/firewall.ts#L25)

Complete native fields.
