# SegmentedControl

A row of two to five joined segments, of which one, or with `selectionMode="multiple"` several, is chosen.

It is Kanso's SegmentedControl: one sunken pill, `surface-sunken` with 4px of padding, holding 36px pill segments whose labels are 14px at weight 500 in `ink-muted`. The chosen segment lifts out of the track onto `kanso-surface` inside a 1px `outline` edge at `shadow-kanso-1`, and its label turns `ink` at weight 600; neither cue is a hue, so the choice reads in greyscale and is ink in every product, and every label keeps the width of its heavier weight, so choosing moves nothing. The chosen container slides between segments while one is chosen and fades in place while several may be, at once for a reader who asks for reduced motion. Two deliberate departures from Kanso: the segments are always equal in width, so a set's segments line up whatever their labels, and choosing one behaves as a full radio group.

## When to use

- For choosing between a small set of options, or toggling a few related ones, where all of them should stay visible.
- In place of a `RadioGroup` laid along a line, for a short set of choices in one row.
- Reach for `Tabs` to switch between views, `ButtonGroup` for related actions rather than options, and `RadioGroup`, `CheckboxGroup` or `Select` for more than five options or longer labels.

## What you provide

- `children`: two to five `SegmentedControl.Segment`s, each with an `id`, which is the key selection is reported by.
- `aria-label` or `aria-labelledby`, one of which is required: nothing else names the set.

## Props

Extends React Aria's `ToggleButtonGroup`, so `selectedKeys` with `onSelectionChange` control the selection, `defaultSelectedKeys` lets it keep its own, and `isDisabled` turns off the whole set.

- `selectionMode`: `'single' | 'multiple'`, default `'single'`. One is announced as a radio group: the arrow keys move and choose, wrapping at either end, and Home and End choose the first and last. Several is a toolbar of two-state buttons: the arrows move, Space or Enter toggles.
- `disallowEmptySelection`: whether the chosen segment stays chosen when pressed again. On by default while one is chosen, off while several may be.
- `showSelectedIcon`: deprecated. Kanso's chosen segment draws no check; `true` still draws Material Design's check in place of the segment's icon, with a warning in development.

When the track is squeezed, some padding gives way first, and only then is a label cut short, with an ellipsis and a `title` showing it whole.

## Parts

- `SegmentedControl.Segment`: one segment. Its `children` are the label and its `id` (required) the selection key: a segment without one would keep a pressed state of its own, apart from the group's selection. `icon` sets an 18px icon before the label; given with no label, the icon is the segment, kept while chosen, and the segment needs an `aria-label`. `isDisabled` turns off one segment; `disableRipple` turns off its ripple.

## Example

```jsx
const { SegmentedControl } = window.KansoLabsKansoUi

<SegmentedControl aria-label="Label" defaultSelectedKeys={['first']}>
  <SegmentedControl.Segment id="first">First item</SegmentedControl.Segment>
  <SegmentedControl.Segment id="second">Second item</SegmentedControl.Segment>
  <SegmentedControl.Segment id="third">Third item</SegmentedControl.Segment>
</SegmentedControl>
```

Spec: https://m3.material.io/components/segmented-buttons/specs, drawn as Kanso's SegmentedControl.
