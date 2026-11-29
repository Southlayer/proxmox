# Class: VMPassthrough

Defined in: [src/resources/hardware/passthrough.ts:101](https://github.com/Southlayer/proxmox/blob/main/src/resources/hardware/passthrough.ts#L101)

QEMU device attachment/removal; no host setup, reboot, driver changes or resource reservation.

## Methods

### attachPCI()

> **attachPCI**(`index`, `config`, `options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md) \| `null`\>

Defined in: [src/resources/hardware/passthrough.ts:105](https://github.com/Southlayer/proxmox/blob/main/src/resources/hardware/passthrough.ts#L105)

Attaches PCI only to a vacant slot using a digest-protected config update.

#### Parameters

##### index

`number`

##### config

[`PCIPassthrough`](../interfaces/PCIPassthrough.md)

##### options?

[`ConfigUpdateOptions`](../interfaces/ConfigUpdateOptions.md) = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md) \| `null`\>

***

### attachUSB()

> **attachUSB**(`index`, `config`, `options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md) \| `null`\>

Defined in: [src/resources/hardware/passthrough.ts:119](https://github.com/Southlayer/proxmox/blob/main/src/resources/hardware/passthrough.ts#L119)

Attaches USB only to a vacant slot using the existing native config/task workflow.

#### Parameters

##### index

`number`

##### config

[`USBPassthrough`](../interfaces/USBPassthrough.md)

##### options?

[`ConfigUpdateOptions`](../interfaces/ConfigUpdateOptions.md) = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md) \| `null`\>

***

### removePCI()

> **removePCI**(`index`, `options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md) \| `null`\>

Defined in: [src/resources/hardware/passthrough.ts:133](https://github.com/Southlayer/proxmox/blob/main/src/resources/hardware/passthrough.ts#L133)

Detaches a guest PCI assignment, never removes a host device/mapping.

#### Parameters

##### index

`number`

##### options?

[`ConfigUpdateOptions`](../interfaces/ConfigUpdateOptions.md) = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md) \| `null`\>

***

### removeUSB()

> **removeUSB**(`index`, `options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md) \| `null`\>

Defined in: [src/resources/hardware/passthrough.ts:145](https://github.com/Southlayer/proxmox/blob/main/src/resources/hardware/passthrough.ts#L145)

Detaches a guest USB assignment, never removes a host device/mapping.

#### Parameters

##### index

`number`

##### options?

[`ConfigUpdateOptions`](../interfaces/ConfigUpdateOptions.md) = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md) \| `null`\>
