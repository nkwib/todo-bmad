# Technical Architecture (Architect Persona Output)

## 1. System Context
- Frontend: SvelteKit SPA/SSR hybrid UI.
- Backend: Node.js REST API (Express or SvelteKit server routes).
- Storage: SQLite for local persistence.

## 2. Container View
- `frontend` container serves Svelte app.
- `backend` container serves REST API.
- `db` optional container if Postgres variant is used; SQLite defaults to volume-backed file.

## 3. Component Structure
Frontend:
- `TodoPage`
- `TodoForm`
- `TodoList`
- `TodoItem`
- `StateStore` (query/mutation orchestration)

Backend:
- `TodoController`
- `TodoService`
- `TodoRepository`
- `ValidationMiddleware`
- `ErrorHandler`

## 4. API Contracts
- `GET /api/todos` -> list todos
- `POST /api/todos` -> create todo `{ text }`
- `PATCH /api/todos/:id` -> update completion `{ completed }`
- `DELETE /api/todos/:id` -> delete todo
- `GET /api/health` -> health check

## 5. Data Model
`Todo`:
- `id: string`
- `text: string`
- `completed: boolean`
- `createdAt: string`
- `updatedAt: string`

## 6. Error Model
- `400 VALIDATION_ERROR`
- `404 NOT_FOUND`
- `500 INTERNAL_ERROR`

## 7. Key Decisions
- Keep API contract minimal and explicit for traceability.
- Prefer deterministic schema to simplify testing and onboarding.
- Reserve extension points for auth and multi-user support later.
