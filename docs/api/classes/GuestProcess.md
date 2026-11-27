# Class: GuestProcess

Defined in: [src/resources/guest-agent/process.ts:40](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/guest-agent/process.ts#L40)

Guest PID handle, unrelated to UPID tasks; PID reuse/restarts can invalidate it.

## Constructors

### Constructor

> **new GuestProcess**(`scope`, `pid`): `GuestProcess`

Defined in: [src/resources/guest-agent/process.ts:44](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/guest-agent/process.ts#L44)

Creates a lazy handle; does not query or launch a guest process.

#### Parameters

##### scope

`VmScope`

##### pid

`number`

Guest process identifier; not a UPID.

#### Returns

`GuestProcess`

## Properties

### pid

> `readonly` **pid**: `number`

Defined in: [src/resources/guest-agent/process.ts:47](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/guest-agent/process.ts#L47)

Guest process identifier; not a UPID.

## Methods

### release()

> **release**(): `void`

Defined in: [src/resources/guest-agent/process.ts:54](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/guest-agent/process.ts#L54)

Releases the shared PID record and invalidates all its local handles; never terminates the guest process.

#### Returns

`void`

***

### status()

> **status**(`options?`): `Promise`\<[`GuestProcessStatus`](../interfaces/GuestProcessStatus.md)\>

Defined in: [src/resources/guest-agent/process.ts:58](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/guest-agent/process.ts#L58)

Reads direct native status; output is bounded and already decoded by PVE.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`GuestProcessStatus`](../interfaces/GuestProcessStatus.md)\>

***

### wait()

> **wait**(`options?`): `Promise`\<[`GuestProcessStatus`](../interfaces/GuestProcessStatus.md)\>

Defined in: [src/resources/guest-agent/process.ts:77](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/guest-agent/process.ts#L77)

Waits locally for exit; default returns nonzero exit codes for caller policy.

#### Parameters

##### options?

[`GuestProcessWaitOptions`](../interfaces/GuestProcessWaitOptions.md) = `{}`

Deadline, cancellation and optional failure rejection.

#### Returns

`Promise`\<[`GuestProcessStatus`](../interfaces/GuestProcessStatus.md)\>

Final native exit evidence; missing exit status is not success.

#### Throws

If explicitly requested and exit is nonzero/unknown.

***

### watch()

> **watch**(`options?`): `AsyncGenerator`\<[`GuestProcessStatus`](../interfaces/GuestProcessStatus.md)\>

Defined in: [src/resources/guest-agent/process.ts:63](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/guest-agent/process.ts#L63)

Explicit sequential monitoring; abort/deadline/iterator exit never terminate the process.

#### Parameters

##### options?

[`GuestWaitOptions`](../interfaces/GuestWaitOptions.md) = `{}`

#### Returns

`AsyncGenerator`\<[`GuestProcessStatus`](../interfaces/GuestProcessStatus.md)\>
