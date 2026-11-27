# Interface: FirewallAliasInfo

Defined in: [src/resources/firewall/aliases.ts:19](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/firewall/aliases.ts#L19)

Native reusable network alias; identities and shared references remain native.

## Properties

### cidr

> **cidr**: `string`

Defined in: [src/resources/firewall/aliases.ts:23](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/firewall/aliases.ts#L23)

Native IP or network CIDR.

---

### comment?

> `optional` **comment?**: `string`

Defined in: [src/resources/firewall/aliases.ts:25](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/firewall/aliases.ts#L25)

Administrative comment, if reported.

---

### digest?

> `optional` **digest?**: `string`

Defined in: [src/resources/firewall/aliases.ts:27](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/firewall/aliases.ts#L27)

Native list digest, if included.

---

### name

> **name**: `string`

Defined in: [src/resources/firewall/aliases.ts:21](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/firewall/aliases.ts#L21)

Alias name, normalized by native configuration where appropriate.

---

### raw

> **raw**: `Readonly`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/firewall/aliases.ts:29](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/firewall/aliases.ts#L29)

Complete native fields.
