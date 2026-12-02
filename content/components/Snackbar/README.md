# Snackbar

A snackbar is a brief message near the bottom of the screen that confirms what the person just did and, at most, offers one way to undo it.

## When to use

- Use it to confirm a finished action, above all when the result is out of view, and to offer Undo: "Weekly review marked as done".
- Don't use it for an error that needs a decision: use Dialog, or an InlineAlert next to the cause. Don't use it for anything the person must find again later: put it on the page.

## Anatomy

1. Container: `ink`, `radius-md`, `shadow-2`; 48 px high, up to 560 px wide. It floats over the content.
2. Message: one line, in the past tense.
3. Action, optional: a text button in `accent-on-ink`, such as "Undo".
4. Close, optional: an icon button (`close`).

## Variants

- Message only: `k-snackbar` with `k-snackbar__text`.
- With an action: `k-btn k-btn--text` inside.
- With close: `k-iconbtn` inside, when there is no action or the message stays longer.

## States

- Entering: rises into place over `--k-motion-medium` with `--k-ease-enter`; under `prefers-reduced-motion` it only fades in.
- Showing: at least 6 s; with an action, at least 10 s. The timer pauses while the pointer is over it or focus is inside it.
- Leaving: with `--k-ease-exit`, when the time is up, the action is used or it is closed. A new snackbar replaces the one showing.
- Its buttons show hover and pressed as state layers, and focus as a ring in `accent-on-ink`.

## Accessibility

- Write the message into a live region that is already on the page (`role="status"`), so screen readers announce it without moving focus.
- Never move focus to the snackbar. Undo must also be reachable without it: in the item's menu, or with Ctrl+Z (⌘Z).
- While a screen reader is running, a snackbar with an action stays until it is closed. Escape closes it when focus is inside.
- Contrast: `on-ink` on `ink` is 16.7:1 in light and 15.9:1 in dark; the `accent-on-ink` action 8.4:1 and 6.5:1. The focus ring on ink is `accent-on-ink` too: the usual `accent` ring falls to 2.3:1 and 1.8:1 there (computed from the tokens).
- Its buttons are 36 px, above the 32 px web minimum; on phones give them a 48 px hit area, the full height of the bar.

## Do and don't

- Do say what happened, in the past tense: "Weekly review marked as done".
- Do offer Undo for any change that can be reversed.
- Don't add a second action or a second line.
- Don't stack snackbars.
- Don't cover the navigation bar or the FAB: sit above them.
- Don't use it for an error that needs a decision.

## What you provide

- The message, an optional action label and what it does, whether it can be closed, and how long it stays.

## Tokens

`ink`, `on-ink`, `accent-on-ink`, `shadow-2`, `radius-md`, `space-md`; motion from bundle.css: `--k-motion-medium`, `--k-ease-enter`, `--k-ease-exit`.

## In code

`k-snackbar`, `k-snackbar__text`, with `k-btn k-btn--text` and `k-iconbtn` inside. The `accent-on-ink` focus ring is written in the preview until bundle.css has it.

Maps to Snackbar in kanso-ui and react-native-kanso-ui.
