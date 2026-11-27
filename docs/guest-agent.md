# QEMU Guest Agent

Lazy `vm.agent` and `@southlayer/proxmox/guest-agent` reuse the authenticated
transport. Construction performs no I/O. Capabilities are read on demand; optional
fields remain undefined and unknown fields survive in raw. Agent installation
and VM starts are never implicit.

```js
const vm = client.nodes.get("pve01").qemu.get(103);
await vm.agent.waitUntilReady({ intervalMs: 2000, timeoutMs: 120000, signal });
const os = await vm.agent.osInfo();
const interfaces = await vm.agent.networkInterfaces();
const result = await vm.agent.exec("uname", ["-a"], {
  timeoutMs: 30000,
  signal,
});
```

Information includes capabilities/version, OS, hostname, time/timezone, sessions,
NIC addresses, filesystems/disks, memory blocks and vCPUs. OS/agent support varies.
Epoch time is native nanoseconds represented by a JSON number: precision beyond
2^53 is already lost; no exact BigInt timestamp is fabricated.

## Processes and readiness

`spawn(executable, literalArgs)` returns a GuestProcess with a guest PID, not a
UPID. `fromPID(pid)` restores a lazy handle, without proving identity. PID reuse,
guest restarts and native retention can invalidate handles. There is no exposed
remote termination, streaming, environment or working-directory API. Shell use
requires explicitly supplying a guest shell, e.g. /bin/sh with its arguments.

`status()`, `watch()` and `wait()` expose native exit code/signal, plaintext stdout/
stderr and truncation flags. PVE has already decoded process output; the SDK does
not decode it again. Each output channel is capped at 256 KiB, in addition to the
transport response cap (default 1 MiB, including JSON escaping). Missing evidence
is not success. Nonzero exits are returned by default; `throwOnNonZero: true`
throws a safe ProxmoxGuestProcessError without output or command arguments.

Polling is explicit, sequential and bounded, default interval 2000 ms and deadline
120000 ms. Each observer owns and releases its timer on completion/exit. Local
abort, timeout and client shutdown stop observation, **not remote execution**.
Commands and writes are submitted once. Readiness alone retries transient ping
connection/timeout/capacity/429/5xx failures within its deadline; authentication,
permission and malformed-response failures fail promptly. Generic server failures
cannot reliably distinguish an unconfigured agent, stopped VM, unsupported
command or unavailable service: remote text is intentionally omitted from errors.

## Files and administration

```js
const file = await vm.agent.files.read("/etc/hostname", {
  maxBytes: 4096,
  signal,
});
console.log(file.content, file.truncated);
const binary = await vm.agent.files.readBinary("C:\\example.bin");
await vm.agent.files.write("/etc/example.conf", "enabled=true\n", { signal });
await vm.agent.setPassword({ username: "root", password: newPassword, signal });
```

Reads return content, bytesRead and optional native truncated. Text requires valid
UTF-8; binary reads use decode=0 and validate Base64 once. Default read size is
64 KiB, maximum 512 KiB, deliberately below the native 16 MiB cap so Base64/JSON
fit the default HTTP budget. A smaller configured HTTP cap can still reject the
response; it is never bypassed or increased automatically. No SDK chunking or
streaming is claimed. Paths refer only to the guest, including Windows paths.

Writes explicitly truncate/overwrite the named guest file. Binary input is at
most 45 KiB; Base64 is at most native 60 KiB, and the complete encoded form must
fit 64 KiB. Encoding/path overhead can lower the usable input. No append, implicit
retry, host file access, automatic sensitive-file access or cleanup occurs.

`fsFreeze()`, `fsThaw()`, `fsFreezeStatus()` and `fsTrim()` are explicit native
operations. **Arrange a thaw/recovery strategy before freezing**; an interrupted
freeze request may still have executed. Passwords remain body parameters and PVE
performs password encoding. No secrets, command output or file contents are logged.

