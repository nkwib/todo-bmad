# QA Reports (Mock)

## Coverage Report (Mock)
- Statement: 76%
- Branch: 72%
- Function: 81%
- Lines: 77%
Status: PASS (>=70 target met)

## Accessibility Report (Mock)
- Tooling: axe + Lighthouse
- Critical Violations: 0
- Serious Violations: 1 (color contrast in secondary text) -> remediated in patch r2
Status: PASS

## Security Review (Mock)
- Checked: input validation, escaping, dependency risk scan, error leakage
- Findings:
  - S1: Missing request size limit on create endpoint (fixed)
  - S2: Verbose stack traces in non-prod error response (fixed)
Status: PASS with remediations applied

## Performance Snapshot (Mock)
- First load: 540ms local
- Interaction latency (create/toggle/delete): <120ms median
Status: PASS for MVP expectations
