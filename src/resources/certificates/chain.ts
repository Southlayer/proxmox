import { X509Certificate } from "node:crypto";
import { throwValidationError } from "../../errors.js";
/** Parsed chain entry; inspection never adds trust or verifies a deployment hostname. */
export interface CertificateChainEntry {
  /** Subject distinguished name. */ subject: string;
  /** Issuer distinguished name. */ issuer: string;
  /** SHA-256 fingerprint. */ fingerprint: string;
  /** notBefore Unix milliseconds. */ notBefore: number;
  /** notAfter Unix milliseconds. */ notAfter: number;
  /** Whether native parsing marks this certificate as a CA. */ ca: boolean;
}
/** Inspects at most 32 PEM certificates/1 MiB without executing OpenSSL or modifying trust stores. */
export function inspectCertificateChain(pem: string): CertificateChainEntry[] {
  if (typeof pem !== "string" || Buffer.byteLength(pem) > 1024 * 1024) {
    throwValidationError("parameters", "range");
  }
  const pattern =
    /-----BEGIN CERTIFICATE-----[\s\S]*?-----END CERTIFICATE-----/g;
  const certificates = pem.match(pattern) ?? [];
  if (
    !certificates.length ||
    certificates.length > 32 ||
    pem.replace(pattern, "").trim()
  ) {
    throwValidationError("parameters", "format");
  }
  try {
    return certificates.map((block) => {
      const certificate = new X509Certificate(block);
      return {
        subject: certificate.subject,
        issuer: certificate.issuer,
        fingerprint: certificate.fingerprint256,
        notBefore: Date.parse(certificate.validFrom),
        notAfter: Date.parse(certificate.validTo),
        ca: certificate.ca,
      };
    });
  } catch {
    throwValidationError("parameters", "format");
  }
}
