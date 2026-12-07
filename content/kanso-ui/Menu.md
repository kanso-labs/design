# Menu

A list of actions opened from a button.

It follows Kanso's Menu page, on Material Design's menu: `kanso-surface` with a 12px corner and `shadow-2`, at least 220px wide and 4px above and below its items. It fades in and out over 300ms, at once under reduced motion. An item is 44px, 16px in at either end with 12px between its parts, its label in `t-body` and `ink`, its icon 20px in `ink-muted`, and its shortcut in mono at 12/16 and weight 500 in `ink-muted`. Hover, focus and press lay Kanso's 8%, 10% and 12% layers, and the ring is Kanso's 2px of `focus-ring`, drawn inside the item. A chosen item keeps the surface, its check and its label at weight 600 saying so. A separator has 4px either side, and a section's heading is `t-label` in `ink-muted`.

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
- `Menu.Item`: one action, with an `id`. Its label is `children`, what it
  does, starting with a verb, with `leading` before it, usually a 20px icon,
  `trailing` after it, and `shortcut` at the end: a string set in mono, or a
  `Keycap`, announced apart from the label. `keyShortcuts` gives the keys as
  `aria-keyshortcuts` writes them, `Control+E`, and hides the drawn shortcut
  from a screen reader so the keys are not read twice. `isCritical` draws a
  destructive action's label and icon in `critical`: put it last, after a
  separator, and name what it does in its label. An `href` makes it a link.
  `isDisabled` greys it out. An item that opens a submenu draws the chevron
  itself.
- `Menu.Section`: a named group of items; `header` names it, in `t-label` and `ink-muted`.
- `Menu.Separator`: a rule between groups, with 4px either side.
- `Menu.Submenu`: exactly two children, the `Menu.Item` that opens it and the
  `Menu.Content` it opens. `delay` is how long the pointer rests before it
  opens, 200ms by default.
- `Menu.LoadMore`: the row shown while more items load. React Aria calls
  `onLoadMore` when it comes into view, and draws it only while `isLoading`.

## Example

```jsx
const { Menu, Button } = window.KansoLabsKansoUi

<Menu>
  <Button variant="outlined">Actions</Button>
  <Menu.Content>
    <Menu.Item id="cut" keyShortcuts="Control+X" shortcut="Ctrl X">Cut</Menu.Item>
    <Menu.Item id="copy" keyShortcuts="Control+C" shortcut="Ctrl C">Copy</Menu.Item>
    <Menu.Separator />
    <Menu.Item id="delete" isCritical>Delete</Menu.Item>
  </Menu.Content>
</Menu>
```

Spec: Kanso's Menu page, on Material Design's menus, https://m3.material.io/components/menus/specs
