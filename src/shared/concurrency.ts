import { ProxmoxCancellationError, throwValidationError } from "../errors.js";
/** Maps a finite defensive input snapshot with ordered results and bounded worker concurrency. */
export async function mapBounded<Input, Output>(
  items: readonly Input[],
  read: (item: Input, index: number) => Promise<Output>,
  concurrency = 4,
  signal?: AbortSignal,
): Promise<Output[]> {
  if (
    !Number.isSafeInteger(concurrency) ||
    concurrency < 1 ||
    concurrency > 64
  ) {
    throwValidationError("concurrency", "range");
  }
  const inputs = [...items];
  const results: Output[] = new Array(inputs.length);
  let next = 0;
  /** Claims each index once; no callback retries or detached worker promises. */
  const worker = async (): Promise<void> => {
    while (next < inputs.length) {
      if (signal?.aborted) {
        throw new ProxmoxCancellationError();
      }
      const index = next++;
      // Index is claimed within the immutable input array bounds; undefined generic inputs remain valid.
      results[index] = await read(inputs[index] as Input, index);
    }
  };
  if (signal?.aborted) {
    throw new ProxmoxCancellationError();
  }
  await Promise.all(
    Array.from({ length: Math.min(concurrency, inputs.length) }, worker),
  );
  return results;
}
