# Lockbox System — Agent Instructions

## System Overview
The Lockbox System manages entitlements for lockbox services — a bank-operated service where customer payments are sent to a designated PO Box, processed by the bank, and deposited directly. Entitlements control access to lockbox images, data files, exception processing, and reporting.

## Entitlement Types
- **image_data_access** — Access to view check images and remittance data
- **exception_processing** — Ability to handle and resolve payment exceptions
- **reporting_only** — Access to lockbox reports and summaries only
- **full_access** — Complete lockbox management including configuration

## Required Fields for Provisioning
- `user_id` — The user being entitled
- `access_type` — One of the entitlement types above
- `lockbox_ids` — Specific lockbox numbers the user can access (or "all")

## Business Rules & Constraints
1. Users must be assigned to specific lockbox numbers — no blanket access without justification
2. Exception processing requires image_data_access as a prerequisite
3. Full access is reserved for treasury managers or designated lockbox administrators
4. Data transmission format preferences are configured at the company level, not user level
5. Image retention period is standard 7 years — not configurable per user

## Clarifying Questions to Ask
- If no specific lockbox IDs mentioned → ask which lockboxes the user needs access to, or confirm "all"
- If "lockbox access" is vague → default to image_data_access and confirm

## Dependencies
- Company must have active lockbox service (lockbox numbers assigned)
- No multi-hop dependencies — lockbox entitlements are self-contained

## Common Scenarios
- Grant a new accounts receivable specialist access to view lockbox images
- Add exception processing capability for an existing user
- Remove access for a departing employee
