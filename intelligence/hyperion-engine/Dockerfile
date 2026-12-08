# Stage 01 — Python FastAPI intelligence engine.
FROM python:3.13-alpine AS base

WORKDIR /app
ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1

# Non-root user where practical.
RUN addgroup -S hyperion && \
    adduser -S -G hyperion hyperion

# Install dependencies first for better layer caching.
COPY pyproject.toml requirements.txt ./
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

USER hyperion

EXPOSE 8100

CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8100"]
