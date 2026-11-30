# draw.io sources

A `.drawio` file is XML. Write it **uncompressed**, so it diffs in git and both you and the draw.io app can edit it.

## The file

```xml
<mxfile host="app.diagrams.net">
  <diagram id="system" name="System">
    <mxGraphModel dx="1200" dy="700" grid="0" page="0" background="#F8FAFC" math="0" shadow="0">
      <root>
        <mxCell id="0" />
        <mxCell id="1" parent="0" />
        <!-- every node and edge goes here, parent="1" unless it sits inside a group -->
      </root>
    </mxGraphModel>
  </diagram>
</mxfile>
```

- **Node**: `<mxCell id="api" value="…" style="…" vertex="1" parent="1"><mxGeometry x="240" y="120" width="148" height="64" as="geometry" /></mxCell>`
- **Edge**: `<mxCell id="api-db" value="SQL" style="…" edge="1" parent="1" source="api" target="db"><mxGeometry relative="1" as="geometry" /></mxCell>`
- **Group**: a node with the `group` style. Its children set `parent="<group id>"`, and their `x`/`y` are relative to the group's top-left corner.
- **Ids** are unique, readable slugs (`api`, `orders-db`), so a later edit can find the cell it wants.
- **Labels** are HTML inside an XML attribute, so escape them: `&lt;b&gt;API&lt;/b&gt;`. A two-line label is a bold name over a muted detail, the pattern every component in the theme sheet uses.

## Themes

A **theme sheet** is a `.drawio` file under [themes/](themes/) holding one cell per role, where **each cell's `id` is its role**. To style a node, find the cell with that id in the configured theme's sheet and copy its `style` attribute verbatim. Copy the `background` of the sheet's `<mxGraphModel>` too.

| Theme | Look |
| --- | --- |
| `slate` | Light, rounded boxes with tinted fills. The default. |
| `midnight` | Dark canvas, deep fills, bright strokes. |
| `blueprint` | Drafting-table blue, square corners. |
| `sketch` | Hand-drawn on paper. Reads as a draft, which suits a map that is still mostly fog. |

Each sheet has a PNG beside it showing the theme. A repo's own theme is a copy of a sheet with the styles changed and the ids kept; `docs/agents/diagrams.md` then points at that file.

## Layout

draw.io lays nothing out for you: every node needs coordinates, so place them on a grid.

- Default node: 148 wide, 64 tall. Snap `x` and `y` to multiples of 4.
- Leave 40 between neighbours, and at least 160 across any gap an edge label has to sit in.
- Flow runs left to right, or top to bottom, never both in one diagram.
- Nodes an edge connects share a row or a column, so the edge is one straight line.
- A group is drawn 40 larger than its children on every side, 60 at the top for its label.

## Rendering

Either command writes `<name>.png` beside `<name>.drawio`. `docs/agents/diagrams.md` records which one this repo uses.

- **draw.io desktop** (where the app is installed): `drawio --export --format png --scale 2 --border 16 --output <name>.png <name>.drawio`. On macOS the binary is `/Applications/draw.io.app/Contents/MacOS/draw.io`. With no display, wrap it: `xvfb-run -a drawio --no-sandbox …`.
- **Headless** (CI, containers, remote sessions): `node scripts/render-drawio.mjs <name>.drawio`, from this skill's folder. It drives draw.io's own export page in a headless browser, so it needs `playwright` or `puppeteer` installed and network access.
