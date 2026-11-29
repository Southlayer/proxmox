# Interface: FleetRegistration

Defined in: [src/resources/fleet/types.ts:3](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/types.ts#L3)

Optional application metadata and immutable administrative restrictions.

## Properties

### labels?

> `optional` **labels?**: `Readonly`\<`Record`\<`string`, `string`\>\>

Defined in: [src/resources/fleet/types.ts:6](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/types.ts#L6)

Application labels; never native authorization.

***

### location?

> `optional` **location?**: `string`

Defined in: [src/resources/fleet/types.ts:5](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/types.ts#L5)

Free-form application location.

***

### owned?

> `optional` **owned?**: `boolean`

Defined in: [src/resources/fleet/types.ts:9](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/types.ts#L9)

Transfer client shutdown responsibility explicitly; default false.

***

### placement?

> `optional` **placement?**: `object`

Defined in: [src/resources/fleet/types.ts:10](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/types.ts#L10)

Placement restrictions do not restrict ordinary administration.

#### allowedNodes?

> `optional` **allowedNodes?**: readonly `string`[]

Candidate node allowlist.

#### enabled?

> `optional` **enabled?**: `boolean`

Exclude this cluster from planning.

#### excludeNodes?

> `optional` **excludeNodes?**: readonly `string`[]

Candidate node denylist.

***

### region?

> `optional` **region?**: `string`

Defined in: [src/resources/fleet/types.ts:4](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/types.ts#L4)

Free-form application region.
