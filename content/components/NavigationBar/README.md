# NavigationBar

The navigation bar is the row of three to five destinations at the bottom of a phone screen; use it to move between a product's top-level sections.

## When to use

- Use it on phones and on windows narrower than 840px, for 3 to 5 top-level destinations of equal weight: Home, Payments, Sessions, Events, Tasks.
- On windows 840px and wider, use NavigationPane: the same destinations, in the same order.
- To switch views inside one destination (Payments, Members, Settings), use Tabs. To add something, use the FAB (`k-fab`) above the bar: actions never go in the bar.

## Anatomy

1. Container (`k-navbar`): `surface`, a `divider` hairline on top, 72px tall, one equal column per destination.
2. Destination (`k-navbar__item`): a link that fills its column.
3. Pill (`k-navbar__pill`): 56 × 32px behind the icon, `ink` when current.
4. Icon: Material Symbols Rounded at 24px, outlined at rest, filled when current.
5. Label: one word at 12px (`t-caption`), always visible.

## Variants

- Five destinations: `k-navbar` as it is.
- Three or four destinations: set `--k-nav-count: 3` or `4` on `k-navbar`.
- There is no icon-only bar and no accent bar: labels stay visible and selection stays ink.

## States

- Rest: icon and label in `ink-muted`, outlined icon, label at weight 500.
- Hover: the pill fills with `surface-sunken`.
- Current (`aria-current="page"`): an `ink` pill, a filled icon (`k-icon--fill`) in `on-ink`, and the label in `ink` at weight 700. Fill, icon fill and weight all change, so the state never rests on colour.
- Focus: the 2px `focus-ring`, 2px outside the item, following its `radius-md` corners.
- Disabled: none. Every destination stays reachable; a section with nothing in it shows an EmptyState.

## Accessibility

- Role and name: `<nav aria-label="Main">` around real links. Each label is its link's name; icons are `aria-hidden="true"`. The current destination carries `aria-current="page"`.
- Keyboard: Tab and Shift+Tab move through the destinations in order; Enter follows the link. No arrow keys: these are links, not tabs.
- Targets: at 390px each destination is 76 × 52px, above the 48px phone minimum (`size-control-lg`).
- Contrast: rest label and icon, `ink-muted` on `surface`, 6.7:1 in light and 8.1:1 in dark; current label, `ink` on `surface`, 17.4:1 and 14.4:1; current icon, `on-ink` on `ink`, 16.7:1 and 15.9:1; focus ring, `accent` on `surface`, 7.6:1 and 8.2:1.
- Motion: the pill's fill fades in `--k-motion-short` (150ms); `prefers-reduced-motion: reduce` turns the fade off.

## Do and don't

- Do keep the same destinations in the same order on every screen and window size.
- Do use one-word labels in sentence case.
- Do fill the icon of the current destination only.
- Don't hide the labels, even on small phones.
- Don't add a sixth destination, or an action such as Add.
- Don't paint the pill with `accent`: ink is selection, and the accent is kept for the one highlighted action.

## What you provide

- 3 to 5 destinations, each with a label, a Material Symbols icon name (`home`, `payments`, `timer`, `event`, `checklist`) and a link or route.
- Which destination is current.
- The landmark's name, "Main".

## Tokens

`surface`, `divider`, `ink`, `on-ink`, `ink-muted`, `surface-sunken`, `focus-ring`, `radius-md`, `space-xs`, `size-control-lg`, `size-icon-lg`, `font-plain`, `t-caption`.

## In code

`k-navbar`, `k-navbar__item`, `k-navbar__pill`, `k-icon` and `k-icon--fill`, plus the `--k-nav-count` property for three or four destinations. In kanso-ui and react-native-kanso-ui it is `NavigationBar`.
