# Interface: NodeTime

Defined in: src/resources/nodes/system.ts:23

Native host time observation, not a system-clock mutation interface.

## Properties

### localtime

> **localtime**: `number`

Defined in: src/resources/nodes/system.ts:26

Native localtime wall representation in seconds; not an independent UTC instant.

***

### time

> **time**: `number`

Defined in: src/resources/nodes/system.ts:25

Unix seconds UTC.

***

### timezone

> **timezone**: `string`

Defined in: src/resources/nodes/system.ts:24

IANA timezone reported by PVE.
