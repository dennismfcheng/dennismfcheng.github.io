# Secure API integration — lab brief

Status: **Planned**

## Objective
Evaluate service-to-service authentication and authorization with mTLS, OAuth/OIDC, certificate-bound tokens, and JWS/JWE.

## Tasks
- Design an isolated API, client and identity-provider test environment.
- Document trust boundaries and STRIDE threat model.
- Validate mutual certificate authentication and authorization behavior.
- Explore certificate-bound access tokens and verify rejection of invalid token, wrong audience, wrong client certificate and expired token.
- Document the distinct roles of signing, encryption and transport security.
- Record configuration, protocol assumptions and verification results.

## Acceptance evidence
API integration diagram, sanitized request/response fixtures, positive/negative test cases and limitations.
