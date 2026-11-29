# Class: ConfigurationPlan

Defined in: [src/resources/declarative/index.ts:29](https://github.com/Southlayer/proxmox/blob/main/src/resources/declarative/index.ts#L29)

Immutable application-held plan. Read sensitive values only through explicit changes().

## Properties

### digest

> `readonly` **digest**: `string`

Defined in: [src/resources/declarative/index.ts:39](https://github.com/Southlayer/proxmox/blob/main/src/resources/declarative/index.ts#L39)

Native concurrency digest.

***

### identity

> `readonly` **identity**: `string`

Defined in: [src/resources/declarative/index.ts:38](https://github.com/Southlayer/proxmox/blob/main/src/resources/declarative/index.ts#L38)

Qualified resource path within one client.

***

### remove

> `readonly` **remove**: readonly `string`[]

Defined in: [src/resources/declarative/index.ts:34](https://github.com/Southlayer/proxmox/blob/main/src/resources/declarative/index.ts#L34)

Defensive explicit removal list.

***

### timestamp

> `readonly` **timestamp**: `number`

Defined in: [src/resources/declarative/index.ts:40](https://github.com/Southlayer/proxmox/blob/main/src/resources/declarative/index.ts#L40)

Planning Unix milliseconds.

## Methods

### changes()

> **changes**(): [`ConfigurationChange`](../interfaces/ConfigurationChange.md)[]

Defined in: [src/resources/declarative/index.ts:73](https://github.com/Southlayer/proxmox/blob/main/src/resources/declarative/index.ts#L73)

Returns managed-field drift evidence; caller controls sensitive output handling.

#### Returns

[`ConfigurationChange`](../interfaces/ConfigurationChange.md)[]

***

### configuration()

> **configuration**(): [`NativeConfiguration`](../type-aliases/NativeConfiguration.md)

Defined in: [src/resources/declarative/index.ts:69](https://github.com/Southlayer/proxmox/blob/main/src/resources/declarative/index.ts#L69)

Returns a defensive sensitive request snapshot for explicit execution.

#### Returns

[`NativeConfiguration`](../type-aliases/NativeConfiguration.md)

***

### toJSON()

> **toJSON**(): `object`

Defined in: [src/resources/declarative/index.ts:77](https://github.com/Southlayer/proxmox/blob/main/src/resources/declarative/index.ts#L77)

Automatic JSON excludes configuration values and secrets.

#### Returns

`object`

##### changes

> **changes**: `number`

##### identity

> **identity**: `string`

##### timestamp

> **timestamp**: `number`

***

### wasSubmitted()

> **wasSubmitted**(): `boolean`

Defined in: [src/resources/declarative/index.ts:58](https://github.com/Southlayer/proxmox/blob/main/src/resources/declarative/index.ts#L58)

Reports whether this exact plan has been claimed for one native submission.

#### Returns

`boolean`
