# Class: CloudInitBuilder

Defined in: [src/resources/cloud-init/builder.ts:32](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/cloud-init/builder.ts#L32)

Pure mutable fluent builder; build/from return defensive snapshots. Native values
and custom documents remain separate. Methods never submit operations or start timers.
Conflicts throw sanitized validation errors; no setter silently merges arbitrary YAML.

## Example

```ts
new CloudInitBuilder()
  .username("debian")
  .sshKey(key)
  .network(0, { ipv4: { mode: "dhcp" } })
  .build();
```

## Constructors

### Constructor

> **new CloudInitBuilder**(): `CloudInitBuilder`

Defined in: [src/resources/cloud-init/builder.ts:35](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/cloud-init/builder.ts#L35)

Creates an empty builder with no inferred account, network, password or upgrade defaults.

#### Returns

`CloudInitBuilder`

## Methods

### build()

> **build**(): [`CloudInitConfiguration`](../interfaces/CloudInitConfiguration.md)

Defined in: [src/resources/cloud-init/builder.ts:249](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/cloud-init/builder.ts#L249)

Returns a bounded defensive snapshot without file/network I/O or implicit snippet deployment.

#### Returns

[`CloudInitConfiguration`](../interfaces/CloudInitConfiguration.md)

---

### cloudConfig()

> **cloudConfig**(`value`): `this`

Defined in: [src/resources/cloud-init/builder.ts:168](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/cloud-init/builder.ts#L168)

Adds JSON-compatible directives with documented list/conflict policies; never parses YAML.

#### Parameters

##### value

[`CloudConfigDocument`](../type-aliases/CloudConfigDocument.md)

#### Returns

`this`

---

### custom()

> **custom**(`value`): `this`

Defined in: [src/resources/cloud-init/builder.ts:115](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/cloud-init/builder.ts#L115)

References existing snippets; never deploys or deletes a remote file.

#### Parameters

##### value

[`SnippetReferences`](../interfaces/SnippetReferences.md)

#### Returns

`this`

---

### dns()

> **dns**(`values`): `this`

Defined in: [src/resources/cloud-init/builder.ts:69](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/cloud-init/builder.ts#L69)

Adds DNS server addresses; duplicate exact addresses are omitted.

#### Parameters

##### values

readonly `string`[]

#### Returns

`this`

---

### extend()

> **extend**(`value`): `this`

Defined in: [src/resources/cloud-init/builder.ts:216](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/cloud-init/builder.ts#L216)

Extends a preset with conflict detection; arrays/fields follow the same policies as setters.
Scalars must agree; no unknown recursive merge or implicit override is performed.

#### Parameters

##### value

[`CloudInitConfiguration`](../interfaces/CloudInitConfiguration.md)

#### Returns

`this`

---

### hostname()

> **hostname**(`value`): `this`

Defined in: [src/resources/cloud-init/builder.ts:145](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/cloud-init/builder.ts#L145)

Sets an explicit guest hostname directive without changing VM metadata.

#### Parameters

##### value

`string`

#### Returns

`this`

---

### loadScript()

> **loadScript**(`path`, `options?`): `this`

Defined in: [src/resources/cloud-init/builder.ts:205](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/cloud-init/builder.ts#L205)

Synchronously reads a trusted regular UTF-8 file up to 256 KiB; do not use in hot server paths.

#### Parameters

##### path

`string`

##### options?

[`ScriptOptions`](../interfaces/ScriptOptions.md) = `{}`

#### Returns

`this`

---

### loadYaml()

> **loadYaml**(`path`): `this`

Defined in: [src/resources/cloud-init/builder.ts:209](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/cloud-init/builder.ts#L209)

Synchronously loads a complete opaque YAML document up to 256 KiB; never parses/concatenates it.

#### Parameters

##### path

`string`

#### Returns

`this`

---

### metaData()

> **metaData**(`value`): `this`

Defined in: [src/resources/cloud-init/builder.ts:160](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/cloud-init/builder.ts#L160)

Sets complete provider-specific metadata; never infers instance IDs.

#### Parameters

##### value

`string`

#### Returns

`this`

---

### network()

> **network**(`index`, `value`): `this`

Defined in: [src/resources/cloud-init/builder.ts:93](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/cloud-init/builder.ts#L93)

Adds one net0–31 addressing definition; incompatible redefinitions are rejected.

#### Parameters

##### index

`number`

##### value

[`CloudInitNetwork`](../interfaces/CloudInitNetwork.md)

#### Returns

`this`

---

### networkData()

> **networkData**(`value`): `this`

Defined in: [src/resources/cloud-init/builder.ts:156](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/cloud-init/builder.ts#L156)

Sets complete opaque network-data; it replaces, rather than merges, generated addressing.

#### Parameters

##### value

`string`

#### Returns

`this`

---

### packages()

> **packages**(`values`): `this`

Defined in: [src/resources/cloud-init/builder.ts:119](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/cloud-init/builder.ts#L119)

Adds package names in deterministic first-seen order; packages are installed only inside the guest.

#### Parameters

##### values

readonly `string`[]

#### Returns

`this`

---

### packageUpdate()

> **packageUpdate**(`value`): `this`

Defined in: [src/resources/cloud-init/builder.ts:134](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/cloud-init/builder.ts#L134)

Requests guest package-index refresh, distinct from upgrading packages.

#### Parameters

##### value

`boolean`

#### Returns

`this`

---

### password()

> **password**(`value`): `this`

Defined in: [src/resources/cloud-init/builder.ts:47](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/cloud-init/builder.ts#L47)

Stores a sensitive native password/hash; incompatible with custom generated/opaque user-data.

#### Parameters

##### value

`string`

#### Returns

`this`

---

### runCommand()

> **runCommand**(`command`, ...`args`): `this`

Defined in: [src/resources/cloud-init/builder.ts:172](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/cloud-init/builder.ts#L172)

Adds a literal executable and argv to the ordered fail-fast guest runner; never evaluates a host shell.

#### Parameters

##### command

`string`

##### args

...`string`[]

#### Returns

`this`

---

### script()

> **script**(`content`, `options?`): `this`

Defined in: [src/resources/cloud-init/builder.ts:191](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/cloud-init/builder.ts#L191)

Adds encoded guest file data and an ordered invocation; never executes locally.

#### Parameters

##### content

`string`

Exact bounded UTF-8 script text with a guest-compatible shebang.

##### options?

[`ScriptOptions`](../interfaces/ScriptOptions.md) = `{}`

Literal guest environment values, kept out of automatic logs/errors.

#### Returns

`this`

This builder; existing snapshots remain independent.

#### Throws

For invalid data, size or conflicting configuration.

---

### searchDomains()

> **searchDomains**(`values`): `this`

Defined in: [src/resources/cloud-init/builder.ts:79](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/cloud-init/builder.ts#L79)

Adds DNS search domains without replacing existing domains.

#### Parameters

##### values

readonly `string`[]

#### Returns

`this`

---

### sshKey()

> **sshKey**(`value`): `this`

Defined in: [src/resources/cloud-init/builder.ts:51](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/cloud-init/builder.ts#L51)

Appends one decoded OpenSSH public key, deduplicating exact lines.

#### Parameters

##### value

`string`

#### Returns

`this`

---

### sshKeys()

> **sshKeys**(`values`): `this`

Defined in: [src/resources/cloud-init/builder.ts:55](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/cloud-init/builder.ts#L55)

Appends multiple decoded public keys without mutating the input list.

#### Parameters

##### values

readonly `string`[]

#### Returns

`this`

---

### timezone()

> **timezone**(`value`): `this`

Defined in: [src/resources/cloud-init/builder.ts:141](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/cloud-init/builder.ts#L141)

Sets a guest timezone directive; guest availability remains server/image-dependent.

#### Parameters

##### value

`string`

#### Returns

`this`

---

### toMime()

> **toMime**(): `string`

Defined in: [src/resources/cloud-init/builder.ts:275](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/cloud-init/builder.ts#L275)

Exports one complete cloud-config MIME part; boundary generation performs no file/network I/O.

#### Returns

`string`

---

### toProxmox()

> **toProxmox**(): `Readonly`\<`Record`\<`string`, `string` \| `number` \| `boolean` \| readonly `string`[]\>\>

Defined in: [src/resources/cloud-init/builder.ts:253](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/cloud-init/builder.ts#L253)

Exports only native parameters; payload deployment must be explicit and separate.

#### Returns

`Readonly`\<`Record`\<`string`, `string` \| `number` \| `boolean` \| readonly `string`[]\>\>

---

### toYaml()

> **toYaml**(): `string`

Defined in: [src/resources/cloud-init/builder.ts:267](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/cloud-init/builder.ts#L267)

Exports generated JSON-compatible YAML or exact opaque YAML; native-only snapshots have no custom user-data.

#### Returns

`string`

---

### type()

> **type**(`value`): `this`

Defined in: [src/resources/cloud-init/builder.ts:107](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/cloud-init/builder.ts#L107)

Selects a verified native datasource image format, not a guest compatibility guarantee.

#### Parameters

##### value

`NonNullable`\<`"nocloud"` \| `"configdrive2"` \| `"opennebula"` \| `undefined`\>

#### Returns

`this`

---

### upgrade()

> **upgrade**(`value`): `this`

Defined in: [src/resources/cloud-init/builder.ts:111](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/cloud-init/builder.ts#L111)

Controls native package upgrades and preserves the explicit value in generated user-data.

#### Parameters

##### value

`boolean`

#### Returns

`this`

---

### username()

> **username**(`value`): `this`

Defined in: [src/resources/cloud-init/builder.ts:43](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/cloud-init/builder.ts#L43)

Sets the desired guest account; repeated conflicting scalar assignments are rejected.

#### Parameters

##### value

`string`

#### Returns

`this`

---

### vendorData()

> **vendorData**(`value`): `this`

Defined in: [src/resources/cloud-init/builder.ts:164](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/cloud-init/builder.ts#L164)

Sets complete vendor-data; guest/datasource support must be verified by the application.

#### Parameters

##### value

`string`

#### Returns

`this`

---

### writeFile()

> **writeFile**(`path`, `options`): `this`

Defined in: [src/resources/cloud-init/builder.ts:181](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/cloud-init/builder.ts#L181)

Creates a guest file with explicit permissions using safely encoded write_files data.

#### Parameters

##### path

`string`

##### options

[`CloudInitFileOptions`](../interfaces/CloudInitFileOptions.md)

#### Returns

`this`

---

### yaml()

> **yaml**(`value`): `this`

Defined in: [src/resources/cloud-init/builder.ts:152](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/cloud-init/builder.ts#L152)

Accepts opaque complete user YAML without parsing/modification. Cannot combine with
generated directives or native identity/upgrade fields; use a reviewed parser externally to merge.

#### Parameters

##### value

`string`

#### Returns

`this`

---

### from()

> `static` **from**(`config`): `CloudInitBuilder`

Defined in: [src/resources/cloud-init/builder.ts:37](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/cloud-init/builder.ts#L37)

Reuses a configuration by copying every nested map/list before mutation.

#### Parameters

##### config

[`CloudInitConfiguration`](../interfaces/CloudInitConfiguration.md)

#### Returns

`CloudInitBuilder`
