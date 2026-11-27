# Type Alias: IPAMSettings

> **IPAMSettings** = \{ `type`: `"pve"`; \} \| \{ `fingerprint?`: `string`; `token`: `string`; `type`: `"netbox"`; `url`: `string`; \} \| \{ `fingerprint?`: `string`; `section`: `number`; `token`: `string`; `type`: `"phpipam"`; `url`: `string`; \}

Defined in: [src/resources/sdn/ipam.ts:24](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/sdn/ipam.ts#L24)

Native backend configuration; credentials are sensitive and never logged.

## Union Members

### Type Literal

\{ `type`: `"pve"`; \}

#### type

> **type**: `"pve"`

Built-in PVE IPAM.

---

### Type Literal

\{ `fingerprint?`: `string`; `token`: `string`; `type`: `"netbox"`; `url`: `string`; \}

#### fingerprint?

> `optional` **fingerprint?**: `string`

Optional certificate fingerprint.

#### token

> **token**: `string`

Sensitive backend token.

#### type

> **type**: `"netbox"`

Native NetBox backend.

#### url

> **url**: `string`

Trusted backend URL used by PVE, not fetched by the SDK.

---

### Type Literal

\{ `fingerprint?`: `string`; `section`: `number`; `token`: `string`; `type`: `"phpipam"`; `url`: `string`; \}

#### fingerprint?

> `optional` **fingerprint?**: `string`

Optional certificate fingerprint.

#### section

> **section**: `number`

Native section identifier.

#### token

> **token**: `string`

Sensitive backend token.

#### type

> **type**: `"phpipam"`

Native phpIPAM backend.

#### url

> **url**: `string`

Trusted backend URL.
