# ACH Payment System — Agent Instructions

## System Overview
The ACH Payment System manages Automated Clearing House payment entitlements. This includes origination permissions for both credit and debit transactions, SEC code authorizations, batch processing limits, and NACHA compliance controls. ACH setup requires both channel entitlements and backend PEP (Payment Entry Point) configuration.

## Entitlement Types
- **originate_credit_debit** — Full ACH origination (credits and debits)
- **originate_credit** — Credit origination only (payroll, vendor payments)
- **originate_debit** — Debit origination only (collections)
- **receive_only** — Can receive ACH transactions only
- **view_only** — View-only access to ACH activity

## Required Fields for Provisioning
- `user_id` — The user being entitled
- `access_type` — One of the entitlement types above
- `batch_limit` — Maximum batch amount per submission
- `per_transaction` — Maximum single transaction amount
- `sec_codes` — Authorized SEC codes (PPD, CCD, CTX, WEB, TEL)

## Business Rules & Constraints
1. Standard batch limit for new users: $100,000
2. Standard per-transaction limit: $25,000
3. SEC code authorization determines what payment types the user can originate
4. PPD (consumer) and CCD (corporate) are most common
5. WEB and TEL require additional authorization due to higher fraud risk
6. Debit origination requires additional risk review
7. Batch limits cannot exceed company's aggregate ACH limit

## Clarifying Questions to Ask
- If request says "ACH access" without specifying credit/debit → default to credit-only and confirm
- If no SEC codes specified → apply PPD + CCD as defaults
- If debit origination requested → note that additional risk review may apply

## Dependencies
- Requires PEP (Payment Entry Point) backend setup for companies new to ACH
- PEP setup must complete before channel entitlements can be granted
- File transmission setup (GlobalScape or similar) is separate and out of scope for this agent

## Common Scenarios
- Add ACH credit origination for a new payroll administrator
- Upgrade from credit-only to credit+debit
- Increase batch processing limits
- Add WEB/TEL SEC codes for an existing ACH user
