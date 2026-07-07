# Product Requirements Document (PRD)

## Header
- **Project Name:** AI-Powered Entitlements Orchestration Engine
- **PRD ID:** PRD-001
- **Status:** approved
- **Lead Approver:** Nathan
- **Approval Date:** 2026-07-07
- **Operator / Owner:** Anna Lam
- **Intended Demo Context:** Huntington Bank presentation (July 21, 2026). Demonstrates how AI-powered orchestration can reduce commercial banking entitlement provisioning from hours/days to minutes. Also intended to resonate with Scotiabank (via Allison Fleming) and MUFG. Validated by Amanda Carnegie (Comerica/Fifth Third, 12+ years payments entitlements SME) — she confirmed the concept resonates strongly with real-world pain ("I love it") and provided detailed workflow feedback.
- **Stakeholder Review Participants:** Nathan Jewell, Genie Donnelly, Amanda Carnegie (SME), Ammar Ahmed, Jenna Dorsey

---

## 1. Problem Statement

Commercial banks manage customer entitlements — permissions for products like wires, ACH, virtual accounts — across dozens of siloed systems, often 50–70+ separate applications. When a commercial customer requests an entitlement change (e.g., "give my new hire access to send domestic wires and ACH payments"), the current process is:

- **Slow:** Hours to days for a single request due to multi-department handoffs (average 3–5 business days; complex cross-system changes take 2–4 weeks)
- **Fragmented:** A single request passes through 4–6 handoffs across 3+ back-office departments, each managing different systems
- **Error-prone:** Manual data entry across multiple applications with no unified view
- **Opaque:** The customer has no visibility into request status
- **Expensive:** Dedicated operations staff swivel between applications; large banks spend $50–150M+ annually on identity/entitlements operations

The bank representative who answers the phone typically doesn't know which system an entitlement lives in, causing routing delays and further handoffs. Only 43% of bank applications support standardized provisioning, and 40–70% are disconnected from centralized governance.

Post-automation benchmarks show reduction from 14 hours to 2.5 minutes per request, with 90% automation rates achievable and 269–548% ROI demonstrated across industry case studies.

---

## 2. Goals and Non-Goals

### 2.1 Goals

1. Demonstrate an end-to-end AI-powered entitlements orchestration engine that reduces provisioning time from hours to minutes
2. Show intelligent routing where AI determines which systems are involved without requiring human knowledge of system mappings
3. Showcase human-in-the-loop review as a safety mechanism that banks require for compliance — including human oversight of agent-to-customer communication and the ability to intervene when agents misunderstand
4. Highlight integration points with IDV and fraud providers as art-of-the-possible (not our core product — keep lightweight, not the focal point per Nathan)
5. Provide real-time visibility into agent "thinking" so viewers can see AI working step-by-step through the orchestration
6. Build a compelling POC for the Huntington presentation (July 21) that also generalizes to Scotiabank and MUFG
7. Demonstrate MDM (Master Data Management) integration — the system knows who the customer is, what products they have, and uses that context throughout orchestration
8. Show that if a process is defined and logical, it can be orchestrated by AI — complexity only adds implementation time, it doesn't change feasibility
9. Validate the concept with Amanda Carnegie (Comerica entitlements expert) — **validated** in July 1 review session

### 2.2 Non-Goals

- **Building identity verification (IDV)** — Integrate with existing providers (Socure, Jumio, Onfido, LexisNexis), not build our own
- **Building fraud detection** — Integrate with providers (Featurespace, Feedzai, NICE Actimize, SAS), not build our own
- **Production-grade security/compliance** — This is a POC/demo, not production-ready software
- **Consumer banking** — Focus exclusively on commercial/corporate banking
- **Colleague/internal entitlements** — Only customer-facing entitlements (not internal employee access management)
- **Net new customer onboarding** — Focus is on existing customer maintenance (adding users, modifying limits, removing access), not initial customer/product setup, which is a much more complex story (per Nathan/Amanda alignment)
- **Real bank system connectivity** — All banking systems are simulated
- **Replacing the entire bank operations workflow** — Demonstrating the entitlements slice specifically
- **Mobile-native interfaces** — Web only

---

## 3. Users and Use Cases

### 3.1 Primary Users

