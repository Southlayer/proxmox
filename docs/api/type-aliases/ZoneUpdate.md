# Type Alias: ZoneUpdate

> **ZoneUpdate** = `Partial`\<[`ZoneConfiguration`](ZoneConfiguration.md)\> & `object`

Defined in: [src/resources/sdn/zone-types.ts:70](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/sdn/zone-types.ts#L70)

Native updates retain their zone type explicitly to validate compatible fields.

## Type Declaration

### type

> **type**: [`ZoneConfiguration`](ZoneConfiguration.md)\[`"type"`\]

Existing native zone type, used for validation only.
