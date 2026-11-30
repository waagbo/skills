# TECH.md format

```markdown
# Tech

![What runs where](docs/diagrams/system.png)
Source: [system.drawio](docs/diagrams/system.drawio)

## Stack

| Layer | Choice | Why | Door |
| --- | --- | --- | --- |
| Language | TypeScript | One language across client and server | one-way |
| Web | React + Vite | Team default | two-way |
| Database | Postgres | Relational data, one store to operate ([ADR 0002](docs/adr/0002-postgres.md)) | one-way |
| Queue | pg-boss | Jobs without a second store | two-way, unproven |

## Requirements

| Requirement | Check |
| --- | --- |
| A week's plan loads in under 300 ms at p95 with 500 recipes | `pnpm test:perf` (budget in `perf/plan.bench.ts`) |
| Works offline for reading a saved plan | none yet (slice: Offline plan) |
| EU data residency | Region pinned in `infra/main.tf`, asserted in CI |

## Feedback loops

| Loop | Command |
| --- | --- |
| Install | `pnpm install` |
| Typecheck | `pnpm typecheck` |
| Test (one file) | `pnpm vitest run <path>` |
| Test (all) | `pnpm test` |
| Lint | `pnpm lint` |
| Run | `pnpm dev` (http://localhost:5173) |
| Deploy | `pnpm deploy:preview` |

## Open questions

- Hosting for the production database: decide when the first slice needs real users.
```

## Rules

- **Stack**: one row per layer that exists. `Why` is one line; a longer story is an ADR, linked from the row. `Door` is `one-way` or `two-way`, plus `unproven` until running code has exercised the row.
- **Requirements**: each row is a number or an observable, never an adjective. `Check` names something that can go red.
- **Feedback loops**: commands exactly as typed. Drop a row the project does not have rather than leaving it blank.
- **Open questions**: technical decisions deliberately left for later, each with the moment that will force it. Delete the entry when the decision lands in the Stack table.
- The system diagram heads the file. Leave it out until there is more than one component to draw.
