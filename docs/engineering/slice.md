## What it does

`slice` runs one turn of the build loop. It takes one **slice** from `MAP.md` (a thin piece of end-to-end behaviour a user could try), builds it, **demos** it to you running, and **folds** what the demo taught **back** into the map.

The slice is the unit of planning as well as of building. Questions, pictures and decisions all stop at its edge, and anything this slice does not force is parked, not asked. That is the difference from planning a whole feature and then building it. The rest of the plan gets rewritten after every demo anyway, so detail spent beyond the slice in hand is mostly detail thrown away.

## When to reach for it

You invoke this by typing `/slice`, and the [agent](https://www.aihero.dev/ai-coding-dictionary/agent) won't reach for it on its own. With no argument it takes the slice at the top of **Next**.

| Where you are | What to run |
| --- | --- |
| `MAP.md` exists and you want the next piece built | `/slice` |
| You want a particular slice, out of order | `/slice <slice name>` |
| There is no `MAP.md` yet | [kickoff](https://aihero.dev/skills-kickoff) |
| The slice is too big for one [session](https://www.aihero.dev/ai-coding-dictionary/session), or worth several agents in parallel | [to-tickets](https://aihero.dev/skills-to-tickets), then [implement-spec](https://aihero.dev/skills-implement-spec). This is the off-ramp |
| The slice has to be settled or agreed whole before any of it is built | [to-spec](https://aihero.dev/skills-to-spec), naming the slice. This is the plan-first route |
| The work arrived as a ticket, not as a slice on the map | [implement](https://aihero.dev/skills-implement) |
| One behaviour to build test-first, with no map involved | [tdd](https://aihero.dev/skills-tdd) |

## Prerequisites

- **A `MAP.md`**, which [kickoff](https://aihero.dev/skills-kickoff) writes. Without one, `slice` stops and tells you to run that first.
- **A `TECH.md`**, also from `kickoff`. The commands the build runs (typecheck, tests) are read from it.
- **Diagram config** from [setup-agent-skills](https://aihero.dev/skills-setup-agent-skills), for the slices that change structure or flow.

It commits code to the branch you are on, and it rewrites `MAP.md`, `TECH.md` and `GLOSSARY.md` as the slice changes them.

## One turn of the loop

| Phase | What you see | Why it is there |
| --- | --- | --- |
| Pick | The slice's name and its **Demo** line, said back in one sentence | You agree what "done" looks like before anything is built |
| Sharpen | A round of questions, scoped to this slice | One round is normal. A second means a hard-to-reverse decision turned up |
| Draw | A picture, when the slice adds a component, a path or a state, and the seams the tests will sit at | A wrong structure is cheaper to spot in a picture than in a diff |
| Build | Tests first at the agreed seams, then a [code-review](https://aihero.dev/skills-code-review) against the slice's entry in the map | The map entry is the spec, so the review has something to check against |
| Demo | The slice running, and the list of assumptions taken on the way | Feedback from running software is the input the next slice needs |
| Fold back | `MAP.md` changes, and the name of the next slice | The plan is corrected while the lesson is fresh |

Sharpening has four exits for a question that should not be settled by talking inside the slice:

- **It is cheaper to build than to ask.** The agent reaches for [prototype](https://aihero.dev/skills-prototype), or builds the obvious version and lets the demo decide.
- **It hangs on a fact.** The agent looks it up, or sends [research](https://aihero.dev/skills-research) off to find it.
- **The slice is too big for one session.** It is split on the map and the run takes the first half. Where the pieces can be built in parallel, the off-ramp above applies.
- **The questions will not stay inside the slice.** One-way doors keep turning up that reach across several slices, or other people have to agree before anything is built. The run stops, parks what is open in `MAP.md`, and tells you this one belongs to the plan-first route: [wayfinder](https://aihero.dev/skills-wayfinder) for the decisions, or [grill-with-docs](https://aihero.dev/skills-grill-with-docs) then [to-spec](https://aihero.dev/skills-to-spec) for a document to agree. Either way the work comes back to the map as slices.

## Demo, then fold back

The **demo** is the slice run for real, walked along its Demo line, with evidence you can check: a screenshot, the output, or the exact command to try it yourself. With it comes the list of assumptions, the cheap decisions the agent took without asking, and one question: what would you change?

What you say next is **folded back** into the plan:

| What the demo produced | Where it goes |
| --- | --- |
| A small fix to this slice | Made now |
| Bigger feedback | The map: a new slice, a re-order, or a deletion |
| An assumption you overrule | Fixed now if it is small, a new slice if it is not |
| Nothing to change | The slice moves to **Done** with a pointer to its commit |

Then the run stops, having named the slice now at the top of **Next**. It does not roll on into that slice. The stop is where you decide whether the order still holds.

## Common questions

**Do I still write a spec?**
Not by default. The slice's entry in `MAP.md` does the spec's job at a smaller size: a name, the end-to-end behaviour in a sentence or two, and a Demo line a person could follow. [mapping](https://aihero.dev/skills-mapping) keeps those entries, and the review inside each run checks the build against the entry. An entry is only sharpened when its slice is about to be built, so there is no long document written months ahead to go stale. [to-spec](https://aihero.dev/skills-to-spec) exists for the slice that must be settled or agreed whole: run `/to-spec` naming the slice, and its map entry then links to the spec.

## It's working if

- It opens by saying the slice's name and Demo line back to you. It does not ask what to build.
- The questions stay inside the slice. Decisions that belong to later slices show up as one-line **Parked** entries in `MAP.md`, not as questions.
- For a slice that adds a component or a new path, you see a picture and the named seams before any code is written.
- It ends with the slice running and evidence you can check for yourself.
- You get a list of the assumptions it took, and you are asked what you would change.
- Afterwards the slice sits under **Done** in `MAP.md` with a commit pointer, and the story map picture shows it as done.
- It stops after one slice and names the next.

## Where it fits

`slice` is the repeating step of the main loop:

```txt
setup-agent-skills → kickoff → slice (repeat) → retro
```

Upstream is [kickoff](https://aihero.dev/skills-kickoff), which writes the map and builds the first slice, the walking skeleton. Inside each run, `slice` drives [grilling](https://aihero.dev/skills-grilling) scoped to the slice, [diagramming](https://aihero.dev/skills-diagramming) for the picture, [tdd](https://aihero.dev/skills-tdd) for the build and [code-review](https://aihero.dev/skills-code-review) for the check, and it hands the map changes to [mapping](https://aihero.dev/skills-mapping). [to-tickets](https://aihero.dev/skills-to-tickets) and [implement-spec](https://aihero.dev/skills-implement-spec) are the off-ramp for a slice that outgrows one session. After a slice that went badly, [retro](https://aihero.dev/skills-retro) is the next thing to run. A slice whose questions will not stay inside it crosses to the plan-first route ([wayfinder](https://aihero.dev/skills-wayfinder), or [to-spec](https://aihero.dev/skills-to-spec)) and comes back to the map as slices. When you're unsure which [skill](https://www.aihero.dev/ai-coding-dictionary/skill) or flow fits, [ask-agent](https://aihero.dev/skills-ask-agent) routes you.
