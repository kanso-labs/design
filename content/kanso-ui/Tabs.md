# Tabs

A tab bar and the panels it switches between, built from `Tabs.List`, `Tabs.Tab` and `Tabs.Panel`.

It follows Material Design's primary and secondary tabs: a 48px bar on the
surface, divided into equal sections over a 1px outline-variant divider. A
primary tab given an icon stacks it over the label and the bar grows to 64px.
The spec draws no vertical tabs, so `orientation="vertical"` turns the
horizontal bar's own measurements on their side, with the divider and the
indicator along the bar's inline end.

## When to use

- To switch between views of related content at the same level of a page, or
  as a strip that filters the content below without panels of its own.
- `primary` for the main bar; `secondary` for a strip under a primary one.
- To move between an app's top-level destinations, use `NavigationBar` or
  `NavigationRail` instead.

## What you provide

- A `Tabs.List` holding one `Tabs.Tab` per tab, each with an `id`.
- A `Tabs.Panel` per tab with the same `id`, or none at all for a strip.
- Selection is React Aria's: `defaultSelectedKey`, or `selectedKey` with
  `onSelectionChange`.
- Each tab's label is its accessible name. A tab carrying a badge should say
  what the badge says in its `aria-label` ("Second item, 3 new").

## Props

Extends React Aria's `Tabs`.

- `variant`: `'primary' | 'secondary'` (default `'primary'`). Primary draws the
  active tab in the primary role with a 3px indicator under its label;
  secondary keeps the on-surface role with a 2px indicator across the whole tab.
- `layout`: `'fixed' | 'scrollable'` (default `'fixed'`). Fixed divides the bar
  into equal sections; scrollable gives each tab its label's width in a bar
  that scrolls without a scrollbar and brings the selected tab into view. An
  edge with tabs past it fades.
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
- `icon`: a 24px icon, over the label on a primary tab, before it on a
  secondary one. An icon drawn in `em` takes its size from the slot.
- `badge`: `true` for a small dot, or a number for a large badge. It sits on a
  primary tab's icon and after the label elsewhere.
- `isDisabled`: announced as disabled and cannot be activated, though the arrow
  keys still reach it.
- `href`: renders the tab as a link.

A long label wraps onto a second line, then ends in an ellipsis.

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

Spec: https://m3.material.io/components/tabs/specs
