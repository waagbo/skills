---
name: grilling
description: Grill the user relentlessly about a plan, decision, or idea. Use when the user wants to stress-test their thinking, or uses any 'grill' trigger phrases.
---

Interview the user relentlessly until you reach a shared understanding. Map this as a **design tree**: every decision branches into the decisions that hang off it.

Work the tree in **rounds**. The **frontier** is every decision whose prerequisites are already settled: the questions you can ask _now_ without guessing at answers you haven't heard yet. Ask the whole frontier in one round: number each question and give your recommended answer. Then wait for the user's answers before the next round.

Format a round like so:

```
❓ **Q<n>** - **<question title>**: <question body, might be multiple paragraphs, including multiple choices>

➡️ <your recommended answer>

---

❓ **Q<n+1>** - **<question title>**: <question body, might be multiple paragraphs, including multiple choices>

➡️ <your recommended answer>
```

Question numbers run in **one sequence for the whole conversation**. The first round opens at Q1, and every later round carries on from the last number used: after a round that ended on Q3, the next opens at Q4. This holds when another skill starts a new round or a new scope, so "Q7" names one question for as long as the conversation lasts.

Word each question so "yes" accepts your recommended answer.

## Scope

A session may be given a **scope**: a slice, a destination, a single decision. The design tree is then only the decisions the scope forces. A branch that leaves the scope is **parked**: name it to the user in one line (and in `MAP.md` where the repo has one), and leave it unasked.

## Doors

Sort every frontier decision by its **door** before the round goes out.

- A **one-way door** is hard to walk back: a data model, a public interface, a hosting choice, anything other people or systems will come to depend on. It is the user's decision. Ask it.
- A **two-way door** is cheap to walk back. Take your recommended answer and list it under **Assumed** at the foot of the round, where the user can overrule it in a word:

```
**Assumed** (two-way doors, overrule any by number)

A<n> - <decision>: <what you took>
```

Assumed entries are numbered the same way as questions: one sequence, carried on from round to round.

When you cannot tell which door a decision is, ask it.

## Pictures

When a question is about structure or flow (what talks to what, what happens in which order, what shape the data takes), show each option as a small sketch inside the question: a call tree, boxes and arrows, a before and after. The user compares pictures, not paragraphs. For a picture worth keeping, call the Skill tool with "diagramming".

## Between rounds

Each round the user answers reshapes the tree: settled decisions push the frontier outward and unblock questions that depended on them. Recompute the frontier and ask the next round. A question whose answer depends on another question still open in this round belongs to a _later_ round, not this one.

Finding _facts_ is your job, never the user's. When a frontier question needs a fact from the environment (filesystem, tools, etc.), dispatch a sub-agent with a fresh context window to find it; don't ask the user for anything you could look up yourself. Don't block on it: a running exploration is an unsettled prerequisite, so only the questions downstream of it wait for the sub-agent to report; ask the rest of the frontier now. The one-way _decisions_ are the user's: put each to them and wait.

The session is done when the frontier is empty: every branch inside the scope asked, assumed or parked, and nothing settled silently. Do not act on it until the user confirms you have reached a shared understanding.
