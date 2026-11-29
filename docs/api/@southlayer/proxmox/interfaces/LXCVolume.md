# Interface: LXCVolume

Defined in: src/resources/lxc/devices.ts:23

Volume/allocation and mount flags; bind/device mounts remain explicit native volume paths.

## Properties

### acl?

> `optional` **acl?**: `boolean`

Defined in: src/resources/lxc/devices.ts:31

Enable filesystem ACLs.

***

### backup?

> `optional` **backup?**: `boolean`

Defined in: src/resources/lxc/devices.ts:28

Include volume mount in backup (mpN only).

***

### path?

> `optional` **path?**: `string`

Defined in: src/resources/lxc/devices.ts:27

Guest mount path for mpN; absent for rootfs.

***

### quota?

> `optional` **quota?**: `boolean`

Defined in: src/resources/lxc/devices.ts:32

Enable native filesystem quotas where supported.

***

### readOnly?

> `optional` **readOnly?**: `boolean`

Defined in: src/resources/lxc/devices.ts:29

Read-only mount.

***

### replicate?

> `optional` **replicate?**: `boolean`

Defined in: src/resources/lxc/devices.ts:30

Native replication participation.

***

### size?

> `optional` **size?**: `` `${number}B` `` \| `` `${number}K` `` \| `` `${number}M` `` \| `` `${number}G` `` \| `` `${number}T` `` \| `` `${number}KiB` `` \| `` `${number}MiB` `` \| `` `${number}GiB` `` \| `` `${number}TiB` `` \| `` `${number}KB` `` \| `` `${number}MB` `` \| `` `${number}GB` `` \| `` `${number}TB` ``

Defined in: src/resources/lxc/devices.ts:26

New allocation size; high-level helper requires whole GiB.

***

### storage?

> `optional` **storage?**: `string`

Defined in: src/resources/lxc/devices.ts:25

Allocation storage ID; requires size and excludes volume.

***

### volume?

> `optional` **volume?**: `string`

Defined in: src/resources/lxc/devices.ts:24

Existing native volume or trusted remote bind/device path.
