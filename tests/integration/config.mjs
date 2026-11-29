/**
 * Validates explicit read-only lab authorization before constructing any client.
 * @param environment - Application-controlled environment, never logged.
 * @returns Minimal configuration or undefined when disabled.
 */
export function integrationConfig(environment) {
  if (environment.PVEKIT_INTEGRATION !== "authorized-read-only") {
    return undefined;
  }
  const {
    PVEKIT_ENDPOINT: endpoint,
    PVEKIT_TOKEN_ID: id,
    PVEKIT_TOKEN_SECRET: secret,
    PVEKIT_NODE: node,
  } = environment;
  if (!endpoint || !id || !secret || !node) {
    throw new Error(
      "Authorized integration requires endpoint, token ID, token secret and node.",
    );
  }
  const url = new URL(endpoint);
  if (
    url.protocol !== "https:" ||
    url.username ||
    url.password ||
    url.search ||
    url.hash
  ) {
    throw new Error(
      "Integration endpoint must be a trusted HTTPS deployment URL.",
    );
  }
  return { endpoint, id, secret, node };
}
