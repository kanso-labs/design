# NavigationPane

The navigation pane is the column on the left of a product on the web that holds the top-level destinations and, below them, the person's projects; it replaces the navigation bar on windows 840px and wider.

## When to use

- Use it on windows 840px and wider. Below 840px the same destinations move to the NavigationBar, in the same order.
- Use it for the destinations (Home, Payments, Sessions, Events, Tasks) and, under a heading, a short list of places the person returns to, such as their projects.
- Don't use it for actions or filters (use a button, chips or Tabs), and don't nest items in it: deeper pages use Breadcrumbs.

## Anatomy

1. Container (`k-pane`): 248px wide, flat on `paper`, 20px above and below, 12px at the sides.
2. Destination (`k-pane__item`): a 44px link with a 22px icon and a label.
3. Selection bar: a 3 × 18px `accent` bar inside the left edge of the current item.
4. Section heading (`k-pane__heading`): 13px, `ink-muted`, such as "Projects".
5. Project lead: a group avatar (`k-avatar k-avatar--sm k-avatar--group`), a rounded square with the project's initial.
6. Trailing figure (`k-pane__trail`): the project's balance in mono, with its sign.

## Variants

- Destination: `k-pane__item` with an icon.
- Project: `k-pane__item` with a group avatar and `k-pane__trail`. Money coming to the person is `positive` with a +: put the figure in a `k-figure--positive` span inside `k-pane__trail`, because `k-pane__trail` sets `ink` itself. An ordinary payment out stays `ink` with a −.
- Heading: `k-pane__heading`, an `h2` before each section that follows the destinations.

## States

- Rest: label and outlined icon in `ink-muted`, flat on `paper`.
- Hover: a `surface-sunken` fill and the label in `ink`.
- Current (`aria-current="page"`): lifted to `surface` with `shadow-1`, the `accent` selection bar, a filled icon (`k-icon--fill`) and the label in `ink` at weight 600. Four cues, never colour alone.
- Focus: the 2px `focus-ring`, 2px outside the item.

## Accessibility

- Role and name: `<nav aria-label="Main">` with real links; icons and project avatars are `aria-hidden="true"`.
- Name a project by what its figure means, starting with the visible label: `aria-label="Studio, balance plus 241.86"`.
- Keyboard: Tab moves through the items in order; Enter follows the link.
- Targets: items are 44px tall and 224px wide, above the 32px web minimum (`size-control-sm`).
- Contrast: rest labels, `ink-muted` on `paper`, 6.4:1 in light and 8.9:1 in dark; the current label, `ink` on `surface`, 17.4:1 and 14.4:1; `positive` figures on `paper`, 6.3:1 and 10.9:1. The selection bar is `accent`: 7.3:1 on paper and 7.6:1 on the surface it sits on in light, 9.0:1 and 8.2:1 in dark.
- Motion: none; the current item changes with the page.

## Do and don't

- Do keep the destinations in the same order as the navigation bar.
- Do keep project names short enough to share a line with the figure.
- Do sign every balance: + for money coming in, − for money going out.
- Don't mark more than one item current.
- Don't spend `accent` anywhere else in the pane: the selection bar is its one use.
- Don't collapse the pane to icons only; below 840px, use the NavigationBar.

## What you provide

- Destinations: label, icon name, link, and which one is current.
- Sections: the heading and its items; for each project, its name, initial, signed balance and the spoken name for that balance.

## Tokens

`paper`, `surface`, `surface-sunken`, `shadow-1`, `ink`, `ink-muted`, `accent`, `positive`, `container`, `focus-ring`, `radius-md`, `radius-sm`, `space-xs`, `space-md`, `space-lg`, `space-xl`, `size-avatar-sm`, `font-plain`, `font-mono`.

## In code

`k-pane`, `k-pane__item`, `k-pane__heading` and `k-pane__trail`, with `k-icon`, `k-icon--fill`, `k-avatar k-avatar--sm k-avatar--group` and `k-figure--positive`. kanso-ui (since 0.60.0) and react-native-kanso-ui (since 0.23.0) build it as `NavigationPane`, which replaces `NavigationRail` and `NavigationTree`. Both libraries deprecate those two.
