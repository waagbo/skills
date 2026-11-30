---
name: ask-agent
description: Ask which skill or flow fits your situation. A router over the skills in this repo.
disable-model-invocation: true
---

# Ask Agent

You don't remember every skill, so ask.

Before stating what a skill does or recommending a step be skipped, read that skill's SKILL.md: the summaries here are for orientation only.

A **flow** is a path through the skills. Most paths run along one **main flow**, a loop. A second, **plan-first route** reaches the same place by settling the work on paper first, and the two cross freely. Two **on-ramps** merge onto them. Everything else is standalone, or a layer that runs underneath.

## The main flow: idea → running code → the next slice

The route most work travels. It is a loop, and it reaches running code in the first session.

1. **`/kickoff`** starts a project or a large effort, once. In **one session** it grills breadth-first, just far enough to name the first slice, and leaves three things behind:
   - **`MAP.md`**: the destination and the **story map**, slices in build order, sharp at the top and fog at the bottom.
   - **`TECH.md`**: the stack, the technical requirements, and the feedback-loop commands.
   - a **walking skeleton**: the thinnest path through every layer of the stack, running.

   On a codebase that already exists, it derives the stack and the backbone from the code and asks only about the gaps.

2. **`/slice`** is the loop, run once per slice. It takes the top of **Next** from `MAP.md` and:
   - **sharpens** it, grilling only the decisions this slice forces. One-way doors are asked; two-way doors are taken and listed as assumptions; everything else is parked on the map.
   - **draws** it, when the slice changes structure or flow, and agrees the seams.
   - **builds** it by driving **`/tdd`** (one red-green cycle at a time) and closes out with **`/code-review`**, a two-axis review (Standards + Spec) of the diff against the slice's entry.
   - **demos** it: runs it for real and shows the evidence.
   - **folds back**: your reaction to the demo becomes new, re-ordered or deleted slices on the map.

   **`/clear` between slices.** Each one starts fresh from `MAP.md`, `TECH.md` and `GLOSSARY.md`, which is why those three files are kept current in the moment.

3. **Branch: is a slice too big for one session, or worth building in parallel?** Split it in `MAP.md` first; that is usually the answer. Where it genuinely has parts that can be built side by side:
   - **`/to-tickets`** breaks it into tracer-bullet tickets, each declaring its **blocking edges**, and points the slice's map entry at them.
   - **`/implement-spec`** then builds the whole set in one run: it reads the tickets as a **task graph**, runs implementer subagents across the ready **frontier** in parallel, and lands everything on one **integration branch**. Or work them by hand with **`/implement`** per ticket, clearing context between each.

4. **`/retro`** closes the loop. After a slice, and especially one that went sideways, it looks back over the session and suggests changes to the agent's **environment**, not the code: navigation pointers, automated checks, the coding standards `/code-review` enforces, steering files, tooling. Mechanical mistakes become deterministic checks; judgement calls become coding standards. The next slice then starts from a better environment. Run it in the session it is looking back on, before you clear; after clearing, point it at that session's log instead.

When the work goes up as a pull request, **`/pr`** shapes the body: the smallest visual that shows the change, before/after evidence that it works, and a one-way or two-way door call. It's model-invoked, so the agent reaches for it whenever it writes a PR.

### Smaller than a slice

Not everything needs the map. A change you can describe in a sentence goes straight to **`/implement`**, or to **`/tdd`** on its own when you want a concrete behaviour built test-first. **`/code-review`** on its own reviews any branch or PR against a fixed point.

### When a question will not settle by talking

Inside any slice, or before one:

- **`/grill-with-docs`** is the open-ended interview, for an idea that needs more thought than one slice's worth of questions before it earns a place on the map. It is stateful, retaining what it learns in `GLOSSARY.md` and ADRs. Scope it to the idea in hand. Unscoped, it resolves every branch before anything is built, which is the plan-first route below.
- **`/prototype`** answers a question that needs something runnable (state, business logic, a UI you have to see) with throwaway code.
- **`/research`** sends a background agent to read primary sources for a fact a decision hangs on.

