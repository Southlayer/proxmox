# Interface: BackupRetention

Defined in: [src/resources/backups/types.ts:3](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/backups/types.ts#L3)

Native backup retention, not a local scheduling or automatic cleanup policy.

## Properties

### keepAll?

> `optional` **keepAll?**: `boolean`

Defined in: [src/resources/backups/types.ts:4](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/backups/types.ts#L4)

Keep every backup; true conflicts with other retention fields.

---

### keepDaily?

> `optional` **keepDaily?**: `number`

Defined in: [src/resources/backups/types.ts:7](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/backups/types.ts#L7)

Keep newest backups from N distinct days.

---

### keepHourly?

> `optional` **keepHourly?**: `number`

Defined in: [src/resources/backups/types.ts:6](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/backups/types.ts#L6)

Keep newest backups from N distinct hours.

---

### keepLast?

> `optional` **keepLast?**: `number`

Defined in: [src/resources/backups/types.ts:5](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/backups/types.ts#L5)

Keep the newest N backups.

---

### keepMonthly?

> `optional` **keepMonthly?**: `number`

Defined in: [src/resources/backups/types.ts:9](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/backups/types.ts#L9)

Keep newest backups from N distinct months.

---

### keepWeekly?

> `optional` **keepWeekly?**: `number`

Defined in: [src/resources/backups/types.ts:8](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/backups/types.ts#L8)

Keep newest backups from N distinct weeks.

---

### keepYearly?

> `optional` **keepYearly?**: `number`

Defined in: [src/resources/backups/types.ts:10](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/backups/types.ts#L10)

Keep newest backups from N distinct years.
