---
name: kickoff
description: "Start a project or a large effort in one session: a story map, a technical baseline, and a walking skeleton."
disable-model-invocation: true
argument-hint: "The idea, in a sentence or a paragraph"
---

# Kickoff

Take an idea to **running code in one session**. Kickoff leaves three things behind and stops: `MAP.md`, `TECH.md`, and a **walking skeleton**. Everything here is decided just far enough to build the first slice, because the first demo teaches more than another hour of questions.

Call the Skill tool for "grilling", "domain-modeling", "mapping", "tech-stack" and "diagramming" as the steps reach them.

## Steps

### 1. Look first

Explore the repo before asking anything. On an existing codebase, the stack, the feedback loops and most of the backbone are facts: derive them and write them down (`tech-stack`, `mapping`). On an empty one, move on.

Planning that already exists is a fact too. A spec, a set of tickets, or a wayfinder decision map on the issue tracker is a source to read, never a thing to redo: derive the destination, the backbone and the slices from it, and point each slice at the issues it came from. Steps 2 and 3 then only confirm the order and fill what the plan left open.

### 2. Name the destination

Grill with the **scope** set to the destination alone: who it is for, what they can do once it is reached, what the first release leaves out. One round, two at most. Write the **Destination** into `MAP.md`.

### 3. Map the backbone and the first slices

Grill **breadth-first** across the user's journey: the activities, then the walking skeleton, then the two to four slices after it. Whatever lies beyond goes to **Later** as fog, ungrilled. Draw the story map and show it to the user.

Done when the user can point at the first row and say "that one first".

### 4. Set the technical baseline

With `tech-stack`, write the Stack rows the first slices need, and the Requirements that would be expensive to retrofit. Ask the one-way doors; take the two-way doors and list them as assumed. Where a choice hangs on a fact (a limit, a price, a compatibility), dispatch `research` in the background, with a fresh context window, and carry on. Draw the system diagram once there is more than one component.

### 5. Build the walking skeleton

Build the first row of the map: the thinnest path through every layer in the Stack table. Call the Skill tool with "tdd" wherever the skeleton has behaviour worth a test. Run every feedback loop until it is green, and write each command into `TECH.md` as it first works.

On a codebase that already runs, the skeleton exists: this step is running each feedback loop once and recording it.

Done when the skeleton runs and you have shown the user the evidence: the output, a screenshot, or the command to try it themselves.

### 6. Hand over

Mark the skeleton **Done** in `MAP.md`, redraw the story map, and commit. Name the slice at the top of **Next** and stop: `/slice` takes it from here.

## Staying inside one session

The budget is the session. When questions threaten to outrun it, park what is open in `MAP.md` and go to step 5 with what is known: an assumption proven wrong by the skeleton costs a slice, and a kickoff that never reaches code costs the project its first feedback.
