# SpotlightCard

The spotlight card holds the one thing that needs the person now, such as a late task, with the actions that resolve it; a screen never has more than one.

## When to use

- Use it at the top of a screen for the first item in the queue of things that need the person now: Weekly review, 1 h 32 late.
- Keep one per screen. When three things need the person, the spotlight shows the first and its eyebrow counts the queue, "Now · 1 of 3"; the other two wait behind it, never as more spotlights. When the person acts, the next item takes the card; when the queue is empty, the card goes away.
- Don't use it for news, tips or promotion. For any other object, use Card; for a late entry in the timeline, use ListItem.

## Anatomy

1. Container (`k-spot`): `spotlight` fill, `radius-3xl` (28px), `space-xl` (20px) padding.
2. Top row (`k-spot__top`): the eyebrow (`k-spot__eyebrow`) and the late badge (`k-badge--caution`).
3. Lead (`k-spot__lead`): a 56px (`size-avatar-lg`) paper disc with the item's icon, `checklist`.
4. Title (`k-spot__title`): Roboto Serif Light 32px.
5. Meta (`k-spot__meta`): "Task · was due at 13:00".
6. Main action: "Mark as done", a full-width 56px paper pill.
7. Secondary actions (`k-spot__actions`), two up: "Remind me later" and "Skip".

## Variants

The card has one form; its content follows the item, and the badge is left out when the item is on time. The main action is `k-btn--on-spot k-btn--xl k-btn--block`; the other two are `k-btn--on-spot-tonal` and `k-btn--on-spot-outline`.

Dark theme: `spotlight` is not `accent`. The dark `accent` turns light so it reads on night `paper`, and white type on it would fall to 2.1:1. `spotlight` stays a deep indigo instead, so `on-spotlight` holds 9.4:1 and the card keeps its weight in both themes.

## States

- Late: the badge says it in words, "1 h 32 late"; its fill and icon are extra.
- Buttons: hover and pressed lay the label colour over the button at `state-hover` and `state-pressed`, and pressed scales to 0.98. Focus is a 2px `on-spotlight` ring, 2px outside the button.
- Resolved: the next item replaces this one and the eyebrow reads "Now · 1 of 2". Don't disable an action; leave out one that does not apply.

## Accessibility

- Use a `<section>` with `aria-labelledby` on the title, which is a heading, so screen readers announce "Weekly review" before the buttons.
- Keep the source order as you see it. Tab moves through the three buttons in order; Enter or Space activates. Icons are `aria-hidden`.
- Contrast from tokens.json, light then dark: `on-spotlight` on `spotlight` 7.6:1 and 9.4:1; `on-spotlight-muted` 5.5:1 and 6.6:1; `on-spotlight-button` on `spotlight-button` 11.1:1 and 11.6:1; tonal labels 5.2:1 and 6.5:1; `spotlight-line` 3.8:1; `on-caution-soft` on `caution-soft` 9.5:1 and 10.0:1; the focus ring 7.6:1 and 9.4:1.
- Targets: 56px for the main action (`size-control-xl`), 48px for the others (`size-control-lg`).
- Motion: cross-fade the next item in over 300 ms (`--k-motion-medium`); with reduced motion, swap it at once. If a product adds a swipe to remind later, the buttons stay as its alternative.

## Do and don't

- Do keep one spotlight per screen, at the top.
- Do count the queue in the eyebrow: "Now · 1 of 3".
- Do name the outcome on the main action: "Mark as done", not "OK".
- Do say how late in words.
- Don't show two spotlights, or one with nothing urgent in it.
- Don't add a fourth action; more choices belong in the item's detail.
- Don't paint the card with `accent`.

## What you provide

- The queue position and length ("1 of 3"), and how late, or nothing when on time ("1 h 32 late").
- The lead icon name (`checklist`), the title ("Weekly review") and the meta line ("Task · was due at 13:00").
- The main action and up to two more, each with its label and handler.

## Tokens

`spotlight`, `on-spotlight`, `on-spotlight-muted`, `spotlight-button`, `on-spotlight-button`, `spotlight-tonal`, `spotlight-line`, `caution-soft`, `on-caution-soft`, `radius-3xl`, `space-xl`, `size-avatar-lg`, `size-control-xl`, `size-control-lg`, `state-hover`, `state-pressed`, `font-voice`, `font-plain`.

## In code

`k-spot`, `k-spot__top`, `k-spot__eyebrow`, `k-spot__main`, `k-spot__lead`, `k-spot__title`, `k-spot__meta`, `k-spot__actions`, with `k-btn--on-spot`, `k-btn--on-spot-tonal`, `k-btn--on-spot-outline` and `k-badge--caution`. New in Kanso. kanso-ui (since 0.57.0) builds it as `SpotlightCard`; react-native-kanso-ui has no spotlight card yet.
