# Todo App (BMAD End-to-End POC)

This repository demonstrates a BMAD-driven implementation of a full-stack Todo app with documented planning artifacts, architecture, stories, testing strategy, and quality reports.

## Tech Stack
- Frontend: Svelte + Vite
- Backend: Node.js + Express
- Persistence: JSON file-backed store
- Unit/Integration: Vitest + Supertest
- E2E: Playwright
- Accessibility: axe-core via Playwright
- Containerization: Dockerfiles + Docker Compose

## Project Structure
- `frontend/` Svelte app
- `backend/` REST API
- `e2e/` Playwright tests
- `reports/` QA and gate evidence
- `docs/` process documentation and framework comparison
- `_bmad-output/mock-workflow/` mocked BMAD persona outputs (PM, Architect, Stories, QA)

## Local Setup
1. Install dependencies:
```bash
npm install
```
2. Run app locally:
```bash
npm run dev
```
- Frontend: `http://localhost:5173`
- Backend: `http://localhost:4000`

## Quality Commands
```bash
npm run test          # unit + integration
npm run coverage      # coverage reports
npm run test:e2e      # playwright e2e + accessibility test
npm run lint
npm run build
```

## Docker
Artifacts are included:
- `Dockerfile.frontend`
- `Dockerfile.backend`
- `docker-compose.yml`

Expected run command:
```bash
docker compose up -d --build
```

Docker runtime verification completed successfully in this environment.

## BMAD Deliverables
- Project brief: `_bmad-output/mock-workflow/pm/project-brief.md`
- PRD refinement: `_bmad-output/mock-workflow/pm/prd-refined.md`
- Architecture + API contract: `_bmad-output/mock-workflow/architect/`
- Stories + AC + test strategy: `_bmad-output/mock-workflow/stories/stories-with-ac-and-tests.md`
- QA reports: `_bmad-output/mock-workflow/qa/`

## Success Criteria Status
- Working Todo app with CRUD: PASS
- Unit/integration tests: PASS
- Coverage >= 70% meaningful: PASS (see `reports/coverage-report.md`)
- E2E >= 5 passing tests: PASS (6 passing; see `reports/e2e-report.md`)
- Accessibility zero critical violations: PASS (see `reports/accessibility-report.md`)
- Security review documentation: PASS (see `reports/security-review.md`)
- Docker compose runtime validation: PASS (see `reports/docker-report.md`)
- AI integration documentation: PASS (see `docs/ai-integration-log.md`)
- Framework comparison (Spec-Kit vs BMAD): PASS (see `docs/framework-comparison.md`)
