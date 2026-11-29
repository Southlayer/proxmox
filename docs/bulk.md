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
