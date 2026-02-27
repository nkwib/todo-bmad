# Docker and Deployment Artifacts (Mock)

## Dockerfiles
- frontend Dockerfile: multi-stage build, non-root runtime user, healthcheck endpoint.
- backend Dockerfile: multi-stage build, production deps only, non-root user, `/api/health` check.

## docker-compose.yml
- Services: frontend, backend
- Shared network and env wiring
- Health checks and startup dependencies
- Profile support: `dev`, `test`

## Environment Configuration
- `.env.example` includes:
  - `PORT_FRONTEND`
  - `PORT_BACKEND`
  - `NODE_ENV`
  - `API_BASE_URL`
