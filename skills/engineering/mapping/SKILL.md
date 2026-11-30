---
name: mapping
description: "Build and maintain a project's story map in MAP.md: the destination, the slices, and the order they are built in. Use when planning what to build next, adding or re-ordering slices, or folding demo feedback back into the plan."
---

# Mapping

`MAP.md` at the repo root is the plan: where the project is going, and the **slices** that get it there, drawn as a **story map**. It is the single source of truth for which slices exist and what order they are built in, whichever issue tracker the repo uses. Use the format in [MAP-FORMAT.md](./MAP-FORMAT.md), and create the file lazily, when there is a destination to write.

## The story map

- The **backbone** is the user's journey as three to seven **activities**, left to right in the order the user meets them, named in the glossary's vocabulary.
- A **slice** is a row cutting across the backbone: the thinnest version of each activity it touches that, together, lets a user do something end to end. A slice is demoable when it lands and fits one session.
- Rows run top to bottom in build order. The first row is the **walking skeleton**: the thinnest slice that touches every layer of the stack.

Draw it as `story-map` (call the Skill tool with "diagramming"), laid out as in [STORY-MAP.md](./STORY-MAP.md), and redraw it whenever a slice is added, moved, or changes status.

## Sharp near, fog far

Every slice is in one of four states:

- **Done**: shipped. One line, with a pointer to the commit or pull request.
- **Now**: the slice in flight. One at a time.
- **Next**: **sharp**. It states the end-to-end behaviour and how it will be demoed. Keep at most five.
- **Later**: **fog**. A line or a theme, as coarse as the view allows.

A slice is sharpened only as it enters Next. The demo of the current slice will reshape whatever sits further out, so detail spent on Later is detail thrown away. One patch of fog may become several slices, or none.

## Keeping it current

Update `MAP.md` in the moment, never in a batch:

- A slice starts: move it to **Now**. It ships: move it to **Done** with its pointer.
- **Demo feedback** becomes a new slice, a re-order, or a deletion. Feedback from running software outranks the plan it contradicts.
- A decision set aside during grilling goes under **Parked**, with the slice that will force it.
- A two-way door the agent took without asking goes under **Assumptions**, so the user can overrule it at the demo. Clear the entry once the user has seen it.
- Order is the user's decision: propose a re-order with the reason, and move the rows once they agree.

## From a spec or a decision map

The map is fed by the plan-first route as well as by `/kickoff`. When a spec, a set of tickets, or a cleared wayfinder decision map already describes the work, read it and derive slices from it:

- Group the spec's user stories, or the tickets, into end-to-end slices, and order them thinnest first. One slice usually takes several stories.
- Wrap each slice's name in a link to the spec or tickets it came from. Leave the source untouched: the spec stays the agreed whole, and the map is the order it gets built in.
- Stories the spec holds but nobody needs soon go to **Later**, as fog.

The other direction is a pointer too: when `/to-spec` writes a spec for a slice, that slice's name links to it.

## Tracker pointers

`MAP.md` owns each slice's identity and its place in the order. The issue tracker is optional per slice: add a pointer when a slice gets an issue of its own, or when `/to-tickets` breaks it into tickets. Refer to a slice by its name, with the link wrapped inside the name. Where the tracker and the map disagree about scope or order, the map is right, and the tracker is what gets fixed.
