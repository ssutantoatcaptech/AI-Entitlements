# Skill: Supabase + Postgres Conventions (Discipline)

## Purpose
Enforce consistent, safe data modeling and access patterns using Supabase as the
system of record and Postgres as the database.

This skill emphasizes:
- clean schema discipline
- predictable access patterns
- no sensitive data

---

## When to Use
Apply this skill whenever:
- designing or modifying data models
- adding queries or persistence logic
- creating seed/mock data
- integrating with Supabase

---

## Modeling Rules

### Schema Discipline
- Use clear, descriptive table and column names
- Prefer snake_case in database schema
- Avoid ambiguous columns (e.g., `data`, `value`) unless justified

### Keys and Relationships
- Prefer UUID primary keys
- Define relationships explicitly
- Avoid denormalization unless required by performance (rare in prototypes)

### Migrations / Changes
- Track schema decisions in an ADR if they impact multiple slices
- Keep changes minimal and intentional

---

## Access Rules

### Repository Layer
- All data access should go through repos (see Node layering discipline)
- Do not scatter Supabase calls throughout UI components or controllers

### Mock Data
- Use synthetic, non-sensitive mock data
- Ensure fake data cannot be mistaken for real client data

---

## Prohibited Behaviors
- Embedding SQL strings all over the codebase
- Using real client data “for realism”
- One-off schema changes without documentation when they affect the model

---

## Mindset
Data discipline is what makes prototypes productizable later.