| User | Role | Context |
|------|------|---------|
| **Bank Customer Representative** | Submits entitlement change requests on behalf of their company | A controller, CFO, or authorized signer at a commercial banking customer (e.g., Ford Motor Company) |
| **Bank Operations Reviewer (Bank Colleague)** | Reviews staged changes, approves/rejects, oversees agent-to-customer communication, and can intervene when agents misunderstand | A back-office operator on the orchestration dashboard |
| **Relationship Manager (RM)** | Receives escalated approvals for high-risk or complex changes, or when customer instructions require RM involvement | May approve remotely; routing driven by risk level, request complexity, or customer-specific MDM instructions |
| **Demo Viewer** | Observes the end-to-end workflow in a presentation setting | Huntington bank executives, Scotiabank/MUFG stakeholders |

### 3.2 Key Use Cases

1. **New User Multi-Product Onboarding:** A customer rep submits a natural language request to grant a new hire access to multiple products simultaneously (e.g., domestic wires + ACH + lockbox). The system verifies identity, routes to the correct system agents, stages changes, and presents them for human review. Demonstrates the orchestrator spawning multiple agents in parallel.

2. **Limit Modification with Clarifying Questions:** A customer requests "increase our wire limit" without specifying domestic or international. The wire agent recognizes the ambiguity and stages a clarifying question for the human-in-the-loop, who triggers communication to the customer. The customer responds, and the agent proceeds with the correct limit change. Demonstrates the agent clarifying questions loop. *(Amanda validated this as a compelling, realistic scenario.)*

3. **Access Removal (Offboarding):** An HR contact requests immediate removal of all access for a departed employee. The system identifies every system the user has entitlements in, stages removal across all of them, and presents a consolidated view for single-click approval.

4. **Simple Entitlement — Account Transfers:** A straightforward channel entitlement (e.g., account transfer access) that only requires updating the channel system with no downstream dependencies — demonstrating the fast path. *(Suggested by Amanda as a "super easy" example.)*

5. **Complex Multi-Hop Entitlement — Wire Setup:** Demonstrates order-of-operations dependencies: the wire agent must set up the customer in the payments hub (EPA equivalent) and the processing engine (MTS equivalent) *before* granting channel entitlements in the digital banking system. Shows sequential tool calls and multi-database writes within a single agent. *(Amanda recommended wire as the best complex-but-manageable example.)*

6. **Temporary Limit Increase with Auto-Rollback:** A customer needs a one-time higher wire limit for a specific transaction. The system grants a temporary increase with a scheduled automatic rollback after a defined period. Demonstrates time-bound entitlements and additional security controls. *(Suggested by Amanda.)*

7. **RM Escalation Path:** A change is flagged as high-risk (e.g., international wire limit increase, multi-affiliate relationship complexity) or the customer's MDM profile indicates "RM must approve." The orchestrator routes the staged change to the Relationship Manager for escalated approval rather than the standard bank colleague. *(Amanda suggested; Nathan endorsed enthusiastically.)*

---

## 4. High-Level Solution Overview

An AI-powered orchestration engine that accepts natural language entitlement change requests from commercial bank customers and fulfills them through a pipeline of:

1. **Request Intake** — Natural language submission via a web portal
2. **Identity Verification** — Simulated third-party IDV integration (referencing Socure, Jumio, etc.)
3. **Fraud Check** — Simulated third-party fraud analysis (referencing Featurespace, Feedzai, etc.)
4. **AI Orchestrator** — A central agent that parses the request, determines which banking systems are involved, and delegates to system-specific agents
5. **System-Specific AI Agents** — ~15 agents, each an "expert" on a particular banking system, that stage proposed entitlement changes
6. **Human-in-the-Loop Review** — A staging area where a bank operations reviewer can see current state vs. proposed changes and approve/reject per-system
7. **MCP Server Provisioning** — Upon approval, agents write changes to system databases via Model Context Protocol servers
8. **Confirmation** — Customer receives notification of completed changes

The entire flow is visible in real-time, showing each agent's progress as it works.

---

## 5. Functional Scope

### 5.1 In Scope

#### Request Intake
- Natural language text input via web portal
- Support for requests spanning multiple products and systems in a single submission
- Capture: customer company, requestor identity, target user(s), desired entitlements, limits/constraints
- Request types: add access, remove access, modify limits, multi-product onboarding

