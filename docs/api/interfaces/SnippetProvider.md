# Interface: SnippetProvider

Defined in: [src/resources/cloud-init/snippets.ts:44](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/cloud-init/snippets.ts#L44)

Optional application adapter, not a provider framework. Implement exclusive/atomic
writes with safe permissions and trusted storage roots/SSH host keys externally.
Never overwrite/delete unrelated files; ensure visibility on migration targets.

## Methods

### write()

> **write**(`request`): `Promise`\<`string`\>

Defined in: [src/resources/cloud-init/snippets.ts:51](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/cloud-init/snippets.ts#L51)

Writes one exclusive file without logging content or overwriting shared files.

#### Parameters

##### request

[`SnippetWriteRequest`](SnippetWriteRequest.md)

Explicit storage/node context, sensitive content and shutdown-aware signal.

#### Returns

`Promise`\<`string`\>

Exactly storage:snippets/name, only after the exclusive write completes.

#### Throws

Provider-specific failures are sanitized by the SDK; partial writes can have unknown outcome.
