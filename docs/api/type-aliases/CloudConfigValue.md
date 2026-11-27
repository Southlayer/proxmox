# Type Alias: CloudConfigValue

> **CloudConfigValue** = `string` \| `number` \| `boolean` \| `null` \| readonly `CloudConfigValue`[] \| \{\[`key`: `string`\]: `CloudConfigValue`; \}

Defined in: [src/resources/cloud-init/data.ts:10](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/cloud-init/data.ts#L10)

JSON-compatible cloud-config data; JSON serialization is a supported YAML subset, not a YAML parser.
