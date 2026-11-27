import assert from "node:assert/strict";
import { CloudInitBuilder } from "@southlayer/proxmox/cloud-init";

// Pure local example: no credentials, scripts, passwords or keys are printed.
const config = new CloudInitBuilder()
  .username("debian")
  .dns(["1.1.1.1", "1.0.0.1"])
  .network(0, { ipv4: { address: "192.0.2.100/24", gateway: "192.0.2.1" }, ipv6: { mode: "auto" } })
  .packages(["curl", "git"])
  .script("#!/bin/sh\nprintf '%s\\n' \"$DOMAIN\"\n", { env: { DOMAIN: "example.test" } })
  .writeFile("/etc/example.conf", { content: "enabled=true\n", permissions: "0644" })
  .build();
assert.equal(config.native.username, "debian");
assert.ok(CloudInitBuilder.from(config).toYaml().startsWith("#cloud-config\n"));
// Deployment is explicit; see docs/cloud-init.md for the application-owned provider contract.
