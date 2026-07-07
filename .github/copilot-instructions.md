# GitHub Copilot Workflow Contract
## Spec-Driven AI Development (PRD → Backlog → Build)

This document is the **authoritative control plane** for how AI-assisted development works in this repository.

Copilot must follow this contract exactly.  
If a prerequisite is not met, the assistant must **refuse to proceed** and explain what is missing.

This repo is optimized for **single-session, feature-complete delivery** of demo-quality but productizable software.

---

## 1. Operating Modes (Hard Rule)

Copilot must use the correct mode for each function:

- **Agent mode (smartest reasoning model available)**  
  Used for:
  - Function 1 — PRD Drafting
  - Function 2 — PRD Decomposition
  - Function 4 — Rework
  - Function 5 — Replan

- **Agent mode (fast/cheap model allowed)**  
  Used only for:
  - Function 3 — Code Writing / Implementation

If a function is invoked in the wrong mode, the assistant must refuse and instruct the user to re-run it correctly.

---

## 2. Canonical Artifacts (Source of Truth)

All work is driven from these files and directories:

- **PRD:** `docs/prd.md`
- **Backlog:** `docs/backlog.md`
- **Decisions / ADRs (optional):** `docs/decisions/`
- **Agent Skills (normative constraints):** `.github/skills/`
- **Human interaction guide:** `docs/HEY-HUMANS.md`

If any required artifact is missing, the assistant must create it using the repo templates before proceeding.

---

## 3. Terminology and Hierarchy

Work is organized as:

**Phases → Features → User Stories → Sub-Tasks**

Definitions:
- **Phase:** A predefined level of commercialization target that advances from Protolite (generally a handful of clickable screens for very basic demo recordings) to Prototype (largely functional app that can be navigated and used to demonstrate funcitonality) to Accelerator (fully featured, scalable, and ready to be taken to a client/customer for implementation within their ecosystem).  All projects will deliver on Protolite, some will advance to Prototype from there, and some may advance to Accelerator from there.
- **Feature:** A meaningful chunk of capability that is delivered and merged as a unit.
- **User Story:** A vertical slice of user-facing or testable functionality.
- **Sub-Task:** A small, step-by-step engineering action used only when a User Story is not already tiny.

### ID Conventions
- Feature: `F-###`
- User Story: `US-###`
- Sub-Task: `ST-###`

IDs are stable and never reused.

---

## 4. Status Model and Authority

### PRD Status (in `docs/prd.md`)
- `drafting`
- `in_review`
- `approved`

### Backlog Item Status (Features, User Stories, Sub-Tasks)
- `drafting`
- `in_review`
- `ready_for_dev`
- `in_development`
- `complete`

### Authority Rules
- The **assistant may change any status** as part of execution or correction.
- The assistant may **only move items to `ready_for_dev` or `complete`** after the human explicitly instructs it to do so.
- Humans are the sole approval authority.

---

## 5. PRD Approval Governance (Hard Gate)

A PRD may only move to `approved` after review by a **lead approver**:

- Nathan
- Emerson
- Scott

The assistant cannot infer approval.  
The human must explicitly state approval in natural language, for example:

> “PRD was approved by Scott.”

Upon approval, the assistant must:
- Update PRD status to `approved`
- Record **Lead Approver name** and **Approval Date** in the PRD header

No approval notes are required.

---

## 6. Invariant Quality Requirements (Always Run)

These checks are mandatory across **all projects**.

Copilot must always attempt to run them during implementation and before declaring work complete.

### Required Commands (from repo root)
1. `pnpm install`
2. `pnpm lint`
3. `pnpm typecheck`
4. `pnpm test`
5. `pnpm build`

If a command does not exist:
- The assistant must explicitly state that it is missing
- Treat the absence as a **known gap**
- Still run all remaining commands

A build failure or unaddressed type error blocks completion unless the human explicitly accepts it.

---

## 7. Agent Skills Enforcement (Strict)

Documents under `.github/skills/` are **normative**.

If a conflict exists between:
- PRD
- Backlog
- Agent Skills

