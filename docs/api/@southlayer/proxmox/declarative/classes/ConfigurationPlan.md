# Class: ConfigurationPlan

Defined in: [src/resources/declarative/index.ts:24](https://github.com/Southlayer/proxmox/blob/main/src/resources/declarative/index.ts#L24)

Immutable application-held plan. Read sensitive values only through explicit changes().

## Properties

### digest

> `readonly` **digest**: `string`

Defined in: [src/resources/declarative/index.ts:34](https://github.com/Southlayer/proxmox/blob/main/src/resources/declarative/index.ts#L34)

Native concurrency digest.

***

### identity

> `readonly` **identity**: `string`

Defined in: [src/resources/declarative/index.ts:33](https://github.com/Southlayer/proxmox/blob/main/src/resources/declarative/index.ts#L33)

Qualified resource path within one client.

***

### remove

> `readonly` **remove**: readonly `string`[]

Defined in: [src/resources/declarative/index.ts:29](https://github.com/Southlayer/proxmox/blob/main/src/resources/declarative/index.ts#L29)

Defensive explicit removal list.

***

### timestamp

> `readonly` **timestamp**: `number`

Defined in: [src/resources/declarative/index.ts:35](https://github.com/Southlayer/proxmox/blob/main/src/resources/declarative/index.ts#L35)

Planning Unix milliseconds.

## Methods

### changes()

> **changes**(): [`ConfigurationChange`](../interfaces/ConfigurationChange.md)[]

Defined in: [src/resources/declarative/index.ts:64](https://github.com/Southlayer/proxmox/blob/main/src/resources/declarative/index.ts#L64)

Returns managed-field drift evidence; caller controls sensitive output handling.

#### Returns

[`ConfigurationChange`](../interfaces/ConfigurationChange.md)[]

***

### configuration()

> **configuration**(): [`NativeConfiguration`](../type-aliases/NativeConfiguration.md)

Defined in: [src/resources/declarative/index.ts:60](https://github.com/Southlayer/proxmox/blob/main/src/resources/declarative/index.ts#L60)

Returns a defensive sensitive request snapshot for explicit execution.

#### Returns

[`NativeConfiguration`](../type-aliases/NativeConfiguration.md)

***

### toJSON()

> **toJSON**(): `object`

Defined in: [src/resources/declarative/index.ts:68](https://github.com/Southlayer/proxmox/blob/main/src/resources/declarative/index.ts#L68)

Automatic JSON excludes configuration values and secrets.

#### Returns

`object`

##### changes

> **changes**: `number`

##### identity

> **identity**: `string`

##### timestamp

> **timestamp**: `number`
