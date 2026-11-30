## What it does

`to-spec` turns the conversation you have just had, or a slice from `MAP.md`, into a **[spec](https://www.aihero.dev/ai-coding-dictionary/spec)**, and publishes it to your issue tracker as a single issue.

It does not interview you. When you reach for it, the deciding is already done. So it synthesises what is known (from the thread, the codebase, your `GLOSSARY.md` and ADRs) and does not start a new round of questions. The spec records decisions you already made. It is not a place to make new ones.

It is part of the **plan-first route**: one document that settles a piece of work before any of it is built. That route is opt-in. The default is the loop of [kickoff](https://aihero.dev/skills-kickoff) and [slice](https://aihero.dev/skills-slice), where a slice's entry in `MAP.md` is all the spec a slice needs.

## When to reach for it

You invoke this by typing `/to-spec`; the [agent](https://www.aihero.dev/ai-coding-dictionary/agent) won't reach for it on its own.

Reach for it when a piece of work is too big for one agent [session](https://www.aihero.dev/ai-coding-dictionary/session) and has to be agreed, estimated or handed over as a whole before it is built:

| Where you are | What to run |
| --- | --- |
| You haven't decided anything yet | [grill-with-docs](https://aihero.dev/skills-grill-with-docs) first |
| Decided, and the work fits one [context window](https://www.aihero.dev/ai-coding-dictionary/context-window) | [implement](https://aihero.dev/skills-implement): skip the spec |
| Decided, the work spans several sessions, and someone has to agree, estimate or take it over as one document | `/to-spec`, then [to-tickets](https://aihero.dev/skills-to-tickets) |
| A slice on `MAP.md` has to be settled whole before it is built | `/to-spec <slice name>` |
| A [wayfinder](https://aihero.dev/skills-wayfinder) decision map has cleared, with a spec as its destination | `/to-spec #<map_issue>` |
| Work you can start building and steer by demo | [slice](https://aihero.dev/skills-slice): no spec is needed |

## Prerequisites

`to-spec` publishes the spec as an issue, so [setup-agent-skills](https://aihero.dev/skills-setup-agent-skills) must first configure a tracker and the triage-label vocabulary for this repo. Either kind of tracker works: a real tracker like GitHub, or local markdown files under `.scratch/`, which work with no extra setup.

Where the repo has a `MAP.md`, the skill also edits it, to link the spec from the map.

## The spec is a decision record

The spec exists because context windows end. You settled many things while [grilling](https://www.aihero.dev/ai-coding-dictionary/grilling): the shape of the solution, the choices you argued through, and what you deliberately refused. All of that is in one conversation that you are about to clear. The spec keeps it.

So the spec does not validate or decide anything. It records what you decided, in your project's own vocabulary, so a fresh session can pick up the work without you explaining it again. If the spec states something you never said, that is a defect.

## Seams before prose

Before it writes anything, `to-spec` sketches the **seams** where the feature will be tested, and checks them with you. It prefers existing seams to new ones, and picks the highest seam it can. The ideal number of seams for a change is one.

Other skills use those agreed seams later. [tdd](https://aihero.dev/skills-tdd) works only at seams you agreed in advance. [code-review](https://aihero.dev/skills-code-review) reviews the diff against the spec, so a seam nobody agreed to shows up as a review finding. Both connections go through this document. That is why you should take the seam conversation seriously here, and not leave it for implementation.

## A slice as the subject, and the link back to the map

In a repo that runs the loop, the subject is often a slice. Name one and the skill reads its entry in `MAP.md`, along with whatever sits under **Parked** and **Assumptions** for it, so the spec starts from what the map already holds.

Once the spec is published, the map is told about it:

| The spec covers | What happens in `MAP.md` |
| --- | --- |
| A slice the map already shows | The slice's name becomes a link to the spec |
| Work the map does not show yet | [mapping](https://aihero.dev/skills-mapping) adds it as a slice pointing at the spec |

The map stays the one place that shows everything in flight, whichever route is building it. The spec is the agreed whole, and the map is the order it gets built in.

## Common questions

**I'm building slice by slice. Do I still write a spec?**
Not by default. In the loop, a slice's entry in `MAP.md` (the behaviour and a Demo line) is the spec, and [slice](https://aihero.dev/skills-slice) asks only what the slice forces. Write a spec for the slice that has to be settled or agreed whole: its decisions are one-way doors that reach across several slices, other people have to sign off or estimate, or the work is being handed to someone else. Name that slice when you invoke `/to-spec` and leave the rest of the map alone.

**Where did `/to-prd` go?**
It is this skill, renamed in v1.1. "Spec" is now the one term used throughout, and the old `to-prd` slug no longer works, so reinstall under the new name. The old vocabulary is replaced by the pair *spec* and *tickets*. The spec is the destination and the decisions that fix it. The [tickets](https://www.aihero.dev/ai-coding-dictionary/ticket) are the steps that get there. If you change direction, delete the unfinished tickets and keep the spec.

**Why does the spec get the `ready-for-agent` label? I don't want an agent implementing off it.**
The label means "no further triage needed": the document is complete enough for an agent to work from. It marks an input, not a work order. But [AFK](https://www.aihero.dev/ai-coding-dictionary/afk) agents that poll for `ready-for-agent` cannot see that difference. They will try to build the whole spec in one run instead of picking up the ticket slices. This is the most-reported problem with the skill. Until it changes, exclude the parent spec explicitly in your AFK agent's prompt, or remove the label after `/to-tickets` has run.

**Why not go straight from grilling to `/to-tickets` and skip the spec?**
Often you should. The spec is worth its step only on multi-session work that someone needs to read as a whole. Its value is that the tickets are disposable and the spec is not. Each ticket is sized for one fresh context window and then gets deleted or closed, while the spec stays as the one place that records the reasoning behind them. On a single-session change, that gives you nothing, and you pay for an extra synthesis step where the [model](https://www.aihero.dev/ai-coding-dictionary/model) can drift. Go from grilling to `/implement`.

**I just finished a wayfinder map. What do I feed it?**
Give it the main map issue, `/to-spec #<map_issue>`, not the individual decision tickets. [wayfinder](https://aihero.dev/skills-wayfinder) produces decisions spread across a decision map, not deliverables. `to-spec` collapses them into one document you can build from. If you loop the map straight into `/implement`, you lose that step. This applies when the map's destination was a spec. A decision map whose destination was slices hands off onto the story map in `MAP.md` instead, and needs no spec.

**Is the spec for me to review, or is it just for the agent?**
Mostly for the agent, and it reads that way: complete, dense, and full of references. Read the seams and the out-of-scope section. In those two places, a wrong decision is cheapest to catch now and most expensive to find later. People do complain about reading the whole thing, and there is no summary mode. But if the spec surprises you, the grilling was too shallow; the spec is not too long.

**Do I keep the spec frozen once tickets start, or let the agent rewrite it?**
Nothing keeps it in sync. In practice it is a snapshot of what you knew at that moment, and it goes out of date the first time implementation teaches you something. Treat it as disposable after the work ships. Your `GLOSSARY.md` and ADRs are the files meant to last. If you learn something during implementation that should last, put it there, not in an edited spec.

**My work is a refactor or a module boundary, not a feature. Does the template fit?**
Less well, and this is a known limitation. The template relies heavily on user stories, which do not fit architectural work. You end up writing stories nobody asked for around decisions that are really about interfaces and invariants. Use the implementation-decisions and testing-decisions sections instead. Record the lasting architectural decisions as ADRs through [grill-with-docs](https://aihero.dev/skills-grill-with-docs), not in the spec.

**Will it check the tracker for related work, or cite the ADRs it's respecting?**
No to both. It reads and follows the ADRs for the area it touches, but it does not link them. It also does not search the tracker for overlapping issues before it writes, so a spec can duplicate work that someone already filed, and nothing warns you. If the area is busy, search the tracker yourself first.

**`/to-tickets` couldn't read my spec: it kept truncating.**
A tracker issue may not return a very large spec in full, and there is no local copy to use instead. To fix this, do not [clear](https://www.aihero.dev/ai-coding-dictionary/clearing) or [compact](https://www.aihero.dev/ai-coding-dictionary/compaction) between `/to-spec` and `/to-tickets`. Run them in the same window, and `/to-tickets` never has to fetch the spec again.

## It's working if

- It starts writing instead of asking you a new round of questions.
- It shows you the seams before it writes, and proposes as few as it can.
- It uses your project's nouns, not generic product-management boilerplate.
- You remember making every decision in it. It invented nothing to fill a section.
- The out-of-scope section lists real things. The things you refused are usually the most useful lines on the page.
- In a repo with a `MAP.md`, the map shows the spec afterwards: the slice's name links to it, or a new slice points at it.

## Where it fits

`to-spec` is a step on the **plan-first route**, the opt-in road beside the default loop:

```txt
plan-first:  grill-with-docs → to-spec → to-tickets → implement-spec (or implement per ticket)
the loop:    kickoff → slice (repeat) → retro
```

Upstream, [grill-with-docs](https://aihero.dev/skills-grill-with-docs) makes the decisions that this skill only records, and a [wayfinder](https://aihero.dev/skills-wayfinder) decision map whose destination was a spec joins the route here. Downstream, [to-tickets](https://aihero.dev/skills-to-tickets) cuts the spec into tracer-bullet tickets for [implement-spec](https://aihero.dev/skills-implement-spec) or [implement](https://aihero.dev/skills-implement) to build.

The route crosses the loop at `MAP.md`, in both directions:

- **From the loop.** A slice that has to be settled whole becomes the subject of a spec, and its map entry links to it.
- **Back to the loop.** A finished spec does not have to be built ticket by ticket. [kickoff](https://aihero.dev/skills-kickoff) (where there is no `MAP.md` yet) or [mapping](https://aihero.dev/skills-mapping) (where there is) derives slices from it, each pointing back at the spec, and [slice](https://aihero.dev/skills-slice) builds them demo by demo.

When you're unsure which skill or flow fits, [ask-agent](https://aihero.dev/skills-ask-agent) routes you.
