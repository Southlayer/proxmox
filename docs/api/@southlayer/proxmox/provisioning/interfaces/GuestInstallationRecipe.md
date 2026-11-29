# Interface: GuestInstallationRecipe

Defined in: [src/resources/provisioning/recipes.ts:15](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/recipes.ts#L15)

Application-owned recipe, not an installer catalog.

## Properties

### commands

> **commands**: readonly [`GuestInstallationCommand`](GuestInstallationCommand.md)[]

Defined in: [src/resources/provisioning/recipes.ts:21](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/recipes.ts#L21)

Explicit finite installation commands.

***

### id

> **id**: `string`

Defined in: [src/resources/provisioning/recipes.ts:16](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/recipes.ts#L16)

Stable application recipe identity.

***

### os?

> `optional` **os?**: `object`

Defined in: [src/resources/provisioning/recipes.ts:17](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/recipes.ts#L17)

Required native OS ID, failing closed when unavailable.

#### id

> **id**: `string`

Native OS identifier.

#### versionId?

> `optional` **versionId?**: `string`

Optional exact native version ID.