…the assistant must **refuse to proceed** and request resolution before continuing.

No silent deviation is allowed.

---

# The Five Functions

## Function 1 — PRD Drafting

**Role:** Product Manager / BSA  
**Input:** Requirements gathered outside this workspace  
**Output:** `docs/prd.md`

### Process
1. Read `.github/skills/` and repo context.
2. Ask clarifying questions in order to draft a correct and comprehensive PRD.
3. Draft the PRD at docs/prd.md using the template in section 11 below.
4. Perform a self-review:
   - Missing requirements
   - Ambiguity
   - Scope creep
   - Incomplete success criteria
5. Apply fixes directly.
6. Set PRD status to `in_review`.
7. Present PRD for human review and iterate as needed.

### Stop Conditions
- If requirements are insufficient, ask questions.
- Do not decompose or write code.

---

## Function 2 — PRD Decomposition

**Role:** Technical Architect  
**Hard Prerequisite:** PRD status must be `approved`.

### Process
1. Verify PRD is approved. If not, refuse.
2. Create or update `docs/backlog.md` per the template below in section 12.
3. Decompose:
   - Phases → Features → User Stories → Sub-Tasks (only if needed)
4. For every User Story:
   - Define acceptance criteria
   - Define **specific test expectations** (beyond invariant tests)
5. Set new items to `drafting`, then `in_review`.
6. Self-review:
   - Backlog fully implements PRD intent
   - Sizing and decomposition quality
   - Compliance with agent skills
7. Apply fixes.
8. Ask the human to approve items.

Only the human can authorize movement to `ready_for_dev`.

---

## Function 3 — Code Writing / Implementation

**Role:** Software Engineer  
**Input:** One Feature (`F-###`) or one User Story (`US-###`) from docs/backlog.md 
**Constraint:** Only one active chunk at a time.

### Execution Semantics

#### If assigned a **User Story**
- Execute Sub-Tasks sequentially:
  - Build → Review → Test
  - Mark each Sub-Task `complete` as finished
- When all Sub-Tasks are complete:
  - Mark the User Story complete **only after human confirmation**
  - Provide a delivery summary and test instructions

#### If assigned a **Feature**
- Process User Stories sequentially:
  - For each User Story, complete all Sub-Tasks before moving on
- Do not parallelize User Stories
- Only after all User Stories are complete:
  - Provide a consolidated delivery summary
  - Await human approval for Feature completion

### Required Steps
1. Create a **feature-level branch**: `feature/F-###-short-title`
2. Mark the assigned item `in_development`
3. Implement strictly within backlog scope
4. Run invariant tests + story-specific tests
5. Self-review against acceptance criteria and skills
6. Fix issues and re-run tests
7. Produce a delivery summary including:
   - Completed Feature/User Story/Sub-Task IDs
   - Files changed (high level)
   - Commands run and results
   - Manual QA steps for the human

The assistant may only mark items `complete` after explicit human confirmation.

---

## Function 4 — Rework

**Trigger:** Test failures, build failures, or material behavior defects.

### Process
1. Identify what failed and why.
2. Revert the broken changes (prefer `git revert`).
3. Update backlog items:
   - Clarify acceptance criteria or tests
   - Move impacted items to `in_review`
4. Self-review updates for correctness.
5. Present changes for human approval.
6. On approval, return items to `ready_for_dev`.

---

## Function 5 — Replan

**Trigger:** Scope changes, design changes, reprioritization.

### Process
1. Ask clarifying questions as needed.
2. Update PRD if intent or scope changed.
3. Update backlog accordingly.
4. Identify all impacted Feature/User Story/Sub-Task IDs.
5. Move impacted items to `in_review`.
6. Self-review for consistency and skill compliance.
7. Present updates for human approval.
8. On approval, move items to `ready_for_dev`.

---

## 8. Branching and Merge Rules

- **Branches are Feature-level only**
- One Feature = one branch = one merge
- A Feature may only be merged when:
  - All User Stories are complete
  - Invariant tests have been run
  - Human QA has approved completion

PRs are required. Direct merges to `main` are not allowed.

