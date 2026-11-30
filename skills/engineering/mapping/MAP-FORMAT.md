# MAP.md format

```markdown
# Map

## Destination

A household plans a week of dinners and walks into the shop with one list.
First release: one household, on the web. Out: sharing between households, nutrition.

![What we are building, and in what order](docs/diagrams/story-map.png)
Source: [story-map.drawio](docs/diagrams/story-map.drawio)

## Now

### Plan a week

Put recipes on the days of a week and get one shopping list from the plan.
**Demo:** add two recipes, drop them on Monday and Tuesday, open the list, see both recipes' ingredients merged.

## Next

### [Real accounts](https://github.com/acme/recipe-box/issues/12)

Sign in with an emailed magic link, so a plan survives a new browser.
**Demo:** sign in on a second browser and see the same week.

### Import from a link

Paste a recipe URL and get a recipe with its ingredients filled in.
**Demo:** paste a link from a known recipe site, see title and ingredients appear.

## Later

- Share a plan with a household
- Pantry: what is already at home

## Done

- **Walking skeleton**: add a recipe by title and see it in a list, deployed to the preview environment. (`a1b2c3d`)

## Parked

- How are two people's edits to one plan merged? Forced by: Share a plan with a household.

## Assumptions

- Plan a week: a week starts on Monday.
```

## Rules

- **Destination**: two or three lines. Who it is for, what they can do when it is reached, and what is out. Every session reads it before choosing a slice.
- **Now** and **Next** entries are sharp: a name, the end-to-end behaviour in a sentence or two, and a **Demo** line a person could follow. Use the glossary's vocabulary. Name behaviour, never files or layers.
- **Later** entries are one line each. Resist sharpening them.
- **Done** entries collapse to one line and a pointer. The detail lives in the commit.
- A slice with an issue wraps its name in the link. A slice without one is complete as it stands.
- **Parked** and **Assumptions** stay short: delete an entry once it is decided or seen.
