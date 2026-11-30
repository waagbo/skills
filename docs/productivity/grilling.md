## What it does

`grilling` is the interview loop that stress-tests a plan, a decision, or an idea before anyone acts on it. It maps the subject as a **design tree**: every decision branches into the decisions that hang off it, and interviews you branch by branch until no assumption stays unstated.

It does not ask one question at a time, and it does not ask everything at once. Each **round** asks the whole **frontier**: every decision whose prerequisites are already settled, and nothing else. Two questions never share a round if one depends on the other; a question that hinges on an answer still open belongs to a later round. Your answers settle decisions, the frontier moves outward, and the next round asks what that unblocked. Thirteen questions typically land in about three rounds rather than thirteen.

It does not ask everything it could, either. A session can be given a **scope**, and branches outside it are parked, not asked. Inside the scope, each decision is sorted by its **door**: the ones that are hard to walk back are put to you, and the cheap ones are taken by the agent and listed where you can overrule them.

## When to reach for it

Type `/grilling`, or the [agent](https://www.aihero.dev/ai-coding-dictionary/agent) reaches for it on its own when a task fits. It is the only [skill](https://www.aihero.dev/ai-coding-dictionary/skill) in the grilling family that is model-invoked, so you rarely type it. Usually a skill you *did* type runs it for you.

Typing `/grilling` directly gets you the plain interview and nothing else. Where you want something more than that:

| What you have | Reach for |
| --- | --- |
| You aren't working in a working directory | [grill-me](https://aihero.dev/skills-grill-me): the same [session](https://www.aihero.dev/ai-coding-dictionary/session), under a name the agent will never fire by itself |
| You are in a working directory | [grill-with-docs](https://aihero.dev/skills-grill-with-docs): the same session, and it writes `GLOSSARY.md` and ADRs as it goes |
| A project or large effort, too big to settle in one interview | [kickoff](https://aihero.dev/skills-kickoff): it maps the effort into slices, and each [slice](https://aihero.dev/skills-slice) then grills only what it forces |
| A huge, foggy effort whose decisions are too hard to reverse to start building | [wayfinder](https://aihero.dev/skills-wayfinder): it charts a decision map and runs grilling inside the decision tickets |
| A question that talking cannot settle: how something should look or feel | [prototype](https://aihero.dev/skills-prototype): build the throwaway version, then come back |
| A skill of your own that needs an interview | Invoke `/grilling` from it, rather than writing another interview |

## The round, the frontier, and who decides

The skill rests on three ideas.

The **design tree** is the model of the subject: decisions with decisions hanging off them. The **frontier** is the set of decisions whose prerequisites are all settled: the only questions the agent can ask yet. A **round** is one frontier, asked in full and answered in full.

Inside a round, every question has a fixed format: numbered and titled behind a `❓`, then the body, then the agent's recommended answer alone on a `➡️` line. Question numbers run in one sequence for the whole conversation, carrying on from round to round and across every skill that starts a round, so a number names one question for good. This format lets you answer a round by number ("1 yes, 2 the second option, 3 no, here's why") instead of by quoting questions back. The format has one known problem. The recommendation sometimes argues *against* the question as it was worded, so agreeing with the recommendation means answering "no" to the question. When that happens, answer the recommendation and say so.

The other half of the design is the split between facts and decisions. Facts are the skill's own job. When a frontier question needs something the [environment](https://www.aihero.dev/ai-coding-dictionary/environment) can settle, the agent dispatches a [sub-agent](https://www.aihero.dev/ai-coding-dictionary/subagent) to find out rather than asking you. The round does not wait for that research; only the questions that depend on it wait. The decisions that are hard to walk back are yours, and the agent must wait for them. An agent running `grilling` that settles one of those by itself, or settles anything without telling you, has broken the skill. The session ends when the frontier is empty: every branch inside the scope has been asked, assumed or parked, and nothing was settled silently. The agent then waits for you to confirm a shared understanding before it acts on what you agreed.

The frontier has one limit. The agent chooses it by judgement; it does not compute it from a graph. So it can put two questions in one round and only later find that one answer should have changed the other. The only guard is to tell it. That reopens the affected branch in the next round.

## Scope, doors and pictures

Three rules keep a session to the questions that deserve your time.

| Rule | What it does | What you see |
| --- | --- | --- |
| **Scope** | A session can be scoped to a slice, a destination, or a single decision. The design tree is then only the decisions that scope forces | A branch that leaves the scope is **parked**: named in one line (and written to `MAP.md` where the repo has one), and left unasked |
| **Doors** | Every frontier decision is sorted before the round goes out. A **one-way door** is hard to walk back: a data model, a public interface, a hosting choice, anything other people or systems will come to depend on. A **two-way door** is cheap to walk back | One-way doors arrive as questions. Two-way doors are taken with the recommended answer and listed under an **Assumed** block at the foot of the round |
| **Pictures** | A question about structure or flow (what talks to what, what happens in which order, what shape the data takes) shows each option as a small sketch | You compare a call tree, boxes and arrows, or a before and after, not paragraphs |

The **Assumed** block is numbered (A1, A2 and so on), so overruling one takes a word: "A2 no, use the other one". Anything you leave alone stands. When the agent cannot tell which door a decision is, it asks, so a doubtful case costs you a question and never a silent assumption.

Scope is what makes a short session possible. An unscoped interview about a whole product has to walk the whole tree. Scoped to one slice, it asks only what that slice forces, and the parked branches wait for the slice that will force them.

The sketches inside a question are disposable. A picture worth keeping is drawn properly, through [diagramming](https://aihero.dev/skills-diagramming).

## What lives here and what lives in the wrappers

This page covers the mechanism. The wrapper skills' pages answer the questions people ask most often.

| Question | Where it is answered |
| --- | --- |
| The tree, the frontier, rounds, the question format, facts vs decisions, scope, doors, pictures | Here |
| How long a session should run, what to do with a question you can't answer by talking, how to avoid nodding along | [grill-me](https://aihero.dev/skills-grill-me) |
| What gets written to `GLOSSARY.md`, what becomes an ADR | [grill-with-docs](https://aihero.dev/skills-grill-with-docs) |

## Common questions

**Can I go back to one question at a time?**
Yes, and a large part of the audience does. Add this to your global `CLAUDE.md`:

```
When grilling, ask one question at a time.
```

Not everyone prefers the round-based default. Users who read slowly, who work in a second language, or who use the sequential format to help them focus report that one question at a time works better for them. The opt-out is a supported setting, not a workaround.

**Where did `/batch-grill-me` go?**
Into this skill. Round-based questioning shipped briefly as a separate skill, then moved into `grilling` itself, so everything built on the primitive (`grill-me`, `grill-with-docs`, `triage`, `wayfinder`, and now `kickoff` and `slice`) gets it without a change of its own. There is no `batch-grill-me` to install, and no separate sequential skill either; the `CLAUDE.md` line above is the way back to one-at-a-time.

**Asking a whole round at once must lose the questions my earlier answers would have raised. Doesn't it?**
This is the most common objection to rounds, and the frontier answers it. A round only contains questions that do not depend on each other, so no answer in a round can invalidate another question in that round. Your answers still change what comes after them, because the agent works out each next round from scratch. You do lose something, but less than "all questions at once" implies. See the frontier's limit above.

**It ran out of questions and started building.**
The confirmation gate exists for this. The skill is finished when you say the understanding is shared, not when the frontier empties. Weaker and faster [models](https://www.aihero.dev/ai-coding-dictionary/model) still skip the gate. Users report this most often on lower-effort or non-frontier models, which collapse "interview until shared understanding" into a couple of questions and an outline. If yours does it, the reliable fix is a line in your own `AGENTS.md` or `CLAUDE.md` telling the agent not to implement without permission.

**It answered its own questions instead of asking me.**
First check where the answers went. A cheap, reversible decision listed under **Assumed** is the skill working: two-way doors are taken on purpose, and you overrule any of them by number. A hard-to-reverse decision settled without a question, or anything settled and not listed, is a bug in the run, and it is the reason the skill's text separates facts from decisions. It happens most when another skill runs `grilling` as one step of a longer job (resolving a wayfinder ticket, say), and the agent takes the job as permission to keep moving. The same constraint is why there is no async mode. People have asked for a variant that reads a GitHub issue and posts one consolidated decision memo, and that is a different skill, because a grilling session that nobody answers has produced the agent's opinion rather than yours.

**Can I cap the number of questions?**
No, and a cap is out of scope on purpose. Some plans need three questions and some need fifty; a fixed ceiling either truncates the hard case or feels arbitrary on the easy one. The intended controls are scope and plain language. Give the session a scope (one slice, one decision) and it parks everything outside it. Or tell it to wrap up, or stop and accept the plan where it stands. If a session is running very long, the cause is usually that the scope was too big; break the work up and grill the pieces.

**I installed `grill-me` on its own and nothing happens.**
`grill-me` is a one-line skill whose whole body is "run a `/grilling` session", so it needs this skill installed too. The same is true of `grill-with-docs`, which additionally needs [domain-modeling](https://aihero.dev/skills-domain-modeling). Installing the whole set avoids the problem; installing selectively means installing the primitives as well.

**`grill-with-docs` ran, but it never loaded `grilling`.**
This is a real bug, still unfixed, and users report it across [harnesses](https://www.aihero.dev/ai-coding-dictionary/harness) and models. A skill that names another skill does not reliably cause that skill to load, and `grill-with-docs` names two. The sign is a session that asks everything at once with no recommendations. That means the model is improvising an interview rather than running this one. Asking the agent directly whether it loaded `grilling` and `domain-modeling` usually recovers it.

## It's working if

- A round arrives as a numbered list, each question with its recommendation on a separate `➡️` line, and you can answer the whole round by number.
- The numbers never start over: a round after Q3 opens at Q4, also when `/kickoff` or `/slice` moves to its next step.
- Nothing in a round needs another question in the same round answered first.
- Later rounds ask things the first round could not have asked.
- It goes and looks facts up (reading files, dispatching a sub-agent) rather than asking you something it could have found out.
- Research running in the background does not stall the round; only the questions that depend on it wait.
- A round ends with a numbered **Assumed** block whenever the agent took cheap decisions for you, and nothing it decided is missing from that block.
- The questions you are asked are the ones that would be expensive to get wrong. Cheap, reversible choices do not arrive as questions.
- In a scoped session, a branch outside the scope is named in one line as parked, and no question about it follows.
- A question about structure or flow arrives with a sketch per option.
- It stops at the end and asks you to confirm the understanding is shared, instead of starting work.
- Question count stays high while round count stays low.

## Where it fits

`grilling` is a **primitive**, not a step you schedule: the single source of truth for the interview technique, kept in one place so every skill that needs an interview reaches for it instead of inventing one. [grill-me](https://aihero.dev/skills-grill-me) and [grill-with-docs](https://aihero.dev/skills-grill-with-docs) are its two user-invoked front doors. The main loop runs it scoped: [kickoff](https://aihero.dev/skills-kickoff) grills the destination and then the first slices, and each [slice](https://aihero.dev/skills-slice) grills only what that slice forces. On the plan-first route, `grill-with-docs` runs it unscoped ahead of [to-spec](https://aihero.dev/skills-to-spec), and [wayfinder](https://aihero.dev/skills-wayfinder) runs it to name a destination and to resolve its grilling tickets. [triage](https://aihero.dev/skills-triage) runs it to grill a vague report into a workable one, and [improve-codebase-architecture](https://aihero.dev/skills-improve-codebase-architecture) to walk the tree once you have picked a candidate to deepen. When you are unsure which entry point fits, [ask-agent](https://aihero.dev/skills-ask-agent) routes you.
