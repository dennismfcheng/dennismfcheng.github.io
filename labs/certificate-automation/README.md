# Certificate lifecycle automation — lab brief

Status: **Planned**

## Objective
Prototype a repeatable, auditable certificate inventory and expiration-monitoring workflow.

## Tasks
- Define a certificate inventory schema and create synthetic fixtures.
- Implement parsing, expiration thresholds and reporting in Python or Go.
- Create a renewal workflow for test certificates and document failure handling.
- Write unit and integration tests for expired, malformed, missing and rotated certificates.
- Add a CI check that runs on fixtures only.

## Acceptance evidence
Versioned scripts, test coverage summary, sanitized reports and documented recovery steps. No production endpoints or credentials.
