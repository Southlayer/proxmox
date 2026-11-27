# Interface: GuestRecord

Defined in: [src/resources/guest-agent/types.ts:2](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/guest-agent/types.ts#L2)

Native guest record with all unknown/version-specific properties retained.

## Extended by

- [`GuestCPUStatistics`](GuestCPUStatistics.md)
- [`GuestDiskStatistics`](GuestDiskStatistics.md)
- [`GuestLoad`](GuestLoad.md)
- [`GuestUser`](GuestUser.md)
- [`GuestTimezone`](GuestTimezone.md)
- [`GuestDisk`](GuestDisk.md)
- [`GuestOnlineResource`](GuestOnlineResource.md)
- [`GuestCommand`](GuestCommand.md)
- [`GuestCapabilities`](GuestCapabilities.md)
- [`GuestOSInfo`](GuestOSInfo.md)
- [`GuestIPAddress`](GuestIPAddress.md)
- [`GuestNetworkInterface`](GuestNetworkInterface.md)
- [`GuestFilesystem`](GuestFilesystem.md)
- [`GuestHostname`](GuestHostname.md)

## Properties

### raw

> **raw**: `Readonly`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/guest-agent/types.ts:4](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/guest-agent/types.ts#L4)

Exact native fields; potentially sensitive, never automatically logged.
