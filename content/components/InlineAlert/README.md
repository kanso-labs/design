# InlineAlert

An inline alert is a short message in the flow of a page, next to what it is about, that says something is late, done, worth knowing or broken, and stays until that changes.

## When to use

- Use it for the state of something on screen: a late task, a payment that arrived, a file that didn't save.
- Don't use it to confirm an action that just happened: use Snackbar. Don't use it for a question that must be answered first: use Dialog. Don't use it for an error in one field: use the field's error text (`k-field--error`).

## Anatomy

1. Container: a soft tonal fill, `radius-md`.
2. Icon, 20 px: names the tone.
3. Lead, bold (`k-alert__title`): the situation in a word or a short sentence.
4. Text: the detail, after the lead.
5. Action, optional (`k-alert__action`): one button that fixes it.

This is Spectrum's in-line alert pattern: icon, bold lead, then plain text. A person who reads only the lead still knows what happened.

## Variants

| Tone | Class | Icon | For |
| --- | --- | --- | --- |
| Caution | `k-alert--caution` | `warning` | Late, needs attention |
| Positive | `k-alert--positive` | `check_circle` | Done, money in |
| Info | `k-alert--info` | `info` | Worth knowing, on `accent-soft` |
| Critical | `k-alert--critical` | `error` | Failed, or blocked by an error |

## States

The alert has no interactive states of its own; its action follows Button (hover and pressed state layers, focus ring). It appears when the situation starts and goes away, or turns positive, when it ends. The tone never rests on colour alone: the icon's shape and the lead's words say it too.

## Accessibility

- Icons are `aria-hidden="true"`; the lead carries the meaning.
- An alert added after the page loads takes `role="status"`; a critical one that needs action now takes `role="alert"`. One that is there when the page loads needs no role.
- Text uses the `on-…-soft` colours: `on-caution-soft` 9.5:1 in light and 10.0:1 in dark, `on-positive-soft` 10.9:1 and 10.3:1, `on-accent-soft` 9.5:1 and 9.6:1, `on-critical-soft` 10.7:1 and 11.0:1.
- Why the icon can be the bright colour: an icon is a graphic, so WCAG 1.4.11 asks 3:1, not the 4.5:1 of text. `caution` on `caution-soft` holds 4.0:1 in light and 7.6:1 in dark; `critical` on `critical-soft` 5.2:1 and 8.6:1 (computed from the tokens). The words stay in the dark `on-…-soft` colour, because `caution` as text on its soft fill would fall under 4.5:1. The positive and info icons take the text colour.
- The action is a real button: `k-btn--sm` (32 px) on the web, 48 px on phones, with the focus ring.

## Do and don't

- Do lead with the words that name the situation: "Late", "Couldn't save the file."
- Do say how to fix it, and give at most one action that does it.
- Do place the alert next to what it is about.
- Don't use critical for money over budget: that is `negative` text in the row, not an alert.
- Don't stack more than two alerts: merge them or fix the cause.

## What you provide

- The tone, the lead, the text, and optionally the action label and what it does. The icon comes with the tone; swap it only for a closer icon in the same tone.

## Tokens

`caution`, `caution-soft`, `on-caution-soft`, `positive-soft`, `on-positive-soft`, `accent-soft`, `on-accent-soft`, `critical`, `critical-soft`, `on-critical-soft`, `radius-md`, `size-icon-md`.

## In code

`k-alert`, `k-alert--caution`, `k-alert--positive`, `k-alert--info`, `k-alert--critical`, `k-alert__body`, `k-alert__title`, `k-alert__action`.

New in Kanso. kanso-ui (since 0.56.0) and react-native-kanso-ui (since 0.21.0) build it as `InlineAlert`.
