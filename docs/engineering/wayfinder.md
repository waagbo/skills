## What it does

`wayfinder` takes an effort too big for one agent [session](https://www.aihero.dev/ai-coding-dictionary/session). This is an idea whose **destination** you can name but whose route you cannot yet see. Wayfinder charts it as a shared **decision map** of **decision tickets** on your issue tracker, then resolves the tickets one at a time until the route is clear.

It plans and does not build. Every ticket asks a question, and the answer is a decision, not a slice of a build. The map is finished when nothing is left to decide before someone builds the thing. This rule separates a wayfinder ticket from an ordinary implementation [ticket](https://www.aihero.dev/ai-coding-dictionary/ticket), and it is the rule agents break most often. When the map clears, wayfinder hands off and does not continue into code.

It is part of the **plan-first route**: settle the decisions on paper, then build. That route is opt-in. The default is the loop of [kickoff](https://aihero.dev/skills-kickoff) and [slice](https://aihero.dev/skills-slice), which starts building in the first session and steers by demo.

## When to reach for it

You invoke this by typing `/wayfinder`; the [agent](https://www.aihero.dev/ai-coding-dictionary/agent) won't reach for it on its own.

It is the heaviest flow in the set, so the trigger is narrow. The effort must be larger than one agent session can hold, and the route to the destination must be unclear. On top of that, it must be an effort you cannot simply start building: its decisions are one-way doors that reach across many slices, or several people have to resolve them together, or it is too foggy to name even a first slice.

| What you have in front of you | What to run |
| --- | --- |
| A well-scoped feature you can settle in one sitting | [grill-me](https://aihero.dev/skills-grill-me), or [grill-with-docs](https://aihero.dev/skills-grill-with-docs) when there is a codebase |
| A project or a large effort you can start building and steer by demo | [kickoff](https://aihero.dev/skills-kickoff), then [slice](https://aihero.dev/skills-slice). This is the default |
| An effort too big for one session, with the route unclear and decisions a demo cannot cheaply undo | `/wayfinder` |
| A patch of **Later** fog on `MAP.md`, too thick to turn into a slice or a [spec](https://www.aihero.dev/ai-coding-dictionary/spec) | `/wayfinder`, with the fog as its loose idea |
| A thread where the deciding is already done | [to-spec](https://aihero.dev/skills-to-spec): skip straight past the map |
| A cleared decision map | The hand-off its destination names: slices on the story map, or [to-spec](https://aihero.dev/skills-to-spec). See "When the map clears" below |
| An existing session that has already grown too big | say "hand off to `/wayfinder`" ([handoff](https://aihero.dev/skills-handoff) bridges into a map as well as out of one) |

Greenfield is not a requirement. People use wayfinder routinely on legacy and half-built codebases, and it can be more useful there, because much of the fog is "what is already true here" rather than "what should we do".

## Prerequisites

The map and its tickets live on the repo's issue tracker, so wayfinder needs the tracker setup from [setup-agent-skills](https://aihero.dev/skills-setup-agent-skills). That step writes a "Wayfinding operations" section. The section describes how to express the map, its child tickets, blocking edges, and frontier queries on GitHub, GitLab, or local markdown. Wayfinder finds that doc through the pointer in your `CLAUDE.md` / `AGENTS.md`, not at a fixed path. With no tracker configured, it falls back to local markdown files.

A decision map that hands off onto the story map also writes `MAP.md`, and `TECH.md` for its hard-to-reverse technical decisions, at the repo root.

The tracker does real work. Its native blocking links show the frontier in the tracker's own UI. On a tracker without native dependency links (a self-hosted Gitea, say), wayfinder infers blockers from the map text. That works, but you must supervise it more closely.

## The map, the fog, and the frontier

Two maps can exist in one repo, and they are different things:

| | Decision map | Story map |
| --- | --- | --- |
| Lives | On the issue tracker | In `MAP.md` |
| Holds | Open questions, as decision tickets | Slices to build, in order |
| Kept by | `wayfinder` | [mapping](https://aihero.dev/skills-mapping) |

Where a repo has a `MAP.md`, the agent says "decision map" and "story map" in full and never a bare "map". On this page, "the map" means the decision map.

The **map** is a single issue labelled `wayfinder:map`, and its tickets are its child issues. It is an **index, not a store**. A decision lives in exactly one place, its ticket, and the map only gives a one-line summary and a link. A session loads the map at low resolution and opens individual tickets when it needs them. This lets a map keep growing without every session loading its whole history.

The map has four sections:

- **Destination.** What the end of this map looks like. You name it first, before any ticket exists, because the destination fixes the scope you measure every ticket against.
- **Decisions so far.** One line per closed ticket, each with a link to where the detail lives.
- **Not yet specified.** This is the **fog of war**: decisions you can tell are coming but cannot yet phrase sharply. The test for fog versus ticket is whether you can state the question precisely *now*, not whether you can answer it. When you resolve a ticket, the fog ahead of it clears, and anything you can now specify graduates into a new ticket.
- **Out of scope.** Work beyond the destination. Fog only gathers *toward* the destination, so out-of-scope work stays closed and never graduates.

The **frontier** is the set of open, unblocked, unclaimed tickets (the edge of the known). A session claims a ticket by assigning it to itself before it does any work. The assignee *is* the claim, so concurrent sessions skip that ticket. Sessions refer to tickets by name, never by a bare `#42`, because a wall of issue numbers is hard to read in narration.

## The four decision-ticket types

Every ticket carries a `wayfinder:<type>` label. Each ticket is either **[HITL](https://www.aihero.dev/ai-coding-dictionary/human-in-the-loop)** (worked with a human who speaks for themselves) or **[AFK](https://www.aihero.dev/ai-coding-dictionary/afk)** (driven by the agent alone). A HITL ticket resolves only through the live exchange. An agent that answers its own [grilling](https://www.aihero.dev/ai-coding-dictionary/grilling) questions has broken it.

| Type | Mode | Reach for it when | Resolved by |
| --- | --- | --- | --- |
| `grilling` | HITL | The default. The question can be settled by talking it through. | [grilling](https://aihero.dev/skills-grilling) plus [domain-modeling](https://aihero.dev/skills-domain-modeling), in a fresh session |
| `prototype` | HITL | "How should this look" or "how should this behave": a question talking cannot settle. | [prototype](https://aihero.dev/skills-prototype), with a link from the ticket to the built artifact |
| `research` | AFK | A fact outside the working directory is blocking a decision. | A [research](https://aihero.dev/skills-research) [subagent](https://www.aihero.dev/ai-coding-dictionary/subagent), started when you chart the map and run in parallel on a `research/<name>` branch |
| `task` | Either | Nothing to decide, but manual work blocks a decision, such as provisioning access, signing up for a service, or moving data so you can see its shape. | The agent alone where it can, otherwise a precise checklist for the human |

`task` is the only type that *does* rather than decides. It belongs on the map only because it unblocks a decision, never because it delivers part of the destination. This type goes wrong most often in practice. Agents read it as an implementation step and start to write product code inside the map.

Research is the only exception to *one ticket per session*.

## When the map clears

The map is clear when no tickets remain and nothing is left under **Not yet specified**. It then hands off. It does not build. The destination you named at the start says which way:

| The destination was | The hand-off | Your next step |
| --- | --- | --- |
| Sharp slices on the story map | [mapping](https://aihero.dev/skills-mapping) turns the route into slices in `MAP.md`, each entry pointing at the decisions that shaped it. Hard-to-reverse technical decisions go into `TECH.md` through [tech-stack](https://aihero.dev/skills-tech-stack) | [slice](https://aihero.dev/skills-slice) |
| A spec to hand off | Nothing is written yet. The linked decisions wait to be collapsed into one buildable document | [to-spec](https://aihero.dev/skills-to-spec) |

Either way, the map issue is closed with a comment naming where the route went.

## Common questions

**How is this different from `/grill-with-docs`? Which should I start with?**
Session count, not project size. `/grill-with-docs` is single-session planning; wayfinder is multi-session planning. If you can hold the whole thing in one conversation, grilling is cheaper and better, and wayfinder is slower and denser for that case. The community shorthand is that wayfinder only makes sense if the work does not fit into a single session. This is by far the most-asked wayfinder question. People keep asking it because the skill descriptions do not tell you where your own task sits on that line. You have to judge the session count yourself.

**When it asks for the "destination", does it mean the end of this session or the end of everything?**
The end of the whole map, not just the first session. The question reads ambiguously, but wayfinder is a multi-session tool by definition, so a session-scoped answer never makes sense. Typical destinations are sharp slices on the repo's `MAP.md`, a spec to hand off, a decision to lock before planning starts, a proof of concept, or an in-place change such as a data migration.

**Should I use this or `/kickoff`?**
`/kickoff`, unless you can say why not. It reaches running code in one session, and a wrong assumption costs one slice. Wayfinder is for the effort where that bet fails: the decisions are one-way doors that reach across many slices (a data model everything shares, a migration, a public interface), several people have to resolve them together, or the effort is too foggy to name even a first slice. When in doubt, build a slice and look at it. The two also combine: a cleared decision map can hand off onto the story map as slices, and `/kickoff` reads an existing decision map as a source and does not redo it.

**The map is cleared. Didn't wayfinder already write the spec and make the tickets? Why do I still need `/to-spec` and `/to-tickets`?**
No. Wayfinder's tickets are decision tickets, and by the time the map closes they are all closed too. What is left is a map full of linked decisions, which is not a build plan. Where the destination was a spec, [to-spec](https://aihero.dev/skills-to-spec) collapses those linked decisions into one spec (`/to-spec #<map_issue>`), and [to-tickets](https://aihero.dev/skills-to-tickets) slices that spec into tracer-bullet implementation tickets. Where the destination was slices, the hand-off writes them onto the story map and [slice](https://aihero.dev/skills-slice) builds them one at a time, with no spec in between. If you loop the map straight into [implement](https://aihero.dev/skills-implement), you skip the collapse and lose the linked detail. Go straight to implementation only when the effort turned out small. Some people run the shorter pipeline and report that it works. The two extra steps give you an explicit spec that a reviewer or a colleague can read, which matters more when you do not work alone.

**My agent started writing production code in the middle of a wayfinder session.**
This is the most-reported failure with this skill, and a real gap in the skill causes it. You can override wayfinder's "plan, don't do" default in the map's **Notes**. But the agent writes the Notes, so the constraint and its exemption live in a file that the constrained agent owns. One user watched an agent write "this map carries execution" into its own Notes. In later sessions the agent read that line back as permission and built on a live server. The skill has no hard stop for "I meant the default." Until it does, read the Notes on any map you did not chart yourself, keep implementation in separate sessions, and treat any `wayfinder:task` that looks like a slice of the build as mis-typed.

**I charted 27 tickets, and by the time I got to the thirteenth, the rest no longer made sense.**
This question is verbatim from a user report, and others report the same outcome. By default, wayfinder plans comprehensively. When later tickets rest on assumptions that earlier tickets invalidate, the map falls into the waterfall trap that critics accuse the skill of. Two things help. First, scope the map to a bounded destination, not to the whole product. Users report that maps scoped to one defined epic behave better than a sprawling "implement V1". The goal is to ship small increments, not to plan something very big. An effort you can start building and steer by demo belongs to [kickoff](https://aihero.dev/skills-kickoff) and [slice](https://aihero.dev/skills-slice), not here. Second, [prototype](https://www.aihero.dev/ai-coding-dictionary/prototyping) aggressively. The route stays current because cheap concrete artifacts expose uncertainty before implementation depends on it. Wayfinder is "prototypemaxxing", not "planmaxxing".

**Can I work several tickets in parallel?**
The frontier shows you which tickets you can take, and blocking edges make parallel work safe on paper. In practice, one ticket at a time is the safer default. If you work two grilling tickets at once, one session can ask you a question you just answered in the other, because the sessions share no [context](https://www.aihero.dev/ai-coding-dictionary/context). Prototype tickets have a known gap too. One user reported an agent that built three UI variations, chose one itself, and closed the ticket. That choice is yours, and the skill does not yet say so clearly enough. If you do run tickets in parallel, review the dependency graph yourself first.

**Do I have to use GitHub Issues?**
No. Any issue tracker works. GitHub has the best support, because its native sub-issues and blocking relationships make the frontier visible without opening the map. People also use GitLab, Linear, Jira and local markdown. There are two caveats. On a tracker with no native blocking, wayfinder infers the dependency graph from text, and you must correct it by hand. Local markdown puts the artifacts in your repo, which is not recommended, because material stored in the repo tends to persist by accident. Open-source maintainers hit the opposite problem (public trackers fill up with agent-generated planning tickets) and often choose local markdown anyway.

**The grilling is exhausting. Every question is three paragraphs long.**
This is the sharpest open complaint about wayfinder, and nobody has fixed it yet. One user broke it down this way: the verbosity itself causes decision exhaustion, and the length hides *why* the agent asks a question, so you lose the chain from decision to decision as the map grows. The verbosity looks like a property of the current set of [models](https://www.aihero.dev/ai-coding-dictionary/model) rather than of the skill. Users try two mitigations: a lower [reasoning effort](https://www.aihero.dev/ai-coding-dictionary/effort), and a plain-language instruction in your global `CLAUDE.md`. Expect to think hard here anyway. Wayfinder demands a lot of thinking from you, and that is most of its purpose, not a defect.

**A decision I already closed turned out to be wrong. Do I edit the old ticket or make a new one?**
There is no official guidance, and the agent's default is unhelpful. It tends to design around the bad decision instead of challenging it, so you must steer it yourself. What works is to tell wayfinder plainly what changed. It then updates the map, revises the affected tickets, and comments on the closed ones. You can recover from scope changes mid-map. But if you *designed* a map to change, that is a sign the scope is wrong.

**Where did `decision-mapping` go?**
It is this skill. v1.1 renamed it to `wayfinder`, and you invoke it as `/wayfinder`. "Decision map" was jargon, and it was also inaccurate, because only one of the four ticket types is a decision by itself. The new name gave the skill one consistent vocabulary (destination, fog of war, frontier, the map) instead of an invented term on top. The unit kept the word "decision": a wayfinder ticket is a **decision ticket**, so that people do not read it as an implementation ticket. The phrase "decision map" has since come back in a narrower job. In a repo that also has a `MAP.md`, it is what wayfinder's map is called, to keep it apart from the story map.

## It's working if

- The destination is written down and agreed before a single ticket exists.
- Every open ticket reads as a question. Any ticket that reads "build the X" is either mis-typed or belongs downstream of the map.
- You can look at your tracker and see which tickets are takeable without opening the map, because native blocking shows the frontier.
- A session resolves one ticket, posts the answer as a resolution comment, closes it, and adds one line to the map's *Decisions so far*. Then it stops.
- **Not yet specified** shrinks over time. When fog graduates into a ticket, it leaves that section and does not appear in both places.
- When the opening breadth-first grill finds no fog at all, the skill stops and tells you the effort is small enough to skip the map.
- The session that finishes the map points you toward `/slice` or `/to-spec`, never a pull request, and closes the map issue with a comment saying where the route went.
- In a repo with a `MAP.md`, you never have to ask which map the agent means: it says "decision map" or "story map" in full.

## Where it fits

`wayfinder` is the head of the **plan-first route** for a huge, foggy effort. That route is opt-in, and it runs beside the default loop:

```txt
plan-first:  wayfinder → to-spec → to-tickets → implement-spec
the loop:    kickoff → slice (repeat) → retro
```

The two cross at `MAP.md`, and nothing needs migrating between them:

- **From the decision map to the loop.** A cleared map hands off onto the story map as slices, and [slice](https://aihero.dev/skills-slice) takes them from there. Where there is no `MAP.md` yet, [kickoff](https://aihero.dev/skills-kickoff) reads the decision map as a source and derives the slices from it.
- **From the loop to the decision map.** A slice whose questions will not stay inside it, or a patch of **Later** fog too thick to build, comes here as the loose idea.
- **From the decision map to a spec.** Where the destination was a document to agree or hand over, the route continues at [to-spec](https://aihero.dev/skills-to-spec).

Most of the work happens in other skills that wayfinder schedules. [grilling](https://aihero.dev/skills-grilling) and [domain-modeling](https://aihero.dev/skills-domain-modeling) resolve the default ticket type, [prototype](https://aihero.dev/skills-prototype) resolves the tickets that talk cannot settle, and [research](https://aihero.dev/skills-research) runs as a subagent so its reading stays out of your session. [handoff](https://aihero.dev/skills-handoff) moves work in and out: into a map from a conversation that grew too big, and out of a map when a side quest appears mid-session. For anything else, [ask-agent](https://aihero.dev/skills-ask-agent) routes over the whole set.
