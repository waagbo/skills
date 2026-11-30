---
"agile-agent-skills": major
---

The main flow is now an agile loop built around the **slice**. The grill, spec, tickets, implement chain stays in the plugin as an opt-in plan-first route, and the two cross at `MAP.md`.

- New `/kickoff`: one session from idea to a story map (`MAP.md`), a technical baseline (`TECH.md`) and a running walking skeleton.
- New `/slice`: builds the next slice from `MAP.md` end to end, with just enough questions, a picture, the code, a demo, and an updated map.
- New model-invoked `mapping` (keeps `MAP.md`), `tech-stack` (keeps `TECH.md`: stack, technical requirements, feedback loops) and `diagramming` (diagram sources with PNG renders beside them, in draw.io or Mermaid, with four themes: `slate`, `midnight`, `blueprint`, `sketch`).
- `grilling` now stays inside a scope, asks only one-way doors (two-way doors are taken and listed as assumed), and sketches the options of a structural question. Question numbers now run in one sequence for the whole conversation, where each round used to start again at Q1.
- `to-spec` and `wayfinder` are now the plan-first route, and both land on the map: `to-spec` takes a slice as its subject and links the slice to the spec, and a cleared `wayfinder` decision map hands off as slices in `MAP.md` or into `to-spec`. `kickoff` and `mapping` derive slices from an existing spec, tickets, or decision map, so switching routes needs no migration.
- `setup-matt-pocock-skills` is renamed `setup-agent-skills`, and now also asks which diagram tool and theme to use. `ask-matt` is renamed `ask-agent`.
- The plugin is renamed `agile-agent-skills`, published from `waagbo/skills` in a marketplace named `waagbo`. It is a detached fork of `mattpocock/skills`: reinstall with the commands in the README, because the old plugin name keeps pointing at upstream.
