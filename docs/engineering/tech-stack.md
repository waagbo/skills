## What it does

`tech-stack` builds and maintains `TECH.md`, the project's **technical baseline**: what it is built on, what it must satisfy, and how the [agent](https://www.aihero.dev/ai-coding-dictionary/agent) checks its own work. It is to *how* what `GLOSSARY.md` is to *what*.

Nothing goes into the file on hope. A stack choice that no running code has exercised is marked `unproven`. A requirement has to name the check that goes red when it breaks. A feedback-loop command is written down only after it has been run in this repo and seen to work. A tech document that lists intentions is the obvious default, and this one records only what can be checked, at the moment each decision lands.

## When to reach for it

Type `/tech-stack`, or the agent reaches for it automatically when a task fits: choosing or changing a technology, stating a performance, security, hosting or cost constraint, or making a proposal that contradicts `TECH.md`.

| The situation | The move |
| --- | --- |
| A technology has to be chosen | `tech-stack`: it sorts the choice by its door, asks you or takes the default, and writes the row |
| Someone says "it needs to be fast" | `tech-stack`: it turns the adjective into a number and a check |
| A slice wants a technology `TECH.md` does not have | `tech-stack`: it says so at once and asks whether this is a new row or something to solve with what is there |
| An existing codebase with nothing written down | `tech-stack`: it reads the manifests, lockfiles, CI config and infrastructure files, and writes the rows itself |
| A [wayfinder](https://aihero.dev/skills-wayfinder) decision map has cleared, and some of its decisions are technical and hard to reverse | `tech-stack`: those decisions land in `TECH.md` as part of the hand-off onto the story map |
| The choice hangs on a fact (a limit, a price, a compatibility) | [research](https://aihero.dev/skills-research) |
| The choice hangs on fit, and arguing is not settling it | [prototype](https://aihero.dev/skills-prototype) |
| The problem is what a word means, not what to build on | [domain-modeling](https://aihero.dev/skills-domain-modeling) |
| The problem is the shape of one module | [codebase-design](https://aihero.dev/skills-codebase-design) |

## Prerequisites

None up front. `TECH.md` lives at the repo root and is created lazily, when there is a first row to write. A one-way door also earns an ADR under `docs/adr/`, in the format [domain-modeling](https://aihero.dev/skills-domain-modeling) owns.

The system diagram at the head of the file needs the diagram config that [setup-agent-skills](https://aihero.dev/skills-setup-agent-skills) records. It is left out until there is more than one component to draw.

## What `TECH.md` holds

| Section | Holds | The rule |
| --- | --- | --- |
| **Stack** | One row per layer: the choice, why in one line, and its door | A layer nothing needs yet gets no row |
| **Requirements** | Each constraint as a number or an observable, with its check | Never an adjective |
| **Feedback loops** | The exact commands: install, typecheck, test, lint, run, deploy | Each has been run here and seen to work |
| **Open questions** | Technical decisions deliberately left for later | Each names the moment that will force it |

The feedback loops are the part other [skills](https://www.aihero.dev/ai-coding-dictionary/skill) lean on hardest. [slice](https://aihero.dev/skills-slice) and [tdd](https://aihero.dev/skills-tdd) run those commands as written, so no [session](https://www.aihero.dev/ai-coding-dictionary/session) has to rediscover how to test the project.

## One-way and two-way doors

Every stack choice is sorted by its **door**, and the door decides who makes the call:

| Door | Examples | Who decides | What is recorded |
| --- | --- | --- | --- |
| **Two-way**: cheap to walk back | A library behind a seam, a test runner, a CSS approach | The agent takes the boring default and moves on | A row |
| **One-way**: not cheap to walk back | The language, the database, the hosting model, anything other systems or users will come to depend on | You | A row, and an ADR |

Choices are made at the last responsible moment. The slice that first needs a queue is the moment to choose one, and not before.

A row is a hypothesis until running code has exercised it, which is why it carries `unproven` until then. The walking skeleton that [kickoff](https://aihero.dev/skills-kickoff) builds exists to prove the first rows together: the thinnest path through every layer in the table, running, with every feedback loop green.

## A requirement names its check

A **technical requirement** is a constraint the system must hold: performance, scale, availability, security, privacy, compatibility, cost, operability. Each one states a number or an observable, and names its **check**: the test, script, budget or monitor that goes red when the requirement breaks.

The skill asks by scenario, never by adjective. "How many people use it at once on launch day?" gets a number. "Should it be fast?" gets a yes, and a yes cannot fail.

A requirement with no check is a wish. It is still written down, with its check recorded as `none yet`, and building the check becomes a slice in `MAP.md`. Only requirements that would be expensive to retrofit, or that you have stated, are recorded at all, so an empty list is a fine place to start.

## Common questions

**Why did it pick a library without asking me?**
Because the choice was a two-way door. Cheap decisions are taken with the boring default so the questions you do get are the ones that are hard to undo. The row says `two-way`, so overruling it is cheap by definition: say which choice you want instead.

**Does `TECH.md` replace ADRs?**
No. A one-way door gets both. The row carries the choice and one line of why, and links to the ADR, which holds the longer story. Two-way doors get a row and nothing else, because a decision you can reverse tomorrow does not need a record of why you made it.

## It's working if

- Every row in the Stack table says `one-way` or `two-way`, and any choice no code has exercised says `unproven`.
- You were asked about the database or the hosting model. You were not asked about the test runner.
- No row in the Requirements table says "fast" or "secure". Each has a number or something you could observe, and a check or `none yet`.
- Every command in the Feedback loops table works when you paste it into a terminal.
- When a proposal adds a technology, the agent quotes `TECH.md` back at you and asks: a new row, or solve it with what is there?
- On an existing codebase, the Stack table appeared without your being asked what the stack is.
- `TECH.md` changes in the same session as the decision, not in a write-up afterwards.

## Where it fits

`tech-stack` is a **model-invoked reference** that runs underneath the main loop. [kickoff](https://aihero.dev/skills-kickoff) uses it to set the baseline, and each [slice](https://aihero.dev/skills-slice) reads the feedback loops from it and brings it up to date. Its siblings are the other files of record: [domain-modeling](https://aihero.dev/skills-domain-modeling) keeps the glossary and the ADRs, and [mapping](https://aihero.dev/skills-mapping) keeps `MAP.md`, where an unchecked requirement turns into a slice. [diagramming](https://aihero.dev/skills-diagramming) draws the system diagram. The plan-first route writes here too: when a [wayfinder](https://aihero.dev/skills-wayfinder) decision map clears onto the story map, its hard-to-reverse technical decisions are recorded in `TECH.md`. When you're unsure which skill fits, [ask-agent](https://aihero.dev/skills-ask-agent) routes you.
