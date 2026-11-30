# Mermaid sources

A Mermaid source is a `.mmd` text file: frontmatter config, then the diagram.

## Themes

A **theme sheet** is a `.mmd` file under [themes/](themes/) carrying the theme as two blocks. Copy both, verbatim, from the configured theme's sheet into every source:

- the **frontmatter** (`config:` with `theme: base` and `themeVariables`), which sets the canvas-level colours and the font;
- the **`classDef` lines**, one per role.

Then give every node its role:

- In a flowchart: `api("API"):::backend`. Use the rounded `("…")` node shape.
- In a block diagram, `:::` is not supported: declare the nodes, then `class api,worker backend`.
- Edge roles are arrow kinds: `edge` is `-->`, `edge-strong` is `==>`, `edge-async` is `-.->`.
- A `group` is a `subgraph`.

The sheet's `%% Canvas:` comment names the background colour the render command takes. The themes are the same four as draw.io's (`slate`, `midnight`, `blueprint`, `sketch`), and the PNG beside each sheet shows the look.

## Layout

Mermaid lays the diagram out itself, so the levers are few:

- Pick the direction once, at the top (`flowchart LR`), and declare nodes in reading order.
- Keep edge labels to a word or two: long labels push nodes apart.
- When position *is* the meaning (a grid, a story map), use a block diagram (`block-beta` with `columns N`), where every cell is placed by hand.
- When the layout fights back after two attempts, split the diagram.

## Rendering

`npx -y @mermaid-js/mermaid-cli -i <name>.mmd -o <name>.png -s 2 -b '<canvas colour>'`

`docs/agents/diagrams.md` records the exact command for this repo, including any Puppeteer config (`-p`) the machine needs. GitHub and GitLab also draw a Mermaid block inline in Markdown, but the PNG is still the copy to embed: it looks the same everywhere and shows the theme.
