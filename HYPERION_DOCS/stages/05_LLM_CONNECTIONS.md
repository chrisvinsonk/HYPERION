# Stage 05 — LLM Connection Management

## Objective
Allow users to configure, test and select an OpenAI-compatible LLM endpoint.

## Scope
- UI form for name, base URL, model ID, API key, timeout, optional custom headers.
- Express CRUD endpoints.
- Encrypt API key and custom secret headers at rest using authenticated encryption.
- Encryption key from `HYPERION_ENCRYPTION_KEY`.
- Python adapter using OpenAI SDK with configurable `base_url`.
- Internal test connection and test tool-calling endpoints.
- Store last test status/time, not secrets or raw secret-bearing errors.
- `hasApiKey` response only.
- Default enabled connection per workspace.
- Provider error normalization.

## Security
- Validate base URL scheme; allow HTTP only for explicitly configured local/dev endpoints.
- Reject URL credentials embedded in URL.
- Do not allow browser to retrieve stored key.
- Redact headers and API key from logs.
- Do not expose arbitrary outbound URL functionality beyond the saved endpoint. Document SSRF risk; production deployment should use endpoint allowlisting/network egress policy.
- Never send provider secrets to the frontend after initial submission.

## Verification
- Unit tests for encrypt/decrypt, tampered ciphertext rejection and missing key startup failure.
- API tests assert response contains no API key/ciphertext.
- Log-capture test asserts key absent.
- Mocked tests for success, auth failure, timeout, rate limit, malformed response.
- Tool-calling mocked test validates normalized tool call.
- If user-supplied live endpoint credentials are available, run one real test and report endpoint/model without exposing key. Otherwise mark live connectivity BLOCKED/NOT RUN, not passed.
- UI create/test/default/update/delete flow verified.

## Acceptance criteria
A real endpoint can be tested when configured; credentials are encrypted and never returned. Do not claim all OpenAI-compatible providers work based on one endpoint.
