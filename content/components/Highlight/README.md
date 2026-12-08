# Highlight

A highlight marks the term a person searched for, wherever it occurs inside a search result's text, so they see at once why the result is there.

## When to use

- Use it in search results: a result's title, its supporting line, a table cell or a link.
- It is meant for short text, such as a result's title and line, not a page of prose.
- Don't use it for emphasis anywhere else: use the text's weight, or a Tag for a label.

## Anatomy

1. Fill (`k-hl`): a soft `accent-soft` fill under `on-accent-soft` text, with 4 px corners and 1 px of room either side.
2. Underline: 1 px, in the text's own colour, 2 px below the baseline. It is the cue that rests on neither colour nor the font, so a match reads in grey, on a ground near the fill, or where the font has no heavier face.
3. The text around it: the mark keeps its weight, size and face, so nothing reflows as the query changes.

## Variants

None. A mark that wraps onto a second line is drawn as two marks, each with its own corners, rather than one cut open.

## States

- Matching follows the reader's language, ignoring case and accents: "cafe" marks "Café".
- The query splits at white space into terms, and every place a term occurs is marked.
- Terms that meet or overlap make one mark, and one term's own overlapping repeats mark the first: "ana" in "banana" marks one "ana".
- Emoji, flags and accented letters are never split by a mark.
- An empty query draws the text alone.
- Forced colours: the system's own highlight pair, `Mark` and `MarkText`, with the underline in `MarkText`.

## Accessibility

- Nothing extra is read: the mark is presentational, so the text reads as it would without it, with no pause inside a word.
- The text in the mark is `on-accent-soft` on `accent-soft`, which holds 4.5:1 in light and dark, as Kanso's soft pairs do.
- The fill is close to paper and surface by design; the underline carries the cue, so a match never rests on the fill alone.

## Do and don't

- Do use it in search results, on the text where the query matched.
- Do keep the result's own text and order: the mark only marks.
- Don't use it for emphasis anywhere else.
- Don't make the marked text bold to stand out more: the weight stays the text's.

## What you provide

- The result's text, as plain text.
- What the person typed.
- In a module that also uses the CSS Custom Highlight API, import the part under another name, since both are called Highlight.

## Tokens

`accent-soft`, `on-accent-soft`.

## In code

`k-hl`, on a `span` inside the result's text.

New in Kanso, for its search results; Material Design has no counterpart, and the mark sits inside the text of the search view's list. kanso-ui builds it as `Highlight` since 0.62.0, and react-native-kanso-ui since 0.25.0.
