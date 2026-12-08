# Stage 01 — Python FastAPI intelligence engine.
# Liveness / readiness endpoints (readiness checks process/config only at this stage).
from fastapi import FastAPI

app = FastAPI(title="hyperion-engine")


@app.get("/health/live")
def live():
    return {"status": "ok", "service": "hyperion-engine"}


@app.get("/health/ready")
def ready():
    return {"status": "ok", "service": "hyperion-engine"}
