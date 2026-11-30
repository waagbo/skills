---
name: slice
description: "Build the next slice from MAP.md end to end: just enough questions, a picture, the code, a demo, and an updated map."
disable-model-invocation: true
argument-hint: "A slice name, or nothing to take the top of Next"
---

# Slice

One turn of the loop: take one **slice** from `MAP.md`, build it, demo it, and fold what the demo taught back into the map. The slice is the unit of planning as well as of building, so questions, pictures and decisions all stop at its edge.

If there is no `MAP.md`, tell the user to run `/kickoff`.

## Steps

### 1. Pick

Read `MAP.md`, `TECH.md` and `GLOSSARY.md`. Take the slice the user named, or the top of **Next**. Say its name and its **Demo** line back in one sentence, move it to **Now**, and note the current commit as the slice's **fixed point**.

### 2. Sharpen

Call the Skill tool for "grilling", "domain-modeling" and "tech-stack", with the grilling **scope** set to this slice. One round is normal. A second means a one-way door turned up. Anything the slice does not force goes to **Parked** in `MAP.md`.

Four exits from a question worth knowing:

- **Cheaper to build than to ask**: call the Skill tool with "prototype", or build the obvious version and let the demo decide.
- **Hangs on a fact**: look it up, or dispatch `research` with a fresh context window.
- **The slice is too big for one session**: split it in `MAP.md` and take the first half. When the pieces can be built in parallel, `/to-tickets` and `/implement-spec` are the off-ramp.
- **The questions will not stay inside the slice**: one-way doors keep turning up that reach across several slices, or other people have to agree before anything is built. Stop, park what is open in `MAP.md`, and tell the user this one belongs to the plan-first route: `/wayfinder` for the decisions, or `/grill-with-docs` then `/to-spec` for a document to agree. Either comes back to the map as slices.

### 3. Draw

When the slice changes structure or flow (a new component, a new path through the system, a new state), draw it before building it: call the Skill tool with "diagramming", update the system diagram or add a flow for this slice, and show the user. In the same message, name the seams the tests will sit at.

Done when the user has seen the picture and agreed the seams. A slice that changes nothing structural skips the picture and still agrees the seams.

### 4. Build

Call the Skill tool with "tdd" at the agreed seams. Run the feedback loops from `TECH.md`: typecheck and single test files as you go, the full suite once at the end. Then call the Skill tool with "code-review", with the fixed point from step 1 and the slice's `MAP.md` entry as the spec.

### 5. Demo

Run the slice for real and walk its **Demo** line. Show the user the evidence: a screenshot, the output, or the exact command to try it themselves. List the **Assumptions** you took on the way, then ask what they would change.

### 6. Fold back

- Feedback becomes map changes (`mapping`): a new slice, a re-order, a deletion. A small fix to this slice is made now.
- An assumption the user overrules is fixed now if it is small, and becomes a slice if it is not.
- Move the slice to **Done** with its pointer. Bring `TECH.md` and `GLOSSARY.md` up to date, redraw the story map, and commit.

Name the slice now at the top of **Next**, and stop.
