# Breadcrumbs

Breadcrumbs show where a web page sits below a destination and link back up to each level, such as Payments › Projects › Studio.

## When to use

- Use on web pages two or more levels below a destination: a project, a file.
- Don't use on the destinations themselves: the NavigationPane already marks where the person is.
- Don't use on phones: there the back top bar (`k-topbar--back`, see AppBar) leads up a level. Don't use breadcrumbs as tabs or as the steps of a flow.

## Anatomy

1. Landmark: `<nav aria-label="Breadcrumbs">`.
2. List (`k-crumbs`): an ordered list, 14px, 6px between parts, wrapping when it runs out of room.
3. Link: one per level above the current page, `ink-muted`, underlined in `outline`, at least 32px tall.
4. Separator (`k-crumbs__sep`): the `chevron_right` icon at 18px, hidden from screen readers.
5. Current page: plain text in `ink` at weight 600, with `aria-current="page"`.

## Variants

- One: `k-crumbs`. The trail starts at the destination and ends at the current page. A long trail wraps to a second line; it never cuts a name short.

## States

- Link: `ink-muted`, underlined in `outline`.
- Hover: the pointer cursor; the underline already marks the link.
- Focus: the 2px `focus-ring`, 2px outside the link.
- Current: `ink`, weight 600, no underline and no link. The underline and the weight tell links from the current page, not colour alone.

## Accessibility

- Role and name: a `nav` named "Breadcrumbs" around an `ol`, so the order is announced. The current page carries `aria-current="page"` and the separators are `aria-hidden="true"`, so a screen reader reads "Payments, link; Projects, link; Studio, current page".
- Keyboard: Tab moves through the links; the current page takes no focus.
- Targets: links are at least 32px tall (`size-control-sm`), the web minimum.
- Contrast: links, `ink-muted` on `paper`, 6.4:1 in light and 8.9:1 in dark; their underline, `outline` on `paper`, 3.3:1 and 5.6:1; the current page, `ink` on `paper`, 16.7:1 and 15.9:1; the focus ring, 7.3:1 and 9.0:1.
- Motion: none.

## Do and don't

- Do start at the destination (Payments) and use the same names as the pages' titles.
- Do put the trail right above the page title.
- Don't link the current page.
- Don't type separators as text ("/" or ">"): use `chevron_right`, hidden from screen readers.
- Don't hide levels behind an ellipsis; keep trails to four levels.

## What you provide

- The levels in order: a label and a link for each level above the current page, then the current page's label.

## Tokens

`ink`, `ink-muted`, `outline`, `paper`, `focus-ring`, `size-control-sm`, `font-plain`.

## In code

`k-crumbs` on the `ol`, `k-icon k-crumbs__sep` on each separator item, and `aria-current="page"` on the current page. In kanso-ui and react-native-kanso-ui it is `Breadcrumbs`.
