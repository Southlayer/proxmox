# Bounded bulk operations

`client.bulk.execute(handles, callback, { concurrency: 4 })` runs explicit finite
operations with stable input-index outcomes. The callback receives a signal option
that should be passed to native resource operations. Default concurrency is four,
maximum 64; existing transport capacity/queue limits still apply and may reject.
Callbacks returning task handles report submission only; await task.wait() inside
the callback when remote completion is required. There is no retry or rollback.

`failFast:true` prevents further scheduling after an observed failure; active
operations remain possible. Cancellation marks unsubmitted inputs skipped and
notifies active callbacks. Generic errors conservatively preserve unknown outcome
without serializing messages. Caller-returned values may contain sensitive data.
Results are bounded to 100000 inputs; applications should chunk larger batches.
This is not an atomic infrastructure transaction.

Client-owned bulk instances inherit client shutdown and its configured transport
concurrency (with the SDK bulk maximum of 64). An explicit larger concurrency is
rejected before dispatch; default concurrency is min(4, client limit). Whole-batch
timeoutMs includes queued work. Active callback waiting settles on cancellation even
if callback code ignores its signal; submitted writes may continue remotely.
Skipped outcomes distinguish cancellation, shutdown, deadline and fail-fast.
`mode:"read"` explicitly identifies read-only callback semantics; default write
outcomes remain conservative on local cancellation.

`executeTasks(items, submit, {concurrency, task:{onProgress}})` explicitly waits for
native completion through existing shared task observation. Failed monitoring keeps
a safe task reference for reconciliation and obeys fail-fast. No task submission is
repeated, and no native exit messages or logs are serialized into bulk errors.