The limit on any one session is the **[smart zone](https://www.aihero.dev/ai-coding-dictionary/smart-zone)**: the window (~150k tokens on state-of-the-art models) within which the model still reasons sharply. A slice sized to fit it is the unit this whole flow is built around; when a session approaches the limit mid-slice, see Phase boundaries.

## The plan-first route

The same destination by the other road: settle the whole of a piece of work on paper, then build it. It is slower to first running code, and it is the right road in a few situations you can name:

| Reach for plan-first when | Because |
| --- | --- |
| The decisions are one-way doors that reach across many slices: a data model everything shares, a migration, a public interface | A demo cannot cheaply undo them |
| Other people have to agree, estimate, or sign off before building starts | They need one document to read, not a map that moves |
| The work will be handed to someone else, or to agents running unattended | A spec and its tickets carry the work without you |
| The effort is too foggy to name even a first slice, and too big for one session | The fog has to be pushed back before there is anything to build |

In every other case stay on the main flow. When in doubt, build a slice and look at it.

- **`/grill-with-docs`** → **`/to-spec`** → **`/to-tickets`** → **`/implement-spec`** (or **`/implement`** per ticket). Grill unscoped until the design tree is resolved, synthesise it into a spec, cut the spec into tracer-bullet tickets, build them. Keep the grilling, the spec and the tickets in **one unbroken context window** (don't compact or clear until after `/to-tickets`) so all three build on the same thinking.
- **`/wayfinder`** for the huge, foggy effort. It charts a **decision map** of **decision tickets** on the issue tracker and resolves them one at a time, producing **decisions, not deliverables**, until the way is clear. It is the most cognitively demanding flow here, so save it for exactly that, never a well-scoped feature. When the map clears **it hands off, it doesn't build**: onto the story map as slices, or into `/to-spec`.

### Crossing between the routes

Nothing needs migrating. Both routes read and write the same `GLOSSARY.md`, ADRs, tracker config and labels, and **`MAP.md` is the hinge**: every piece of work in flight shows on it, whichever route is building it.

| You are | You want | Do this |
| --- | --- | --- |
| On the loop, at a slice (or a patch of **Later** fog) that has to be settled whole | Plan-first, for that piece only | **`/to-spec`** naming the slice. The slice is the spec's subject, and its map entry links to the spec. For fog too thick for that, **`/wayfinder`** with the fog as its loose idea |
| Holding a spec, a set of tickets, or a cleared decision map | The loop | **`/kickoff`** where there is no `MAP.md` yet, **`/mapping`** where there is. It derives slices from what exists, each pointing at the issues it came from. Then **`/slice`** |
| Part-way through a spec's tickets | To finish demo by demo | Put the open tickets on the map as slices with **`/mapping`**, and take them with **`/slice`** |

Two words to keep apart: wayfinder's **decision map** lives on the issue tracker and holds questions; the **story map** lives in `MAP.md` and holds slices.

## On-ramps

A starting situation that generates work, then merges onto the main flow.

- **Bugs and requests piling up** → **`/triage`**. It moves issues through triage roles and produces agent-ready issues, which **`/implement`** later picks up, or which become slices on the map when they are bigger than one sitting.

  Triage is only for issues **you didn't create**: bug reports, incoming feature requests, anything that arrives raw. Tickets that `/to-tickets` produced are already agent-ready, so **don't triage them**.

- **Something's broken** → **`/diagnosing-bugs`**. For the hard ones: the bug that resists a first glance, the intermittent flake, the regression that crept in between two known-good states. It refuses to theorise until it has a **tight feedback loop** (one command that already goes red on *this* bug), then fixes with a regression test. Once the fix is in, run **`/retro`** in the same session to ask what would have prevented the bug; where the real finding is that there's no good seam to lock it down, that's a job for **`/improve-codebase-architecture`**.

## Codebase health

Not feature work, just upkeep.

- **`/improve-codebase-architecture`** runs whenever you have a spare moment to keep the codebase good for agents to operate in. It surfaces **deepening opportunities**; picking one _generates an idea_ that becomes a slice on the map, grilled first with `/grill-with-docs` when it needs the thought. It's the survey that finds the candidates; **`/codebase-design`** (below) is the bench you design the chosen one on.

## Living documents underneath

Three model-invoked disciplines run *beneath* the flow. Each keeps one artifact current in the moment, so a fresh session can start from files rather than from a transcript. `/kickoff` and `/slice` pull them in; reach for one directly when its artifact is what needs attention.

- **`/mapping`** keeps **`MAP.md`**: the destination, the story map, and the slices as Now, Next, Later and Done. It is the single source of truth for what the slices are and their order, whichever issue tracker the repo uses; a slice points at tracker issues where it has them. Reach for it to re-plan: add a slice, re-order, fold in feedback.
- **`/tech-stack`** keeps **`TECH.md`**: one row per layer of the stack with its why and its door, technical requirements that each name the check that verifies them, and the exact feedback-loop commands. Reach for it when choosing or changing a technology, or stating a constraint.
- **`/diagramming`** keeps the pictures: every diagram is a source file (draw.io by default, Mermaid where the repo chose it) with a PNG render beside it, styled from the repo's theme. Reach for it whenever a structure or flow question needs drawing.

## Vocabulary underneath

Two more model-invoked references, each the single source of truth for its vocabulary. Reach for them directly when the **words**, not the process, are the problem; or let the skills above pull them in.

- **`/domain-modeling`**: sharpen the project's *domain* language: challenge a fuzzy term, resolve an overloaded word ("account" doing three jobs), record a hard-to-reverse decision as an ADR. It's the active discipline `/kickoff`, `/slice` and `/grill-with-docs` drive to keep `GLOSSARY.md` a clean glossary.
- **`/codebase-design`** is the deep-module vocabulary (module, interface, depth, seam, adapter, leverage, locality) for designing a module's *shape*: a lot of behaviour behind a small interface at a clean seam. `/tdd` and `/improve-codebase-architecture` both speak it.

## Phase boundaries

A **phase** is a chunk of work inside a session: the grilling, the implementation, the QA. At the **boundary** between two of them you have five options, and picking between them is the fuzziest decision in this whole map:

- **Continue**: stay put. Costs nothing, loses nothing.
- **`/clear`**: empty the window, when nothing here matters to what's next.
- **`/handoff`** writes a portable markdown file. Narrow: only for a **new harness**, a **new directory**, a **colleague**, or forking a side task **mid-phase**. What it buys is portability.
- **Subagent**: send a tightly-scoped task to its own window and get a report back.
- **`/compact`** compresses this context and seeds a fresh session with it. The **default**, at the bottom of the tree rather than the first reach.

Read [PHASE-BOUNDARIES.md](PHASE-BOUNDARIES.md) for the ordered tree: the five questions, the reasoning behind each branch, and why the primary-source cost makes **Continue** the one to rule out first. Make the decision **at** a boundary; mid-phase, continue or split the rest into subagents.

## Standalone

Off the main flow entirely.

- **`/grill-me`**: the same relentless interview as `/grill-with-docs`, but **stateless**: it saves nothing locally and builds no `GLOSSARY.md`. Reach for it when you are **not working in a working directory** (sharpening a plan, a design, a piece of writing, anything with no repo under it). If you are in a working directory, use `/grill-with-docs` instead: it runs the same interview and leaves a paper trail, so it is strictly the better one.
- **`/grilling`** is the interview primitive itself: rounds, the frontier, a scope it stays inside, facts are the agent's job and one-way doors are yours. `/grill-me` and `/grill-with-docs` are the two named ways in, and `/kickoff`, `/slice`, `/wayfinder`, `/triage` and `/improve-codebase-architecture` all run it internally. Reach for it directly only when you want the interview with no wrapper around it.
- **`/prototype`** is a small, throwaway program that answers one design question: does this state model feel right, or what should this UI look like. Throwaway is a constraint on how the code is written, not a promise to destroy it: the answer folds into the real code, and the prototype itself is kept as a **primary source** on a `prototype/<name>` branch out of main, pointed at from the implementation issue. It's the detour `/slice` takes when a question is cheaper to build than to ask, but reach for it any time a design question is hard to settle on paper.
- **`/research`**: delegate reading legwork to a **background agent**: it investigates a question against **primary sources**, then leaves a cited Markdown file in the repo. Keep working while it reads. The file it produces feeds a decision in `/kickoff`, `/slice` or `/grill-with-docs`: research informs the thinking rather than replacing it.
- **`/to-questionnaire`** comes in when the thing blocking you isn't in your head or the codebase but in **someone else's**, and it writes them a questionnaire to fill in. It's the inverse of `/grill-me`: instead of interviewing you about the subject, it interviews you about the **send** (who it's going to, what you need back) and aims the questions at the gap. What comes back is material for `/grill-with-docs` or `/to-spec`, or for the slice that was waiting on it.
- **`/wizard`** is for the steps only a **human** can take: provisioning infrastructure, setting up credentials or CI secrets, clicking through an unfamiliar third-party dashboard, running a one-off migration or cutover. It generates an interactive bash script that opens each URL, captures each value, and writes it into `.env` and GitHub secrets, so the procedure stops being something you re-explain to an agent every time. Model-invoked, so the agent reaches for it the moment it hits a wall only you can pass. If the agent could just do it itself, it should; this is for where a human is genuinely in the loop.
- **`/wait-what`** is the corrective for a message that didn't land. Use it mid-conversation, inside any other skill, and the agent re-pitches what it just said with the context you were missing, in plain English, using the `GLOSSARY.md` vocabulary. It works after the fact; `/grill-with-docs` is the upfront cure, because a shared language agreed early is what stops the jargon arriving at all.
- **`/teach`**: learn a concept over multiple sessions, using the current directory as a stateful workspace.
- **`/writing-for-agents`** is the reference for writing documents agents consume: skills, AGENTS.md, pointed-at docs.

## Precondition

**`/setup-agent-skills`**: run before your first engineering flow to configure the issue tracker, triage labels, doc layout, and diagram tool (draw.io or Mermaid, with a theme) the other skills assume. Custom issue trackers also work.
