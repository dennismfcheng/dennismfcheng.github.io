# PKI CA hierarchy — lab brief

Status: **Planned**

## Objective
Create a disposable root/issuing CA hierarchy and verify certificate trust, purpose and revocation behavior.

## Tasks
- Draw trust boundaries, root custody and issuing workflows.
- Use an isolated environment to create a test root and intermediate.
- Issue test server/client certificates with documented extensions and lifetimes.
- Verify valid chains and rejection of expired, untrusted and inappropriate-purpose certificates.
- Evaluate revocation behavior, and document cleanup and rotation.

## Acceptance evidence
Architecture diagram, versioned test plan, sanitized verification outputs, limitations and lessons learned. Do not commit keys or real certificate inventories.
