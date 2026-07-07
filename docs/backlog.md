# Delivery Backlog

## Header
- **Related PRD:** PRD-001 (AI-Powered Entitlements Orchestration Engine)
- **Current Phase Target:** Protolite + Prototype
- **Status:** active
- **Last Updated:** 2026-07-07

## Detailed Delivery Status
- **Rough Percentage Complete:** 22 / 44 User Stories
- **Progress:**
  - drafting - Phase 1 - Protolite
    - drafting - Feature F-001 - Project Scaffolding & App Shell
      - drafting - US-001 - Next.js Project Initialization
      - drafting - US-002 - App Shell & Layout
      - drafting - US-003 - Shared UI Primitives
    - drafting - Feature F-002 - Data Layer, Schema & Seed Data
      - drafting - US-004 - Supabase Setup & Core Schema
      - drafting - US-005 - MDM & Customer Master Data
      - drafting - US-006 - Banking System Seed Data & Agent Instruction Files
      - drafting - US-007 - Demo Scenario Seed Data
    - drafting - Feature F-003 - Request Intake & Simulated Verification
      - drafting - US-008 - Request Intake Screen
      - drafting - US-009 - Simulated IDV Step
      - drafting - US-010 - Simulated Fraud Check Step
    - drafting - Feature F-004 - Orchestration Engine & System Agents (Core)
      - drafting - US-011 - Orchestrator Request Parser & Router
      - drafting - US-012 - System Agent Framework
      - drafting - US-013 - Core System Agents (6 Systems)
      - drafting - US-014 - Agent Clarifying Questions Logic
    - drafting - Feature F-005 - Pipeline UI, Agent Activity & Clarifying Questions
      - drafting - US-015 - Pipeline Progress View
      - drafting - US-016 - Agent Activity Panel
      - drafting - US-017 - Clarifying Questions UI Loop
    - drafting - Feature F-006 - Human Review, Provisioning & Confirmation
      - drafting - US-018 - Orchestration Dashboard & MDM Context Display
      - drafting - US-019 - Staging Area with Approve/Reject
      - drafting - US-020 - Provisioning & Database Writes
      - drafting - US-021 - Confirmation Screen & Audit Trail
      - drafting - US-022 - End-to-End Protolite Demo Flows
  - drafting - Phase 2 - Prototype
    - drafting - Feature F-007 - AWS Bedrock AI Integration
      - drafting - US-023 - Bedrock Client & Orchestrator AI
      - drafting - US-024 - System Agent AI Reasoning
      - drafting - US-025 - Streaming Responses & Real-Time UI
    - drafting - Feature F-008 - Full System Agent Expansion
      - drafting - US-026 - Remaining 9 System Agents & Instruction Files
      - drafting - US-027 - Expanded System Seed Data
    - drafting - Feature F-009 - Advanced Orchestration Features
      - drafting - US-028 - RM Escalation Routing
      - drafting - US-029 - Customer-Specific MDM Routing Rules
      - drafting - US-030 - Temporary Entitlements with Auto-Rollback
      - drafting - US-031 - Multi-Hop Dependency Sequencing
    - drafting - Feature F-010 - CRM Integration, Logging & Audit
      - drafting - US-032 - CRM Write-Back (Salesforce Mock)
      - drafting - US-033 - End-to-End Logging View
    - drafting - Feature F-011 - Complete Demo Flows
      - drafting - US-034 - Access Removal Flow
      - drafting - US-035 - Simple Entitlement Flow (Account Transfers)
      - drafting - US-036 - Complex Multi-Hop Flow (Wire Setup)
      - drafting - US-037 - Temporary Limit Increase Flow
      - drafting - US-038 - RM Escalation Flow
      - drafting - US-039 - Multiple Customer Company Profiles
    - drafting - Feature F-012 - Debug Panel & Demo Polish
      - drafting - US-040 - Debug Panel with Scenario Selector
      - drafting - US-041 - Persona Switcher
      - drafting - US-042 - Error Handling & Graceful Degradation
      - drafting - US-043 - Presentation Polish & Performance
      - drafting - US-044 - End-to-End Prototype QA

---

## Phase 1 — Protolite

### Feature F-001 — Project Scaffolding & App Shell
- **Status:** complete
- **Intent:** Establish the foundational project infrastructure with Next.js, TypeScript, Tailwind, shadcn/ui, and the app shell layout
- **Commercialization Level:** Protolite
- **Branch Name:** feature/F-001-project-scaffolding
- **Dependencies:** None
- **Notes:** This is the foundation. Everything else depends on this.

#### User Story US-001 — Next.js Project Initialization
- **Status:** in_development
- **Type:** infrastructure
- **User / System Value:** Developers need a working Next.js + TypeScript project with Tailwind CSS and shadcn/ui configured to begin building UI surfaces
- **Acceptance Criteria:**
  - AC-1: Next.js app created with TypeScript, App Router, and Tailwind CSS
  - AC-2: shadcn/ui initialized with dark theme configuration using the repo's design tokens (slate-950, emerald accents)
  - AC-3: ESLint and Prettier configured
  - AC-4: `pnpm install`, `pnpm lint`, `pnpm typecheck`, and `pnpm build` all pass
  - AC-5: `.env.example` created with placeholder variables (no real secrets)
- **Test Expectations (Structured):**
  - Unit: N/A (infrastructure)
  - Integration: N/A
  - UI / E2E: N/A
  - Manual QA: Verify `pnpm dev` starts and renders a blank page with correct theme
- **Out of Scope:**
  - Database setup (F-002)
  - Component library beyond shadcn/ui defaults

#### User Story US-002 — App Shell & Layout
- **Status:** in_development
- **Type:** user-facing
- **User / System Value:** All users see a consistent app shell with header, optional debug panel, and main content area per the UI design contract
- **Acceptance Criteria:**
  - AC-1: App shell renders with Header → Debug Panel (collapsible) → Main content structure
  - AC-2: Header displays project name/logo, is styled per the dark slate theme
  - AC-3: Debug panel is clearly labeled "Debug Panel" with centered label, starts collapsed
  - AC-4: Main content area fills remaining viewport with responsive behavior
  - AC-5: Basic page routing works (at minimum: `/` home, `/request` intake, `/dashboard` for operations)
- **Test Expectations (Structured):**
  - Unit: Layout component renders correct structure
  - Integration: N/A
  - UI / E2E: Shell renders at desktop viewport with correct spacing
  - Manual QA: Verify dark theme, debug panel toggle, responsive behavior
- **Out of Scope:**
  - Page content (handled by feature-specific stories)

#### User Story US-003 — Shared UI Primitives
- **Status:** in_development
- **Type:** infrastructure
- **User / System Value:** Reusable UI components are available for all features to use, ensuring visual consistency and compliance with DRY skill
- **Acceptance Criteria:**
  - AC-1: shadcn/ui components installed: Button, Card, Input, Textarea, Badge, Dialog, Tabs, Select, ScrollArea
  - AC-2: `cn` utility helper available at `src/lib/utils`
  - AC-3: Status badge component created for pipeline stages (pending, in-progress, complete, failed)
  - AC-4: All components render correctly in dark theme
- **Test Expectations (Structured):**
  - Unit: Status badge renders correct variant for each status
  - Integration: N/A
  - UI / E2E: N/A
  - Manual QA: Visual check of component variants
- **Out of Scope:**
  - Feature-specific components

---

