# Highlight

A result's text with the term a person searched for marked wherever it occurs.

It is the mark Kanso's search results draw. No Material Design page carries one; the nearest is a search view's list, whose text it sits inside, so it draws only the mark and takes every other property of its type from the text around it. The mark is `accent-soft` under `on-accent-soft`, with 4px corners and 1px of room either side, and a 1px underline in the text's own colour 2px below the baseline, so a match reads without its fill: in grey, or on a ground near the fill. It keeps the weight of the text around it, so nothing reflows as the query changes, and a mark that wraps is drawn as two marks rather than one cut open. Under forced colours it takes the system's `Mark` and `MarkText`.

## When to use

- In a search result's title, supporting line, table cell or link, to show where the query matched.
- It is a part rather than a prop on `Text` or `ListItem`, so one part reaches every place a result's text lands.
- Not for emphasis a person did not ask for: use `Text`'s weight or a `Tag`.

## What you provide

- `children`: the text, as a string, so the matches can be found inside it.
- `query`: what the person typed.

## Props

- `query`: `string` — split at white space into terms, each marked wherever it occurs. Matching follows the `I18nProvider`'s locale through `Intl.Collator`, ignoring case and accents, so "cafe" marks "Café", and a mark never splits a letter from its accents or an emoji. Terms that meet or overlap are drawn as one mark. An empty query draws the text alone.
- `children`: `string` — the text to draw.
- Any attribute a `<span>` takes; `className`, `style` and `ref` land on the root.

The mark is drawn, never read: it is presentational, so a screen reader reads the text once, with no pause inside a word.

## Example

```jsx
const { Highlight, ListItem } = window.KansoLabsKansoUi

<ListItem supporting={<Highlight query={query}>Supporting line</Highlight>}>
  <Highlight query={query}>First item</Highlight>
</ListItem>
```

Spec: Kanso's search results. Material Design has no counterpart; it sits in the text of the search view's list, https://m3.material.io/components/search/specs
