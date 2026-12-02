# AppBar

The app bar is the strip at the top of every screen of a product: on the web it holds the product, search, Add, notifications and the signed-in person, and on phones it becomes the top bar above the page title.

## When to use

- Use `k-appbar` at the top of every web window 840px and wider.
- Use `k-topbar` on phones, above the page title, with the NavigationBar at the bottom.
- Use `k-topbar--back` on pages below a destination, such as a project: Back takes the avatar's place.
- Don't put the page title, tabs or filters in the bar: the title goes in `k-pagehead`, views go in Tabs.

## Anatomy

1. Product (`k-appbar__product`): the product's accent square (`k-appbar__dot`) and the product's name in the voice face.
2. Search (`k-search`): a pill on `surface-sunken`, centred between two `k-appbar__spacer`s on the web.
3. Add: the strong button, `k-btn k-btn--ink k-btn--md`, with the `add` icon.
4. Notifications: an icon button (`k-iconbtn`) with `notifications`.
5. Account: the signed-in person (`k-avatar k-avatar--ink`, 36px) inside a 48px `k-iconbtn`.
6. Page title block (`k-pagehead`): the date line (`k-pagehead__date`, `t-label`) and the title (`k-pagehead__title`, `t-headline`).

## Variants

- `k-appbar`: web, 64px, `paper` with a `divider` below.
- `k-topbar`: phone, 56px, no divider; the avatar on the left, search and notifications on the right after a `k-appbar__spacer`.
- `k-topbar--back`: phone, `arrow_back` on the left and `more_horiz` on the right for the page's options; its 4px inset lines the arrow up with the 16px page margin.

## States

- The bars have no states of their own: icon buttons and Add take the hover and pressed layers (`state-hover`, `state-pressed`), and Add presses to 98%.
- Focus: the 2px `focus-ring`. The search pill draws it around the whole pill while its field has focus.
- New notifications: say so in the button's name, "Notifications, 2 new", not with a dot alone.

## Accessibility

- Role and name: on the web the bar is the page's `<header>`. Search sits in an element with `role="search"`, and its field is named (`aria-label="Search"`): the placeholder is a hint, not a label. Every icon button has an `aria-label`: "Search", "Notifications", "Your account", "Back to projects", "Project options".
- Keyboard: Tab follows the visual order: search, Add, notifications, account. The page title is the page's `h1`.
- Targets: icon buttons and the account button are 48px (`size-control-lg`); Add is 40px (`size-control-md`), above the 32px web minimum.
- Contrast: the product's name, icons and the title, `ink` on `paper`, 16.7:1 in light and 15.9:1 in dark; the date line, `ink-muted` on `paper`, 6.4:1 and 8.9:1; the placeholder, `ink-muted` on `surface-sunken`, 5.9:1 and 7.2:1; Add's label and the initial, `on-ink` on `ink`, 16.7:1 and 15.9:1; the focus ring, 7.3:1 and 9.0:1.
- Motion: only Add's press, which `prefers-reduced-motion: reduce` removes.

## Do and don't

- Do keep one Add button, in ink, in the same place on every web screen.
- Do keep search in the middle of the web bar and at the top right on phones.
- Don't paint Add with `accent`: the accent belongs to the one highlighted action on the page.
- Don't show the FAB and the app bar's Add button at the same time.
- Don't add more than two icon buttons on the right, and don't show Back and the avatar together.

## What you provide

- The product name (its square takes the product's `accent`) and the search field's placeholder, name and scope.
- The Add action, the notifications action and its count of new items, the signed-in person's initial and the account action.
- On phones, the date line and the title; for the back variant, Back's target and the page's options.

## Tokens

`paper`, `divider`, `ink`, `on-ink`, `ink-muted`, `surface-sunken`, `accent`, `focus-ring`, `space-xs`, `space-lg`, `space-2xl`, `radius-pill`, `size-control-md`, `size-control-lg`, `size-avatar-md`, `size-icon-md`, `size-icon-lg`, `font-voice`, `t-label`, `t-headline`.

## In code

`k-appbar`, `k-appbar__product`, `k-appbar__dot`, `k-appbar__spacer`, `k-search`, `k-topbar`, `k-topbar--back`, `k-pagehead`, `k-pagehead__date` and `k-pagehead__title`, with `k-btn`, `k-iconbtn` and `k-avatar`. In kanso-ui and react-native-kanso-ui it is `AppBar`.