### Feature F-002 — Data Layer, Schema & Seed Data
- **Status:** ready_for_dev
- **Intent:** Create the Supabase database schema for banking systems, MDM, and seed realistic demo data for Protolite flows
- **Commercialization Level:** Protolite
- **Branch Name:** feature/F-002-data-layer
- **Dependencies:** F-001 (project infrastructure)
- **Notes:** Schema follows Supabase/Postgres conventions skill. All data is synthetic per no-PII skill.

#### User Story US-004 — Supabase Setup & Core Schema
- **Status:** ready_for_dev
- **Type:** infrastructure
- **User / System Value:** A structured database exists to store requests, entitlements, audit logs, and orchestration state
- **Acceptance Criteria:**
  - AC-1: Supabase project connected (local or cloud, `.env.example` updated)
  - AC-2: Core tables created with snake_case naming and UUID primary keys:
    - `requests` — entitlement change requests with lifecycle status
    - `audit_log` — timestamped log of every action
    - `agent_communications` — clarifying questions and responses
  - AC-3: Repository/data-access layer established (no scattered Supabase calls per skill)
  - AC-4: Migration files or schema SQL tracked in repo
- **Test Expectations (Structured):**
  - Unit: Repository functions return expected shapes
  - Integration: Can insert and read from each core table
  - UI / E2E: N/A
  - Manual QA: Verify tables exist in Supabase dashboard
- **Out of Scope:**
  - Banking system-specific tables (US-006)
  - MDM tables (US-005)

#### User Story US-005 — MDM & Customer Master Data
- **Status:** ready_for_dev
- **Type:** infrastructure
- **User / System Value:** The system has customer master data (companies, authorized signers, products, RM assignments, routing rules) that the orchestrator and agents can reference
- **Acceptance Criteria:**
  - AC-1: Tables created:
    - `companies` — id, name, industry, rm_id, routing_rules (JSONB), created_at
    - `company_users` — id, company_id, name, role, email, is_authorized_signer, status
    - `company_products` — company_id, system_id, is_active, enrolled_date
    - `company_routing_rules` — company_id, rule_type, condition, action (e.g., "RM must approve wire changes")
  - AC-2: Relationships defined with foreign keys
  - AC-3: Repository functions for looking up company context by ID or name
  - AC-4: At least 3 synthetic companies seeded (e.g., "Ford Motor Company", "Acme Corp", "GlobalTech Industries")
- **Test Expectations (Structured):**
  - Unit: Company lookup returns correct products and authorized signers
  - Integration: MDM query returns full company context with relationships
  - UI / E2E: N/A
  - Manual QA: Verify seed data is realistic and contains no real PII
- **Out of Scope:**
  - UI display of MDM data (F-006)

#### User Story US-006 — Banking System Seed Data & Agent Instruction Files
- **Status:** ready_for_dev
- **Type:** infrastructure
- **User / System Value:** Each simulated banking system has a data model, seed records, and an agent instruction markdown file so agents know how to process entitlements for that system
- **Acceptance Criteria:**
  - AC-1: `banking_systems` table created — id, name, code, description, is_active
  - AC-2: Per-system entitlement tables for 6 core systems (Domestic Wire, International Wire, ACH, Lockbox, RTP, Cash Management):
    - Each has: user entitlements, system-specific fields (limits, access types), status
  - AC-3: Markdown instruction files created at `docs/agents/` for each of the 6 core systems containing:
    - System description and purpose
    - Entitlement types available
    - Required fields for provisioning
    - Constraints and business rules
    - Order-of-operations dependencies (if any)
  - AC-4: Seed entitlement records for existing users at seeded companies
- **Test Expectations (Structured):**
  - Unit: Can query entitlements by company + user + system
  - Integration: Agent instruction files are readable and well-structured
  - UI / E2E: N/A
  - Manual QA: Review instruction files for accuracy and completeness
- **Out of Scope:**
  - Remaining 9 systems (US-026 in Prototype)

#### User Story US-007 — Demo Scenario Seed Data
- **Status:** ready_for_dev
- **Type:** infrastructure
- **User / System Value:** Pre-configured data ensures the two Protolite demo flows work end-to-end with realistic results
- **Acceptance Criteria:**
  - AC-1: **Flow 1 setup (Multi-Product Onboarding):** "Ford Motor Company" has a new user "Nathan" who needs Domestic Wire + ACH access. Nathan exists in `company_users` but has no entitlements yet. Ford has both products active.
  - AC-2: **Flow 2 setup (Limit Modification + Clarifying Questions):** "Acme Corp" has an existing user with wire access. Current domestic wire limit is $30,000. Both domestic and international wire products are active for Acme (enabling the "which type?" clarifying question).
  - AC-3: Seed data script is idempotent (can be re-run safely)
  - AC-4: All seed data is synthetic with no real PII
- **Test Expectations (Structured):**
  - Unit: Seed script runs without errors
  - Integration: Querying seeded data returns expected demo state
  - UI / E2E: N/A
  - Manual QA: Walk through expected demo state for both flows
- **Out of Scope:**
  - Prototype scenario data (US-039)

---

### Feature F-003 — Request Intake & Simulated Verification
- **Status:** ready_for_dev
- **Intent:** Build the request intake screen where customers submit natural language entitlement requests, plus lightweight simulated IDV and fraud check steps
- **Commercialization Level:** Protolite
- **Branch Name:** feature/F-003-request-intake
- **Dependencies:** F-001 (app shell), F-002 (data layer)

#### User Story US-008 — Request Intake Screen
- **Status:** ready_for_dev
- **Type:** user-facing
- **User / System Value:** A bank customer representative can submit a natural language entitlement change request through a clean, focused input surface
- **Acceptance Criteria:**
  - AC-1: Request intake screen at `/request` with:
    - Customer company selector (dropdown populated from `companies` table)
    - Requestor identity field (populated from `company_users` for selected company, filtered to authorized signers)
    - Target user field (select which user the entitlement change is for)
    - Large text area for natural language request
  - AC-2: Submit button creates a `request` record in the database with status `submitted`
  - AC-3: After submission, user is redirected to the pipeline progress view for that request
  - AC-4: Input validation prevents empty submissions
  - AC-5: UI follows dark slate theme with shadcn/ui components
- **Test Expectations (Structured):**
  - Unit: Form validation rejects empty fields
  - Integration: Submission creates a database record with correct fields
  - UI / E2E: Full form fill and submit flow
  - Manual QA: Visual check of layout, theme, responsiveness
- **Out of Scope:**
  - Voice/transcript input
  - Real AI parsing of the request text (Prototype)

#### User Story US-009 — Simulated IDV Step
- **Status:** ready_for_dev
- **Type:** user-facing
- **User / System Value:** The demo shows a lightweight IDV verification step to tell the integration story without it being the focal point
- **Acceptance Criteria:**
  - AC-1: After request submission, a simulated IDV step runs with a brief animated delay (1–2 seconds)
  - AC-2: IDV step displays a provider reference (e.g., LexisNexis logo/name) to show "art of the possible"
  - AC-3: IDV result is always "pass" in Protolite (no failure path needed yet)
  - AC-4: IDV status is recorded in the request record and displayed as a badge in the pipeline view
  - AC-5: Visual treatment is polished but clearly not the focal point — small card or inline step, not a full screen
- **Test Expectations (Structured):**
  - Unit: IDV simulation returns pass status after delay
  - Integration: Request record updated with IDV result
  - UI / E2E: IDV step renders with provider branding and passes
  - Manual QA: Verify it looks realistic but lightweight
- **Out of Scope:**
  - IDV failure paths
  - Real provider API calls

