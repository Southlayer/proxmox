# Class: NodeDevices

Defined in: src/resources/hardware/index.ts:115

Node-local hardware observation; no VFIO, kernel or driver setup.

## Methods

### mediated()

> **mediated**(`id`, `options?`): `Promise`\<`Record`\<`string`, `unknown`\>[]\>

Defined in: src/resources/hardware/index.ts:150

Reads mediated-device types for a native PCI address or mapping.

#### Parameters

##### id

`string`

##### options?

[`ReadOptions`](../../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`Record`\<`string`, `unknown`\>[]\>

***

### pci()

> **pci**(`options?`): `Promise`\<`Record`\<`string`, `unknown`\>[]\>

Defined in: src/resources/hardware/index.ts:124

Lists native PCI devices with default upstream class filtering.

#### Parameters

##### options?

[`ReadOptions`](../../interfaces/ReadOptions.md) & `object` = `{}`

#### Returns

`Promise`\<`Record`\<`string`, `unknown`\>[]\>

***

### usb()

> **usb**(`options?`): `Promise`\<`Record`\<`string`, `unknown`\>[]\>

Defined in: src/resources/hardware/index.ts:143

Lists native USB device observations.

#### Parameters

##### options?

[`ReadOptions`](../../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`Record`\<`string`, `unknown`\>[]\>
