# Function: diffConfiguration()

> **diffConfiguration**(`observed`, `desired`, `remove?`): [`ConfigurationChange`](../interfaces/ConfigurationChange.md)[]

Defined in: [src/resources/declarative/index.ts:112](https://github.com/Southlayer/proxmox/blob/main/src/resources/declarative/index.ts#L112)

Compares only managed properties and explicit safe removals; never interprets omission as deletion.

## Parameters

### observed

`Readonly`\<`Record`\<`string`, `unknown`\>\>

### desired

[`NativeConfiguration`](../type-aliases/NativeConfiguration.md)

### remove?

readonly `string`[] = `[]`

## Returns

[`ConfigurationChange`](../interfaces/ConfigurationChange.md)[]
