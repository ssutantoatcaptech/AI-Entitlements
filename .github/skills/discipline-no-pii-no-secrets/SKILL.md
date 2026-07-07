# Skill: No PII, No Secrets (Discipline)

## Purpose
Prevent data exposure and accidental leakage in prototype repositories.

This is non-negotiable.

---

## When to Use
Apply this skill whenever:
- generating sample data
- creating environment files or configuration
- writing logs, errors, or UI copy
- integrating with external services
- committing anything new

---

## Rules (Non-Negotiable)

### PII Prohibited
Never include:
- real customer/client/person data
- names, emails, phone numbers, addresses
- account numbers, SSNs, IDs
- screenshots or dumps containing real data

Use synthetic placeholders only.

---

### Secrets Prohibited
Never commit:
- API keys, tokens, passwords
- private keys, certificates
- `.env` files containing real values
- connection strings with credentials

Allowed:
- `.env.example` (no real values)
- documentation describing required env vars

---

### Logging and Errors
- Do not log request bodies that could contain sensitive inputs
- Error messages should not expose internals or secrets
- Prefer structured, minimal logs

---

### External Integrations
- Prefer mock responses
- If live integration is necessary:
  - use non-production endpoints
  - use non-sensitive sandbox accounts
  - document explicitly in slice plan and validation steps

---

## Required Checks Before Marking Done
Before a slice can complete:
- Confirm no secrets were committed
- Confirm no real data is present
- Confirm sample data is synthetic

---

## Prohibited Behaviors
- “Just for now” secrets in code
- Copy/pasting real logs into files
- Using real client data to make the demo look better

---

## Mindset
Prototype discipline is real discipline. Treat every repo as if it could be audited.
