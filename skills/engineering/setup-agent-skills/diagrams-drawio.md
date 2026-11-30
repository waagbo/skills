# Diagrams: draw.io

Diagrams for this repo are draw.io files. The `diagramming` skill holds how to write one; this file holds where they live and how they are rendered here.

## Conventions

- **Tool**: draw.io. Sources are uncompressed `.drawio` XML.
- **Theme**: `slate`. Take every style from the `diagramming` skill's `themes/slate.drawio` sheet.
- **Directory**: `docs/diagrams/`. One source per diagram, named for its subject: `docs/diagrams/<name>.drawio`.
- **Render**: a PNG beside every source, same name: `docs/diagrams/<name>.png`. Markdown embeds the PNG and links the source.
- **Render command**: `<the command that worked during setup>`

## When a skill says "render the diagram"

Run the render command on the source, then look at the PNG before showing it to anyone.

## Stale renders

A PNG older than its source is stale. Re-render after every source edit, and commit the two together. If the render command stops working, say so and name the stale renders rather than leaving them silently out of date.
