# Table

A table sets records that share the same fields in columns so people can read across and compare, such as the timeline's entries on the web.

## When to use

- Use a table on the web when people compare the same fields across rows: time, item, detail, status.
- On phones, show the same records as ListItem rows. When a table has to appear on a phone, keep it in `k-table-wrap` so it scrolls sideways instead of squeezing.
- Don't use a table for layout or for a single object; use Card for one object.

## Anatomy

1. Name: a `<caption>` ("Timeline"), or `aria-labelledby` pointing at a visible title.
2. Header row: `th` cells, 40px tall, 13px `ink-muted`, a `divider` line under them.
3. Body rows: 44px (`size-row-compact`), with `divider` hairlines between rows and none under the last.
4. Cells: the time in mono, the item with its status mark, the detail as a right-aligned mono figure (`k-num`), the status as a badge.
5. Wrap: `k-table-wrap`, which scrolls sideways on narrow widths.

## Variants

- `k-table`: the compact table, with 16px (`space-lg`) cell padding.
- `k-num`: right-aligned mono with tabular figures, for amounts, durations and counts: "46.90", "50 min", "3 items".
- Status badges: `k-badge--positive` for Done, `k-badge--caution` for Late, the neutral `k-badge` for Upcoming and Paid.

## States

- Row hover: `surface-sunken` under the pointer, to help the eye follow a row across. It does not make the row a control.
- Status: the badge word says it, "Done", "Late", "Upcoming"; the mark's fill and the badge colour are extra.
- Focus: the wrap takes focus and shows the 2px `focus-ring`, so keyboard users can scroll it. Links and buttons in cells keep their own ring.

## Accessibility

- Use real table markup: `<table>`, `<thead>`, `<th scope="col">`, `<tbody>`. The caption names the table.
- Give the wrap `role="region"`, `aria-labelledby` on the caption and `tabindex="0"`; once focused, the arrow keys scroll it.
- Marks are `aria-hidden`: the Status column says the state in words, and the Detail figure says what kind of entry it is ("30 min", "46.90").
- Keep a currency sign and its number, and a number and its unit, together with a no-break space.
- Contrast from tokens.json, light then dark: `ink` on `paper` 16.7:1 and 15.9:1; the header's `ink-muted` 6.4:1 and 8.9:1; `ink` on a hovered `surface-sunken` row 15.3:1 and 12.8:1; `on-positive-soft` on `positive-soft` 10.9:1 and 10.3:1; `on-caution-soft` on `caution-soft` 9.5:1 and 10.0:1; the neutral badge, `ink` on `container`, 14.3:1 and 12.0:1; the late mark's `caution` 4.6:1 and 11.0:1.
- Motion: none.

## Do and don't

- Do right-align figures in mono so the decimal commas line up.
- Do write the unit with the figure.
- Do keep each row to one line and let the wrap scroll.
- Don't tell a status by colour alone: the badge always has its word.
- Don't stripe rows or draw vertical lines; the hairlines are enough.
- Don't centre columns.

## What you provide

- The caption.
- The columns: header labels, and which ones hold figures.
- The rows: time, item name, the mark's type and state, the detail figure with its unit, the status label.

## Tokens

`paper`, `ink`, `ink-muted`, `divider`, `surface-sunken`, `container`, `positive-soft`, `on-positive-soft`, `caution`, `caution-soft`, `on-caution-soft`, `focus-ring`, `size-row-compact`, `space-lg`, `space-sm`, `font-plain`, `font-mono`, `font-voice`.

## In code

`k-table`, `k-table-wrap`, `k-num`, with `k-mark`, `k-badge`, `k-badge--positive` and `k-badge--caution`. Maps to Table in kanso-ui and react-native-kanso-ui.
