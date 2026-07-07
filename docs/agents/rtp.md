# Real-Time Payments (RTP) System — Agent Instructions

## System Overview
The RTP System manages entitlements for the Real-Time Payments network (The Clearing House). RTP enables instant, irrevocable payments 24/7/365. Entitlements control send/receive permissions, request-for-payment capabilities, and per-transaction limits.

## Entitlement Types
- **send_receive** — Full RTP send and receive
- **send_only** — Can send RTP payments only
- **receive_only** — Can receive RTP payments only
- **request_for_payment** — Can send Request for Payment (RfP) messages
- **view_only** — View-only access to RTP activity

## Required Fields for Provisioning
- `user_id` — The user being entitled
- `access_type` — One of the entitlement types above
- `per_transaction_limit` — Maximum per-transaction amount (network max: $1,000,000)

## Business Rules & Constraints
1. RTP transactions are irrevocable — no recalls or reversals
2. Standard per-transaction limit for new users: $25,000
3. Network maximum is $1,000,000 per transaction
4. Company must be enrolled in the RTP network before user entitlements can be granted
5. Request for Payment is a separate entitlement from send/receive
6. 24/7/365 availability means limit monitoring is continuous, not daily-reset

## Clarifying Questions to Ask
- If "real-time payment" or "instant payment" mentioned → confirm RTP vs. FedNow
- If no limit specified → apply standard $25,000 limit

## Dependencies
- Company must have active RTP enrollment
- No multi-hop dependencies for existing RTP companies

## Common Scenarios
- Add RTP send capability for a vendor payments specialist
- Enable Request for Payment for an accounts receivable team member
- Increase per-transaction limit for a treasury manager