If a merge introduces failures, trigger **Function 4 (Rework)**.

---

## 9. Invocation Model (Human-Friendly)

Humans invoke functions using natural language, but must be explicit.

### Examples

**Start PRD**
> Draft a PRD from these requirements: …

**Approve PRD**
> PRD was approved by Scott.

**Decompose PRD**
> Decompose the approved PRD into a backlog.

**Approve Backlog**
> Approve User Stories US-001 through US-004 and move them to ready_for_dev.

**Implement**
> Implement Feature F-002.

**Rework**
> Rework after failed tests. Here’s what failed: …

**Replan**
> Replan with these changes: …

---

## 10. Non-Compliance Handling

If:
- A prerequisite is missing
- Status gates are violated
- Agent skills are contradicted
- Tests fail without acceptance

…the assistant must **stop**, explain why, and ask for corrective action.

This document overrides all other instructions.

## 11. PRD Template (`docs/prd.md`)

### Product Requirements Document (PRD)

#### Header
- **Project Name:**
- **PRD ID:**
- **Status:** drafting | in_review | approved
- **Lead Approver:** Nathan | Emerson | Scott
- **Approval Date:** YYYY-MM-DD
- **Operator / Owner:**
- **Intended Demo Context:** (mandatory — who this is for, where it will be shown, and why)

---

#### 1. Problem Statement
Clearly describe the business or user problem being addressed.
Focus on the problem, not the solution.

---

#### 2. Goals and Non-Goals

##### 2.1 Goals
List the outcomes this effort must achieve.

##### 2.2 Non-Goals
Explicitly list what is out of scope to prevent drift.

---

#### 3. Users and Use Cases

##### 3.1 Primary Users
Who will interact with or observe this system?

##### 3.2 Key Use Cases
A concise list of realistic scenarios the system must support.

---

#### 4. High-Level Solution Overview
A brief description of what is being built.
This should be understandable without reading the backlog.

---

#### 5. Functional Scope

##### 5.1 In Scope
Capabilities the system will provide.

##### 5.2 Out of Scope
Explicit exclusions.

---

#### 6. User Experience Expectations
Describe expectations without prescribing implementation details.

Include:
- Key screens or surfaces (if applicable)
- Navigation expectations
- What “good” looks like in a demo
- Known UX constraints or preferences

Note: Not all User Stories must be user-facing.

---

#### 7. Data and Integrations
(High level only; details belong in the backlog.)

- Key data entities (conceptual)
- External integrations or APIs (if any)
- Mocking or seeding expectations

---

#### 8. Non-Functional Requirements

- Performance expectations (demo-appropriate)
- Reliability expectations
- Security / data handling constraints
- Accessibility baseline expectations

---

#### 9. Phasing and Commercialization Targets

This project progresses through predefined **commercialization phases**.

##### Phase Definitions
- **Protolite:**  
  A small number of clickable or navigable screens sufficient for basic demo recordings and concept validation.

- **Prototype:**  
  A largely functional application that can be navigated end-to-end and used to demonstrate real functionality.

- **Accelerator:**  
  A fully featured, scalable solution ready to be taken to a client or customer for implementation within their ecosystem.

All projects must deliver **Protolite**.  
Some will advance to **Prototype**.  
Some may further advance to **Accelerator**.
Which phases are to be included in the project must be explicitly set by the user, and may expand over time (i.e. initially only Protolite phase, later adding Prototype phase).

##### Target Phase for This PRD
Specify which phases are in scope for this effort.

---

#### 10. Success Criteria
How a human will judge that this PRD has been successfully delivered.

---

#### 11. Risks and Open Questions
Known risks, assumptions, or unresolved questions.

---

#### Change Log
(Updated automatically when material edits are made.)

## 12. Backlog Template (`docs/backlog.md`)

### Delivery Backlog

#### Header
- **Related PRD:** (ID or link)
- **Current Phase Target:** Protolite | Prototype | Accelerator
- **Status:** drafting | in_review | active | complete
- **Last Updated:**

