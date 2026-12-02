# Card

A card lifts one object off the paper, such as today's focus, a project's payments or a single payment, so the person reads it as one thing.

## When to use

- Use a card for one object the person takes in at a glance: a meter, the payments since the last transfer, a single payment.
- Keep lists of rows flat on `paper`, with hairlines between them: the timeline, a full statement, search results. Use ListItem rows in a `k-list` for those, never a card per row.
- Put a short list inside a flush card only when it belongs to one object, such as the 5 payments since Ada's last transfer.
- For the one thing that needs the person now, use SpotlightCard instead.

## Anatomy

1. Container: `surface` fill, `shadow-1`, `radius-2xl` (24px) on phones or `radius-xl` (20px) on the web.
2. Inset: `space-lg` (16px) padding. A flush card has none; its rows bring their own 16px.
3. Header row (flush cards): `k-card__head`, 48px tall, with the title (`k-card__title`, 15px semibold) and an optional count (`k-card__count`, mono, `ink-muted`).
4. Content: a meter, a figure, a short list or a line of text.

## Variants

- Default, `k-card`: for phones. 24px corners and `shadow-1`.
- Web, `k-card--web`: 20px corners for web layouts; nothing else changes.
- Flush, `k-card--flush`: no padding, and the content is clipped to the corners. Pair it with `k-card__head` and a `k-list`.
- Flat, `k-card--flat`: no shadow, a 1px `divider` border instead. Use it on `surface`, inside a sheet or a dialog, where a shadow does not read, and for quiet records such as the last payment.

## States

A card is not a control. It has a rest state only and does not lift or change on hover. When a card opens a detail, make its title a link and keep other actions as their own buttons; don't make the whole card one button. Focus rings belong to the controls inside. In a flush card, draw a row's focus ring inside the row, because the card clips anything outside its corners.

## Accessibility

- Mark a card up as `<article>` or `<section>` with `aria-labelledby` on its title, and make the title a heading at the level the page needs.
- Give a count its noun for screen readers: "5" plus a visually hidden " payments" (`k-sr`).
- Keyboard: the card is not a tab stop; Tab moves through the links and buttons inside it in reading order.
- Contrast from tokens.json: `ink` on `surface` 17.4:1 in light and 14.4:1 in dark; `ink-muted` on `surface` 6.7:1 and 8.1:1. The shadow and the flat card's `divider` border are decorative: a card is not a control, so its edge needs no 3:1, and the content carries the meaning.
- Targets: controls inside a card keep 48px on phones (`size-control-lg`) and 32px on the web (`size-control-sm`).
- Motion: none. Cards don't move on hover or on scroll.

## Do and don't

- Do put one object in a card and give it a title.
- Do keep the timeline and statements flat on `paper`.
- Do use the flush variant, with its header row, when a short list belongs to the card's object.
- Don't nest a card inside a card.
- Don't wrap each row of a list in its own card.
- Don't use the 24px phone corners on the web, or the 20px web corners on phones.
- Don't raise a card with a bigger shadow to make it urgent; the urgent thing is the spotlight.

## What you provide

- The title and its heading level.
- The content: a meter, a figure, a list of rows or text.
- For a flush card, the header title ("Payments since 20 Nov") and an optional count ("5").
- The platform, which picks `k-card` or `k-card--web`.

## Tokens

`surface`, `ink`, `ink-muted`, `divider`, `shadow-1`, `radius-2xl`, `radius-xl`, `space-lg`, `space-md`, `size-control-lg`, `size-control-sm`, `font-plain`, `font-mono`.

## In code

`k-card`, `k-card--web`, `k-card--flush`, `k-card--flat`, `k-card__head`, `k-card__title`, `k-card__count`. Maps to Card in kanso-ui and react-native-kanso-ui.
