# Type Alias: FleetObservation\<T\>

> **FleetObservation**\<`T`\> = `object` & (\{ `available`: `true`; `value`: `T`; \} \| \{ `available`: `false`; `code`: `string`; \})

Defined in: [src/resources/fleet/types.ts:26](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/types.ts#L26)

One cluster-qualified result without credential-bearing error objects.

## Type Parameters

### T

`T`

## Type Declaration

### cluster

> **cluster**: `string`

Stable cluster ID.

### timestamp

> **timestamp**: `number`

Observation wall-clock milliseconds.
