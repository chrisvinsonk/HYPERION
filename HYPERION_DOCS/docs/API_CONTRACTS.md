# API Contracts — Initial

All JSON APIs use `/api/v1`. Internal engine API uses `/internal/v1` and is not exposed publicly.

## Express public API

### Health
- `GET /health/live` -> process liveness
- `GET /health/ready` -> DB readiness and required dependencies

### LLM connections
- `GET /api/v1/llm-connections`
- `POST /api/v1/llm-connections`
- `GET /api/v1/llm-connections/:id`
- `PATCH /api/v1/llm-connections/:id`
- `DELETE /api/v1/llm-connections/:id`
- `POST /api/v1/llm-connections/:id/test`
- `POST /api/v1/llm-connections/:id/test-tool-calling`
- `POST /api/v1/llm-connections/:id/set-default`

Create request:
```json
{
  "name": "Local Gateway",
  "providerType": "openai_compatible",
  "baseUrl": "http://llm-gateway:4000/v1",
  "modelId": "model-name",
  "apiKey": "submitted-once",
  "timeoutSeconds": 60,
  "enabled": true
}
```

Response must contain `hasApiKey: true`, never `apiKey`, `encryptedApiKey` or decrypted headers.

### MCP connections
- `GET /api/v1/mcp-connections`
- `POST /api/v1/mcp-connections`
- `GET /api/v1/mcp-connections/:id`
- `PATCH /api/v1/mcp-connections/:id`
- `DELETE /api/v1/mcp-connections/:id`
- `POST /api/v1/mcp-connections/:id/connect`
- `POST /api/v1/mcp-connections/:id/discover-tools`
- `GET /api/v1/mcp-connections/:id/tools`

### Incidents and investigations
- `GET /api/v1/incidents`
- `POST /api/v1/incidents`
- `GET /api/v1/incidents/:id`
- `POST /api/v1/incidents/:id/investigations`
- `GET /api/v1/investigations/:id`
- `GET /api/v1/investigations/:id/events`
- `GET /api/v1/investigations/:id/stream` (SSE; may be added in stage 09)

## Express -> Python internal API

- `GET /internal/v1/health`
- `POST /internal/v1/llm-connections/test`
- `POST /internal/v1/llm-connections/test-tool-calling`
- `POST /internal/v1/mcp-connections/connect`
- `POST /internal/v1/mcp-connections/discover`
- `POST /internal/v1/investigations/run`

Protect with `HYPERION_INTERNAL_API_TOKEN`. Do not expose token to browser.

## Error shape

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "A safe, user-readable explanation",
    "requestId": "uuid"
  }
}
```

Never include stack traces, secrets or raw provider credentials in public errors.

## Contract rules

- Validate request and response schemas.
- Use consistent pagination for list endpoints.
- Use stable error codes.
- Return correct HTTP status codes.
- Document optional fields and nullability.
- Keep frontend TypeScript types aligned with API schemas.
