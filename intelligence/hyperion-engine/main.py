# Stage 04 — Python intelligence service.
# Secure internal API with service-token protection and Swagger docs.
import os
import logging
import uuid
from typing import Annotated

from fastapi import Depends, FastAPI, HTTPException, Request, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials

# ---------------------------------------------------------------------------
# Settings
# ---------------------------------------------------------------------------
INTERNAL_API_TOKEN = os.getenv("HYPERION_INTERNAL_API_TOKEN")
ENGINE_PORT = int(os.getenv("ENGINE_PORT", "8100"))

if not INTERNAL_API_TOKEN:
    # Fail fast in non-test environments if the token is missing.
    raise RuntimeError("HYPERION_INTERNAL_API_TOKEN is required")

# ---------------------------------------------------------------------------
# Security
# ---------------------------------------------------------------------------
security = HTTPBearer()


async def verify_internal_token(
    credentials: Annotated[HTTPAuthorizationCredentials, Depends(security)],
) -> str:
    """Validate the shared service token for Express <-> Python calls."""
    if credentials.credentials != INTERNAL_API_TOKEN:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid internal API token",
            headers={"WWW-Authenticate": "Bearer"},
        )
    return credentials.credentials


# ---------------------------------------------------------------------------
# Structured logging
# ---------------------------------------------------------------------------
logging.basicConfig(
    level=os.getenv("LOG_LEVEL", "INFO"),
    format="%(asctime)s %(levelname)s %(name)s %(request_id)s %(message)s",
)
logger = logging.getLogger("hyperion-engine")


class RequestIdFilter(logging.Filter):
    """Inject the request ID into log records."""

    def filter(self, record: logging.LogRecord) -> bool:
        record.request_id = getattr(record, "request_id", "-")
        return True


logger.addFilter(RequestIdFilter())

# ---------------------------------------------------------------------------
# FastAPI app with Swagger docs
# ---------------------------------------------------------------------------
app = FastAPI(
    title="hyperion-engine",
    description="HYPERION Python intelligence engine — internal API only.",
    version="0.1.0",
    docs_url="/api-docs",
    openapi_url="/api-docs/openapi.json",
    security=[{"BearerAuth": []}],
)


# ---------------------------------------------------------------------------
# Middleware — request / correlation ID
# ---------------------------------------------------------------------------
@app.middleware("http")
async def request_id_middleware(request: Request, call_next):
    request_id = request.headers.get("x-request-id") or str(uuid.uuid4())
    request.state.request_id = request_id

    # Bind request_id to the logger context for this request.
    logger.info("request_started", extra={"request_id": request_id})

    response = await call_next(request)
    response.headers["X-Request-Id"] = request_id
    logger.info("request_completed", extra={"request_id": request_id})
    return response


# ---------------------------------------------------------------------------
# Public health endpoints (no auth required)
# ---------------------------------------------------------------------------
@app.get(
    "/health/live",
    tags=["health"],
    summary="Liveness check",
    description="Returns 200 if the engine process is running.",
)
def live():
    return {"status": "ok", "service": "hyperion-engine"}


@app.get(
    "/health/ready",
    tags=["health"],
    summary="Readiness check",
    description="Returns 200 if the engine process and config are ready.",
)
def ready():
    return {"status": "ok", "service": "hyperion-engine"}


# ---------------------------------------------------------------------------
# Internal API (protected by shared service token)
# ---------------------------------------------------------------------------
@app.get(
    "/internal/v1/health",
    tags=["internal"],
    summary="Internal health check",
    description="Protected internal endpoint for Express-to-Python communication.",
    dependencies=[Depends(verify_internal_token)],
)
def internal_health():
    return {"status": "ok", "service": "hyperion-engine"}
