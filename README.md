# Agile Agent Skills

Agent skills for building software the agile way: decide just enough, get to running code, and let each demo re-plan the rest.

## A fork, with a different focus

This is a fork of [Matt Pocock's skills](https://github.com/mattpocock/skills) ([aihero.dev/skills](https://www.aihero.dev/skills)). The original set gives a coding agent structure: a grilling interview to align on what to build, a shared domain language, test-driven development, and care for the design of the code. All of that is kept here, and the credit for it belongs upstream.

What changes is the default shape of the flow. Upstream plans first: grill until every branch is resolved, write the spec, cut the tickets, then implement. That is thorough, and it can take days of discussion before anything runs. This fork plans in the same unit it builds in, the **slice**, and puts three things at the centre:

- **Agile by default.** [`/kickoff`](./skills/engineering/kickoff/SKILL.md) reaches a running walking skeleton in one session. [`/slice`](./skills/engineering/slice/SKILL.md) then builds one slice at a time, and each ends in a demo that reshapes the plan.
- **The tech stack is written down.** [`TECH.md`](./skills/engineering/tech-stack/SKILL.md) holds the stack with a why per choice, technical requirements that each name the check that verifies them, and the feedback-loop commands the agent runs.
- **The plan is drawn.** [`MAP.md`](./skills/engineering/mapping/SKILL.md) holds a story map of the slices, and every diagram is a [draw.io or Mermaid source](./skills/engineering/diagramming/SKILL.md) with a PNG render beside it, in one theme.

![The commands on each route, and where the routes cross](./docs/diagrams/workflows.png)

Source: [workflows.drawio](./docs/diagrams/workflows.drawio)

The plan-first route is still here for the work that needs it: [`/to-spec`](./skills/engineering/to-spec/SKILL.md) and [`/wayfinder`](./skills/engineering/wayfinder/SKILL.md) ship in the same plugin, and you can cross between the two routes at any slice, because both land on the same `MAP.md`. See [Two routes, one map](#two-routes-one-map).

The skills are still small, easy to adapt, and composable, and they work with any model. Sections #1 to #4 of [Why These Skills Exist](#why-these-skills-exist) are the upstream author's reasoning in his own words, and they still hold. Section #5 is what this fork adds.

## Installation (30-second setup)

A plugin is a managed bundle that updates from this repo. [skills.sh](https://skills.sh) copies editable files into your project, and you update them by hand. Pick one per agent, because installing both gives you every skill twice.

### 1. Get the skills

<details>
<summary><strong>Claude Code</strong></summary>

```bash
claude plugin marketplace add waagbo/skills
claude plugin install agile-agent-skills@waagbo
```

To update, run `claude plugin marketplace update waagbo`, then `claude plugin update agile-agent-skills@waagbo`. Or turn on auto-update for the `waagbo` marketplace under `/plugin`.

</details>

<details>
<summary><strong>Codex</strong></summary>

```bash
codex plugin marketplace add waagbo/skills
codex plugin add agile-agent-skills@waagbo
```

Updates itself at startup.

</details>

<details>
<summary><strong>GitHub Copilot</strong> (CLI and VS Code)</summary>

```bash
copilot plugin marketplace add waagbo/skills
copilot plugin install agile-agent-skills@waagbo
```

Then, once, add to `~/.copilot/settings.json`:

```json
{
  "extraKnownMarketplaces": {
    "waagbo": { "source": { "source": "github", "repo": "waagbo/skills" }, "autoUpdate": true }
  }
}
```

In VS Code, run **Chat: Install Plugin From Source** and enter `https://github.com/waagbo/skills`. It updates daily.

</details>

<details>
<summary><strong>Gemini CLI</strong> (manual updates)</summary>

```bash
gemini skills install https://github.com/waagbo/skills.git --path skills/engineering
gemini skills install https://github.com/waagbo/skills.git --path skills/productivity
```

Re-run both commands to update.

</details>

<details>
<summary><strong>Any other agent, or editable files</strong> (manual updates)</summary>

```bash
npx skills@latest add waagbo/skills -a <agent>  # cursor, opencode, devin, windsurf, amp, pi; omit -a to choose
```

When the installer asks which skills to take, include `setup-agent-skills`. To update, run `npx skills@latest update`, and re-run `add` to pick up new skills.

</details>

### 2. Run `/setup-agent-skills`

In your agent, run it once per repo. It will:

- Ask you which issue tracker you want to use (GitHub, GitLab, local files, or anything else you describe)
- Ask you what labels you apply to tickets when you triage them (`/triage` uses labels)
- Ask you where you want to save any docs we create
- Ask you which diagram tool to draw with (draw.io by default, or Mermaid) and which theme the diagrams wear

### 3. Run `/kickoff`, then `/slice`

`/kickoff` takes an idea to running code in one session: a story map, a technical baseline, and a walking skeleton. `/slice` then builds one slice at a time, each ending in a demo that reshapes the map.

![The story map: activities left to right, slices top to bottom](./skills/engineering/mapping/examples/story-map.png)

## Why These Skills Exist

These skills exist to fix common failure modes of Claude Code, Codex, and other coding agents. The first four are the upstream author's, in the first person; the fifth is this fork's.

### #1: The Agent Didn't Do What I Want

> "No-one knows exactly what they want"
>
> David Thomas & Andrew Hunt, [The Pragmatic Programmer](https://www.amazon.co.uk/Pragmatic-Programmer-Anniversary-Journey-Mastery/dp/B0833F1T3V)

**The Problem**. The most common failure mode in software development is misalignment. You think the dev knows what you want. Then you see what they've built - and you realize it didn't understand you at all.

This is just the same in the AI age. There is a communication gap between you and the agent. The fix for this is a **grilling session** - getting the agent to ask you detailed questions about what you're building.

**The Fix** is to use:

- [`/grill-me`](./skills/productivity/grill-me/SKILL.md) - for non-code uses
- [`/grill-with-docs`](./skills/engineering/grill-with-docs/SKILL.md) - same as [`/grill-me`](./skills/productivity/grill-me/SKILL.md), but adds more goodies (see below)

These are my most popular skills. They help you align with the agent before you get started, and think deeply about the change you're making. Use them _every_ time you want to make a change.

### #2: The Agent Is Way Too Verbose

> With a ubiquitous language, conversations among developers and expressions of the code are all derived from the same domain model.
>
> Eric Evans, [Domain-Driven-Design](https://www.amazon.co.uk/Domain-Driven-Design-Tackling-Complexity-Software/dp/0321125215)

**The Problem**: At the start of a project, devs and the people they're building the software for (the domain experts) are usually speaking different languages.

I felt the same tension with my agents. Agents are usually dropped into a project and asked to figure out the jargon as they go. So they use 20 words where 1 will do.

**The Fix** for this is a shared language. It's a document that helps agents decode the jargon used in the project.

<details>
<summary>
Example
</summary>

Here's an example [glossary](https://github.com/mattpocock/course-video-manager/blob/076a5a7a182db0fe1e62971dd7a68bcadf010f1c/CONTEXT.md) (still named `CONTEXT.md` at that pinned commit, from before the skills renamed the convention), from my `course-video-manager` repo. Which one is easier to read?

- **BEFORE**: "There's a problem when a lesson inside a section of a course is made 'real' (i.e. given a spot in the file system)"
- **AFTER**: "There's a problem with the materialization cascade"

This concision pays off session after session.

</details>

This is built into [`/grill-with-docs`](./skills/engineering/grill-with-docs/SKILL.md). It's a grilling session, but that helps you build a shared language with the AI, and document hard-to-explain decisions in ADR's.

It's hard to explain how powerful this is. It might be the single coolest technique in this repo. Try it, and see.

> [!TIP]
> A shared language has many other benefits than reducing verbosity:
>
> - **Variables, functions and files are named consistently**, using the shared language
> - As a result, the **codebase is easier to navigate** for the agent
> - The agent also **spends fewer tokens on thinking**, because it has access to a more concise language

### #3: The Code Doesn't Work

> "Always take small, deliberate steps. The rate of feedback is your speed limit. Never take on a task that’s too big."
>
> David Thomas & Andrew Hunt, [The Pragmatic Programmer](https://www.amazon.co.uk/Pragmatic-Programmer-Anniversary-Journey-Mastery/dp/B0833F1T3V)

**The Problem**: Let's say that you and the agent are aligned on what to build. What happens when the agent _still_ produces crap?

It's time to look at your feedback loops. Without feedback on how the code it produces actually runs, the agent will be flying blind.

**The Fix**: You need the usual tranche of feedback loops: static types, browser access, and automated tests.

For automated tests, a red-green-refactor loop is critical. This is where the agent writes a failing test first, then fixes the test. This helps give the agent a consistent level of feedback that results in far better code.

I've built a **[`/tdd`](./skills/engineering/tdd/SKILL.md) skill** you can slot into any project. It encourages red-green-refactor and gives the agent plenty of guidance on what makes good and bad tests.

For debugging, I've also built a **[`/diagnosing-bugs`](./skills/engineering/diagnosing-bugs/SKILL.md)** skill that wraps best debugging practices into a disciplined loop, gated phase by phase.

### #4: We Built A Ball Of Mud

> "Invest in the design of the system _every day_."
>
> Kent Beck, [Extreme Programming Explained](https://www.amazon.co.uk/Extreme-Programming-Explained-Embrace-Change/dp/0321278658)

> "The best modules are deep. They allow a lot of functionality to be accessed through a simple interface."
>
> John Ousterhout, [A Philosophy Of Software Design](https://www.amazon.co.uk/Philosophy-Software-Design-2nd/dp/173210221X)

**The Problem**: Most apps built with agents are complex and hard to change. Because agents can radically speed up coding, they also accelerate software entropy. Codebases get more complex at an unprecedented rate.

**The Fix** for this is a radical new approach to AI-powered development: caring about the design of the code.

This is built in to every layer of these skills:

- [`/slice`](./skills/engineering/slice/SKILL.md) draws the structure a slice changes and agrees the seams with you before building it
- [`/tdd`](./skills/engineering/tdd/SKILL.md) tests only at those pre-agreed seams

And crucially, [`/improve-codebase-architecture`](./skills/engineering/improve-codebase-architecture/SKILL.md) surveys a codebase for deepening opportunities and hands you the candidates. I recommend running it on your codebase once every few days. It is a survey, not a rescue: on a genuinely old codebase it will find real candidates, but it won't untangle the mud for you.

### #5: We Planned For Days Before Writing A Line

> "Responding to change over following a plan"
>
> [Manifesto for Agile Software Development](https://agilemanifesto.org/)

**The Problem**: A grilling session that must resolve every branch, a spec that must cover every story, a full set of tickets cut before anything runs. Each step is sensible, and together they are a waterfall: days of discussion with an agent, and the first running software arrives last, when it is most expensive to be wrong.

**The Fix** is to plan in the same unit you build in: the **slice**.

- [`/kickoff`](./skills/engineering/kickoff/SKILL.md) gets from idea to a running **walking skeleton** in one session. It decides only what the first slice needs.
- [`/slice`](./skills/engineering/slice/SKILL.md) is the loop: just enough questions, a picture, the code, a demo. What you say at the demo re-plans the rest.
- Three living files carry the project between sessions, so nothing has to be decided up front to be remembered: [`MAP.md`](./skills/engineering/mapping/SKILL.md) (the story map), [`TECH.md`](./skills/engineering/tech-stack/SKILL.md) (the stack, the technical requirements, the feedback loops) and `GLOSSARY.md`.
- The plan is drawn, never only described: [`/diagramming`](./skills/engineering/diagramming/SKILL.md) keeps draw.io or Mermaid sources with PNG renders beside them, in one theme.

### Two routes, one map

The agile loop is the default, not the only road. Some work should be settled on paper before it is built: decisions that are one-way doors across many slices, work other people have to agree or estimate, work you are handing over. For that, the **plan-first route** is one command away.

| You are | You want | Do this |
| --- | --- | --- |
| On the loop, at a slice that has to be settled whole | Plan-first, for that piece | [`/to-spec`](./skills/engineering/to-spec/SKILL.md) naming the slice, then [`/to-tickets`](./skills/engineering/to-tickets/SKILL.md) and [`/implement-spec`](./skills/engineering/implement-spec/SKILL.md). For an effort too foggy to slice, [`/wayfinder`](./skills/engineering/wayfinder/SKILL.md) |
| Holding a spec, tickets, or a cleared wayfinder map | The loop | [`/kickoff`](./skills/engineering/kickoff/SKILL.md), or [`/mapping`](./skills/engineering/mapping/SKILL.md) where a `MAP.md` exists. It turns what you have into slices. Then [`/slice`](./skills/engineering/slice/SKILL.md) |

The [diagram at the top](#a-fork-with-a-different-focus) shows both routes and the two crossings.

Nothing needs migrating in either direction. Both routes use the same `GLOSSARY.md`, ADRs, tracker config and labels, and every piece of work in flight shows on `MAP.md`, whichever route is building it. [`/ask-agent`](./skills/engineering/ask-agent/SKILL.md) tells you which route fits.

### Summary

Software engineering fundamentals matter more than ever. These skills condense them into repeatable practices, and this fork arranges those practices into a loop short enough that running software, not a plan, is what you react to.

## Reference

These split on one axis: who can invoke them. **User-invoked** skills are reachable only when you type them (e.g. `/grill-me`); their job is to orchestrate. **Model-invoked** skills can be invoked by you _or_ reached for automatically by the agent when the task fits; they hold the reusable discipline. A user-invoked skill may invoke model-invoked skills, but never another user-invoked one.

### Engineering

Daily code work.

**User-invoked**

- **[ask-agent](./skills/engineering/ask-agent/SKILL.md)**: Ask which skill or flow fits your situation. A router over the user-invoked skills in this repo.
- **[grill-with-docs](./skills/engineering/grill-with-docs/SKILL.md)**: Grilling session that also builds your project's domain model, sharpening terminology and updating `GLOSSARY.md` and ADRs inline.
- **[triage](./skills/engineering/triage/SKILL.md)**: Move issues through a state machine of triage roles.
- **[improve-codebase-architecture](./skills/engineering/improve-codebase-architecture/SKILL.md)**: Scan a codebase for deepening opportunities, present them as a visual HTML report, then grill through whichever one you pick.
- **[setup-agent-skills](./skills/engineering/setup-agent-skills/SKILL.md)**: Configure this repo for the engineering skills (issue tracker, triage labels, domain doc layout, diagram tool and theme). Run once per repo before using the other engineering skills.
- **[kickoff](./skills/engineering/kickoff/SKILL.md)**: Start a project or a large effort in one session: a story map in `MAP.md`, a technical baseline in `TECH.md`, and a running walking skeleton.
- **[slice](./skills/engineering/slice/SKILL.md)**: Build the next slice from `MAP.md` end to end: just enough questions, a picture, the code via `/tdd` and `/code-review`, a demo, and an updated map.
- **[to-spec](./skills/engineering/to-spec/SKILL.md)**: Turn the current conversation, or a slice from `MAP.md`, into a spec and publish it to the issue tracker. No interview, just synthesizes what you've already discussed. The plan-first route.
- **[to-tickets](./skills/engineering/to-tickets/SKILL.md)**: Break a spec, slice, or conversation into a set of tracer-bullet tickets, each declaring its blocking edges, written as text in a local file, or as native blocking links on a real tracker.
- **[implement](./skills/engineering/implement/SKILL.md)**: Build the work described by a slice, an issue, or a set of tickets, driving `/tdd` at pre-agreed seams and closing out with `/code-review` before committing.
- **[implement-spec](./skills/engineering/implement-spec/SKILL.md)**: Implement a ticketed spec or slice on one integration branch. Works the tickets as a task graph, running implementer subagents across the ready frontier for maximum concurrency, then closes out with `/code-review`.
- **[wayfinder](./skills/engineering/wayfinder/SKILL.md)**: Plan a huge, foggy effort, more than one agent session can hold, as a decision map of decision tickets on the issue tracker, and resolve them one at a time until the way is clear. The plan-first route; it hands off onto `MAP.md` or into `/to-spec`.
- **[retro](./skills/engineering/retro/SKILL.md)**: Suggest improvements to the coding agent's environment (navigation, automated checks, coding standards, steering files, tooling) after a session, most severe first.

**Model-invoked**

- **[prototype](./skills/engineering/prototype/SKILL.md)**: Build a throwaway prototype to answer a design question, either a single shareable HTML file for state/logic questions, or several radically different UI variations toggleable from one route.
- **[diagnosing-bugs](./skills/engineering/diagnosing-bugs/SKILL.md)**: Disciplined diagnosis loop for hard bugs and performance regressions: build a feedback loop that goes red on this bug → minimise → hypothesise → instrument → fix → regression-test.
- **[research](./skills/engineering/research/SKILL.md)**: Investigate a question against high-trust primary sources and capture the findings as a cited Markdown file in the repo, run as a background agent.
- **[tdd](./skills/engineering/tdd/SKILL.md)**: Test-driven development with a red-green-refactor loop. Builds features or fixes bugs one vertical slice at a time.
- **[mapping](./skills/engineering/mapping/SKILL.md)**: Build and maintain the project's story map in `MAP.md`: the destination, the slices as Now, Next, Later and Done, and the order they are built in.
- **[tech-stack](./skills/engineering/tech-stack/SKILL.md)**: Build and maintain the project's technical baseline in `TECH.md`: the stack with a why and a door per choice, technical requirements that each name their check, and the feedback-loop commands.
- **[diagramming](./skills/engineering/diagramming/SKILL.md)**: Draw and maintain diagrams as source files (draw.io or Mermaid) with a PNG render beside each, styled from one of four themes.
- **[domain-modeling](./skills/engineering/domain-modeling/SKILL.md)**: Actively build and sharpen a project's domain model: challenge terms against the glossary, stress-test with edge-case scenarios, and update `GLOSSARY.md` and ADRs inline.
- **[codebase-design](./skills/engineering/codebase-design/SKILL.md)**: Shared discipline and vocabulary for designing deep modules: a lot of behaviour behind a small interface, placed at a clean seam, testable through that interface.
- **[code-review](./skills/engineering/code-review/SKILL.md)**: Two-axis review of the diff since a fixed point: **Standards** (does it follow the repo's coding standards, plus a Fowler smell baseline?) and **Spec** (does it faithfully implement the originating issue/spec?), run as parallel sub-agents so neither pollutes the other.
- **[pr](./skills/engineering/pr/SKILL.md)**: The shape a pull request body should take: a summary as the smallest visual that makes the change clear, before/after evidence that it works, and a merge-danger call (one-way or two-way door, plus blast radius).
- **[wizard](./skills/engineering/wizard/SKILL.md)**: Generate an interactive bash wizard that walks a human through steps only they can perform: provisioning infrastructure, setting up credentials or CI secrets, walking an unfamiliar third-party dashboard, or running a one-off migration or cutover.

### Productivity

General workflow tools, not code-specific.

**User-invoked**

- **[grill-me](./skills/productivity/grill-me/SKILL.md)**: Get relentlessly interviewed about a plan or design until every branch of the design tree is resolved.
- **[handoff](./skills/productivity/handoff/SKILL.md)**: Compact the current conversation into a handoff document so another agent can continue the work.
- **[teach](./skills/productivity/teach/SKILL.md)**: Teach the user a new skill or concept over multiple sessions, using the current directory as a stateful teaching workspace.
- **[to-questionnaire](./skills/productivity/to-questionnaire/SKILL.md)**: Turn a decision you can't answer alone into a Markdown questionnaire for the one person who can, filled in async, or together over a meeting. It grills you about the send (who it's for, what you need back), not the subject.
- **[wait-what](./skills/productivity/wait-what/SKILL.md)**: Fire this the moment a message doesn't land. The agent re-pitches it with the context you're missing, in plain English, using your `GLOSSARY.md` vocabulary.

**Model-invoked**

- **[grilling](./skills/productivity/grilling/SKILL.md)**: Interview the user relentlessly about a plan, decision, or idea until every branch of the design tree is asked, assumed or parked. It stays inside a scope, asks only one-way doors, and sketches structural options. The reusable interview primitive behind `kickoff`, `slice`, `grill-me`, `grill-with-docs`, `triage`, `wayfinder` and `improve-codebase-architecture`.
- **[writing-for-agents](./skills/productivity/writing-for-agents/SKILL.md)**: Writing documents for agents: skills, AGENTS.md/CLAUDE.md, and any doc an agent reaches by a pointer.
