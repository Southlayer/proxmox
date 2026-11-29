# Interface: MatcherSettings

Defined in: [src/resources/notifications/types.ts:37](https://github.com/Southlayer/proxmox/blob/main/src/resources/notifications/types.ts#L37)

Native matcher fields, including version-dependent expression matching.

## Extends

- [`NotificationSettings`](NotificationSettings.md)

## Properties

### comment?

> `optional` **comment?**: `string`

Defined in: [src/resources/notifications/types.ts:3](https://github.com/Southlayer/proxmox/blob/main/src/resources/notifications/types.ts#L3)

Operator comment; do not put credentials here.

#### Inherited from

[`NotificationSettings`](NotificationSettings.md).[`comment`](NotificationSettings.md#comment)

***

### disable?

> `optional` **disable?**: `boolean`

Defined in: [src/resources/notifications/types.ts:4](https://github.com/Southlayer/proxmox/blob/main/src/resources/notifications/types.ts#L4)

Explicitly disable this endpoint or matcher.

#### Inherited from

[`NotificationSettings`](NotificationSettings.md).[`disable`](NotificationSettings.md#disable)

***

### expression?

> `optional` **expression?**: `string`

Defined in: [src/resources/notifications/types.ts:38](https://github.com/Southlayer/proxmox/blob/main/src/resources/notifications/types.ts#L38)

Native JSON expression; mutually exclusive with legacy match fields.

***

### invert-match?

> `optional` **invert-match?**: `boolean`

Defined in: [src/resources/notifications/types.ts:44](https://github.com/Southlayer/proxmox/blob/main/src/resources/notifications/types.ts#L44)

Invert legacy matching.

***

### match-calendar?

> `optional` **match-calendar?**: readonly `string`[]

Defined in: [src/resources/notifications/types.ts:41](https://github.com/Southlayer/proxmox/blob/main/src/resources/notifications/types.ts#L41)

Native calendar constraints.

***

### match-field?

> `optional` **match-field?**: readonly `string`[]

Defined in: [src/resources/notifications/types.ts:39](https://github.com/Southlayer/proxmox/blob/main/src/resources/notifications/types.ts#L39)

Native exact/regex field expressions.

***

### match-severity?

> `optional` **match-severity?**: readonly `string`[]

Defined in: [src/resources/notifications/types.ts:40](https://github.com/Southlayer/proxmox/blob/main/src/resources/notifications/types.ts#L40)

Native severities; native validation remains authoritative.

***

### mode?

> `optional` **mode?**: `"all"` \| `"any"`

Defined in: [src/resources/notifications/types.ts:43](https://github.com/Southlayer/proxmox/blob/main/src/resources/notifications/types.ts#L43)

Combine legacy matches.

***

### target?

> `optional` **target?**: readonly `string`[]

Defined in: [src/resources/notifications/types.ts:42](https://github.com/Southlayer/proxmox/blob/main/src/resources/notifications/types.ts#L42)

Target endpoint names.
