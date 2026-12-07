# Tabs

A tab bar and the panels it switches between, built from `Tabs.List`, `Tabs.Tab` and `Tabs.Panel`.

It follows Kanso's Tabs page: two to five views of one thing, switched without leaving the page. The bar is a row of 48px tabs over a `divider` hairline, each as wide as its label, 8px of room either side and 8px apart, so labels are 24px apart, and a bar wider than its room scrolls sideways rather than wrapping. A label is in `t-label-strong`, `ink-muted` at weight 500 at rest and `ink` at weight 600 when selected, with a 3px `ink` indicator its label's width under it. Selection is ink, never the accent, and the weight and the bar carry it, so colour is never the only cue.

Hover, focus and press lay Kanso's 8%, 10% and 12% layers over a tab and draw its label in `ink`, and the ring is Kanso's 2px of `focus-ring` 2px outside the tab. The indicator slides to the new tab with Material Design's expressive motion, which Kanso's page does not draw, and moves at once under reduced motion. Kanso's tabs are a label alone; an icon or a badge is the library's own and keeps working on one row, the icon before the label at 20px and the badge after it, each 6px away. `orientation="vertical"` stacks the tabs with the hairline and the indicator down the bar's inline end.

## When to use

- To switch between views of related content at the same level of a page, or
  as a strip that filters the content below without panels of its own.
- To move between an app's top-level destinations, use `NavigationBar` or
  `NavigationPane` instead.

## What you provide

- A `Tabs.List` holding one `Tabs.Tab` per tab, each with an `id`.
- A `Tabs.Panel` per tab with the same `id`, or none at all for a strip.
- Selection is React Aria's: `defaultSelectedKey`, or `selectedKey` with
  `onSelectionChange`.
- Each tab's label is its accessible name. A tab carrying a badge should say
  what the badge says in its `aria-label` ("Second item, 3 new").

## Props

Extends React Aria's `Tabs`.

- `layout`: `'scrollable' | 'fixed'` (default `'scrollable'`). Scrollable is
  Kanso's bar: each tab its label's width, in a bar that scrolls without a
  scrollbar, never wraps, and brings the selected tab into view. An edge with
  tabs past it fades. `fixed` is deprecated: it still divides the bar into equal
  sections, each label cut at two lines, and warns once in development; leave
  `layout` out.
- `variant`: deprecated. Kanso has one tab bar, which `'secondary'` now draws
  too, warning once in development; leave `variant` out.
- `orientation`: `'horizontal' | 'vertical'` (default `'horizontal'`). Vertical
  sets the bar beside its panels.
- `selectedKey`, `defaultSelectedKey`, `onSelectionChange`, `isDisabled`,
  `disabledKeys`: React Aria's.

## Parts

- `Tabs.List`: the bar itself, React Aria's `TabList`.
- `Tabs.Panel`: the content for the tab with the same `id`.
- `Tabs.Panels`: an optional box around the panels that animates its height
  as one panel gives way to another.

### `Tabs.Tab`

- `id`: links it to its panel and is the key selection reports.
- `icon`: an icon before the label, at 20px and 6px from it; a tab with an
  icon stays 48px. An icon drawn in `em` takes its size from the slot.
- `badge`: `true` for a small dot, or a number for a large badge, 6px after
  the label.
- `isDisabled`: announced as disabled and cannot be activated, though the arrow
  keys still reach it.
- `href`: renders the tab as a link.

A label stays on one line in Kanso's scrolling bar; in a deprecated fixed bar a
long label wraps onto a second line, then ends in an ellipsis.

## Example

```jsx
const { Tabs } = window.KansoLabsKansoUi
<Tabs defaultSelectedKey="first">
  <Tabs.List aria-label="Label">
    <Tabs.Tab id="first">First item</Tabs.Tab>
    <Tabs.Tab id="second">Second item</Tabs.Tab>
  </Tabs.List>
  <Tabs.Panel id="first">The first panel.</Tabs.Panel>
  <Tabs.Panel id="second">The second panel.</Tabs.Panel>
</Tabs>
```

Spec: Kanso's Tabs page, on Material Design's tabs, https://m3.material.io/components/tabs/specs