#### User Story US-010 — Simulated Fraud Check Step
- **Status:** ready_for_dev
- **Type:** user-facing
- **User / System Value:** The demo shows a fraud check integration point as part of the pipeline storytelling
- **Acceptance Criteria:**
  - AC-1: After IDV passes, a simulated fraud check runs with a brief animated delay (1–2 seconds)
  - AC-2: Fraud check displays a provider reference (e.g., Featurespace or NICE Actimize name)
  - AC-3: Fraud check result is always "clear" in Protolite
  - AC-4: Fraud status recorded in request record and displayed as a badge
  - AC-5: Visual treatment matches IDV — lightweight inline step
- **Test Expectations (Structured):**
  - Unit: Fraud check simulation returns clear status after delay
  - Integration: Request record updated with fraud result
  - UI / E2E: Fraud step renders and clears
  - Manual QA: Verify visual consistency with IDV step
- **Out of Scope:**
  - Fraud failure/flagged paths
  - Real provider API calls

---

### Feature F-004 — Orchestration Engine & System Agents (Core)
- **Status:** ready_for_dev
- **Intent:** Build the orchestrator that parses requests, determines which systems are involved, spawns system agents, and the core set of 6 system agents with clarifying questions capability
- **Commercialization Level:** Protolite
- **Branch Name:** feature/F-004-orchestration-engine
- **Dependencies:** F-002 (data layer with schemas, seed data, instruction files)
- **Notes:** In Protolite, orchestration logic is deterministic/scripted for the 2 demo flows. Real AI reasoning is Prototype (F-007).

#### User Story US-011 — Orchestrator Request Parser & Router
- **Status:** ready_for_dev
- **Type:** internal
- **User / System Value:** The orchestrator can take a natural language request and determine which banking systems and entitlement types are involved, then delegate to the correct system agents
- **Acceptance Criteria:**
  - AC-1: Orchestrator service accepts a request record and parses it to extract:
    - Target products/systems (e.g., "domestic wire", "ACH")
    - Request type (add access, modify limit, remove access)
    - Any mentioned constraints (limits, effective dates)
  - AC-2: Orchestrator maps extracted products to banking system IDs
  - AC-3: Orchestrator creates agent task records for each identified system
  - AC-4: Orchestrator determines order of operations if systems have dependencies
  - AC-5: Orchestrator state is tracked in the database (status, identified systems, spawned agents)
  - AC-6: In Protolite, parsing uses keyword matching / deterministic logic (not AI)
- **Test Expectations (Structured):**
  - Unit: Parser extracts correct systems from test request strings (e.g., "domestic wire and ACH" → [domestic_wire, ach])
  - Unit: Dependency ordering is correct (e.g., wire backend before channel)
  - Integration: Full parse-and-delegate flow creates correct agent task records
  - UI / E2E: N/A
  - Manual QA: Walk through both demo request strings
- **Out of Scope:**
  - Real NLP/AI parsing (F-007)
  - RM escalation routing (F-009)

#### User Story US-012 — System Agent Framework
- **Status:** ready_for_dev
- **Type:** internal
- **User / System Value:** A reusable framework exists for system agents so new agents can be added without duplicating logic (per DRY skill)
- **Acceptance Criteria:**
  - AC-1: Base agent class/interface defined with:
    - `loadInstructions()` — reads the system's markdown instruction file
    - `lookupExistingEntitlements(companyId, userId)` — queries current state
    - `analyzeRequest(request, context)` — determines if clarifying questions are needed or changes can be staged
    - `stageChanges(changes)` — writes proposed changes to staging tables
    - `stageClarifyingQuestion(question)` — creates a communication record
  - AC-2: Agent framework handles the clarifying questions loop: stage question → wait for response → re-analyze
  - AC-3: Each agent task has a status lifecycle: `pending` → `analyzing` → `awaiting_clarification` → `changes_staged` → `approved` → `provisioned`
  - AC-4: Agent results (staged changes, questions) are written to the database for UI consumption
- **Test Expectations (Structured):**
  - Unit: Base agent lifecycle transitions are valid
  - Unit: Agent reads instruction file correctly
  - Integration: Agent can stage changes and clarifying questions to DB
  - UI / E2E: N/A
  - Manual QA: N/A
- **Out of Scope:**
  - Specific system implementations (US-013)
  - AI-powered analysis (F-007)

#### User Story US-013 — Core System Agents (6 Systems)
- **Status:** ready_for_dev
- **Type:** internal
- **User / System Value:** Six system-specific agents exist that can look up existing entitlements, determine if questions are needed, and stage proposed changes for their respective systems
- **Acceptance Criteria:**
  - AC-1: Agents implemented for: Domestic Wire, International Wire, ACH, Lockbox, RTP, Cash Management
  - AC-2: Each agent loads its markdown instruction file from `docs/agents/`
  - AC-3: Each agent can look up existing entitlements for a company/user in its system
  - AC-4: Each agent can stage proposed changes (add access, modify limits, remove access)
  - AC-5: Wire agents understand the domestic/international distinction and can flag ambiguity
  - AC-6: In Protolite, agent analysis is deterministic (scripted responses matching demo scenarios)
- **Test Expectations (Structured):**
  - Unit: Each agent returns correct staged changes for known demo inputs
  - Unit: Wire agent flags ambiguity when request says "wire" without specifying type
  - Integration: Agent writes staged changes to the correct system-specific tables
  - UI / E2E: N/A
  - Manual QA: Verify staged changes match expected demo outputs
- **Out of Scope:**
  - AI-powered agent reasoning (F-007)
  - Remaining 9 systems (F-008)

#### User Story US-014 — Agent Clarifying Questions Logic
- **Status:** ready_for_dev
- **Type:** internal
- **User / System Value:** Agents can identify when a request is ambiguous, stage clarifying questions, receive customer responses via the human-in-the-loop, and proceed with the correct action
- **Acceptance Criteria:**
  - AC-1: When an agent determines a request is ambiguous, it stages a clarifying question in `agent_communications` with type `question`
  - AC-2: Agent task status moves to `awaiting_clarification`
  - AC-3: When a response is recorded (by the human review flow), the agent re-processes with the additional context
  - AC-4: The loop can repeat (agent asks follow-up if still unclear) up to a configurable max (e.g., 3 rounds)
  - AC-5: Human can override by directly staging changes, bypassing the agent's analysis
  - AC-6: All communications (questions and responses) are logged with timestamps in `agent_communications`
- **Test Expectations (Structured):**
  - Unit: Agent correctly identifies ambiguous requests (e.g., "wire" without domestic/international)
  - Unit: Agent transitions to `awaiting_clarification` and back to `analyzing` on response
  - Integration: Full clarifying question loop: ambiguous request → question staged → response received → correct changes staged
  - UI / E2E: N/A
  - Manual QA: Walk through the limit modification demo flow
- **Out of Scope:**
  - Customer-facing communication delivery (simulated in UI only)

---

### Feature F-005 — Pipeline UI, Agent Activity & Clarifying Questions
- **Status:** ready_for_dev
- **Intent:** Build the real-time pipeline progress view, agent activity panel, and clarifying questions UI that make the orchestration visible and interactive
- **Commercialization Level:** Protolite
- **Branch Name:** feature/F-005-pipeline-ui
- **Dependencies:** F-003 (request intake), F-004 (orchestration engine)

