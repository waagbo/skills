## What it does

`diagramming` draws and maintains diagrams as **source** files (draw.io or Mermaid), each with a **render** beside it: a PNG of the same name. The source is what gets edited. The render is what people read, embedded in Markdown.

A diagram is not finished when its source is written. It is finished when the PNG has been rendered and the [agent](https://www.aihero.dev/ai-coding-dictionary/agent) has looked at it. A render older than its source is **stale**, and the [skill](https://www.aihero.dev/ai-coding-dictionary/skill) treats a stale render as a bug, not as a chore for later. That rule is what separates it from asking an agent for "a diagram" and getting a block of text nobody has ever seen drawn.

## When to reach for it

Type `/diagramming`, or the agent reaches for it automatically when a task fits: creating or editing a diagram, or answering a question about structure or flow that needs a picture. Most of the time another skill is driving it.

| The situation | The move |
| --- | --- |
| You want a picture of the system, a flow, or the states something can be in | `diagramming` |
| An existing diagram no longer matches the code | `diagramming`: edit the source, render again, commit both |
| You want the plan drawn | [mapping](https://aihero.dev/skills-mapping), which owns the story map's layout and draws it through this skill |
| A question in an interview needs a quick sketch to compare options | Nothing to type. [grilling](https://aihero.dev/skills-grilling) sketches inline, and comes here only for a picture worth keeping |
| The repo has no diagram tool configured | [setup-agent-skills](https://aihero.dev/skills-setup-agent-skills) |

## Prerequisites

[setup-agent-skills](https://aihero.dev/skills-setup-agent-skills) must have written `docs/agents/diagrams.md`. That file names the tool (draw.io by default, or Mermaid), the theme, the directory the diagrams live in (`docs/diagrams/` by default), and the render command that worked on this machine. Without it, the skill tells you to run setup. It does not guess.

Rendering needs one of these to be installed:

| Tool | Renders with |
| --- | --- |
| draw.io, with the desktop app | The app's own command-line export |
| draw.io, with no desktop app (CI, containers, remote machines) | A headless script shipped in the skill, which needs `playwright` or `puppeteer` and network access |
| Mermaid | The Mermaid CLI, run through `npx` |

## Source and render

The pair is the unit. The **source** is a text file that diffs in git and that both you and the agent can edit. The **render** is the PNG beside it, embedded where the subject is discussed, with a link to the source underneath. The two are committed together.

Between writing the source and showing you anything, the agent renders the PNG and looks at it. The picture passes when every label reads in full, no two boxes overlap, and no edge runs through a box or under a label. Until then it fixes the source and renders again.

When the render command fails, the skill says so, names what is missing, and tells you which renders are now **stale**. Silence is the failure it is written against: a PNG that quietly shows last month's architecture is worse than no PNG.

## One diagram, one question

Each diagram answers one question a reader would ask, and the question picks the kind:

| The question | The diagram |
| --- | --- |
| What are we building, and in what order? | A story map |
| What runs where, and what talks to what? | A system diagram: components inside groups, with edges labelled by what flows |
| How do the domain terms relate? | A domain diagram: glossary terms as boxes, relationships as labelled edges |
| What happens, step by step? | A flow or a sequence |
| Which states can it be in? | A state diagram |

A second question gets a second diagram. Past about a dozen nodes a diagram is split, because the reader should take the picture in at a glance.

## Roles and the theme sheet

Every node and edge takes a **role**, and the theme maps each role to a style. Colour is never a free choice. A reader learns the roles once and then reads every diagram in the repo with them.

| Kind | Roles |
| --- | --- |
| Component | `frontend`, `backend`, `database`, `cloud`, `security`, `messagebus`, `external` |
| Status | `done`, `now`, `next`, `later` |
| Structure | `group`, `lane`, `note`, `title`, `subtitle`, `label` |
| Edge | `edge`, `edge-strong` (the primary path), `edge-async` (queued, eventual or optional) |

A **theme sheet** is a file holding one styled example per role. The agent copies each style from the sheet verbatim, so no diagram invents a colour. Four themes ship, the same four for both tools:

| Theme | Look |
| --- | --- |
| `slate` | Light, rounded boxes with tinted fills. The default |
| `midnight` | Dark canvas, deep fills, bright strokes |
| `blueprint` | Drafting-table blue, square corners |
| `sketch` | Hand-drawn. It reads as a draft, which suits a plan that is still mostly fog |

A repo's own theme is a copy of one sheet with the styles changed and the role names kept, with `docs/agents/diagrams.md` pointed at the copy.

## Common questions

**What if I prefer Mermaid?**
Choose it when you run [setup-agent-skills](https://aihero.dev/skills-setup-agent-skills), or re-run setup to switch. The trade is control against text. A draw.io source has every box placed by hand on a grid and opens in the draw.io app. A Mermaid source is plain text that reads in a diff, lays itself out, and is drawn inline by GitHub and GitLab. Mermaid gives fewer layout levers, so when a layout fights back the remedy is to split the diagram. The roles and the four themes are the same either way, and the PNG is still the copy that gets embedded, because it looks the same everywhere and shows the theme.

**Why commit a PNG when the source is right there?**
Because the render is the copy people read. A PNG shows up in any Markdown viewer and looks the same on every host, where a draw.io source opens as XML. The cost is two files to keep in step, and the stale-render rule exists to pay it.

## It's working if

- Every diagram is two files with the same name, a source and a PNG, and they change in the same commit.
- The PNG is embedded where its subject is discussed, with a link to the source underneath.
- In the PNG, every label reads in full, no boxes overlap, and no edge runs through a box.
- The same kind of thing looks the same in every diagram: every database is styled like every other database.
- You can say out loud the one question each diagram answers.
- When rendering fails, you are told what is missing and which PNGs are now out of date.
- When a diagram is what you are being asked to react to, you are shown it: the PNG is opened, or you are given its path.

## Where it fits

`diagramming` is a **model-invoked reference** that runs underneath the skills that draw. [mapping](https://aihero.dev/skills-mapping) uses it for the story map, [tech-stack](https://aihero.dev/skills-tech-stack) for the system diagram, and [slice](https://aihero.dev/skills-slice) for a flow whenever a slice changes structure, so [kickoff](https://aihero.dev/skills-kickoff) ends with the first pictures already in the repo. [setup-agent-skills](https://aihero.dev/skills-setup-agent-skills) is the precondition: it chooses the tool and the theme, and proves the render command. When you're unsure which skill fits, [ask-agent](https://aihero.dev/skills-ask-agent) routes you.
