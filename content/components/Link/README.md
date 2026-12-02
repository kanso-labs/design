# Link

Underlined text that takes people to another place, used inside sentences and for quiet references in supporting text.

## When to use

Use a link when the press goes somewhere: a receipt, a group, a settings page, an article. It reads as part of a sentence: "See the 5 receipts behind it."

Use Button for anything that changes data ("Settle up", "Delete receipt"), NavigationBar or NavigationPane to move between the main destinations, and Breadcrumbs for the way back up.

## Anatomy

1. Text: the words that say where it goes.
2. Underline: 1px, 3px below the text.
3. Focus ring, for the keyboard.

## Variants

- `k-link`: `accent` text, underlined.
- `k-link k-link--quiet`: the colour of the text around it, `ink` or `ink-muted`, still underlined. Use it in supporting lines and captions, where accent would compete with the screen's one highlighted action.

## States

- Rest: a 1px underline.
- Hover: the underline thickens to 2px; the colour stays.
- Focus: the 2px `focus-ring`, 2px outside, with softened corners.
- Visited: no change. `k-link` keeps one colour in every state, so a visited link never turns purple: in an app, links lead to places people come back to, not pages to tick off.
- The underline is there in every state, so colour is never the only cue that text is a link.

## Accessibility

- An `<a href>` whose words are its name. They make sense out of the sentence: "See the 5 receipts", never "here" or "more".
- Tab reaches it; Enter follows it.
- Contrast, light / dark: `accent` on `paper` 7.3 / 9.0:1 and on `surface` 7.6 / 8.2:1; a quiet link in `ink-muted` on `paper` 6.4 / 8.9:1; the focus ring on `paper` 7.3 / 9.0:1.
- On an ink ground, such as a tooltip, the link takes `accent-on-ink`: 8.4 / 6.5:1.
- Targets: a link inside a sentence is exempt. A link on its own line gets the height of a row or a control, or becomes a text Button on an `<a href>`.
- Motion: none.

## Do and don't

- Do say where it goes: "See the 5 receipts", "Change the split".
- Do keep the underline, in every colour.
- Don't use a link to run an action.
- Don't drop the underline to calm a busy line; use the quiet link.
- Don't put two links side by side without words between them.

## What you provide

- The words.
- The destination, `href`.
- Quiet or not.

## Tokens

`accent`, `accent-on-ink`, `ink`, `ink-muted`, `focus-ring`.

## In code

`k-link`, `k-link--quiet`.

Maps to Link in kanso-ui and react-native-kanso-ui.
