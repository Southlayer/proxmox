# Interface: ScriptOptions

Defined in: [src/resources/cloud-init/scripts.ts:7](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/cloud-init/scripts.ts#L7)

Guest-only script environment; values are passed as literal argv, never host shell interpolation.

## Properties

### env?

> `optional` **env?**: `Readonly`\<`Record`\<`string`, `string`\>\>

Defined in: [src/resources/cloud-init/scripts.ts:9](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/cloud-init/scripts.ts#L9)

Explicit string values passed through env in the guest. Never automatically logged.
