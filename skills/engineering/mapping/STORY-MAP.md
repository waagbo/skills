# Drawing the story map

The story map is a grid: one column per activity, one row per slice, a box wherever a slice touches an activity. Position is the meaning, so place every box by hand. [examples/](examples/) holds a finished one for each tool, with its render.

## Roles

- Activity headers take the `lane` role.
- Each box takes the status role of its slice: `done`, `now`, `next`.
- Fog takes `later`, drawn as wide boxes along the bottom row, each spanning the activities it will probably touch.
- The slice name sits at the left of its row, with its status beneath it.

## draw.io

Copy the grid from [examples/story-map.drawio](examples/story-map.drawio):

- Activity headers: 160 by 40, at `x = 240 + 180 × column`, `y = 96`.
- Boxes: 160 by 64, at the same `x`, `y = 150 + 88 × row`.
- Slice names: a right-aligned text cell 184 wide at `x = 40`, on the row's `y`.
- A fog box spanning two activities is 340 wide.

A box's label is the slice's part in that activity, in a few words ("Email magic link"), never the slice's name repeated.

## Mermaid

Use a block diagram, as in [examples/story-map-mermaid.mmd](examples/story-map-mermaid.mmd): `block-beta` with `columns` set to the number of activities plus one. The first cell of each row is the slice name; `space` fills a cell the slice does not touch; `id("label"):2` spans two columns. Assign roles with `class` statements after the grid.
