# Type Alias: CloudConfigValue

> **CloudConfigValue** = `string` \| `number` \| `boolean` \| `null` \| readonly `CloudConfigValue`[] \| \{\[`key`: `string`\]: `CloudConfigValue`; \}

Defined in: [src/resources/cloud-init/data.ts:10](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/cloud-init/data.ts#L10)

JSON-compatible cloud-config data; JSON serialization is a supported YAML subset, not a YAML parser.
