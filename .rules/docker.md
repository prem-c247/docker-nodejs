# Docker Rules

## Container Setup
- Redis: no host port (internal Docker network only — `redis://redis:6379`)
- node-app: exposes `3000:3000`
- mongodb: exposes `27017:27017`
- mongo-express: exposes `8081:8081`

## Rebuilding
```bash
# Normal rebuild (most code changes)
docker compose up -d --build

# Force rebuild — use when changes aren't picked up (bypasses layer cache)
docker compose build --no-cache && docker compose up -d
```

## Service Dependencies
- node-app depends on: mongodb + redis
- mongo-express depends on: mongodb
- If a dependency fails to start → dependent container is blocked (not crashed)

## Health Checks
- node-app: probes `GET /health?format=json` every 30s
- redis: probes `redis-cli ping` every 10s
- Container marked unhealthy after 3 consecutive failures

## Environment Variables
- All vars defined in `docker-compose.yaml` under `environment:`
- Local dev can also use `.env` file (add to `.dockerignore`)
- Never hardcode secrets in Dockerfile
