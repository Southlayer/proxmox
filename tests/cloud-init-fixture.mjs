import { ProxmoxClient, auth } from "../dist/index.js";

/** Sanitized native config worker identity; not a live task. */
export const cloudUpid =
  "UPID:pve01:00000001:00000001:65000000:qmconfig:100:sdk@pve:";
/** Creates a zero-network fixture for native requests and later explicit provider tests. */
export function cloudFixture() {
  const calls = [];
  const state = { response: null, responses: [] };
  const client = new ProxmoxClient({
    endpoint: "https://example.invalid",
    auth: auth.token({ id: "sdk@pve!fixture", secret: "fixture" }),
    transport: {
      /** Records sanitized-request structure privately; tests never print request secrets. */
      async request(options) {
        calls.push(options);
        if (state.responses.length) {
          return state.responses.shift();
        }
        if (
          options.method === "GET" &&
          options.path.at(-1) === "config" &&
          (state.response === null ||
            typeof state.response !== "object" ||
            Array.isArray(state.response))
        ) {
          return { digest: "a".repeat(40) };
        }
        return state.response;
      },
    },
  });
  return {
    client,
    calls,
    state,
    cloud: client.nodes.get("pve01").qemu.get(100).cloudInit,
  };
}
