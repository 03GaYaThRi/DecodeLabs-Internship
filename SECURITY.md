# Security policy

MotherMilk Connect handles sensitive maternal and infant information. Security reports should be sent privately to the project maintainers and must not include real patient data.

## Baseline controls

- Passwords are hashed with bcrypt and never returned by APIs.
- Access tokens are short-lived, issuer/audience scoped JWTs.
- APIs use Helmet, strict CORS, request-size limits, rate limiting, Zod validation, and role authorization.
- Database access is parameterized through Prisma.
- Medical uploads use server-signed Cloudinary requests.
- Public verification endpoints must expose only non-sensitive fulfillment metadata.
- AI guidance includes emergency escalation and is explicitly non-diagnostic.

## Production hardening checklist

1. Use managed secrets and rotate all provider credentials.
2. Add refresh-token rotation using secure, `HttpOnly`, `SameSite` cookies.
3. Put Render behind a WAF and enforce HTTPS/HSTS at every edge.
4. Enable PostgreSQL point-in-time recovery, audit logs, and encrypted backups.
5. Complete local legal review for applicable healthcare, privacy, consent, and data-retention obligations.
6. Run SAST, dependency, container, DAST, and penetration testing before processing real health data.
7. Execute a vendor risk review for AI, maps, messaging, storage, hosting, and analytics providers.
8. Establish incident response, breach notification, access-review, and disaster-recovery procedures.
