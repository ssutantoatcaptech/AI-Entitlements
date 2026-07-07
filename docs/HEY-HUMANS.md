# HEY HUMANS — How to Use This Workspace

This repo is for **spec-driven, AI-assisted feature delivery**.

You do **not** write code here.  
You **do**:
- invoke the right function
- answer clarifying questions
- approve artifacts
- run tests and validate behavior

Everything else is automated.

---

## What You Need to Know (Nothing More)

### The Five Functions
You will only ever use these:

1. **PRD Drafting** (Plan)
2. **PRD Decomposition** (Plan)
3. **Implementation** (Agent)
4. **Rework** (Plan)
5. **Replan** (Plan)

Each function has strict prerequisites.  
If you skip steps, the system will refuse to proceed.

---

## Before You Start
- Requirements gathering with the business happens **outside this repo**
- Once ready, you bring those requirements here
- PRDs must be approved by **Nathan, Emerson, or Scott** before any build work

---

## Function 1 — Draft the PRD (Plan)

**When to use:**  
You have requirements and want a formal PRD.

**What happens:**  
The system drafts `docs/prd.md`, asks questions, self-reviews, and iterates with you.

**Sample prompt:**

> Function 1 (Plan): Draft a PRD from these requirements:  
> \<paste requirements\>

When it’s ready, take the PRD to a lead approver.

---

## Approving the PRD (Human Only)

Once a lead has approved it offline, tell the system.

**Sample prompt:**

> PRD was approved by Scott.

This unlocks backlog creation.

---

## Function 2 — Decompose PRD into Backlog (Plan)

**When to use:**  
The PRD is approved and you want actionable work items.

**What happens:**  
The system creates `docs/backlog.md` with:
- Features
- User Stories
- Sub-Tasks (if needed)
- Acceptance criteria
- Test expectations

**Sample prompt:**

> Function 2 (Plan): Decompose the approved PRD into a backlog.

---

## Approving Backlog Items (Human Only)

Only approved items can be built.

**Sample prompts:**

> Approve User Stories US-001 through US-004 and move them to ready_for_dev.

or

> Approve all backlog items currently in review.

---

## Function 3 — Build (Agent)

**When to use:**  
You want code written for **one Feature or one User Story**.

**Rules you don’t need to debate:**
- One chunk at a time
- Feature-level branch only
- The system runs build → review → tests automatically
- Sub-Tasks are completed sequentially
- You validate at the end

**Sample prompts:**

> Function 3 (Agent): Implement Feature F-002.

or

> Function 3 (Agent): Implement User Story US-007.

When the system finishes, it will tell you:
- what changed
- what was completed
- what tests to run

---

## Validating Work (Human Only)

You:
- pull the branch
- run the tests listed
- click through the UI / behavior

If it’s good:

> Validation passed. Mark this Feature complete.

If it’s not:

> Tests failed. Here’s what happened:  
> \<paste output or describe behavior\>

---

## Function 4 — Rework (Plan)

**When to use:**  
Something failed or behaved incorrectly.

**What happens:**  
The system:
- reverts broken changes
- fixes backlog scope/tests
- moves items back to review

**Sample prompt:**

> Function 4 (Plan): Rework after failed tests. Here’s what failed:  
> \<details\>

You approve updates, then re-run build.

---

## Function 5 — Replan (Plan)

**When to use:**  
Scope, design, or intent has changed.

**What happens:**  
The system updates the PRD and/or backlog and tells you what changed.

**Sample prompt:**

> Function 5 (Plan): Replan with these changes:  
> \<new requirements or design changes\>

You review, approve, and continue.

---

## Statuses (What You Actually Care About)

### PRD
- `drafting`
- `in_review`
- `approved` ← must be approved by a lead

### Backlog Items
- `drafting`
- `in_review`
- `ready_for_dev` ← you approve this
- `in_development`
- `complete` ← you approve this

---

## Parallel Work (Keep It Simple)

- One Feature = one branch = one merge
- A Feature is merged **only when fully complete**
- If a merge breaks things, rework is required

---

## If You’re Unsure What to Do

- Clarifying intent → **Function 1 or 5**
- Creating work items → **Function 2**
- Writing code → **Function 3**
- Fixing failures → **Function 4**

That’s it.

If something refuses to run, read the refusal message and do exactly what it says.

End of file.
