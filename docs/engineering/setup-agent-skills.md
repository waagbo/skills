## What it does

`setup-agent-skills` answers four questions about one repo: where issues live, what the triage labels are called, where the domain docs sit, and how diagrams are drawn. It records the answers as markdown files under `docs/agents/`.

Those files are the only thing that varies between repos. The skills themselves are identical everywhere. They read `docs/agents/issue-tracker.md` at run time and do what it says. That is why the set is not tied to GitHub, and why you never edit a skill file to point it at another tracker. Invoking it with "link the skills to a custom issue tracker" works with anything you can connect to programmatically, with no changes to the skills.

It is a prompt-driven skill, not a deterministic script. It reads your `git remote`, `CLAUDE.md` and `GLOSSARY.md`, checks which diagram renderers are installed on the machine, proposes what it found, and waits for you to confirm before it writes anything.

## When to reach for it

You invoke this by typing `/setup-agent-skills`; the [agent](https://www.aihero.dev/ai-coding-dictionary/agent) won't reach for it on its own. Its metadata marks it non-invokable on purpose, so no other skill can fire it for you.

Reach for it once per repo, before the first use of any other engineering skill. The signs that a repo has not been set up yet:

- [triage](https://aihero.dev/skills-triage), [to-spec](https://aihero.dev/skills-to-spec), [to-tickets](https://aihero.dev/skills-to-tickets) or [wayfinder](https://aihero.dev/skills-wayfinder) starts guessing where your issues go, or applies labels your tracker doesn't have.
- A skill that draws ([kickoff](https://aihero.dev/skills-kickoff), [slice](https://aihero.dev/skills-slice), [diagramming](https://aihero.dev/skills-diagramming)) stops and tells you to run setup, because there is no diagram config to read.

You can run it in a repo halfway through a project. The skill reads what is already there, so no earlier work is lost.

## Prerequisites

It writes into the repo you run it in:

| It writes | Where |
| --- | --- |
| `issue-tracker.md` | `docs/agents/` |
| `domain.md` | `docs/agents/` |
| `triage-labels.md` | `docs/agents/`, only when the `triage` skill is installed |
| `diagrams.md` | `docs/agents/` |
| An empty diagrams directory | `docs/diagrams/` |
| An `## Agent skills` block | whichever of `CLAUDE.md` or `AGENTS.md` already exists |

You commit all of it as markdown. There is no user-level or global mode. The config lives in the repo, so every repo gets its own copy.

## The four decisions

It starts each section with the recommended answer, and skips any question its exploration already answered. Most runs need three confirmations.

| Decision | What it proposes | When it asks |
| --- | --- | --- |
| **Issue tracker** | the one matching your `git remote` | always, because this is the one real choice |
| **Triage labels** | keep the five canonical names (`needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`) | only if the `triage` skill is installed |
| **Domain docs** | single-context: one `GLOSSARY.md` plus `docs/adr/` at the root | only if it spots monorepo signals, and then it offers a multi-context `GLOSSARY-MAP.md` |
| **Diagrams** | draw.io sources in the `slate` theme | as one question. Diagram sources already in the repo settle which tool it proposes |

The tracker options:

| Option | Where issues live | Needs |
| --- | --- | --- |
| **GitHub** | the repo's GitHub Issues | the `gh` CLI |
| **GitLab** | the repo's GitLab Issues | the `glab` CLI |
| **Local markdown** | files under `.scratch/<feature>/` in this repo | nothing, not even a remote |
| **Other** | wherever you say | one paragraph from you describing the workflow |

The first three ship as templates in the skill and work out of the box. Local markdown is a full option, not a fallback. The skill supports a solo project with no remote. One caveat: don't use local markdown if you use GitHub. They are alternatives, so pick one.

"Other" is a full option too. It is how Jira, Linear, Azure DevOps and Beads all work. You describe the workflow, the skill records your prose in `docs/agents/issue-tracker.md`, and the downstream skills follow the prose. Users have already built this: a Jira-over-[MCP](https://www.aihero.dev/ai-coding-dictionary/mcp) variant, a Gitea CLI shaped like `gh`, a hand-built local dashboard.

## Diagrams: a tool, a theme, and a command that works

The skills that draw ([mapping](https://aihero.dev/skills-mapping), [tech-stack](https://aihero.dev/skills-tech-stack), [slice](https://aihero.dev/skills-slice)) keep every diagram as a source file with a PNG render beside it. Setup decides the three things they would otherwise each have to guess, and writes them to `docs/agents/diagrams.md`, so every diagram in the repo is drawn the same way.

| Tool | The source | Pick it when |
| --- | --- | --- |
| **draw.io** (the default) | `.drawio` files, placed by hand on a grid, editable in the draw.io app | you want control over the layout |
| **Mermaid** | `.mmd` text files, laid out automatically, drawn inline by GitHub and GitLab | diagrams should read as plain text in a diff |

The **theme** is the same choice for both tools: `slate` (light, rounded, tinted fills), `midnight` (dark), `blueprint` (drafting blue, square corners) or `sketch` (hand-drawn). Ask to see them and the agent shows you a preview of each.

The **render command** is the one setup does not ask you about. It settles the command by running it: a command counts only once it has turned a sample diagram into a PNG on this machine.

| What it finds | What it records |
| --- | --- |
| draw.io, and the desktop app is installed | The app's command-line export |
| draw.io, and no desktop app | A headless render script that ships with [diagramming](https://aihero.dev/skills-diagramming) and needs `playwright` or `puppeteer` |
| Mermaid | The Mermaid CLI, run through `npx` |
| Nothing can be made to work | `none yet`, after telling you what to install, so the gap is visible in the file |

## The plan and the technical baseline

The `## Agent skills` block also points every session at two files that setup does not create: `MAP.md`, the plan (the destination and the slices, in build order), and `TECH.md`, the technical baseline (the stack, the technical requirements and the feedback-loop commands). It tells the agent to read both before planning or building. The files themselves come from [kickoff](https://aihero.dev/skills-kickoff), which is the next step when setup finishes in a repo that has no `MAP.md`.

## Common questions

**Do I have to use GitHub?**

No. GitHub, GitLab and local markdown under `.scratch/` all ship as ready-made templates, and anything else works through the "other" path. This is the most-repeated question, in roughly these words: *"hard locked to github"*, *"can I use GitLab / Jira"*, *"what about Azure DevOps"*. The answer is always the same: setup chooses the tracker, not the skill.

**Do I need to re-run it after updating the skills?**

After v2.0.0, yes, once. A repo set up before it has no `docs/agents/diagrams.md`, so the skills that draw have nothing to read. The rest of an older setup carries over: the tracker file, its "Wayfinding operations" section and the label mapping are all still read.

Beyond that, the skill's own closing message is softer. It tells you to re-run only to switch trackers or diagram tools, or to start over. The seed templates do change between versions, so a `docs/agents/issue-tracker.md` from an older release can go out of date against the skills that now read it. If a downstream skill does something different from what the docs describe, re-run setup. It is cheap.

**It wrote to `CLAUDE.md`, but I'm on Codex.**

This is a known gap, and still open. The file-selection rule is "edit `CLAUDE.md` if it exists, else `AGENTS.md`". It checks which file exists, not which [harness](https://www.aihero.dev/ai-coding-dictionary/harness) is running. In a repo with a `CLAUDE.md` left over from Claude Code, the skill writes its `## Agent skills` block to a file Codex never reads. Users have two workarounds: move the block to `AGENTS.md` by hand, or keep `AGENTS.md` canonical and make `CLAUDE.md` a one-line pointer at it. If neither file exists, the skill asks you which to create instead of picking one. This has confused people who expected it to decide.

**It didn't create my triage labels.**

It does now, on GitHub and GitLab. It used not to: `docs/agents/triage-labels.md` is a *mapping* that tells `/triage` which strings in your tracker correspond to the five canonical roles, and setup stopped at writing it. On a fresh repo the labels did not exist yet, and users filed this as a bug more than once. Setup now creates each configured label the tracker lacks. Three things to know:

- If the repo was set up before that fix, the labels may still be missing. Re-run setup, or create them once by hand.
- If your tracker already uses the canonical names, the mapping is an identity table and there is nothing to configure. That is the intended common case, not a missing step.
- This skill does not create [wayfinder](https://aihero.dev/skills-wayfinder)'s `wayfinder:map` and `wayfinder:<type>` labels, and `gh issue create --label <missing>` fails instead of creating the label. Create them by hand before the first wayfinder run on a GitHub repo.

**Can I configure the other skills' behaviour here ([grilling](https://www.aihero.dev/ai-coding-dictionary/grilling) cadence, question format, tone)?**

No. It configures four things: tracker, labels, doc layout, diagram tool. Users have asked to make it the place for per-user preferences. The answer is that skills stay opinionated and take no per-user config. Preferences belong in your `CLAUDE.md` as plain instructions, which every skill already reads.

**Can I keep the config in `~/.claude` instead of committing it to every repo?**

Not today. A user who runs the skills across many repos has an open request for this, but no user-level mode exists. Every repo carries its own `docs/agents/`.

**Isn't it strange to have a skill that configures the other skills?**

One long-standing complaint says yes, in these words: *"having a skill to set up the other skill does not feel right to me: that means the LLM is configuring its own skills."* The trade-off is real. Without a setup step, every skill that touches issues would need its own copy of the tracker instructions. The output is markdown you can read and edit, and that limits the risk. You can read every file it wrote and change it by hand. Make day-to-day changes that way, not with another run.

## It's working if

- `docs/agents/issue-tracker.md`, `docs/agents/domain.md` and `docs/agents/diagrams.md` exist, plus `triage-labels.md` if `triage` is installed.
- An `## Agent skills` section appears in the instruction file your harness reads, with a one-line summary pointing at each of those files, and a note that `MAP.md` and `TECH.md` are read before planning or building.
- The tracker it proposed matches the remote you use, and the label strings match labels that exist in your tracker.
- `docs/agents/diagrams.md` names a tool, a theme and a render command. The command is one you saw produce a PNG during setup, or it reads `none yet` and you were told what to install.
- Afterwards, `/to-tickets` publishes without asking you where issues live, `/triage` applies labels rather than inventing them, and the first diagram a skill draws arrives as a PNG in the theme you chose.
- Nothing in the skill files themselves changed. If setup edited a `SKILL.md`, something went wrong.

## Where it fits

`setup-agent-skills` is the **run-once setup** for the engineering flow, the precondition everything else assumes rather than a step that repeats:

```txt
setup-agent-skills → kickoff → slice (repeat) → retro
```

Its neighbours are its readers: [triage](https://aihero.dev/skills-triage), which applies the label vocabulary written here; [to-spec](https://aihero.dev/skills-to-spec) and [to-tickets](https://aihero.dev/skills-to-tickets), which publish specs and [tickets](https://www.aihero.dev/ai-coding-dictionary/ticket) into the tracker named here; [wayfinder](https://aihero.dev/skills-wayfinder), which reads the "Wayfinding operations" section of the same tracker file to learn how to store its decision map and child tickets; and [diagramming](https://aihero.dev/skills-diagramming), which reads the tool, theme and render command for every picture [kickoff](https://aihero.dev/skills-kickoff) and [slice](https://aihero.dev/skills-slice) draw. [domain-modeling](https://aihero.dev/skills-domain-modeling) later fills in the domain-doc layout that setup records. It creates `GLOSSARY.md` and ADRs only when you resolve a term or decision, so a repo with no domain docs after setup is normal. For which skill to reach for next, [ask-agent](https://aihero.dev/skills-ask-agent) routes the whole set.
