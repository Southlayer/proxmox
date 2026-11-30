# PVEKit documentation

PVEKit is Southlayer's independent TypeScript and JavaScript SDK for Proxmox VE.
It is private and unpublished at version 0.1.0, with no mandatory runtime
dependencies. It is not affiliated with or endorsed by Proxmox.

Start with the [project quick start](https://github.com/southlayer/proxmox#quick-start), then read
[authentication](authentication.md), [security](security.md) and
[compatibility](compatibility.md) before connecting to infrastructure.

## Build infrastructure automation

- [QEMU virtual machines](qemu.md), [Cloud-Init](cloud-init.md) and
  [Guest Agent](guest-agent.md).
- [SDN](sdn.md), [host networking](networking.md), [firewalls](firewall.md)
  and [IPAM](ipam.md).
- [Storage](storage.md), [backups](backups.md), [restore](restore.md)
  and [Ceph](ceph.md).
- [Task monitoring](tasks.md) and [errors](errors.md).

## Reference and project

The [generated API reference](api/README.md) covers every public package entry
point. [Architecture](architecture.md), [implementation status](implementation-status.md)
and the [roadmap](roadmap.md) explain design decisions and remaining work.
The [complete navigation](SUMMARY.md) includes every guide and API page.

Local contract tests do not establish live Proxmox, guest, storage or Ceph
compatibility. Destructive operations and live integration need explicit
application authorization; see each resource guide.

## Maintaining these docs

Run `npm ci --ignore-scripts`, then `npm run docs:generate` from the repository
root on Node.js 24 or 26. Generation fails on TypeDoc warnings, missing package
entry points or broken local documentation links.

TypeDoc replaces only `docs/api`. The accompanying script regenerates `docs/public-api-inventory.md` from explicit
package barrels and `docs/SUMMARY.md`; authored guides and this landing page remain intact. Add a new
Markdown guide anywhere under `docs` and it will appear in navigation automatically.
Do not edit generated API pages or SUMMARY.md manually.

GitBook reads [.gitbook.yaml](https://github.com/southlayer/proxmox/blob/main/.gitbook.yaml), with this directory as its root.
The read-only documentation workflow generates and uploads an artifact on relevant
pull requests, pushes and manual runs. It neither commits nor pushes generated
files, so it cannot create recursive bot commits. Review local generated changes
before committing them. Documentation tools are development-only; the outstanding
[development-tool audit limitation](security.md#documentation-tool-audit-limitation)
remains documented.

Configuration follows the official [TypeDoc entry-point and visibility options](https://typedoc.org/documents/Options.Input.html)
and [GitBook content configuration](https://gitbook.com/docs/docs-as-code/git-sync/content-configuration).

Current local acceptance is recorded in the [feature-freeze report](feature-freeze-report.md)
and [requirement matrix](roadmap-next-checklist.md). The [complete public inventory](public-api-inventory.md)
lists all exported symbols and public class members.
