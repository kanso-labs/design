# SegmentedButton

A row of two to five joined segments, of which one, or with `selectionMode="multiple"` several, is chosen.

It follows the Material Design segmented buttons page's outlined set: one 40px track with a shared 1dp rule, fully rounded ends and equal-width segments, and a check before a chosen segment's label. Two deliberate departures: choosing one behaves as a full radio group, and with the check turned off a chosen segment is drawn on the stronger secondary colour, since the spec's own container is too faint to show the choice alone.

## When to use

- For choosing between a small set of options, or toggling a few related ones, where all of them should stay visible.
- Reach for `Tabs` to switch between views, `ButtonGroup` for related actions rather than options, and `RadioGroup`, `CheckboxGroup` or `Select` for more than five options or longer labels.

## What you provide

- `children`: two to five `SegmentedButton.Segment`s, each with an `id`, which is the key selection is reported by.
- `aria-label` or `aria-labelledby`, one of which is required: nothing else names the set.

## Props

Extends React Aria's `ToggleButtonGroup`, so `selectedKeys` with `onSelectionChange` control the selection, `defaultSelectedKeys` lets it keep its own, and `isDisabled` turns off the whole set.

- `selectionMode`: `'single' | 'multiple'`, default `'single'`. One is announced as a radio group: the arrow keys move and choose, wrapping at either end, and Home and End choose the first and last. Several is a toolbar of two-state buttons: the arrows move, Space or Enter toggles.
- `disallowEmptySelection`: whether the chosen segment stays chosen when pressed again. On by default while one is chosen, off while several may be.
- `showSelectedIcon`: default `true`. Whether a chosen segment draws the check. `false` keeps the segment's own icon and draws the chosen segment on the secondary colour.

When the track is squeezed, the room kept for the check gives way first, then some padding, and only then is a label cut short, with an ellipsis and a `title` showing it whole.

## Parts

- `SegmentedButton.Segment`: one segment. Its `children` are the label and its `id` (required) the selection key: a segment without one would keep a pressed state of its own, apart from the group's selection. `icon` sets an 18dp icon before the label, replaced by the check while chosen; given with no label, the icon is the segment, kept while chosen, and the segment needs an `aria-label`. `isDisabled` turns off one segment; `disableRipple` turns off its ripple.

## Example

```jsx
const { SegmentedButton } = window.KansoLabsKansoUi

<SegmentedButton aria-label="Label" defaultSelectedKeys={['first']}>
  <SegmentedButton.Segment id="first">First item</SegmentedButton.Segment>
  <SegmentedButton.Segment id="second">Second item</SegmentedButton.Segment>
  <SegmentedButton.Segment id="third">Third item</SegmentedButton.Segment>
</SegmentedButton>
```

Spec: https://m3.material.io/components/segmented-buttons/specs
