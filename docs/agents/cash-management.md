# Cash Management System — Agent Instructions

## System Overview
The Cash Management System manages entitlements for core cash management services including account transfers, balance reporting, sweep configurations, zero-balance accounts (ZBA), and account reconciliation. This is often the simplest entitlement to provision as it primarily involves channel-level access with minimal downstream dependencies.

## Entitlement Types
- **full_access** — Complete cash management capabilities
- **transfers_reporting** — Account transfers and balance reporting
- **reporting_only** — Balance and transaction reporting only
- **transfers_only** — Internal account transfers only (no reporting)

## Required Fields for Provisioning
- `user_id` — The user being entitled
- `access_type` — One of the entitlement types above
- `account_access` — List of account numbers or "all company accounts"

## Business Rules & Constraints
1. Account transfers are limited to accounts within the same company
2. No external transfer capability (that's handled by wire/ACH systems)
3. Reporting access is the lowest barrier — can be granted with minimal review
4. Sweep and ZBA configuration require full_access
5. Account access can be restricted to specific accounts or granted for all company accounts

## Clarifying Questions to Ask
- If "cash management" is vague → default to transfers_reporting and confirm
- If specific accounts needed → ask which accounts, or confirm "all company accounts"

## Dependencies
- None — cash management entitlements are self-contained channel entitlements
- Company must have active deposit accounts (assumed for all seeded companies)

## Common Scenarios
- Grant a new hire basic account transfer and reporting access (fast path — simplest entitlement)
- Upgrade from reporting-only to transfers+reporting
- Add access to additional accounts
- Remove access for a departing employee
