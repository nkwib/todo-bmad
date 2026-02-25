# Docker Compose Validation Report

## Command
`docker compose up -d --build`

## Result
- Backend container: healthy
- Frontend container: healthy
- Backend endpoint check: `GET /api/health` -> `{"status":"ok"}`
- Frontend endpoint check: HTML served on `http://localhost:4173`

## Evidence
- Compose status and logs captured in `reports/docker-compose.log`

## Gate Decision
PASS: Application runs successfully via Docker Compose.
