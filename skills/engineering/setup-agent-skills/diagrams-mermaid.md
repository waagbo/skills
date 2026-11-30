# Diagrams: Mermaid

Diagrams for this repo are Mermaid files. The `diagramming` skill holds how to write one; this file holds where they live and how they are rendered here.

## Conventions

- **Tool**: Mermaid. Sources are `.mmd` text files.
- **Theme**: `slate`. Copy the frontmatter and `classDef` lines from the `diagramming` skill's `themes/slate.mmd` sheet into every source.
- **Directory**: `docs/diagrams/`. One source per diagram, named for its subject: `docs/diagrams/<name>.mmd`.
- **Render**: a PNG beside every source, same name: `docs/diagrams/<name>.png`. Markdown embeds the PNG and links the source.
- **Render command**: `<the command that worked during setup>`

## When a skill says "render the diagram"

Run the render command on the source, then look at the PNG before showing it to anyone.

## Stale renders

A PNG older than its source is stale. Re-render after every source edit, and commit the two together. If the render command stops working, say so and name the stale renders rather than leaving them silently out of date.
