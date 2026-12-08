# GlyphPicker

A glyph picker is a grid of glyphs to choose one from, such as the icon for something a person names: a list, a project, a place.

## When to use

- Use it to let a person pick a mark for something they made, from a small set of glyphs all in view.
- Don't use it for more than a couple of dozen glyphs: past that, use a searchable list.
- For a colour, use a swatch picker; for a few options with words, use a RadioGroup or a SegmentedControl.

## Anatomy

1. Group (`k-glyphs`): the cells, wrapping into rows 8 px apart, under a name of its own.
2. Cell (`k-glyph`): 48 px with a 12 px corner (`radius-md`), holding a 24 px glyph in `ink`.
3. Choice ring: a 2 px `ink` ring inside the chosen cell's edge.
4. Focus ring: Kanso's ring, 2 px outside the edge, drawn apart from the choice ring, so a chosen cell with focus shows both.

## Variants

None. The glyphs are the product's; Kanso draws them in Material Symbols Rounded at 24 px, unfilled.

## States

| State | Drawn |
| --- | --- |
| Rest | The glyph on the ground |
| Hover, focus, pressed | Kanso's `ink` state layers |
| Chosen | The 2 px `ink` ring inside the edge; the glyph and the ground do not change |
| Disabled | The glyph at 38%, no state layers |

The choice is never a colour: a fill would tell it by colour alone. Forced colours: the choice ring is `CanvasText`, the focus ring `Highlight` and a disabled glyph `GrayText`.

## Accessibility

- It is a radio group (`role="radiogroup"`), and each cell a radio button (`role="radio"`, `aria-checked`), named by its label: "Book, radio button, checked, 1 of 6". The glyph is hidden from assistive technology.
- The group needs a name of its own, through `aria-label` or `aria-labelledby`.
- Tab makes the grid one stop, landing on the chosen cell. When none is chosen, Tab lands on the first cell and Shift+Tab on the last.
- Left and Right move along a row and choose as they go, mirrored right to left. Up and Down keep the column. Home and End go to the first and last cell. Every move skips a disabled cell.
- The glyph in `ink` is 16.7:1 on paper in light and 15.9:1 in dark; the ring is `ink` too.
- Every cell is a 48 px target.

## Do and don't

- Do give every glyph a label in the product's words: "Book", not the glyph's file name.
- Do name the group: "Glyph", "Icon for the list".
- Do put a description or an error beside the picker and tie it to the group with `aria-describedby`.
- Don't use it for more than a couple of dozen glyphs.
- Don't tell the chosen glyph by colour.

## What you provide

- The name of the group.
- The glyphs, each with a label and a value.
- The chosen value, if there is one.
- Any description or error, beside it: the picker draws none.

## Tokens

`ink`, `focus-ring`, `radius-md`, `space-sm`, `state-hover`, `state-focus`, `state-pressed`.

## In code

`k-glyphs`, `k-glyph`, with a `k-icon` inside each cell.

New in Kanso; Material Design has no counterpart, and the cells follow its icon buttons at Kanso's corner. kanso-ui builds it as `GlyphPicker` since 0.62.0, and react-native-kanso-ui since 0.25.0.
