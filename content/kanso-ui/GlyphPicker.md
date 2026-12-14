# GlyphPicker

A grid of glyphs to choose one from: the mark a person gives something they made.

No Material Design page draws one; it takes the icon button's metrics at Kanso's corner. Each cell is 48px with a 24px glyph in `ink` and a 12px corner, and the cells wrap into rows 8px apart. The choice is a 2px `ink` ring inside the cell's edge, never a colour: the glyph and the ground do not change. Focus is Kanso's ring, 2px outside the edge, so a chosen and focused cell shows both. Hover and press lay Kanso's `ink` state layers; a disabled cell fades its glyph to 38%. Under forced colours the ring is `CanvasText`, the focus ring `Highlight` and a disabled glyph `GrayText`.

## When to use

- To let a person pick a mark for something they made, from a handful of glyphs in view.
- For a colour, use `ColorSwatchPicker`; for a few labelled options, `RadioGroup` or `SegmentedControl`.

## What you provide

- A name for the group, through `aria-label` or `aria-labelledby`.
- `GlyphPicker.Item`s, each with a `label`, a `value` and the glyph as its children.
- The picker draws no description and no error message: put your own beside it and tie them to the group with `aria-describedby`.

## Props

Extends React Aria's `RadioGroup`, so it takes `value` with `onChange` or `defaultValue`, `isDisabled`, `isReadOnly`, `isRequired`, `isInvalid` and the validation props.

`GlyphPicker.Item` (also exported as `GlyphPickerItem`):

- `label`: `string` — the cell's name, "Book", read where the glyph is seen.
- `value`: `string` — what choosing the cell sets the group's value to.
- `children`: the glyph, in a 24px box whose font size is 24px, so an icon sized in `em` fills it, drawn in `currentColor` and hidden from assistive technology.
- React Aria's `RadioField` props, `isDisabled` among them. `className`, `style` and `ref` land on the box around the cell.

It is a radio group, so each cell is announced as a radio button, "Book, radio button, checked, 1 of 6", and Tab enters on the chosen cell. The arrow keys move and choose at once: Left and Right walk the cells, mirrored right to left; Up and Down keep the column as it is drawn and stop at the top and bottom rows; Home and End go to the first and last cell. Every move skips a disabled cell. `className` and `style` on the picker land on the group.

## Example

```jsx
const { GlyphPicker } = window.KansoLabsKansoUi

<GlyphPicker aria-label="Glyph" defaultValue="book">
  <GlyphPicker.Item label="Book" value="book"><BookIcon /></GlyphPicker.Item>
  <GlyphPicker.Item label="Flag" value="flag"><FlagIcon /></GlyphPicker.Item>
</GlyphPicker>
```

Spec: no Material Design counterpart; the cells follow the icon button's, https://m3.material.io/components/icon-buttons/specs
