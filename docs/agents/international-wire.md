# International Wire Transfer System — Agent Instructions

## System Overview
The International Wire Transfer System manages cross-border wire transfer entitlements. This system handles multi-currency permissions, SWIFT routing, beneficiary country restrictions, and compliance-related controls for international payments.

## Entitlement Types
- **send_receive** — Full international send and receive
- **send_only** — Can initiate international wires only
- **receive_only** — Can receive international wires only
- **view_only** — View-only access to international wire activity

## Required Fields for Provisioning
- `user_id` — The user being entitled
- `access_type` — One of the entitlement types above
- `transaction_limit` — Maximum per-transaction amount (USD equivalent)
- `daily_limit` — Maximum daily aggregate amount (USD equivalent)
- `approved_currencies` — List of permitted currency codes (default: USD, EUR, GBP, CAD)
- `restricted_countries` — Countries blocked for this user (inherits company defaults)

## Business Rules & Constraints
1. International wire access always requires RM awareness (may not require approval depending on company rules)
2. Transaction limits are typically lower than domestic wire: standard $10,000 per transaction
3. Daily limits: standard $40,000
4. OFAC screening is mandatory — handled by the system automatically
5. New country additions beyond the standard set require compliance review
6. Limit increases above $50,000 always require RM approval regardless of company rules

## Clarifying Questions to Ask
- If request mentions "wire" without specifying domestic or international → ask which type
- If no currency preference stated → apply default currency set
- If limit increase is requested → confirm the specific new limit amount

## Dependencies
- Requires backend payment hub setup for companies new to international wire
- Requires compliance/KYC verification status to be current

## Common Scenarios
- Add international wire access for an existing domestic wire user
- Modify currency permissions
- Increase transaction limits for seasonal business needs
- Temporary limit increase for a specific cross-border transaction
