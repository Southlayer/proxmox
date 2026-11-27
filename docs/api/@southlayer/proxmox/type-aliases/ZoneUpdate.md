# Type Alias: ZoneUpdate

> **ZoneUpdate** = `Partial`\<[`ZoneConfiguration`](ZoneConfiguration.md)\> & `object`

Defined in: [src/resources/sdn/zone-types.ts:70](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/zone-types.ts#L70)

Native updates retain their zone type explicitly to validate compatible fields.

## Type Declaration

### type

> **type**: [`ZoneConfiguration`](ZoneConfiguration.md)\[`"type"`\]

Existing native zone type, used for validation only.