#### User Story US-015 — Pipeline Progress View
- **Status:** ready_for_dev
- **Type:** user-facing
- **User / System Value:** Demo viewers and operators can see the end-to-end orchestration pipeline progressing in real-time, stage by stage
- **Acceptance Criteria:**
  - AC-1: Pipeline view at `/request/[id]` shows stages: IDV → Fraud Check → Orchestrator → System Agents → Human Review → Provisioning → Confirmation
  - AC-2: Each stage shows status (pending, in-progress, complete, failed) with appropriate visual indicator
  - AC-3: Stages animate/transition as they progress — not just static checkmarks but visible movement
  - AC-4: Current active stage is visually highlighted
  - AC-5: Stage completion triggers automatic advancement to the next visible stage
  - AC-6: The view polls or subscribes for state changes to show real-time updates
- **Test Expectations (Structured):**
  - Unit: Pipeline component renders correct status for each stage
  - Integration: Status updates from backend reflect in the pipeline view
  - UI / E2E: Full pipeline progression from IDV through confirmation
  - Manual QA: Verify animation feels like "watching AI work" not a loading spinner
- **Out of Scope:**
  - Stage failure/retry paths (Prototype)

#### User Story US-016 — Agent Activity Panel
- **Status:** ready_for_dev
- **Type:** user-facing
- **User / System Value:** Demo viewers can see what each agent is doing in real-time — which system it's analyzing, what it found, and what changes it's proposing
- **Acceptance Criteria:**
  - AC-1: Split layout below the pipeline view:
    - Left column (`lg:w-1/3`): Conversational log of orchestrator decisions and agent actions
    - Right column (`lg:w-2/3`): Structured cards for each agent's staged changes with MDM context
  - AC-2: Left column shows timestamped entries: "Orchestrator identified Domestic Wire and ACH systems", "Spawning Domestic Wire Agent...", "Wire Agent: looking up existing entitlements for Nathan at Ford Motor Company", etc.
  - AC-3: Right column shows per-agent cards with: system name, current state (existing entitlements), proposed changes, status
  - AC-4: Entries appear progressively as agents complete work (not all at once)
  - AC-5: MDM customer context (company name, products, authorized signers) displayed in the right column header
- **Test Expectations (Structured):**
  - Unit: Activity log component renders entries in correct order
  - Unit: Agent card component shows current vs. proposed state correctly
  - Integration: Agent activity records from DB render in real-time
  - UI / E2E: Watch activity panel populate during a demo flow
  - Manual QA: Verify the visual experience feels like "watching AI think"
- **Out of Scope:**
  - Streaming AI token output (Prototype)

#### User Story US-017 — Clarifying Questions UI Loop
- **Status:** ready_for_dev
- **Type:** user-facing
- **User / System Value:** When an agent has a clarifying question, it appears in the UI for the bank colleague to review, approve/edit, and send to the customer; the customer's response flows back and the agent proceeds
- **Acceptance Criteria:**
  - AC-1: When an agent stages a clarifying question, it appears as a highlighted card in the agent activity panel
  - AC-2: The question card shows: which agent asked, the question text, and action buttons (Send to Customer, Edit, Override)
  - AC-3: "Send to Customer" simulates sending (in Protolite, just marks as sent and shows a text input for the "customer response")
  - AC-4: After a response is entered, the agent re-processes and the activity log shows the resolution
  - AC-5: "Override" allows the bank colleague to skip the question and directly stage changes
  - AC-6: All question/response exchanges appear in the conversational log with timestamps
- **Test Expectations (Structured):**
  - Unit: Question card renders with correct agent name and question text
  - Unit: Override action bypasses the question loop
  - Integration: Full question → send → response → agent proceeds flow
  - UI / E2E: Complete clarifying questions loop for the limit modification demo flow
  - Manual QA: Verify the UX is intuitive and doesn't feel like a dead end
- **Out of Scope:**
  - Real customer communication delivery (email, SMS)

---

### Feature F-006 — Human Review, Provisioning & Confirmation
- **Status:** ready_for_dev
- **Intent:** Build the human review staging area, provisioning logic, confirmation screen, and wire everything together for the two Protolite demo flows
- **Commercialization Level:** Protolite
- **Branch Name:** feature/F-006-review-provisioning
- **Dependencies:** F-004 (orchestration engine produces staged changes), F-005 (pipeline UI)

#### User Story US-018 — Orchestration Dashboard & MDM Context Display
- **Status:** ready_for_dev
- **Type:** user-facing
- **User / System Value:** A bank colleague can see all active requests and the customer context from MDM, giving them the full picture before reviewing staged changes
- **Acceptance Criteria:**
  - AC-1: Dashboard at `/dashboard` shows a list of active requests with status, customer company, and request summary
  - AC-2: Clicking a request shows full detail including MDM context: company name, products subscribed, authorized signers, RM assignment, special routing instructions
  - AC-3: Dashboard shows counts: pending questions, staged changes awaiting review, completed requests
  - AC-4: MDM context is prominently displayed — not hidden behind a click
  - AC-5: UI follows the dark slate theme with the app shell
- **Test Expectations (Structured):**
  - Unit: Dashboard renders request list with correct statuses
  - Unit: MDM context card renders all customer fields
  - Integration: Dashboard pulls live data from DB
  - UI / E2E: Navigate to dashboard, click a request, see MDM context
  - Manual QA: Verify MDM display is prominent and readable
- **Out of Scope:**
  - Multi-user/auth (single-user demo)

#### User Story US-019 — Staging Area with Approve/Reject
- **Status:** ready_for_dev
- **Type:** user-facing
- **User / System Value:** A bank colleague can review all proposed entitlement changes in a consolidated staging area and approve or reject them, either globally or per-system
- **Acceptance Criteria:**
  - AC-1: Staging area displays per-system cards showing:
    - System name and icon/badge
    - Current state (existing entitlements for the target user)
    - Proposed change (what the agent wants to modify)
    - Plain-language summary of the change
  - AC-2: Global "Approve All" and "Reject All" buttons
  - AC-3: Per-system approve/reject toggles
  - AC-4: Rejection requires a reason (text input)
  - AC-5: Notes/comments field for the reviewer
  - AC-6: IDV and fraud check results shown as summary badges at the top
  - AC-7: Approval transitions the request to provisioning; rejection transitions to rejected with feedback
- **Test Expectations (Structured):**
  - Unit: Staging cards render correct current vs. proposed state
  - Unit: Approval button transitions request status
  - Unit: Rejection requires reason text
  - Integration: Approve all → triggers provisioning flow
  - UI / E2E: Full review → approve flow
  - Manual QA: Verify the staging area makes the "before → after" compelling
- **Out of Scope:**
  - RM escalation (F-009)
  - Selective partial approval with re-routing (Prototype)

#### User Story US-020 — Provisioning & Database Writes
- **Status:** ready_for_dev
- **Type:** internal
- **User / System Value:** When changes are approved, the system writes them to the banking system databases, creating the actual entitlement records
- **Acceptance Criteria:**
  - AC-1: On approval, each agent's staged changes are written to the corresponding system's entitlement tables
  - AC-2: Writes are transactional — if any system write fails, all are rolled back
  - AC-3: Each write is logged in `audit_log` with: timestamp, system, change type, before/after values, approved_by
  - AC-4: Request status transitions to `provisioned` after all writes complete
  - AC-5: On rejection, no writes occur and request status transitions to `rejected`
- **Test Expectations (Structured):**
  - Unit: Provisioning writes correct records to system tables
  - Unit: Audit log entries are created for each write
  - Unit: Rollback on partial failure
  - Integration: Full approve → provision → verify entitlements exist
  - UI / E2E: N/A
  - Manual QA: Query DB after provisioning to verify records
- **Out of Scope:**
  - MCP server abstraction (F-011)
  - CRM write-back (F-010)

