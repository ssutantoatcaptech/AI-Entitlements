# Domestic Wire Transfer System — Agent Instructions

## System Overview
The Domestic Wire Transfer System manages all USD wire transfer entitlements within the United States. This system handles send and receive permissions, transaction limits, daily aggregate limits, and approval thresholds for domestic wire transfers processed through Fedwire.

## Entitlement Types
- **send_receive** — Full send and receive wire permissions
- **send_only** — Can initiate wires but not receive
- **receive_only** — Can receive wires but not initiate
- **view_only** — Can view wire activity but cannot initiate or receive

## Required Fields for Provisioning
- `user_id` — The user being entitled
- `access_type` — One of the entitlement types above
- `transaction_limit` — Maximum per-transaction amount (USD)
- `daily_limit` — Maximum daily aggregate amount (USD)

## Business Rules & Constraints
1. Transaction limit cannot exceed the company's organizational limit
2. Daily limit must be ≥ transaction limit
3. Standard transaction limit for new users: $15,000
4. Standard daily limit for new users: $50,000
5. Limit increases above $50,000 require manager approval
6. Limit increases above $100,000 require RM approval
7. Users must be active employees of the company

## Clarifying Questions to Ask
- If request mentions "wire" without specifying domestic or international → ask which type
- If no limit is specified → apply standard limits and note in summary
- If requested limit exceeds company organizational limit → flag for review

## Dependencies
- None for basic access grants
- For companies new to wire: requires backend payment hub setup (EPA equivalent) and processing engine setup (MTS equivalent) before channel entitlement can be granted

## Common Scenarios
- Add a new user with standard wire access
- Increase an existing user's transaction limit
- Downgrade from send_receive to view_only
- Temporary limit increase for a one-time transaction
