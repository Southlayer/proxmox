# Task monitoring

Parser null means no new evidence and permits explicitly marked retention.
Invalid/throwing parsers or explicit unknown results clear prior evidence; they
cannot keep an older percentage alive accidentally. Terminal failures always clear.

wait() defaults to status-only I/O. watch() retains full log events by default.
Set monitoring to status, progress or full explicitly; parsers request logs even
in progress mode, while progress callbacks without a parser need no logs. onLog
requires full mode. All demands share one sequential poller. Log failures emit
logs-unavailable to full observers and clear evidence, never invalidate a reliable
successful remote exit status. Status-only observers need not await terminal logs.

Reliable parser evidence survives pages without new evidence and is marked
retained:true, never presented as freshly observed. Explicit parser phase changes,
log reset/unavailability and terminal failures clear stale percentages. Parsers
must return phase evidence when detecting transitions; arbitrary unknown text
cannot establish a new phase. QEMU parsers recognize pinned copy/migration markers.

Client taskMonitoring accepts maxActiveTasks (default32, range1–4096) and
maxObserversPerTask (default64, range1–1024). Per-observer queues remain bounded
to128 events/1MiB. HTTP concurrency is independently configurable (default16),
with immediate overload rejection rather than an unbounded scheduler.

Handles are inert. `tasks.fromUPID()`, `fromReference()`, `node.tasks` and
`task.watch()` perform no I/O. Observation starts on the iterator's first
`next()`; `wait()` explicitly starts observation. There is one sequential
poller per active client/UPID, with no permanent task cache.

```js
const task = client.tasks.fromUPID(upid);
const result = await task.wait({
  interval: 2000,
  timeout: 300_000,
  signal,
  onProgress: (progress) => console.log(progress.percent),
  onLog: (line) => consumeSensitiveLog(line),
});

for await (const event of task.watch({ intervalMs: 2000, signal })) {
  if (event.type === "terminal") console.log(event.data.state);
}
```

Options accept interval/timeout or intervalMs/timeoutMs (milliseconds). Conflicting
aliases are rejected. Timeout defaults to unlimited; use a deadline for bounded
waiting. Deadlines use a monotonic clock. The fastest active observer sets shared
cadence; a new observer wakes a slower sleep. Caller abort, deadline, iterator
return/break and close stop only local monitoring. They never send DELETE.

`cancel()` explicitly sends DELETE and returns on its synchronous acceptance.
This does not prove remote termination or a cancelled outcome. Subsequent task
status provides evidence. Stopped with OK or WARNINGS succeeds; stopped without
reliable exit evidence stays unknown. Other native exits fail. `wait()` throws
separate task failure/unknown errors, without attaching sensitive exit text.
Missing/unreadable task history propagates an API failure, never success.

## Logs and resource limits

Log offsets are zero-based; returned native line numbers are one-based.
`logs()` requests 1–1000 lines; zero/unbounded reads are rejected. Monitoring
fetches 50-line pages, at most two per running tick, then drains to observed EOF
before terminal delivery. It yields between pages and never holds full logs.
Native envelope totals are retained through responseEnvelope; legacy data-only
injected transports have unknown totals.

Late subscribers get current status and future log lines, not a replay of old
logs. Use explicit logs(offset) to backfill or resume. Duplicate lines are
suppressed. Changed first-line digests or decreased totals trigger log-reset.
Rotation with an unchanged first line and no observed decrease cannot be proven;
the native endpoint has no generation identifier. Native empty/unreadable-file
placeholders are normalized (a real first line exactly equal to the native
placeholder is intrinsically ambiguous). Unavailable logs emit logs-unavailable.

Each client allows 32 active task pollers and 64 subscribers per task. Each
subscriber buffers at most 128 events / 1 MiB serialized UTF-8 content. Slow
consumers fail explicitly with ProxmoxTaskObserverOverflowError; other subscribers
continue. Callbacks execute serially in the waiter, never inside the shared
poller, and may be asynchronous. Callback waiting respects cancellation/deadlines;
application callback side effects themselves cannot be undone or forcibly stopped.
Iterator return, failure, close and last-observer exit release owned timers,
listeners, buffers and subscriptions. A wait callback retains its local deadline
until that caller finishes, even after remote terminal evidence arrives.

Transient GET failures retry at most three consecutive times with bounded
exponential backoff; authentication/permission/validation errors are not retried.
Retries never resubmit a task. One owned transport still bounds total HTTP
concurrency, so task polling may encounter local capacity pressure.

## Operation-specific progress

Percentage defaults to null, even on success. Source-verified opt-in QEMU parsers
are documented in [QEMU operation progress](qemu.md#operation-progress). Native
per-volume percentages appear as phasePercent, not aggregate percent; rounded
migration RAM totals cannot yield trustworthy overall progress or ETA. A pure
TaskProgressParser can be supplied per observer or one-shot progress() call.
It receives task identity, status and one bounded page of recent log evidence.
Parsers must understand operation phases and must not confuse per-disk/VM progress
with whole-operation progress. Invalid/throwing parsers degrade to unknown.
Failed/unknown task states never report a successful 100 percent.

Task references contain version, node and UPID only. Applications must persist
cluster association separately and restore references using the correct client.
UPIDs include owner identity but no authentication secret. Log/exit text can be
sensitive; no automatic logging is performed. Live Proxmox behavior is unverified.

Backup/storage parsers are exported from `/backups`. Optional TaskTransferProgress
fields distinguish exact source-reported bytes from rounded native unit strings
and rates; none are synthesized from guessed ratios or elapsed time. See
[backup progress](backups.md#evidence-based-progress). These fields survive shared
observation validation and retained-page evidence handling; invalid extensions
clear evidence rather than leaking unchecked parser output to observers.