#### Identity Verification (Simulated)
- Simulated IDV flow with realistic UX referencing Socure/Jumio/Onfido/LexisNexis
- Pass/fail/pending status display
- Blocks downstream processing on failure

#### Fraud Check (Simulated)
- Simulated fraud analysis with realistic UX referencing Featurespace/Feedzai/NICE Actimize/SAS
- Anomaly detection display (unusual patterns, suspicious timing, risk signals)
- Clear/flagged/blocked status display
- Blocks downstream processing on failure

#### MDM (Master Data Management) Context
- System maintains a customer master record: company identity, products subscribed, authorized signers, customer-specific instructions
- Orchestrator and agents reference MDM context to understand what the customer has and what they're eligible for
- Customer-specific routing rules (e.g., "RM must approve all wire changes") drive escalation paths
- MDM context is displayed in the UI so the bank colleague sees the full customer picture

#### AI Orchestrator Agent
- Parses natural language to determine products, entitlement types, downstream systems, and dependencies
- Determines order of operations when systems have sequencing requirements (e.g., backend processing engine must be set up before channel entitlements can be granted)
- Delegates to system-specific agents — spawning one agent per product/system identified
- Tracks overall progress across all spawned agents
- Generates summary of planned actions for human review
- Real-time visibility into orchestration logic
- Routes to RM for escalated approval when risk, complexity, or customer instructions require it

#### System-Specific AI Agents (~15 systems)
- Domestic Wire Transfer System
- International Wire Transfer System
- ACH Payment System
- Virtual Account Management System
- Real-Time Payments (RTP) System
- Check Processing System
- Card Payment System
- Trade Finance System
- FX/Foreign Exchange System
- Cash Management System
- Lockbox System
- Positive Pay System
- Account Reconciliation System
- Billing/Invoicing System
- Commercial Lending System

Each agent:
- References a **markdown instruction file** containing everything about that product's entitlement model, constraints, required fields, and provisioning logic (Nathan: "real instruction files that tell you how the application works")
- Looks up existing records, checks current entitlements
- Determines if it has **clarifying questions** (e.g., "you mentioned wire limit but didn't specify domestic or international")
- If questions exist: stages them for the human-in-the-loop on the orchestration dashboard
- If no questions: stages proposed changes
- May need to write to **multiple downstream systems** in a defined sequence (e.g., wire agent writes to payments hub first, then processing engine, then channel system)
- Reports back to orchestrator with status

#### Agent Clarifying Questions Loop
- When an agent has questions, they are staged on the orchestration dashboard for the bank colleague to review
- The bank colleague reviews the question, can edit or approve it, then triggers communication to the customer
- Customer responds; the response is logged to the orchestration database and pushed back to the agent
- The agent reads the response and determines if it has further questions (loop continues) or can proceed to stage changes
- The human-in-the-loop can intervene at any point — e.g., if the agent keeps asking questions and is clearly misunderstanding the situation, the human can step in directly (Nathan: "this is the third question, clearly the agent's misunderstanding and I need to intervene")
- All communications (sent and received) are logged to maintain full context throughout the process

#### Human-in-the-Loop Review & Approval
- **Orchestration dashboard** where bank colleagues monitor all active requests and agent activity
- Staging area showing: original request, IDV result, per-system current state vs. proposed changes with plain-language summary
- Approve all, reject all, or approve/reject per-system
- Escalation to RM when triggered by risk level, complexity, or customer-specific MDM instructions
- Notes/comments capability
- Approval triggers provisioning; rejection sends back to orchestrator with feedback

#### MCP Server Provisioning
- AI agents write approved changes to system databases via MCP servers
- Audit logging of every change
- Transactional integrity (all-or-nothing for multi-system changes)

#### CRM Integration (Simulated)
- After provisioning, system writes a summary record to the CRM (e.g., Salesforce mock) — logging what entitlements were changed, when, and by whose request
- Demonstrates that all customer activity is reflected back to the RM's view of the customer
- Simulated with realistic UX showing what a Salesforce integration would look like
*(Amanda highlighted CRM connection as a major value-add; Nathan endorsed as a mock integration)*

#### Confirmation & Customer Communication
- Generated confirmation message with: what changed, which systems, effective timing
- Customer representative receives notification that the request is fulfilled
- Human-in-the-loop is notified of completion and can trigger the final customer communication
- Full audit trail maintained — every agent action, human decision, and customer communication is logged with timestamps