#### User Story US-021 — Confirmation Screen & Audit Trail
- **Status:** ready_for_dev
- **Type:** user-facing
- **User / System Value:** After provisioning, the customer representative and bank colleague see a confirmation of what was changed, with a full audit trail
- **Acceptance Criteria:**
  - AC-1: Confirmation screen shows: what was changed, in which systems, for which user, effective immediately
  - AC-2: Audit trail section shows timestamped entries from the full request lifecycle (submitted → IDV → fraud → orchestration → agent activity → review → provisioning)
  - AC-3: Each audit entry includes: timestamp, actor (system/agent/human), action, details
  - AC-4: Confirmation is the final state of the pipeline progress view (all stages green/complete)
  - AC-5: A "New Request" button returns to the intake screen
- **Test Expectations (Structured):**
  - Unit: Confirmation component renders all changed systems
  - Unit: Audit trail renders entries in chronological order
  - Integration: Full flow produces a complete audit trail
  - UI / E2E: Verify confirmation screen after a complete demo flow
  - Manual QA: Audit trail is readable and complete
- **Out of Scope:**
  - Email/notification delivery to customer
  - CRM confirmation (Prototype)

#### User Story US-022 — End-to-End Protolite Demo Flows
- **Status:** ready_for_dev
- **Type:** user-facing
- **User / System Value:** Two complete demo flows work end-to-end, proving the concept is navigable and demonstrable for recording
- **Acceptance Criteria:**
  - AC-1: **Flow 1 — New User Multi-Product Onboarding:** Submit "I just hired Nathan. He needs access to domestic wires and ACH payments. Wire limit should be $15,000." → IDV passes → Fraud clears → Orchestrator identifies Domestic Wire + ACH → Wire Agent stages access grant with $15K limit → ACH Agent stages access grant → Human approves → Provisioned → Confirmation shows both changes
  - AC-2: **Flow 2 — Limit Modification with Clarifying Questions:** Submit "Increase our wire limit from $30,000 to $50,000" → IDV passes → Fraud clears → Orchestrator identifies Wire system → Wire Agent asks "Is this for domestic or international wire?" → Human sends question → Customer responds "Domestic" → Wire Agent stages domestic wire limit change $30K → $50K → Human approves → Provisioned → Confirmation
  - AC-3: Both flows complete in under 2 minutes
  - AC-4: All pipeline stages visually animate and progress in real-time
  - AC-5: No hard errors or broken states during the happy path
- **Test Expectations (Structured):**
  - Unit: N/A (integration test)
  - Integration: Both flows run end-to-end with correct database state at each step
  - UI / E2E: Both flows navigable from intake to confirmation
  - Manual QA: Record a screen capture of each flow; verify it's demo-quality
- **Out of Scope:**
  - Error recovery flows
  - Additional demo scenarios (Prototype)

---

## Phase 2 — Prototype

### Feature F-007 — AWS Bedrock AI Integration
- **Status:** ready_for_dev
- **Intent:** Replace deterministic/scripted orchestration and agent logic with real AI reasoning using AWS Bedrock (Claude), including streaming responses for real-time visibility
- **Commercialization Level:** Prototype
- **Branch Name:** feature/F-007-bedrock-integration
- **Dependencies:** F-004 (orchestration engine to enhance with AI)

#### User Story US-023 — Bedrock Client & Orchestrator AI
- **Status:** ready_for_dev
- **Type:** internal
- **User / System Value:** The orchestrator uses Claude via AWS Bedrock to parse natural language requests and determine the correct systems, replacing the keyword-matching logic
- **Acceptance Criteria:**
  - AC-1: AWS Bedrock client configured with proper credential handling (no hardcoded secrets)
  - AC-2: Orchestrator sends the request text + MDM context to Claude and receives a structured response identifying: products, systems, request types, constraints, dependencies
  - AC-3: AI parsing handles varied natural language (not just the exact demo phrases)
  - AC-4: Orchestrator prompt includes system definitions so the AI knows what systems exist
  - AC-5: Fallback to deterministic parsing if Bedrock call fails (graceful degradation)
  - AC-6: Response latency is acceptable for demo (< 3 seconds for orchestrator parse)
- **Test Expectations (Structured):**
  - Unit: Bedrock client handles auth and error cases
  - Integration: AI correctly parses 10+ varied request phrasings
  - UI / E2E: N/A
  - Manual QA: Test with improvised request language during demo rehearsal
- **Out of Scope:**
  - Fine-tuning or custom model training

#### User Story US-024 — System Agent AI Reasoning
- **Status:** ready_for_dev
- **Type:** internal
- **User / System Value:** System agents use Claude via Bedrock to analyze requests against their instruction files, determining if clarifying questions are needed and what changes to stage
- **Acceptance Criteria:**
  - AC-1: Each agent sends its instruction file + request context + existing entitlements to Claude
  - AC-2: Claude determines: (a) clarifying questions needed, (b) proposed changes, (c) plain-language summary
  - AC-3: Agent prompt constrains Claude to only propose valid changes per the instruction file
  - AC-4: Agents handle varied request language (not just scripted inputs)
  - AC-5: Fallback to scripted responses if Bedrock call fails
  - AC-6: Agent AI response time < 5 seconds per agent
- **Test Expectations (Structured):**
  - Unit: Agent prompts include instruction file content and context
  - Integration: Agents correctly identify ambiguity and stage appropriate questions/changes
  - UI / E2E: N/A
  - Manual QA: Test with varied request language
- **Out of Scope:**
  - Agent-to-agent communication

#### User Story US-025 — Streaming Responses & Real-Time UI
- **Status:** ready_for_dev
- **Type:** user-facing
- **User / System Value:** Demo viewers see agent "thinking" in real-time as Claude streams its reasoning, making the AI work visible and compelling
- **Acceptance Criteria:**
  - AC-1: Bedrock streaming API is used for orchestrator and agent calls
  - AC-2: Streamed tokens appear in the agent activity panel's conversational log as they arrive
  - AC-3: Visual treatment distinguishes AI-generated text from system status messages
  - AC-4: Streaming feels natural — not too fast (unreadable) or too slow (boring)
  - AC-5: After streaming completes, the structured result (staged changes) appears in the right column
- **Test Expectations (Structured):**
  - Unit: Streaming handler processes partial responses correctly
  - Integration: Streamed output renders in the activity panel progressively
  - UI / E2E: Watch agent reasoning stream during a demo flow
  - Manual QA: Verify the streaming UX is compelling for a presentation audience
- **Out of Scope:**
  - Token-level animation effects

---

### Feature F-008 — Full System Agent Expansion
- **Status:** ready_for_dev
- **Intent:** Expand from 6 to all 15 simulated banking systems with agents and instruction files
- **Commercialization Level:** Prototype
- **Branch Name:** feature/F-008-agent-expansion
- **Dependencies:** F-007 (AI integration, so new agents use real AI)

#### User Story US-026 — Remaining 9 System Agents & Instruction Files
- **Status:** ready_for_dev
- **Type:** internal
- **User / System Value:** All 15 banking systems have dedicated agents and instruction files, enabling the orchestrator to route any product-related request
- **Acceptance Criteria:**
  - AC-1: Agents implemented for: Virtual Account Management, Check Processing, Card Payment, Trade Finance, FX/Foreign Exchange, Positive Pay, Account Reconciliation, Billing/Invoicing, Commercial Lending
  - AC-2: Each agent has a markdown instruction file at `docs/agents/` with system description, entitlement types, required fields, constraints, and dependencies
  - AC-3: Each agent uses the base agent framework from US-012
  - AC-4: Each agent can look up existing entitlements and stage changes
  - AC-5: Orchestrator routing table updated to include all 15 systems
