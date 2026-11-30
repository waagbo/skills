---
"agile-agent-skills": major
---

The main flow is now an agile loop built around the **slice**, replacing the grill, spec, tickets, implement chain.

- New `/kickoff`: one session from idea to a story map (`MAP.md`), a technical baseline (`TECH.md`) and a running walking skeleton.
- New `/slice`: builds the next slice from `MAP.md` end to end, with just enough questions, a picture, the code, a demo, and an updated map.
- New model-invoked `mapping` (keeps `MAP.md`), `tech-stack` (keeps `TECH.md`: stack, technical requirements, feedback loops) and `diagramming` (diagram sources with PNG renders beside them, in draw.io or Mermaid, with four themes: `slate`, `midnight`, `blueprint`, `sketch`).
- `grilling` now stays inside a scope, asks only one-way doors (two-way doors are taken and listed as assumed), and sketches the options of a structural question.
- `wayfinder` and `to-spec` are removed. `kickoff` and `mapping` replace `wayfinder`; a slice's entry in `MAP.md`, built with `slice`, replaces the spec. `to-tickets` and `implement-spec` remain as the off-ramp for a slice worth building in parallel.
- `setup-matt-pocock-skills` is renamed `setup-agent-skills`, and now also asks which diagram tool and theme to use. `ask-matt` is renamed `ask-agent`.
- The plugin is renamed `agile-agent-skills`, published from `waagbo/skills` in a marketplace named `waagbo`. It is a detached fork of `mattpocock/skills`: reinstall with the commands in the README, because the old plugin name keeps pointing at upstream.
