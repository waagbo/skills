---
name: diagramming
description: Draw and maintain diagrams as source files, each with a PNG render beside it. Use when creating or editing a diagram, or when a question about structure or flow needs a picture to answer.
---

# Diagramming

A diagram is a **source** file (draw.io or Mermaid) plus a **render**: a PNG of the same name beside it. The source is what you edit. The render is what humans read, embedded in Markdown. A render older than its source is **stale**, and a stale render is a bug.

The diagram tool, theme, directory and render command should have been provided to you in `docs/agents/diagrams.md`. If not, tell the user to run `/setup-agent-skills`.

## One diagram, one question

Each diagram answers one question a reader would ask. Name the file after the question's subject (`system.drawio`, `checkout-flow.drawio`), and pick the kind that fits:

| The question | Kind |
| --- | --- |
| What are we building, and in what order? | Story map (the `mapping` skill owns its layout) |
| What runs where, and what talks to what? | System diagram: components inside groups, edges labelled with what flows |
| How do the domain terms relate? | Domain diagram: glossary terms as boxes, relationships as labelled edges |
| What happens, step by step? | Flow or sequence |
| Which states can it be in? | State diagram |

A second question gets a second diagram. Past about a dozen nodes, split: the reader should take the picture in at a glance.

## Roles carry the meaning

Every node and edge takes a **role**, and the theme maps each role to a style. Colour is never a free choice: a reader learns the roles once and reads every diagram in the repo with them.

- **Component roles**: `frontend`, `backend`, `database`, `cloud`, `security`, `messagebus`, `external`.
- **Status roles**: `done`, `now`, `next`, `later`.
- **Structure roles**: `group` (a boundary around nodes), `lane` (a column or row header), `note`, `title`, `subtitle`, `label`.
- **Edge roles**: `edge`, `edge-strong` (the primary path), `edge-async` (queued, eventual, or optional).

Take each style from the configured theme's sheet, verbatim.

## Edit, render, look

1. **Edit the source.** Read [DRAWIO.md](DRAWIO.md) or [MERMAID.md](MERMAID.md), whichever tool the repo configured, before writing a source file.
2. **Render** the PNG with the configured render command, to the same path with a `.png` extension.
3. **Look** at the PNG yourself. Done when every label reads in full, no two boxes overlap, and no edge runs through a box or under a label. Fix the source and re-render until all three hold.
4. **Embed** the render where the subject is discussed, with the source linked beneath it:

   ```markdown
   ![What runs where](docs/diagrams/system.png)
   Source: [system.drawio](docs/diagrams/system.drawio)
   ```

5. **Show** the user: open the PNG, or give its path, whenever the diagram is what they are being asked to react to.

Commit a source and its render together. When the render command fails, say so, name what is missing, and tell the user which renders are now stale.
