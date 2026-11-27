# Interface: ScriptOptions

Defined in: [src/resources/cloud-init/scripts.ts:7](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/cloud-init/scripts.ts#L7)

Guest-only script environment; values are passed as literal argv, never host shell interpolation.

## Properties

### env?

> `optional` **env?**: `Readonly`\<`Record`\<`string`, `string`\>\>

Defined in: [src/resources/cloud-init/scripts.ts:9](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/cloud-init/scripts.ts#L9)

Explicit string values passed through env in the guest. Never automatically logged.
