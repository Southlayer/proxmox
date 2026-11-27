import { ProxmoxClient, auth, parseUPID } from "../dist/index.js";

/** Sanitized identifier with a nine-digit process-start field. */
export const fixtureUpid =
  "UPID:pve01:00000001:1FFFFFFFF:65000000:vzdump:100:sdk@pve!fixture:";
/** Produces native status from validated identity. */
export function nativeTaskStatus(upid, status = "running", exitstatus) {
  return {
    ...parseUPID(upid),
    status,
    ...(exitstatus === undefined ? {} : { exitstatus }),
  };
}
/** Deterministic mutable task state at the authenticated native boundary. */
export function taskFixture(upid = fixtureUpid) {
  const calls = [];
  const fixture = {
    upid,
    status: nativeTaskStatus(upid),
    lines: [],
    statusReads: 0,
    logReads: 0,
    onStatus: undefined,
    onLogs: undefined,
  };
  const client = new ProxmoxClient({
    endpoint: "https://example.invalid",
    auth: auth.token({ id: "sdk@pve!fixture", secret: "fixture" }),
    transport: {
      /** Returns fixture data without executing real remote work. */
      async request(options) {
        calls.push(options);
        if (options.method === "DELETE") {
          return null;
        }
        if (options.path.at(-1) === "status") {
          fixture.statusReads++;
          return fixture.onStatus ? fixture.onStatus(options) : fixture.status;
        }
        if (options.path.at(-1) === "log") {
          fixture.logReads++;
          if (fixture.onLogs) {
            return fixture.onLogs(options);
          }
          const { start, limit } = options.parameters;
          const data = fixture.lines
            .map((t, index) => ({ n: index + 1, t }))
            .slice(start, start + limit);
          return { data, total: fixture.lines.length };
        }
        return [{ upid }];
      },
    },
  });
  return { client, calls, fixture, task: client.tasks.fromUPID(upid) };
}
