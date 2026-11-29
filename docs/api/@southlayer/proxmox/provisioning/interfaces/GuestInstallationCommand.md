# Interface: GuestInstallationCommand

Defined in: [src/resources/provisioning/recipes.ts:8](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/recipes.ts#L8)

Application-supplied explicit guest command; never interpreted or downloaded by the host SDK.

## Properties

### args?

> `optional` **args?**: readonly `string`[]

Defined in: [src/resources/provisioning/recipes.ts:11](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/recipes.ts#L11)

Literal argv, without SDK shell interpolation.

***

### executable

> **executable**: `string`

Defined in: [src/resources/provisioning/recipes.ts:10](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/recipes.ts#L10)

Literal guest executable path/name.

***

### id

> **id**: `string`

Defined in: [src/resources/provisioning/recipes.ts:9](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/recipes.ts#L9)

Unique installation stage ID.

***

### timeoutMs?

> `optional` **timeoutMs?**: `number`

Defined in: [src/resources/provisioning/recipes.ts:12](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/recipes.ts#L12)

Overall guest exec deadline milliseconds, including submission.
