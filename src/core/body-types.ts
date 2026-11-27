/** Explicit one-shot multipart body. The caller owns input resources until the request settles. */
export interface RequestBody {
  /** Exact byte count, validated and enforced without buffering the body. */
  byteLength: number;
  /** Multipart media type with a safe bounded boundary. */
  contentType: string;
  /** Opens a bounded-buffer readable only after authentication and admission. Never retried. */
  createStream: () => AsyncIterable<Uint8Array>;
}
