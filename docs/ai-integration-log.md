# AI Integration Log

## Agent Usage
- PM agent workflow used to produce project brief and PRD refinement artifacts in `_bmad-output/mock-workflow/pm`.
- Architect workflow used to produce architecture design and OpenAPI contract in `_bmad-output/mock-workflow/architect`.
- Story and QA workflows used to produce acceptance criteria and test strategy in `_bmad-output/mock-workflow/stories` and `_bmad-output/mock-workflow/qa`.

## Prompting Patterns That Worked
- Constraint-first prompts: focus on MVP, explicit non-goals, and measurable outcomes.
- Output-contract prompts: ask for exact file outputs (brief, architecture, stories, QA reports).
- Traceability prompts: require FR -> Story -> Test linkage.

## MCP / Tooling Usage
- Playwright browser automation for E2E and accessibility checks.
- npm/vitest/supertest for unit and integration tests.
- Docker Compose artifacts generated; runtime verification blocked by daemon availability.

## Test Generation Notes
- AI accelerated boilerplate generation for CRUD route tests and frontend behavior tests.
- Human review corrected test isolation and Svelte runtime conditions.

## Debugging Notes
- Fixed Svelte 5 mount behavior in `frontend/src/main.js`.
- Isolated E2E data by using `TODO_DB_PATH=/tmp/todo-e2e.json` in Playwright backend startup.
- Added browser resolve condition for Vitest to avoid server runtime mismatch.

## Limitations
- Docker runtime validation could not be executed in this environment because Docker daemon socket was unavailable.
- Security review is dependency-audit + code review baseline, not full pentest.
