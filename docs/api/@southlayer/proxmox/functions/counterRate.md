# Function: counterRate()

> **counterRate**(`previous`, `current`, `seconds`): `number` \| `undefined`

Defined in: [src/resources/metrics/sampling.ts:29](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/sampling.ts#L29)

Returns a nonnegative counter rate only across increasing counters and positive elapsed time.

## Parameters

### previous

`number` \| `undefined`

### current

`number` \| `undefined`

### seconds

`number`

## Returns

`number` \| `undefined`
