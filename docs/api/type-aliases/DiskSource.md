# Type Alias: DiskSource

> **DiskSource** = \{ `size`: [`StorageSize`](StorageSize.md); `storage`: `string`; `volume?`: `never`; \} \| \{ `size?`: `never`; `storage?`: `never`; `volume`: `string`; \}

Defined in: [src/resources/qemu/device-types.ts:8](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/qemu/device-types.ts#L8)

Explicit allocation or existing volume; allocation never reuses an arbitrary host path.

## Union Members

### Type Literal

\{ `size`: [`StorageSize`](StorageSize.md); `storage`: `string`; `volume?`: `never`; \}

#### size

> **size**: [`StorageSize`](StorageSize.md)

New allocation size; Proxmox allocation uses GiB.

#### storage

> **storage**: `string`

Destination Proxmox storage ID.

#### volume?

> `optional` **volume?**: `never`

Cannot combine allocation and an existing volume.

***

### Type Literal

\{ `size?`: `never`; `storage?`: `never`; `volume`: `string`; \}

#### size?

> `optional` **size?**: `never`

Existing-volume sizes are informational upstream; use resize for growth.

#### storage?

> `optional` **storage?**: `never`

Cannot combine allocation and an existing volume.

#### volume

> **volume**: `string`

Existing Proxmox volume reference, or none for an empty optical drive.
