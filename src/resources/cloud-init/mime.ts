import { randomUUID } from "node:crypto";
import { boundedText } from "./native.js";

/** Exports a single complete cloud-config MIME part without parsing or concatenating YAML documents. */
export function cloudConfigMime(userData: string): string {
  const boundary = `pvekit-${randomUUID()}`;
  const encoded = Buffer.from(boundedText(userData)).toString("base64");
  const lines = encoded.match(/.{1,76}/g) ?? [];
  return boundedText(
    [
      "MIME-Version: 1.0",
      `Content-Type: multipart/mixed; boundary="${boundary}"`,
      "",
      `--${boundary}`,
      "Content-Type: text/cloud-config; charset=utf-8",
      "Content-Transfer-Encoding: base64",
      'Content-Disposition: attachment; filename="user-data.yaml"',
      "",
      ...lines,
      `--${boundary}--`,
      "",
    ].join("\r\n"),
  );
}
