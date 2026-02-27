# Test Strategy (QA Persona Output)

## Scope
Validate MVP TODO behavior across unit, integration, and E2E levels with traceability to FR-1..FR-6.

## Pyramid Targets
- Unit: 60-70%
- Integration: 20-30%
- E2E: 10-15%

## Required E2E Scenarios (Minimum 5)
1. Create todo
2. Complete todo
3. Delete todo
4. Empty state behavior
5. Error-handling path for failed API call

## Coverage Goal
>=70% meaningful statement/branch coverage in app and API core paths.

## Traceability Matrix (Condensed)
- FR-1 -> T1 -> Unit/Integration/E2E #1
- FR-2,FR-5 -> T2 -> Unit/Integration/E2E #4,#5
- FR-3 -> T3 -> Unit/Integration/E2E #2
- FR-4 -> T4 -> Unit/Integration/E2E #3
- FR-6 -> T1/T3/T4 persistence checks
