# Class: TemplateCatalog

Defined in: [src/resources/storage/catalog.ts:31](https://github.com/Southlayer/proxmox/blob/main/src/resources/storage/catalog.ts#L31)

Unified read-only compute template catalog; conversion/clone remain explicit existing resource operations.

## Methods

### find()

> **find**(`type`, `vmid`, `options?`): `Promise`\<[`TemplateDescriptor`](../interfaces/TemplateDescriptor.md) \| `undefined`\>

Defined in: [src/resources/storage/catalog.ts:58](https://github.com/Southlayer/proxmox/blob/main/src/resources/storage/catalog.ts#L58)

Resolves one explicitly typed template; absence is ACL-filtered absence, not guaranteed deletion.

#### Parameters

##### type

`"qemu"` \| `"lxc"`

##### vmid

`number`

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`TemplateDescriptor`](../interfaces/TemplateDescriptor.md) \| `undefined`\>

***

### list()

> **list**(`options?`): `Promise`\<[`TemplateDescriptor`](../interfaces/TemplateDescriptor.md)[]\>

Defined in: [src/resources/storage/catalog.ts:35](https://github.com/Southlayer/proxmox/blob/main/src/resources/storage/catalog.ts#L35)

Reads one cluster aggregate response and returns only verified native template flags.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`TemplateDescriptor`](../interfaces/TemplateDescriptor.md)[]\>