### 5.2 Out of Scope

- Real IDV provider API integration
- Real fraud provider API integration
- Real banking system connectivity
- Consumer banking entitlements
- Internal/colleague entitlements
- Net new customer/product onboarding (only existing customer maintenance)
- Product eligibility / suitability engine (noted as future opportunity per Ammar/Amanda)
- DocuSign / document package automation (noted as future opportunity per Ammar/Amanda)
- Data cleanup orchestration (noted as future opportunity per Amanda)
- Multi-tenant deployment
- Production security hardening
- Mobile interfaces
- Internationalization/localization

---

## 6. User Experience Expectations

### Overall Layout
- Dark, slate-based theme consistent with the repo's design system (`bg-slate-950`, emerald accents)
- App shell: Header → Debug Panel (optional) → Main content
- shadcn/ui primitives throughout

### Key Surfaces

**1. Request Intake Screen**
- Clean, focused input surface where the customer representative types their natural language request
- Context fields for customer company and requestor identity
- Submit action initiates the pipeline

**2. Pipeline Progress View**
- Real-time step-by-step visualization of the orchestration pipeline
- Each stage (IDV → Orchestrator → Agents → Review → Provisioning → CRM) shown with status indicators
- Agent "thinking" visible: show which systems the orchestrator identified, which agents are spawned, what each agent found and staged
- Show tool calls in sequence when an agent writes to multiple systems (e.g., "calling EPA tool → completed → calling MTS tool")
- Animated/progressive — viewers should see the AI working, not just a loading spinner

**3. Agent Activity Panel**
- Split layout for the orchestration phase:
  - Left column (`lg:w-1/3`): Conversational log of orchestrator decisions and agent actions, including clarifying questions staged by agents and customer responses
  - Right column (`lg:w-2/3`): Structured view of staged changes per system, with MDM customer context displayed
- Each agent's work shown as it completes: system identified → existing state looked up → clarifying questions (if any) → proposed change staged
- When clarifying questions are in play: show the question, the human's review/send action, and the customer's response flowing back to the agent

**4. Orchestration Dashboard (Bank Colleague View)**
- Central hub for the bank colleague monitoring all active requests
- Shows: pending agent questions awaiting human review, staged changes awaiting approval, RM escalations in progress
- Customer context from MDM prominently displayed (company, products, authorized signers, special instructions)
- Ability to review, edit, or approve agent-generated questions before they're sent to the customer
- Ability to intervene directly when an agent is misunderstanding the situation

**5. Human Review / Staging Area**
- Consolidated view of all proposed changes
- Per-system cards showing: current state, proposed change, plain-language explanation
- Approve/reject controls (global and per-system)
- Escalation option to route to RM for approval
- IDV result displayed as summary badge

**6. End-to-End Logging View**
- Timestamped log of every action: agent decisions, tool calls, human approvals, customer communications sent and received
- Nathan: "I want to have an end-to-end logging view that shows everything's logged every step of the way"
- Critical for compliance storytelling — this is a client-facing use case taking important actions per the client's direction

**7. Confirmation Screen**
- Summary of what was provisioned
- CRM write-back confirmation
- Audit trail reference

### Demo Experience
- The demo should feel like watching a well-orchestrated process unfold in real-time
- Total end-to-end flow should complete in under 2 minutes
- Debug panel available for demo operators to select preset scenarios, switch personas, and trigger specific flows

---

## 7. Data and Integrations

### Key Data Entities
- **Customer Companies (MDM)** — Commercial banking customers (e.g., Ford Motor Company, Acme Corp) with master data: products subscribed, authorized signers, customer-specific instructions/preferences, RM assignment, multi-affiliate relationships
- **Users** — Individuals within customer companies who receive entitlements
- **Entitlements** — Product-specific permissions with attributes (access type, limits, effective dates, temporary vs. permanent)
- **Banking Systems** — The ~15 simulated systems, each with its own data model and agent instruction file
- **Requests** — Entitlement change requests with full lifecycle tracking
- **Agent Communications** — Clarifying questions staged by agents, customer responses, human interventions — all logged with timestamps
- **Audit Log** — Every agent action, human decision, customer communication, and provisioning event with timestamps
- **CRM Records** — Summary records written back to CRM after provisioning