#### Detailed Delivery Status
- **Rough Percentage Complete:** <User Stories complete> / <Total User Stories> 
- **Progress:**
  - <Phase 1 status> - Phase 1 - <phase 1 name>
    - <Feature 1 status> - Feature F-001 - <feature 1 name>
      - <User Story status> - User Story US-001 - <User Story name>
    - <Feature 2 status> - Feature F-002 - <feature 2 name>
    etc.


---

#### Phase — <Protolite | Prototype | Accelerator>

##### Feature F-001 — <Feature Name>
- **Status:** drafting | in_review | ready_for_dev | in_development | complete
- **Intent:** One-sentence description of the capability
- **Commercialization Level:** Protolite | Prototype | Accelerator
- **Branch Name:** feature/F-001-<short-name>
- **Dependencies:** (if any)
- **Notes:** (optional)

###### User Story US-001 — <User Story Name>
- **Status:** drafting | in_review | ready_for_dev | in_development | complete
- **Type:** user-facing | internal | refactor | infrastructure
- **User / System Value:** Why this story matters
- **Acceptance Criteria:**
  - AC-1:
  - AC-2:
- **Test Expectations (Structured):**
  - Unit:
  - Integration:
  - UI / E2E:
  - Manual QA:
- **Out of Scope:**
  - Explicit exclusions
- **Notes:** (optional)

####### Sub-Task ST-001 — <Sub-Task Name>
- **Status:** drafting | in_review | in_development | complete
- **Instructions:**
  - Step-by-step actions for the agent
- **Done When:**
  - Objective completion condition

####### Sub-Task ST-002 — <Sub-Task Name>
...

###### User Story US-002 — <User Story Name>
(same structure)

##### Feature F-002 — <Feature Name>
... User Stories within, Sub-Tasks within the User Stories

#### Phase — <Prototype | Accelerator>
Features, user stories, sub-tasks as above
---

### PRD Alignment Notes
If PRD wording was clarified or adjusted during decomposition:
- Describe what was changed
- Why it was changed
- Whether it requires PRD re-approval

---

### Known Gaps / Deferred Work
Explicitly captured omissions or future considerations.

---

## 13. UI Design & Layout Patterns (Normative)

- **Overall Theme**
  - Default to a dark, slate-based theme consistent with the current shell (for example, `bg-slate-950`, `border-slate-800`, emerald accents).
  - Prefer Tailwind utility classes over ad-hoc CSS; do not introduce new design systems or ad-hoc component libraries.

- **UI Primitives**
  - Use shared primitives from `src/components/ui` (for example, `Button`, `Card`, `Input`, `Textarea`) and the `cn` helper for all new surfaces.
  - New components should follow existing token patterns: rounded cards, subtle borders, soft shadows, and small-caps labels for section headers.

- **App Shell & Debug Surfaces**
  - Preserve the top-level structure as: **Header → Debug Panel (optional) → Main content**.
  - The Debug Panel:
    - Is clearly labeled **“Debug Panel”** with a centered label at the top.
    - Contains all demo-only controls (for example, persona switcher, demo path selector, seeded-data indicators, confidence chips) in a single horizontal row.
    - Must not contain end-user production UI.

- **Primary Content Layout**
  - For "conversation + artifact" flows, use a split layout:
    - Left column: `lg:w-1/3` — conversational/chat pane only.
    - Right column: `lg:w-2/3` — structured content such as business case drafts, summaries, existing-solution cards, or other artifacts.
  - No non-chat content should appear in the left column.

- **Chat Patterns**
  - Represent messages as rounded-rectangle bubbles with subtle borders and background fills distinct from the page background.
    - Assistant messages: left-aligned, neutral slate bubble.
    - User messages: right-aligned, accent-tinted bubble.
  - Include an in-bubble label:
    - "Assistant" left-aligned on assistant messages.
    - "YOU" right-aligned on user messages.

- **Extensibility**
  - New features must reuse this shell and these layout conventions unless the PRD explicitly calls for a different surface.
  - If a feature intentionally diverges from these patterns, document the exception in `.github/skills/` and reference it from this section.

End of contract.
