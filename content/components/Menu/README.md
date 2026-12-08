# Menu

A menu is a short list of actions that floats over the page from a button, such as a project's options: Edit project, Export payments, Leave project.

## When to use

- Use for 2 to 7 actions on one thing that don't each need a button of their own.
- Don't use it to move between destinations (NavigationBar, NavigationPane, Breadcrumbs) or to choose a value in a form (Select). For one or two actions, show buttons.
- On phones, put the same actions in a Sheet (`k-sheet`): menu items are 44px, under the 48px phone minimum.

## Anatomy

1. Trigger: an icon button (`k-iconbtn`, `more_horiz`) or a button.
2. Container (`k-menu`): `surface`, `radius-md` corners, `shadow-2`, at least 220px wide.
3. Item (`k-menu__item`): 44px, a 20px `ink-muted` icon and a label.
4. Shortcut (`k-menu__shortcut`): the keys in mono, `ink-muted`, at the end of the item.
5. Divider (`k-menu__sep`): a `divider` hairline between groups of items.
6. Critical item (`k-menu__item--critical`): the destructive action, last.

## Variants

- Item, with or without an icon: `k-menu__item`.
- Item with a shortcut: `k-menu__shortcut` inside it.
- Destructive item: `k-menu__item--critical`, label and icon in `critical`, after a separator.

## States

- Rest: an `ink` label on `surface`.
- Hover: the item's content colour at 8% (`state-hover`) over it; pressed: 12% (`state-pressed`).
- Focus: the 2px `focus-ring`, 2px outside the item.
- Open and closed: the trigger's `aria-expanded` says which; the closed menu is `hidden`.
- Critical: the verb ("Leave project"), its place after the separator and the `critical` colour say it together.
- Disabled: none. Leave out an action that can't be taken.

## Accessibility

- Roles: the trigger is a `<button>` with a name ("Project options"), `aria-haspopup="menu"`, `aria-expanded` and `aria-controls`. The list is `role="menu"`, named by the trigger with `aria-labelledby`; each item is a `<button role="menuitem">` in an `li role="none"`; the separator is `role="separator"`.
- Keyboard: Enter, Space or Down arrow on the trigger opens the menu on the first item, Up arrow on the last. Down and Up move between items and wrap; Home and End jump to the ends; Enter or Space runs the action and closes the menu. Escape closes it and returns focus to the trigger; Tab closes it and moves on.
- Shortcuts: show the keys in `k-menu__shortcut`, hidden from screen readers, and expose them with `aria-keyshortcuts`.
- Targets: items are 44px tall across the full menu width, above the 32px web minimum (`size-control-sm`).
- Contrast: labels, `ink` on `surface`, 17.4:1 in light and 14.4:1 in dark; icons and shortcuts, `ink-muted` on `surface`, 6.7:1 and 8.1:1; the critical item, `critical` on `surface`, 6.5:1 and 10.0:1.
- Motion: the menu fades in and out over `--k-motion-medium` (300ms); nothing slides. The hover layer fades in 150ms.

## Do and don't

- Do start every label with a verb that names the outcome: Edit project, Export payments.
- Do put the destructive action last, after a separator, and confirm it in a Dialog.
- Don't nest menus, and don't put more than seven items in one.
- Don't open a second menu or a snackbar over an open menu.
- Don't use `accent` in a menu.

## What you provide

- The trigger's name.
- The items, in groups: label, optional icon name, optional shortcut, whether it is destructive, and the action.

## Tokens

`surface`, `shadow-2`, `radius-md`, `ink`, `ink-muted`, `critical`, `divider`, `focus-ring`, `state-hover`, `state-pressed`, `space-xs`, `space-md`, `space-lg`, `size-icon-md`, `font-plain`, `font-mono`.

## In code

`k-menu`, `k-menu__item`, `k-menu__item--critical`, `k-menu__shortcut` and `k-menu__sep`. Items are `<button>`s; the preview resets their border, background and width until `k-menu__item` does it. In kanso-ui and react-native-kanso-ui it is `Menu`, with `Menu.Divider` between groups.
