## What it does

`mapping` builds and maintains `MAP.md`, the project's plan: where it is going (the **destination**) and the **slices** that get it there, drawn as a **story map**. The file is the single source of truth for which slices exist and what order they are built in, whichever issue tracker the repo uses.

It keeps the plan **sharp near and fog far**. Only the slices about to be built are written in detail. Everything further out stays a line or a theme, on purpose, because the demo of the current slice will reshape it. A backlog that details every item to the same depth is the obvious default, and most of that detail is thrown away. This plan expects to be wrong about the distance, so it refuses to pay for detail there.

## When to reach for it

Type `/mapping`, or the [agent](https://www.aihero.dev/ai-coding-dictionary/agent) reaches for it automatically when a task fits: planning what to build next, adding or re-ordering slices, or folding demo feedback back into the plan. Most of the time another [skill](https://www.aihero.dev/ai-coding-dictionary/skill) is driving it.

| The situation | The move |
| --- | --- |
| A new idea arrives mid-project | `mapping`: it goes on the map, as a sharp slice under **Next** or a line of fog under **Later** |
| You want to change the build order | `mapping`: it proposes the re-order with a reason, and moves the rows once you agree |
| A demo produced feedback | Usually nothing to type. [slice](https://aihero.dev/skills-slice) folds it back through this skill |
| There is no map yet | [kickoff](https://aihero.dev/skills-kickoff), which writes the first one |
| You want the next slice built | [slice](https://aihero.dev/skills-slice) |
| A slice needs breaking into tickets | [to-tickets](https://aihero.dev/skills-to-tickets), which leaves a pointer to each ticket on the slice's entry |
| Bug reports and requests from other people | [triage](https://aihero.dev/skills-triage). The map holds the work you planned, not the inbox |

## Prerequisites

Nothing has to exist up front. `MAP.md` lives at the repo root and is created lazily, when there is a destination to write.

The story map is a diagram, so drawing it needs the diagram tool, theme and render command that [setup-agent-skills](https://aihero.dev/skills-setup-agent-skills) records.

## The story map

A **story map** is a grid, and position in it is the meaning.

- The **backbone** runs left to right: the user's journey as three to seven activities, in the order the user meets them, named in the glossary's vocabulary.
- A **slice** is a row cutting across the backbone: the thinnest version of each activity it touches that, together, lets a user do something end to end. A slice is demoable when it lands, and it fits one [session](https://www.aihero.dev/ai-coding-dictionary/session).
- Rows run top to bottom in build order. The first row is the **walking skeleton**, the thinnest slice that touches every layer of the stack.

Read across a row and you see what one slice touches. Read down a column and you see how one activity grows. The picture heads `MAP.md`, and it is redrawn whenever a slice is added, moved or changes status, so the drawing and the lists beneath it never tell different stories.

## Sharp near, fog far

Every slice is in one of four states, and the state sets how much is written about it:

| State | How much is written | The limit |
| --- | --- | --- |
| **Done** | One line, with a pointer to the commit or pull request | The detail lives in the commit |
| **Now** | The slice in flight | One at a time |
| **Next** | **Sharp**: the end-to-end behaviour in a sentence or two, and a **Demo** line a person could follow | At most five |
| **Later** | **Fog**: a line or a theme | As coarse as the view allows |

A slice is sharpened only as it enters **Next**. One patch of fog may become several slices, or none.

Two short lists sit beside the slices. **Parked** holds decisions set aside during questioning, each with the slice that will force it. **Assumptions** holds the cheap decisions the agent took without asking, so you can overrule them at the demo. Both are meant to stay short: an entry is deleted once it is decided or seen.

The map is updated in the moment, never in a batch. Feedback from running software outranks the plan it contradicts, so a demo can add a slice, re-order the rows or delete one. The order itself is your decision: the agent proposes, and the rows move when you agree.

## Common questions

**Does `MAP.md` replace my issue tracker?**
No. The map owns each slice's identity and its place in the order, and the tracker is optional per slice. A slice gains a pointer when it gets an issue of its own, or when [to-tickets](https://aihero.dev/skills-to-tickets) breaks it into tickets. A slice with no issue is complete as it stands. Where the tracker and the map disagree about scope or order, the map is right and the tracker is what gets fixed. Work that arrives from other people still starts on the tracker, through [triage](https://aihero.dev/skills-triage).

## It's working if

- `MAP.md` opens with a destination of two or three lines that says who it is for, what they can do when it is reached, and what is out.
- There is never more than one slice under **Now**, and never more than five under **Next**.
- Every entry under **Now** and **Next** has a Demo line you could follow by hand, and names behaviour, never files or layers.
- Entries under **Later** are one line each, and stay that way until they move up.
- The story map picture and the lists beneath it show the same slices in the same states.
- The map changes in the same session as the work: a slice moves to **Done** when it ships, not in a tidy-up afterwards.
- A change of order arrives as a proposal with a reason, and waits for your yes.

## Where it fits

`mapping` is a **model-invoked reference** that runs underneath the main loop more often than it runs on its own. [kickoff](https://aihero.dev/skills-kickoff) uses it to write the first map, and every [slice](https://aihero.dev/skills-slice) reads the map at the start and folds feedback back into it at the end. Its siblings are the other files of record: [tech-stack](https://aihero.dev/skills-tech-stack) keeps `TECH.md` (a requirement with no check yet becomes a slice here), and [domain-modeling](https://aihero.dev/skills-domain-modeling) keeps the glossary the slices are named from. [diagramming](https://aihero.dev/skills-diagramming) draws the story map, while this skill owns its layout. When you're unsure which skill fits, [ask-agent](https://aihero.dev/skills-ask-agent) routes you.
