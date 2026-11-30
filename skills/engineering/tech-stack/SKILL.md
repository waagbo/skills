---
name: tech-stack
description: "Build and maintain a project's technical baseline in TECH.md: the stack, the technical requirements, and the feedback loops. Use when choosing or changing a technology, when stating a performance, security, hosting or cost constraint, or when a proposal contradicts TECH.md."
---

# Tech Stack

`TECH.md` at the repo root is the project's **technical baseline**: what it is built on, what it must satisfy, and how the agent checks its own work. It is to *how* what `GLOSSARY.md` is to *what*. Write to it the moment a technical decision lands, using the format in [TECH-FORMAT.md](./TECH-FORMAT.md). Create it lazily, when there is a first row to write.

## What it holds

### Stack

One row per layer: the choice, why in one line, and its **door**.

- A **two-way door** is cheap to walk back: a library behind a seam, a test runner, a CSS approach. Take the boring default, write the row, move on.
- A **one-way door** is not: the language, the database, the hosting model, anything other systems or users will come to depend on. It is the user's decision, and it earns an ADR (call the Skill tool with "domain-modeling" for the format).

A layer nothing needs yet gets no row. Decide at the last responsible moment: the slice that first needs a queue is the moment to choose one.

### Requirements

A **technical requirement** is a constraint the system must hold: performance, scale, availability, security, privacy, compatibility, cost, operability. Each one states a number or an observable, and names its **check**: the test, script, budget or monitor that goes red when it breaks.

- Ask by scenario, never by adjective. "How many people use it at once on launch day?" gets a number; "should it be fast?" gets a yes.
- A requirement with no check is a wish. Write `check: none yet`, and add the check as a slice in `MAP.md`.
- Record only what would be expensive to retrofit or what the user has stated. An empty list is a fine starting point.

### Feedback loops

The exact commands that tell the agent whether its work is right: install, typecheck, test, lint, run, deploy. Each is a command you have run in this repo and seen work. `/slice` and `/tdd` run these rather than rediscovering them.

## During the session

- **Derive before asking.** On an existing codebase the stack is a fact: read the manifests, lockfiles, CI config and infrastructure files, and write the rows yourself. Ask the user only for what the code cannot say: the why, the requirements, the doors still open.
- **Challenge against TECH.md.** When a proposal adds a technology or strains a requirement, say so at once: "TECH.md has Postgres as the only store, and this slice wants Redis. A new row, or solve it in Postgres?"
- **Settle a contested choice with evidence.** Call the Skill tool with "research" for facts (limits, pricing, compatibility), or "prototype" for fit. A choice argued for an hour is cheaper to test.
- **Prove the stack with a walking skeleton**: the thinnest path through every layer in the table, running, with every feedback loop green. A stack row no running code has exercised is a hypothesis; mark it `unproven` until a slice exercises it.
- **Keep the system diagram current.** When a component or a connection changes, call the Skill tool with "diagramming" and redraw `system`: components by role, groups for boundaries, edges labelled with what flows.
