# Menu

A list of actions opened from a button.

It follows the Material Design menu: a surface between 112 and 280 wide with a
4dp corner, holding 48dp rows with label-large text, and a selected row in
tertiary container with a check beside its label. Its container is the
Expressive column's surface container low rather than the baseline's surface
container.

## When to use

- A short list of commands or options that would crowd the screen if shown all
  the time, opened from a `Button` or `IconButton`.
- Choosing a value for a form field: use `Select`.
- A list that stays on the page: use `ListBox` or `List`.

## What you provide

- A `Button` or `IconButton` placed directly inside `Menu`: the trigger. Name
  it well, since the menu takes its accessible name from it.
- One `Menu.Content` holding the items. The menu is portalled to the end of the
  body, so everything it shows goes in there.

## Props

`Menu` extends React Aria's `MenuTrigger` props.

- `isOpen` with `onOpenChange` to control it, or `defaultOpen` to let it keep
  its own state.

## Parts

- `Menu.Content`: the menu and its surface. Takes React Aria's `Menu` props,
  such as `onAction`, `selectionMode` (`'single' | 'multiple'`),
  `selectedKeys` and `defaultSelectedKeys`. `side`
  (`'bottom' | 'top' | 'start' | 'end' | 'left' | 'right'`, `start` and `end`
  following the writing direction), `align` (`'start' | 'center' |
  'end'`), `sideOffset` and `alignOffset` place it; left out, a menu opens
  below its trigger and a submenu beside its item. `search` draws content above
  the items, usually a `SearchField`; wrap the part in `Autocomplete` to filter
  with it. `renderEmptyState` replaces the muted "No results" row an empty menu
  shows. `container` says where to portal it.
- `Menu.Item`: one action, with an `id`. Its label is `children`, with
  `leading` before it, `trailing` after it, and `shortcut` at the end, drawn as
  a keycap and announced apart from the label. An `href` makes it a link.
  `isDisabled` greys it out. An item that opens a submenu draws the chevron
  itself.
- `Menu.Section`: a named group of items; `header` names it.
- `Menu.Separator`: a rule between groups, with 8dp either side.
- `Menu.Submenu`: exactly two children, the `Menu.Item` that opens it and the
  `Menu.Content` it opens. `delay` is how long the pointer rests before it
  opens, 200ms by default.
- `Menu.LoadMore`: the row shown while more items load. React Aria calls
  `onLoadMore` when it comes into view, and draws it only while `isLoading`.

## Example

```jsx
const { Menu, Button, Keycap } = window.KansoLabsKansoUi

<Menu>
  <Button variant="outlined">Actions</Button>
  <Menu.Content>
    <Menu.Item id="cut" shortcut={<Keycap>⌘X</Keycap>}>Cut</Menu.Item>
    <Menu.Item id="copy" shortcut={<Keycap>⌘C</Keycap>}>Copy</Menu.Item>
    <Menu.Separator />
    <Menu.Item id="delete" isDisabled>Delete</Menu.Item>
  </Menu.Content>
</Menu>
```

Spec: https://m3.material.io/components/menus/specs
