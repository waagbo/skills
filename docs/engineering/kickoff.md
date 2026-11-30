## What it does

`kickoff` takes an idea to running code in **one [session](https://www.aihero.dev/ai-coding-dictionary/session)**. It leaves three things behind and stops: `MAP.md` (the plan, drawn as a story map), `TECH.md` (the technical baseline), and a **walking skeleton**, the thinnest version of the product that touches every layer of the stack and runs.

Nothing is decided further than the first slice needs. A planning session that tries to settle the whole project before any code exists is the obvious default, and this [skill](https://www.aihero.dev/ai-coding-dictionary/skill) is built against it. The first demo teaches more than another hour of questions, so `kickoff` asks just enough to build, parks the rest, and gets to code. An assumption the skeleton proves wrong costs one slice. A kickoff that never reaches code costs the project its first feedback.

## When to reach for it

You invoke this by typing `/kickoff`, followed by the idea in a sentence or a paragraph. The [agent](https://www.aihero.dev/ai-coding-dictionary/agent) won't reach for it on its own.

Reach for it once per project, or once per large effort inside an existing one:

| Where you are | What to run |
| --- | --- |
| An empty repo and an idea | `/kickoff` |
| An existing codebase and a large new effort | `/kickoff`. It reads the repo first, so the stack and the feedback loops are written down as facts, not asked as questions |
| A spec, a set of tickets, or a cleared [wayfinder](https://aihero.dev/skills-wayfinder) decision map already describes the work, and there is no `MAP.md` | `/kickoff`. It derives the slices from that plan and does not redo it |
| An effort too foggy to name a first slice, or whose decisions are too hard to reverse to start building | [wayfinder](https://aihero.dev/skills-wayfinder), the plan-first route |
| A `MAP.md` already exists and you want the next piece built | [slice](https://aihero.dev/skills-slice) |
| One change you can settle in one sitting, and no map is wanted | [grill-with-docs](https://aihero.dev/skills-grill-with-docs), then [implement](https://aihero.dev/skills-implement) |
| The idea is not software, or there is no repo | [grill-me](https://aihero.dev/skills-grill-me) |

## Prerequisites

Run [setup-agent-skills](https://aihero.dev/skills-setup-agent-skills) first. `kickoff` draws the story map, and later the system diagram, and the diagram tool, theme and render command all come from the `docs/agents/diagrams.md` file that setup writes.

It writes into the repo you run it in:

| It writes | What it holds |
| --- | --- |
| `MAP.md` at the root | The destination, and the slices in build order |
| `TECH.md` at the root | The stack, the technical requirements, and the feedback-loop commands |
| `GLOSSARY.md`, and an ADR for each one-way door | The project's vocabulary, and the decisions that are hard to walk back |
| The diagrams directory (`docs/diagrams/` by default) | The story map and the system diagram, each as a source file and a PNG |
| The skeleton's code | Committed to the branch you are on |

## One session, three artifacts

The budget is the session, and every artifact is taken only as far as that budget and the first slices need:

| Artifact | How far `kickoff` takes it | What it leaves alone |
| --- | --- | --- |
| `MAP.md` | The destination, the backbone of the user's journey, the walking skeleton, and the two to four slices after it | Everything further out, which stays as one-line fog under **Later** |
| `TECH.md` | The stack rows the first slices need, the requirements that would be expensive to retrofit, and each feedback-loop command as it first works | Any layer nothing needs yet. It gets no row |
| The walking skeleton | One thin path through every layer in the stack, running, with every feedback loop green | Every real feature |

The same economy applies to the questions. Choices that are hard to walk back (the language, the database, the hosting model) are put to you. Cheap ones are taken by the agent and listed as assumptions you can overrule. Where a choice hangs on a fact, such as a limit, a price or a compatibility, the agent sends [research](https://aihero.dev/skills-research) off in the background and carries on.

When the questions threaten to outrun the session, whatever is still open is parked in `MAP.md` and the build starts with what is known.

Planning that already exists is treated as a fact, the same way existing code is. Before it asks anything, `kickoff` reads whichever of these the repo has:

| What exists | What `kickoff` does with it |
| --- | --- |
| A spec | Derives the destination, the backbone and the slices from it |
| A set of tickets | Groups them into slices |
| A cleared wayfinder decision map on the issue tracker | Turns the route it found into slices |

Each slice points at the issues it came from, and the source is left as it is. The questions that remain only confirm the order and fill what the plan left open.

## The walking skeleton

The **walking skeleton** is the first row of the story map: the thinnest slice that touches every layer. It does almost nothing a user wants. "Add a recipe by title and see it in a list, deployed to the preview environment" is a typical one. Its job is to prove the stack holds together end to end, and to make the feedback loops real. Each command (install, typecheck, test, run, deploy) is written into `TECH.md` the first time it works, so later sessions run the loops and never have to rediscover them.

On a codebase that already runs, the skeleton already exists. `kickoff` then runs each feedback loop once, records it, and moves on.

The session ends with the skeleton marked **Done** on the map, the story map redrawn, and the name of the slice at the top of **Next**. Building that slice is a separate run of `/slice`.

## Common questions

**Should I use this or `/wayfinder`?**
`/wayfinder` is still there, and the two make opposite bets. `kickoff` plans for one session and ends at running code: decisions are taken slice by slice, each one when a [slice](https://aihero.dev/skills-slice) forces it, and a wrong one costs a slice. [wayfinder](https://aihero.dev/skills-wayfinder) plans across many sessions and builds nothing: it resolves decisions on the issue tracker until the route is clear. Choose by what a wrong decision would cost:

- **You can name a first slice, and a demo could cheaply undo a mistake.** `kickoff`. This is the default.
- **The decisions are one-way doors that reach across many slices** (a data model everything shares, a migration, a public interface), or several people have to resolve them together. `wayfinder`.
- **The effort is too foggy to name even a first slice.** `wayfinder`, until the fog is pushed back.

When in doubt, build a slice and look at it. Choosing wayfinder first does not lock you in. A cleared decision map hands off onto the story map as slices, or `kickoff` reads it as a source.

**Can I run it on a project that already exists?**
Yes. It explores the repo before it asks anything, so the stack, the feedback loops and most of the backbone arrive as facts it derived. What is left to ask is what the code cannot say: where the effort is going, what order to build in, and which doors are still open. The skeleton step shrinks to running each feedback loop once.

## It's working if

- The session ends with something you can run, and you were shown the evidence: the output, a screenshot, or the command to try it yourself.
- `MAP.md` has a destination of two or three lines, the walking skeleton under **Done**, a handful of slices under **Next**, and one-liners under **Later**.
- You were shown the story map as a picture, and could point at the first row and say "that one first".
- You were asked about the choices that are hard to walk back, and the cheap ones arrived as a list of assumptions.
- Every command in the feedback loops table of `TECH.md` works when you paste it into a terminal.
- It stops by naming the next slice. It does not start building it.

## Where it fits

`kickoff` is a **run-once start**, once per project or large effort, at the head of the main loop:

```txt
setup-agent-skills → kickoff → slice (repeat) → retro
```

Downstream is [slice](https://aihero.dev/skills-slice), which takes the top of **Next** and builds it, one slice per run. Underneath, `kickoff` drives the skills that own each artifact: [grilling](https://aihero.dev/skills-grilling) for the questions, [mapping](https://aihero.dev/skills-mapping) for `MAP.md`, [tech-stack](https://aihero.dev/skills-tech-stack) for `TECH.md`, and [diagramming](https://aihero.dev/skills-diagramming) for the pictures.

It is also where the **plan-first route** crosses onto the loop. Work that was settled on paper first, in a spec from [to-spec](https://aihero.dev/skills-to-spec) or a decision map from [wayfinder](https://aihero.dev/skills-wayfinder), needs no migrating: `kickoff` reads it and puts it on the map as slices. When you're unsure which skill or flow fits, [ask-agent](https://aihero.dev/skills-ask-agent) routes you.