- **Test Expectations (Structured):**
  - Unit: Each new agent can load its instruction file and return staged changes for a test input
  - Integration: Orchestrator routes to new agents correctly
  - UI / E2E: N/A
  - Manual QA: Review instruction files for realism
- **Out of Scope:**
  - Deep business logic validation per system (simulated)

#### User Story US-027 — Expanded System Seed Data
- **Status:** ready_for_dev
- **Type:** infrastructure
- **User / System Value:** All 15 systems have seed entitlement data for seeded companies, enabling any system to show realistic current-state data
- **Acceptance Criteria:**
  - AC-1: Per-system entitlement tables created for all 9 new systems
  - AC-2: Seed data populates existing entitlements across systems for seeded companies
  - AC-3: Data variety: some users have entitlements in many systems, others in few
  - AC-4: All data is synthetic with no real PII
- **Test Expectations (Structured):**
  - Unit: Seed script runs without errors
  - Integration: Agents for new systems can query seed data successfully
  - UI / E2E: N/A
  - Manual QA: Spot-check seed data for realism
- **Out of Scope:**
  - Demo-specific scenario tuning (F-011)

---

### Feature F-009 — Advanced Orchestration Features
- **Status:** ready_for_dev
- **Intent:** Add RM escalation routing, customer-specific MDM routing rules, temporary entitlements with auto-rollback, and multi-hop dependency sequencing
- **Commercialization Level:** Prototype
- **Branch Name:** feature/F-009-advanced-orchestration
- **Dependencies:** F-007 (AI integration), F-002 (MDM data)

#### User Story US-028 — RM Escalation Routing
- **Status:** ready_for_dev
- **Type:** user-facing
- **User / System Value:** When a change is high-risk or the customer's MDM profile requires it, the orchestrator routes to the RM for escalated approval instead of (or in addition to) the standard bank colleague
- **Acceptance Criteria:**
  - AC-1: Orchestrator evaluates risk/complexity of each request against configurable rules (e.g., international wire limit increase > $100K → escalate)
  - AC-2: MDM routing rules are checked (e.g., "company X requires RM approval for all wire changes")
  - AC-3: Escalated requests show an "RM Approval Required" badge in the staging area
  - AC-4: RM approval view shows the same staging area with an "RM Approved" action
  - AC-5: Escalation is logged in the audit trail
- **Test Expectations (Structured):**
  - Unit: Escalation rules trigger correctly for high-risk scenarios
  - Unit: MDM routing rules are evaluated correctly
  - Integration: Escalated request appears in RM view and can be approved
  - UI / E2E: Full escalation flow from request to RM approval
  - Manual QA: Verify escalation UX is clear and distinct from standard approval
- **Out of Scope:**
  - Real RM notification (email/push)

#### User Story US-029 — Customer-Specific MDM Routing Rules
- **Status:** ready_for_dev
- **Type:** internal
- **User / System Value:** Each company can have custom routing rules stored in MDM that drive how requests are processed (e.g., "always require dual approval for wire changes")
- **Acceptance Criteria:**
  - AC-1: `company_routing_rules` table supports rule types: `require_rm_approval`, `require_dual_approval`, `block_product`, `limit_ceiling`
  - AC-2: Orchestrator evaluates company routing rules before delegating to agents
  - AC-3: Rules are displayed in the MDM context panel on the dashboard
  - AC-4: At least 2 seeded companies have distinct routing rules
- **Test Expectations (Structured):**
  - Unit: Rules engine evaluates each rule type correctly
  - Integration: Different companies trigger different routing paths
  - UI / E2E: N/A
  - Manual QA: Verify rules display in MDM panel
- **Out of Scope:**
  - Rule CRUD UI (rules are seeded)

#### User Story US-030 — Temporary Entitlements with Auto-Rollback
- **Status:** ready_for_dev
- **Type:** user-facing
- **User / System Value:** A customer can request a temporary entitlement change (e.g., one-time higher wire limit) that automatically reverts after a defined period
- **Acceptance Criteria:**
  - AC-1: Entitlement records support `is_temporary`, `effective_until`, and `original_value` fields
  - AC-2: Agents can stage a temporary change with an expiration
  - AC-3: Staging area clearly shows "Temporary — reverts on [date]" for temporary changes
  - AC-4: A scheduled process or trigger reverts temporary changes after expiration (simulated with a manual trigger for demo)
  - AC-5: Rollback is logged in the audit trail
- **Test Expectations (Structured):**
  - Unit: Temporary entitlement records store correct expiration and original values
  - Unit: Rollback restores original values
  - Integration: Full temporary grant → rollback flow
  - UI / E2E: Staging area shows temporary badge
  - Manual QA: Verify rollback works and is logged
- **Out of Scope:**
  - Real cron/scheduler (demo uses manual trigger)

#### User Story US-031 — Multi-Hop Dependency Sequencing
- **Status:** ready_for_dev
- **Type:** internal
- **User / System Value:** When a product requires setup across multiple dependent systems in a specific order (e.g., payments hub → processor → channel), the orchestrator and agents execute in the correct sequence and show this visually
- **Acceptance Criteria:**
  - AC-1: System dependency map defined (e.g., Wire → requires EPA backend + MTS processor before channel entitlement)
  - AC-2: Wire agent executes writes in sequence: backend system → processor → channel, not in parallel
  - AC-3: Agent activity panel shows sequential tool calls: "Setting up EPA profile... ✓ → Configuring MTS processor... ✓ → Granting channel access... ✓"
  - AC-4: If an intermediate step fails, subsequent steps are not attempted
  - AC-5: Dependency chain is visible in the staging area (showing all sub-steps)
- **Test Expectations (Structured):**
  - Unit: Dependency map returns correct order for wire setup
  - Unit: Sequential execution halts on intermediate failure
  - Integration: Wire agent completes 3-step sequence in correct order
  - UI / E2E: Agent activity shows sequential steps progressing
  - Manual QA: Verify the visual makes the complexity clear
- **Out of Scope:**
  - Dynamic dependency discovery (dependencies are predefined)

---

### Feature F-010 — CRM Integration, Logging & Audit
- **Status:** ready_for_dev
- **Intent:** Add simulated CRM write-back (Salesforce mock) and a dedicated end-to-end logging view with full timestamp audit trail
- **Commercialization Level:** Prototype
- **Branch Name:** feature/F-010-crm-logging
- **Dependencies:** F-006 (provisioning), F-007 (AI integration for richer log content)

#### User Story US-032 — CRM Write-Back (Salesforce Mock)
- **Status:** ready_for_dev
- **Type:** user-facing
- **User / System Value:** After provisioning, the system writes a summary to a simulated CRM (Salesforce-style), demonstrating that customer activity is reflected back to the RM's view
- **Acceptance Criteria:**
  - AC-1: `crm_records` table stores: request_id, company_id, summary, changes_json, created_at
  - AC-2: After successful provisioning, a CRM record is automatically created with a plain-language summary
  - AC-3: Confirmation screen shows a "CRM Updated" badge with the summary text
  - AC-4: CRM record includes: what changed, for whom, approved by, timestamp
  - AC-5: Visual treatment references Salesforce (logo/branding) as an integration point
- **Test Expectations (Structured):**
  - Unit: CRM record creation includes all required fields
  - Integration: Provisioning triggers CRM write-back
  - UI / E2E: Confirmation screen shows CRM badge
  - Manual QA: Verify CRM summary is readable and accurate
- **Out of Scope:**
  - Real Salesforce API integration