Guest Agent privileges can bypass normal guest access controls. Never expose
these resources directly to untrusted tenants. Audit reads require
VM.GuestAgent.Audit or Unrestricted; processes/passwords require Unrestricted;
file reads/writes and filesystem administration have separate native permissions.
Guest time setting is not exposed by this pinned Proxmox API, despite QGA protocol
support. No invented endpoint is provided.

## Provisioning verification

```js
await (await vm.start()).wait();
await vm.agent.waitUntilReady({ timeoutMs: 120000 });
const initialized = await vm.agent.exec("cloud-init", ["status", "--wait"], {
  timeoutMs: 300000,
});
if (initialized.exitCode !== 0 || initialized.signal !== undefined) {
  // Application policy: inspect output securely and distinguish warnings/errors.
}
```

Readiness is neither Cloud-Init nor application readiness. Cloud-init versions
differ in warning/error exit codes; interpret the installed version's contract.
A timeout leaves remote work running or unknown. Unsupported guest environments
must use their own provisioning verification. Linux/Cloud-Init is not a runtime
dependency; Windows functionality depends on installed native agent capabilities.

Contracts are source-pinned and mocked/local-tested, **not live guest-certified**.
See compatibility.md for revisions and permissions. No production cluster was
contacted and no performance benchmark was run.

## Native reaping and local observer ownership

QGA guest-exec-status reaps terminal metadata. All handles using the same client,
node, VMID and PID therefore share one in-flight native status read and retained
terminal evidence. status, wait and watch cannot independently consume that
terminal response. Callers receive defensive copies. Polling remains explicit;
observers use their own deadlines and intervals but share native reads/results.
Cancelling one subscriber never cancels a read needed by others.

Each client retains at most 32 PID generations, including spawn reservations.
Admission fails before submitting a new command rather than silently evicting
reaped evidence. process.release() explicitly releases retained output and
invalidates every local handle for that generation; it never kills the guest
process. Client close clears all records and aborts local readers. A new SDK
spawn returning a reused PID invalidates the prior local generation.

There is no native boot/process-start identity in these responses. Guest restarts,
external readers and other SDK clients cannot be coordinated by this client.
Release stale records explicitly after guest lifecycle changes and restore handles
only for known native guest-exec PIDs. Cached terminal evidence is historical,
never proof that the same PID still identifies the same process after restart.

## Submission and overall execution deadlines

spawn submits once and uses the client's HTTP request timeout plus its explicit
AbortSignal. process.wait/watch timeoutMs applies only to local monitoring.
The convenience exec timeoutMs is now one overall deadline (default 120000 ms)
covering authentication, native command submission and monitoring. Validation
runs before submission. The ordinary HTTP request timeout remains an independent
upper bound for each HTTP request; exec never retries a command or kills a guest
process on timeout/cancellation.

ProxmoxGuestExecutionTimeoutError and ProxmoxGuestExecutionCancellationError
retain an optional acknowledged pid. Before acknowledgement, outcomeUnknown
preserves the transport's submitted-write ambiguity. After acknowledgement, pid
identifies known submission, but remote completion remains unverified. Restore
with fromPID(error.pid) for explicit monitoring if known. A successful exec also
returns pid so applications can call fromPID(result.pid).release() when all local
observers are finished. Release invalidates other handles and does not terminate
remote execution. Use spawn plus a retained handle when explicit lifecycle and
cleanup ownership are important. Client shutdown always stops local waiting.

## On-demand native statistics

cpuStatistics(), diskStatistics() and load() call verified get-cpustats,
get-diskstats and get-load commands with VM.GuestAgent.Audit or Unrestricted.
CPU counters are cumulative milliseconds. Disk counters preserve native sectors,
operation counts, milliseconds and current in-flight I/O; sector-to-byte
conversions, rates, utilization and history are not invented. Missing optional
counters remain undefined and future fields survive through raw. JSON uint64
counters can lose precision beyond Number.MAX_SAFE_INTEGER; no exact BigInt is
fabricated from already rounded JSON. Load windows preserve native load values;
Windows QGA emulation is not a universal CPU percentage. Availability depends on
guest build/OS (CPU/disk statistics since QGA 7.1, load since QGA 10.0).
