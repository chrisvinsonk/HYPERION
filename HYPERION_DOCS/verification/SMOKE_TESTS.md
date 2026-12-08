# Smoke Test Command Reference

Adapt service names/ports to the actual Compose file and keep this document synchronized.

```bash
# Validate Compose configuration
docker compose config

# Build all services
docker compose build

# Start services
docker compose up -d

# Inspect status and health
docker compose ps

# Follow logs
docker compose logs --tail=200 hyperion-api hyperion-engine hyperion-ui hyperion-db

# Frontend
curl -i http://localhost:5173/

# Express
curl -i http://localhost:3000/health/live
curl -i http://localhost:3000/health/ready

# Python (execute inside container if port is internal)
docker compose exec -T hyperion-engine python -c \
  "import urllib.request; print(urllib.request.urlopen('http://localhost:8000/health/live').status)"

# Database check (adapt credentials from env)
docker compose exec -T hyperion-db pg_isready

# Restart and verify persistence
docker compose restart hyperion-api hyperion-engine
docker compose ps
```

Do not run `docker compose down -v` during normal verification; it deletes the database volume. Use only with explicit disposable test data and owner approval.