### Data Layer
- **Supabase (Postgres)** as the system of record for all simulated banking system data
- Separate logical schemas or tables per simulated banking system
- Seed data: synthetic companies, users, and existing entitlements to make demo scenarios realistic
- All data is synthetic — no real PII (per `discipline-no-pii-no-secrets` skill)

### AI Integration
- **AWS Bedrock (Claude)** for the orchestrator agent and system-specific agents
- MCP (Model Context Protocol) servers as the interface between AI agents and system databases

### External Integrations (Simulated)
- IDV provider integration — simulated with realistic delays and UX
- Fraud check provider integration — simulated with realistic delays and UX

---

## 8. Non-Functional Requirements

- **Performance:** End-to-end demo flow completes in under 2 minutes. Each pipeline stage provides visual feedback within 2 seconds of starting.
- **Observability:** Every step in the workflow is visible and traceable in the UI. Agent decisions, system lookups, and staged changes are all logged and displayed.
- **Scalability:** Architecture conceptually supports N systems, even though the demo shows ~15. Adding a new simulated system should be straightforward.
- **Security:** MCP servers demonstrate principle of least privilege — agents can only write to their specific system. No real PII in any data. No secrets committed to the repository.
- **Accessibility:** Baseline WCAG 2.1 AA compliance for demo surfaces (keyboard navigation, sufficient contrast, screen-reader-friendly labels).
- **Reliability:** Demo should work reliably for a live presentation. Graceful error handling if an AI call fails.

---

## 9. Phasing and Commercialization Targets

### Target Phases for This PRD: Protolite + Prototype

