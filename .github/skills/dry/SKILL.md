# DRY & Reuse Skill

## Purpose
This skill enforces DRY (Don’t Repeat Yourself) principles to prevent architectural drift, duplication, and entropy in AI-assisted development.  
The goal is to maximize reuse, clarity, and long-term maintainability while avoiding premature abstraction.

Agents must prefer reuse and consolidation over copy-paste, and must make duplication an explicit, justified choice when it occurs.

## Enforcement
This skill is:
- Hard-required for implementation agents
- Expected to be referenced by reviewers
- Grounds for rejection if violated without justification

---

## Scope
This skill governs:
- Code reuse and abstraction decisions
- Function, component, and module boundaries
- Duplication detection and prevention
- Ownership of logic across frontend and backend layers
- Consistency across files, features, and slices

This skill does NOT govern:
- Formatting, linting, or code style (handled elsewhere)
- Framework-specific best practices beyond stack assumptions
- Performance micro-optimizations
- Premature generalization for hypothetical future needs

---

## Core Rules (Mandatory)

### 1. No Copy-Paste Without Justification
Agents MUST NOT duplicate logic across files, components, or services unless:
- The logic is genuinely one-off AND
- The cost of abstraction clearly exceeds the benefit of reuse

If duplication is unavoidable, the agent MUST:
- Leave a brief comment explaining why reuse or extraction was not appropriate

Default assumption: **copy-paste is a violation unless proven otherwise**.

---

### 2. Two-Use Rule for Abstraction
Shared abstractions SHOULD be introduced when:
- Logic is used in two or more places, OR
- The logic represents a clear domain concept (e.g., validation rule, calculation, transformation)

Shared abstractions SHOULD NOT be introduced when:
- Logic is speculative or “might be reused later”
- The abstraction meaningfully increases cognitive or structural complexity

This rule applies equally to:
- React components and hooks
- Backend services and helpers
- Utility functions and shared constants

---

### 3. Single Source of Truth
There MUST be exactly one authoritative owner for:
- Business rules
- Validation logic
- Domain calculations
- Constants, enums, and configuration defaults
- Data-shaping and mapping logic

Frontend code MUST NOT re-implement backend rules.  
Controllers MUST NOT duplicate service logic.  
Services MUST NOT duplicate repository concerns.

If an agent cannot find the source of truth, it must search harder before creating a new one.

---

### 4. Respect Layer Boundaries to Enable Reuse
Reuse must occur at the correct layer:

- **Frontend**
  - Shared UI patterns belong in shared components or hooks
  - Page components should compose, not re-implement
  - Domain logic should not live in JSX

- **Backend**
  - Routes handle HTTP concerns only
  - Controllers orchestrate, but do not contain business logic
  - Services own domain behavior
  - Repositories own persistence details

Violating layer boundaries is a DRY violation even if code is not duplicated.

---

### 5. Prefer Composition Over Branching
When behavior varies slightly:
- Prefer small composable functions, hooks, or components
- Avoid large conditional trees that duplicate structure with minor differences

If two branches share shape but differ in values or behavior, extract the shared structure.

---

### 6. Functions and Components Must Earn Their Size
Guidelines (not hard limits):
- A function should do one thing
- A component should have a single responsibility
- If it cannot be described in one sentence, it is too large

Smaller units are easier to reuse, test, and refactor.

---

## Duplication Self-Check (Required)
Before considering work complete, the agent MUST mentally verify:

- Did I introduce logic similar to something that already exists?
- Did I search for existing helpers, services, hooks, or components?
- Are there two places that would need to change together later?
- Would extracting this reduce future change risk?

If the answer to any is “yes,” reuse or refactor is required unless explicitly justified.

---

## Refactoring Expectations

### Refactoring is REQUIRED when:
- Introducing a second copy of logic
- Modifying behavior that already exists elsewhere
- Touching multiple near-identical implementations

### Refactoring is OPTIONAL when:
- Working in unstable or intentionally temporary code
- The refactor risk clearly outweighs the benefit

In optional cases, the agent MUST document the tradeoff briefly.

---

## Naming and Discoverability
DRY depends on code being findable.

Agents MUST:
- Name files, functions, and components after what they do, not how
- Avoid near-synonyms for the same concept
- Consolidate concepts that have multiple names but identical meaning

If two names mean the same thing, they should become one.

---

## Forbidden Anti-Patterns
The following are explicitly disallowed unless justified:

- Slightly modified copies of the same function or component
- Duplicated constants with different names
- Feature-specific utilities that belong in shared layers
- Inline logic that already exists in helpers or services
- Re-implementing parsing, formatting, or validation logic
- Backend logic mirrored in frontend code

---

## Interaction With Other Skills
This skill:
- Does NOT override correctness or clarity
- Does NOT justify complex or clever abstractions
- EXISTS to support consistency, testability, and maintainability

When in doubt, prefer the simplest structure that avoids duplication.

---



Duplication without explanation should be treated as incomplete work.