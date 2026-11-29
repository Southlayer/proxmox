# Interface: RoutingReadOptions

Defined in: [src/resources/sdn/routing.ts:18](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/routing.ts#L18)

Native routing inventory views; verbose prefix lists expose entry metadata and the native digest.

## Extends

- [`SDNReadOptions`](SDNReadOptions.md)

## Properties

### pending?

> `optional` **pending?**: `boolean`

Defined in: [src/resources/sdn/requests.ts:22](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/requests.ts#L22)

Include native pending differences instead of a running-only view.

#### Inherited from

[`SDNReadOptions`](SDNReadOptions.md).[`pending`](SDNReadOptions.md#pending)

***

### running?

> `optional` **running?**: `boolean`

Defined in: [src/resources/sdn/requests.ts:20](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/requests.ts#L20)

Read applied configuration instead of desired configuration.

#### Inherited from

[`SDNReadOptions`](SDNReadOptions.md).[`running`](SDNReadOptions.md#running)

***

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [src/shared/data.ts:7](https://github.com/Southlayer/proxmox/blob/main/src/shared/data.ts#L7)

Cancels local I/O without cancelling remote operations.

#### Inherited from

[`SDNReadOptions`](SDNReadOptions.md).[`signal`](SDNReadOptions.md#signal)

***

### verbose?

> `optional` **verbose?**: `boolean`

Defined in: [src/resources/sdn/routing.ts:19](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/routing.ts#L19)

Prefix lists only; route-map top-level inventory does not accept this parameter.
