# Interface: GuestDiskCounters

Defined in: [src/resources/guest-agent/statistics.ts:38](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/statistics.ts#L38)

Native block-device counters: sectors, operations, milliseconds and current in-flight I/O.

## Properties

### discard-ios?

> `optional` **discard-ios?**: `number`

Defined in: [src/resources/guest-agent/statistics.ts:54](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/statistics.ts#L54)

Completed discards.

---

### discard-merges?

> `optional` **discard-merges?**: `number`

Defined in: [src/resources/guest-agent/statistics.ts:56](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/statistics.ts#L56)

Merged discards.

---

### discard-sectors?

> `optional` **discard-sectors?**: `number`

Defined in: [src/resources/guest-agent/statistics.ts:52](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/statistics.ts#L52)

Discarded sectors.

---

### discard-ticks?

> `optional` **discard-ticks?**: `number`

Defined in: [src/resources/guest-agent/statistics.ts:64](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/statistics.ts#L64)

Discard milliseconds.

---

### flush-ios?

> `optional` **flush-ios?**: `number`

Defined in: [src/resources/guest-agent/statistics.ts:58](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/statistics.ts#L58)

Completed flushes.

---

### flush-ticks?

> `optional` **flush-ticks?**: `number`

Defined in: [src/resources/guest-agent/statistics.ts:66](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/statistics.ts#L66)

Flush milliseconds.

---

### ios-pgr?

> `optional` **ios-pgr?**: `number`

Defined in: [src/resources/guest-agent/statistics.ts:68](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/statistics.ts#L68)

Current I/O operations in flight, not a cumulative counter.

---

### read-ios?

> `optional` **read-ios?**: `number`

Defined in: [src/resources/guest-agent/statistics.ts:42](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/statistics.ts#L42)

Completed reads.

---

### read-merges?

> `optional` **read-merges?**: `number`

Defined in: [src/resources/guest-agent/statistics.ts:44](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/statistics.ts#L44)

Merged reads.

---

### read-sectors?

> `optional` **read-sectors?**: `number`

Defined in: [src/resources/guest-agent/statistics.ts:40](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/statistics.ts#L40)

Sectors read; no unverified sector-to-byte conversion.

---

### read-ticks?

> `optional` **read-ticks?**: `number`

Defined in: [src/resources/guest-agent/statistics.ts:60](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/statistics.ts#L60)

Read milliseconds.

---

### total-ticks?

> `optional` **total-ticks?**: `number`

Defined in: [src/resources/guest-agent/statistics.ts:70](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/statistics.ts#L70)

Total I/O milliseconds.

---

### weight-ticks?

> `optional` **weight-ticks?**: `number`

Defined in: [src/resources/guest-agent/statistics.ts:72](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/statistics.ts#L72)

Weighted I/O milliseconds.

---

### write-ios?

> `optional` **write-ios?**: `number`

Defined in: [src/resources/guest-agent/statistics.ts:48](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/statistics.ts#L48)

Completed writes.

---

### write-merges?

> `optional` **write-merges?**: `number`

Defined in: [src/resources/guest-agent/statistics.ts:50](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/statistics.ts#L50)

Merged writes.

---

### write-sectors?

> `optional` **write-sectors?**: `number`

Defined in: [src/resources/guest-agent/statistics.ts:46](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/statistics.ts#L46)

Sectors written.

---

### write-ticks?

> `optional` **write-ticks?**: `number`

Defined in: [src/resources/guest-agent/statistics.ts:62](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/statistics.ts#L62)

Write milliseconds.