#### User Story US-033 — End-to-End Logging View
- **Status:** ready_for_dev
- **Type:** user-facing
- **User / System Value:** A dedicated logging view shows every action taken during request processing with timestamps, supporting the compliance storytelling
- **Acceptance Criteria:**
  - AC-1: Logging view accessible from the dashboard and from individual request detail pages
  - AC-2: Shows chronological, timestamped entries for: request submission, IDV result, fraud result, orchestrator decisions, agent spawning, agent lookups, clarifying questions sent/received, human approvals, provisioning writes, CRM write-back
  - AC-3: Each entry shows: timestamp, actor (system/agent name/human), action type, details
  - AC-4: Log is filterable by actor type (agent, human, system)
  - AC-5: Visual treatment uses a monospace/log-style layout that feels like an audit trail
- **Test Expectations (Structured):**
  - Unit: Log entries render in correct chronological order
  - Unit: Filter reduces entries to selected actor type
  - Integration: Complete flow produces 10+ log entries
  - UI / E2E: Navigate to logging view, verify completeness
  - Manual QA: Verify every step is logged — Nathan wants "everything logged every step of the way"
- **Out of Scope:**
  - Log export/download

---

### Feature F-011 — Complete Demo Flows
- **Status:** ready_for_dev
- **Intent:** Build and validate all 7 demo flows with appropriate seed data, ensuring each demonstrates a distinct capability
- **Commercialization Level:** Prototype
- **Branch Name:** feature/F-011-demo-flows
- **Dependencies:** F-007 (AI), F-008 (all agents), F-009 (advanced features), F-010 (CRM/logging)

#### User Story US-034 — Access Removal Flow
- **Status:** ready_for_dev
- **Type:** user-facing
- **User / System Value:** Demonstrate removing all access for a departed employee across multiple systems in one request
- **Acceptance Criteria:**
  - AC-1: Request: "Steve has left the company. Remove all his access immediately." for a user with entitlements across 4+ systems
  - AC-2: Orchestrator identifies all systems where Steve has entitlements
  - AC-3: Each system agent stages removal of Steve's access
  - AC-4: Staging area shows all removals consolidated with current → removed state
  - AC-5: Approval removes all entitlements; confirmation shows "access removed from all systems"
- **Test Expectations (Structured):**
  - Unit: N/A (integration test)
  - Integration: Steve's entitlements exist pre-flow and are removed post-flow across all systems
  - UI / E2E: Full flow from intake to confirmation
  - Manual QA: Verify consolidated removal view is clear
- **Out of Scope:**
  - Partial removal (remove from some but not others)

#### User Story US-035 — Simple Entitlement Flow (Account Transfers)
- **Status:** ready_for_dev
- **Type:** user-facing
- **User / System Value:** Demonstrate a simple, fast-path entitlement with no downstream dependencies — showing not everything is complex
- **Acceptance Criteria:**
  - AC-1: Request: "Give Sarah access to account transfers" — touches only the Cash Management system
  - AC-2: Orchestrator identifies single system, spawns one agent
  - AC-3: Agent stages a simple access grant with no dependencies or questions
  - AC-4: Flow completes significantly faster than multi-system flows, reinforcing the speed narrative
  - AC-5: Staging area shows a single change card
- **Test Expectations (Structured):**
  - Unit: N/A
  - Integration: Single-system flow from intake to provisioning
  - UI / E2E: Full flow completes quickly
  - Manual QA: Verify the flow feels fast and simple
- **Out of Scope:**
  - N/A

#### User Story US-036 — Complex Multi-Hop Flow (Wire Setup)
- **Status:** ready_for_dev
- **Type:** user-facing
- **User / System Value:** Demonstrate order-of-operations dependencies where wire setup requires sequential backend provisioning before channel access
- **Acceptance Criteria:**
  - AC-1: Request: "Set up domestic wire for GlobalTech Industries" — company has no wire access yet
  - AC-2: Wire agent executes multi-hop sequence: payments hub setup → processing engine setup → channel access grant
  - AC-3: Agent activity panel shows each step progressing sequentially with tool call labels
  - AC-4: Staging area shows all sub-steps of the wire setup
  - AC-5: Total flow demonstrates complexity while still completing in under 2 minutes
- **Test Expectations (Structured):**
  - Unit: N/A
  - Integration: Wire setup creates records in 3 subsystems in correct order
  - UI / E2E: Full flow with visible sequential progression
  - Manual QA: Verify the multi-hop visual is compelling for the "complexity is manageable" narrative
- **Out of Scope:**
  - Real EPA/MTS integration

#### User Story US-037 — Temporary Limit Increase Flow
- **Status:** ready_for_dev
- **Type:** user-facing
- **User / System Value:** Demonstrate time-bound entitlement changes that automatically revert, with appropriate security controls
- **Acceptance Criteria:**
  - AC-1: Request: "I need to temporarily increase our domestic wire limit to $100,000 for a single transaction this week"
  - AC-2: Agent stages a temporary limit increase with expiration date
  - AC-3: Staging area clearly shows "Temporary — reverts to $15,000 on [date]"
  - AC-4: After approval, entitlement record shows temporary flag and expiration
  - AC-5: Manual rollback trigger (in debug panel) demonstrates the revert
- **Test Expectations (Structured):**
  - Unit: N/A
  - Integration: Temporary entitlement created and rollback works
  - UI / E2E: Full flow with temporary badge visible
  - Manual QA: Verify temporary visual treatment is distinct and clear
- **Out of Scope:**
  - Automatic scheduled rollback

#### User Story US-038 — RM Escalation Flow
- **Status:** ready_for_dev
- **Type:** user-facing
- **User / System Value:** Demonstrate that high-risk changes or customer-specific rules trigger routing to the RM for approval
- **Acceptance Criteria:**
  - AC-1: Request triggers RM escalation (either high-risk threshold or MDM routing rule)
  - AC-2: Staging area shows "RM Approval Required" badge
  - AC-3: Standard bank colleague sees the escalation but cannot approve — must wait for RM
  - AC-4: RM approves from the same staging view (simulated persona switch)
  - AC-5: Escalation → RM approval → provisioning flow completes end-to-end
- **Test Expectations (Structured):**
  - Unit: N/A
  - Integration: Escalation triggers correctly and RM approval provisions
  - UI / E2E: Full escalation flow
  - Manual QA: Verify escalation UX is distinct and the RM value proposition is clear
- **Out of Scope:**
  - Separate RM-specific app or notification

#### User Story US-039 — Multiple Customer Company Profiles
- **Status:** ready_for_dev
- **Type:** infrastructure
- **User / System Value:** Multiple seeded companies with distinct characteristics enable varied demo scenarios and show the system generalizes
- **Acceptance Criteria:**
  - AC-1: At least 5 customer companies seeded with distinct profiles:
    - Ford Motor Company — large, many products, many users, standard routing
    - Acme Corp — medium, wire + ACH, some routing rules
    - GlobalTech Industries — new to wire, needs full setup (multi-hop demo)
    - Pinnacle Holdings — international focus, RM escalation rules, multi-affiliate
    - Summit Services — small, simple product set (fast-path demo)
  - AC-2: Each company has realistic user lists with authorized signers and existing entitlements
  - AC-3: Company profiles drive different demo experiences (simple vs. complex, escalation vs. standard)
  - AC-4: All data is synthetic with no real PII
- **Test Expectations (Structured):**
  - Unit: Seed script creates all companies with correct profiles
  - Integration: Each company produces a distinct demo experience
  - UI / E2E: N/A
  - Manual QA: Review seed data for realism and variety