#### Phase 1 — Protolite
A small number of clickable, navigable screens sufficient for demo recordings and concept validation:
- Request intake screen with natural language input
- Pipeline progress visualization (IDV → Orchestration → Agents → Review)
- Agent activity view showing real-time agent "thinking"
- Clarifying questions loop: agent asks question → human reviews → customer responds → agent proceeds
- Human review staging area with approve/reject
- Confirmation screen with audit trail summary
- Pre-seeded MDM data showing customer context (products, authorized signers)
- Pre-seeded demo data for the "New User Multi-Product Onboarding" flow and the "Limit Modification with Clarifying Questions" flow
- Simulated IDV step (lightweight pass-through — not the focal point per Nathan)
- At least 5–6 of the simulated systems active (Domestic Wire, International Wire, ACH, Lockbox, and 1–2 others per Nathan's guidance)

#### Phase 2 — Prototype
A largely functional application that can be navigated end-to-end and used to demonstrate real functionality:
- All 15 simulated banking systems with agents, each referencing markdown instruction files
- AI orchestrator using AWS Bedrock (Claude) for real natural language parsing and routing
- System-specific agents with real AI reasoning (not hardcoded flows — Nathan: "I really want it to work, not just be blocked")
- MCP server integration for provisioning
- All 7 demo flows functional (new user onboarding, limit modification with clarifying questions, access removal, simple entitlement, complex multi-hop, temporary limit, RM escalation)
- MDM integration showing customer context, products, authorized signers, customer-specific routing rules
- Multi-hop dependency sequencing demonstrated (e.g., wire setup across payments hub → processing engine → channel)
- RM escalation path for high-risk or customer-preference-driven approvals
- CRM write-back mock (Salesforce-style) showing entitlement changes logged to customer record
- Multiple seeded customer companies with realistic data and varying complexity profiles
- Selective per-system approval in the review stage
- Full end-to-end audit trail with timestamps for every agent action, human decision, and customer communication
- Debug panel with scenario selector and persona switcher

---

## 10. Success Criteria

1. **End-to-end flow works:** A viewer can watch a natural language request go from intake through IDV, AI orchestration, human review, provisioning, and confirmation — all within 2 minutes
2. **AI routing is visible and correct:** The orchestrator correctly identifies which systems are involved, determines order of operations when dependencies exist, and delegates appropriately
3. **Clarifying questions loop works:** An agent can recognize ambiguity, stage a question for human review, and incorporate the customer's response before proceeding
4. **Human review is compelling:** The staging area clearly shows current state vs. proposed changes in plain language, with the ability to intervene in agent-customer communication
5. **Multi-system coordination is demonstrated:** At least one flow touches 3+ systems simultaneously and shows multi-hop sequencing (backend before channel)
6. **RM escalation is demonstrated:** At least one flow shows routing to the RM based on risk, complexity, or customer-specific instructions
7. **The demo generalizes:** Nothing in the UI or flow is Huntington-specific; the same demo works for Scotiabank and MUFG conversations
8. **Amanda Carnegie validation:** Confirmed — the concept resonated strongly during the July 1 review session
9. **Technical credibility:** The architecture (MCP servers, system-specific agents, orchestrator pattern, markdown instruction files) is technically sound enough that a bank's technology team would find it credible
10. **Complexity is an asset, not a blocker:** The demo conveys that if a process is defined and logical, it can be orchestrated — complexity just adds implementation time (per Nathan's framing)

---

## 11. Risks and Open Questions

### Risks

| Risk | Impact | Mitigation |
|------|--------|------------|
| AWS Bedrock latency makes demo feel slow | Demo loses impact if agents take too long | Implement streaming responses; cache common patterns; have fallback pre-computed responses |
| Nathan out until July 13 — only 6 working days before July 21 presentation | Tight timeline for build + review | Begin PRD/backlog work now; implementation starts immediately upon approval |
| 15 simulated systems is ambitious | May not complete all system agents in time | Prioritize 5–7 core systems for Protolite; expand to 15 in Prototype |
| MCP server pattern is still emerging | Limited tooling and documentation | Start with direct database writes behind an MCP-like abstraction; can adopt real MCP later |
| Demo environment stability for live presentation | Live AI calls could fail during presentation | Build in graceful degradation; have recorded backup |

### Open Questions

- [ ] Deployment target for the demo — local laptop or cloud-deployed? (Deferred per user direction)
- [ ] Does Huntington have specific products/systems they want to see in the 15 simulated systems?
- [x] Any specific scenarios Amanda Carnegie suggests for demo inclusion? — **Resolved:** Wire limit clarifying questions, temporary limit increase with auto-rollback, RM escalation, account transfers as simple example, multi-hop wire setup (EPA → MTS → channel)
- [ ] Should the request intake support voice/transcript input in addition to typed text? (Deferred — text only for now)
- [ ] Preferred Bedrock model version and region for AWS Bedrock integration?
- [ ] How to position IDV without it becoming a distraction — Amanda warned that viewers may fixate on KYB vs. IDV and authorized-person verification ("is it the individual or who is really authorized to request a change?"). Nathan is considering whether to include it at all or keep it very minimal.
- [ ] Detailed entitlement field definitions per product — need SME input for each system's instruction file

### Stakeholder Feedback Captured (July 1 Review)

The following ideas were raised during the Amanda Carnegie review session and are captured here for future consideration. Items marked with ★ are incorporated into the current PRD scope; others are deferred.

| Idea | Source | Status |
|------|--------|--------|
| ★ Agent clarifying questions loop | Nathan | In scope |
| ★ MDM integration for customer context | Nathan/Genie | In scope |
| ★ Wire as complex-but-manageable demo example | Amanda | In scope |
| ★ Account transfers as simple example | Amanda | In scope |
| ★ Temporary limit increase with auto-rollback | Amanda | In scope |
| ★ RM escalation routing | Amanda/Nathan | In scope |
| ★ Customer-specific routing rules from MDM | Nathan | In scope |
| ★ CRM write-back (Salesforce mock) | Amanda/Nathan | In scope |
| ★ Multi-hop sequencing (PEP/EPA/MTS before channel) | Amanda | In scope |
| Eligibility/suitability pre-check for products | Ammar/Amanda | Deferred — future opportunity |
| RM mobile/on-the-go request submission | Ammar | Deferred |
| DocuSign / document package automation | Ammar/Amanda | Deferred |
| Data cleanup orchestration campaigns | Amanda | Deferred |
| Intake standardization even without backend automation | Amanda | Implicit in design |

---

## Change Log

| Date | Change | Author |
|------|--------|--------|
| 2026-07-07 | Initial PRD drafted from requirements document | AI (Function 1) |
| 2026-07-07 | Incorporated feedback from July 1 Amanda Carnegie review session transcript: added clarifying questions loop, MDM integration, RM escalation, temporary limits, CRM integration, multi-hop dependencies, agent instruction files, 7 use cases (up from 4), existing-customer focus clarification, stakeholder feedback table | AI (Function 1) |
| 2026-07-07 | PRD approved by Nathan | Human |
