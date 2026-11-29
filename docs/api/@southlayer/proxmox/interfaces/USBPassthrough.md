# Interface: USBPassthrough

Defined in: src/resources/hardware/passthrough.ts:22

Explicit USB source/options.

## Properties

### host?

> `optional` **host?**: `string`

Defined in: src/resources/hardware/passthrough.ts:23

Native vendor:product, bus-port path, or spice redirection.

***

### mapping?

> `optional` **mapping?**: `string`

Defined in: src/resources/hardware/passthrough.ts:24

Cluster logical mapping; mutually exclusive with host.

***

### usb3?

> `optional` **usb3?**: `boolean`

Defined in: src/resources/hardware/passthrough.ts:25

Native USB3 flag; relevance depends on guest machine version.