- **Out of Scope:**
  - Dynamic company creation in the UI

---

### Feature F-012 — Debug Panel & Demo Polish
- **Status:** ready_for_dev
- **Intent:** Build the debug panel for demo operators, polish the entire application for presentation readiness, and ensure reliable error handling
- **Commercialization Level:** Prototype
- **Branch Name:** feature/F-012-debug-polish
- **Dependencies:** F-011 (all demo flows must exist to be selectable)

#### User Story US-040 — Debug Panel with Scenario Selector
- **Status:** ready_for_dev
- **Type:** user-facing
- **User / System Value:** Demo operators can quickly select and launch pre-configured demo scenarios from the debug panel
- **Acceptance Criteria:**
  - AC-1: Debug panel (in the app shell) contains a scenario dropdown with all 7 demo flows
  - AC-2: Selecting a scenario pre-fills the request intake form with the correct company, requestor, target user, and request text
  - AC-3: A "Reset Demo Data" button re-runs the seed script to restore initial state
  - AC-4: Debug panel is visually distinct and labeled "Debug Panel" per the UI design contract
  - AC-5: Debug panel is collapsible and remembers its state
- **Test Expectations (Structured):**
  - Unit: Scenario selector populates form with correct values
  - Unit: Reset button triggers seed script
  - Integration: Selected scenario runs end-to-end
  - UI / E2E: Select scenario → run flow → reset → run different scenario
  - Manual QA: Verify speed and reliability of scenario switching
- **Out of Scope:**
  - Scenario editing

#### User Story US-041 — Persona Switcher
- **Status:** ready_for_dev
- **Type:** user-facing
- **User / System Value:** Demo operators can switch between personas (Customer Rep, Bank Colleague, RM) to show different views of the same request
- **Acceptance Criteria:**
  - AC-1: Persona selector in debug panel with options: Customer Representative, Bank Colleague, Relationship Manager
  - AC-2: Switching persona changes the active view:
    - Customer Rep: sees intake screen and confirmation
    - Bank Colleague: sees orchestration dashboard and staging area
    - RM: sees escalated requests pending approval
  - AC-3: Persona is displayed in the header
  - AC-4: Switching is instant — no page reload
- **Test Expectations (Structured):**
  - Unit: Persona switch changes rendered view
  - Integration: Same request visible from different personas
  - UI / E2E: Switch personas mid-flow
  - Manual QA: Verify smooth switching during a live demo rehearsal
- **Out of Scope:**
  - Real authentication/authorization

#### User Story US-042 — Error Handling & Graceful Degradation
- **Status:** ready_for_dev
- **Type:** internal
- **User / System Value:** If an AI call fails or a system error occurs during a live demo, the application degrades gracefully instead of crashing
- **Acceptance Criteria:**
  - AC-1: Bedrock API failures fall back to deterministic/scripted responses
  - AC-2: Database connection failures show a user-friendly error message, not a stack trace
  - AC-3: Pipeline view shows a "retry" option if a stage fails
  - AC-4: No unhandled promise rejections or uncaught errors in the browser console
  - AC-5: Error states are visually distinct but not alarming (yellow warning, not red crash)
- **Test Expectations (Structured):**
  - Unit: Error boundary components catch and display errors
  - Unit: Bedrock fallback returns scripted response
  - Integration: Simulated Bedrock timeout triggers fallback and flow continues
  - UI / E2E: N/A
  - Manual QA: Disconnect Bedrock credentials and verify fallback works
- **Out of Scope:**
  - Retry logic with exponential backoff (simple retry is sufficient)

#### User Story US-043 — Presentation Polish & Performance
- **Status:** ready_for_dev
- **Type:** user-facing
- **User / System Value:** The application looks and performs well enough for a live executive presentation
- **Acceptance Criteria:**
  - AC-1: All surfaces follow the dark slate theme consistently — no unstyled elements
  - AC-2: Animations are smooth (no jank) on a standard laptop
  - AC-3: End-to-end flow completes in under 2 minutes
  - AC-4: No visible layout shifts during pipeline progression
  - AC-5: Typography, spacing, and color usage are consistent across all screens
  - AC-6: Provider logos/names (LexisNexis, Featurespace, Salesforce) render cleanly
- **Test Expectations (Structured):**
  - Unit: N/A
  - Integration: N/A
  - UI / E2E: Full flow renders without visual defects
  - Manual QA: Side-by-side review against UI design contract; demo rehearsal with stakeholders
- **Out of Scope:**
  - Mobile responsiveness
  - Cross-browser testing beyond Chrome

#### User Story US-044 — End-to-End Prototype QA
- **Status:** ready_for_dev
- **Type:** user-facing
- **User / System Value:** All 7 demo flows work reliably, the debug panel facilitates smooth demo operation, and the application is ready for the July 21 presentation
- **Acceptance Criteria:**
  - AC-1: All 7 demo flows complete end-to-end without errors
  - AC-2: Debug panel scenario selector and persona switcher work reliably
  - AC-3: Reset demo data restores a clean state for re-running demos
  - AC-4: At least 2 full rehearsals completed successfully
  - AC-5: `pnpm lint`, `pnpm typecheck`, `pnpm test`, and `pnpm build` all pass
  - AC-6: No known critical bugs
- **Test Expectations (Structured):**
  - Unit: All unit tests pass
  - Integration: All integration tests pass
  - UI / E2E: All 7 flows pass automated E2E tests (if configured)
  - Manual QA: Full rehearsal by a human — every flow, every persona, scenario switching, data reset
- **Out of Scope:**
  - Load testing
  - Security audit

---

## PRD Alignment Notes

- **System count adjustment:** The PRD specifies ~15 systems. The backlog implements 6 in Protolite and all 15 in Prototype. This is consistent with the PRD's Protolite scope ("At least 5–6 of the simulated systems active") and Nathan's guidance ("5 or 6 at least").
- **Fraud check positioning:** The PRD includes fraud check but notes it should be lightweight. The backlog includes it as a simple simulated step in Protolite (US-010) but does not expand it in Prototype, keeping it minimal per Nathan's direction.
- **IDV positioning:** Same approach — lightweight simulation, not expanded. The open question about whether to include IDV at all remains; if Nathan decides to remove it, US-009 can be dropped without impacting other stories.
- **Scripted vs. AI:** Protolite uses deterministic/scripted orchestration for reliability. Prototype introduces real AI via Bedrock. This phasing is consistent with the PRD's "clickable screens for demo recordings" (Protolite) vs. "largely functional application" (Prototype).
- **MCP servers:** The PRD mentions MCP server integration. The backlog defers true MCP to Prototype and initially implements direct database writes behind a repository abstraction. This aligns with the risk mitigation strategy in the PRD ("Start with direct database writes behind an MCP-like abstraction").

---

## Known Gaps / Deferred Work

| Item | Reason | Target |
|------|--------|--------|
| Product eligibility pre-check | Deferred per PRD — future opportunity (Ammar/Amanda) | Post-Prototype |
| RM mobile/on-the-go submission | Deferred per PRD | Post-Prototype |
| DocuSign / document package automation | Deferred per PRD | Post-Prototype |
| Data cleanup orchestration | Deferred per PRD | Post-Prototype |
| Voice/transcript intake | Deferred per PRD — text only for now | Post-Prototype |
| Real MCP server protocol | Using direct DB writes with abstraction layer | Evaluate during Prototype |
| Deployment strategy | Deferred per user direction | Decide before July 21 |
| Cross-browser / mobile testing | Chrome-only for demo | Post-Prototype |
