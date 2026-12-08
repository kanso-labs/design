# Snackbar

A brief message at the bottom of the window, with an optional action and close button, shown from a queue you can reach from anywhere.

It follows Kanso's Snackbar page: a strip on `ink` with a 12px corner and `shadow-2`, at least 48px tall and at most 560px wide, as wide as the window less its 8px margins below 600px. The message is in `on-ink` at 14/20, padded 6px top, bottom and at the end and 16px at the start, with 12px between its parts. Its action is the library's `text` Button in `accent-on-ink` and its close button the library's IconButton in `on-ink`, both 36px tall with a 48px press area, 12px apart, which lets Close's 36px reach a 48 by 48 press area without meeting the action's, and every focus ring on the strip is `accent-on-ink`. It rises 16px as it fades in over 300ms, and under reduced motion only fades.

It shows one message at a time: a new one replaces the one on screen, closing it, and nothing waits behind it. The words are announced politely, by a visually hidden `role="status"` region the snackbar renders where it is mounted, before any message arrives, so a confirmation never interrupts a screen reader. Escape closes the strip while focus is inside it.

## When to use

- To confirm something the app just did, or offer a quick way to undo or retry it, without interrupting.
- For a label repeating what a control means, on hover or focus, use `Tooltip`.

## What you provide

- A `Snackbar.Queue`, made once where the whole app can reach it.
- One `<Snackbar queue={…} />`, mounted once near the root. It is portalled to the end of `<body>` and renders nothing while the queue is empty.
- Messages, through `queue.add(message, options)` from anywhere.

## Props

Extends React Aria's toast region.

- `queue`: `Snackbar.Queue`, required — the queue the region shows messages from.
- `closeLabel`: `string` — the close button's accessible name. Left out, React Aria names it in the reader's locale ("Close" in English).
- `aria-label`: `string` — the region's name. Left out, React Aria names it with a count of its messages, in the reader's locale. Pass a translated name only to replace that.

`className` and `style` land on the region. The region always lands at the end of `<body>`, so an app that scopes its theme to a subtree puts the theme on `:root` for the snackbar to be drawn in it. While a full-screen `Dialog` or a `Sheet` with a footer is open, the region rises above their actions.

## Parts

### `Snackbar.Queue`

- `add(message, options)` — shows a message in place of the one on screen and returns its key. Options:
  - `action`: `{ label, onPress }` — one action after the message. Pressing it runs `onPress` and closes the snackbar.
  - `tone`: `'failure'` — leads the message with a warning glyph in `on-ink`, 12px from the words, so a failure differs from a confirmation by its shape. Left out, the message is a confirmation. The glyph is not announced, so the words must say what failed.
  - `showCloseButton`: `boolean`, default `false` — a close button at the end.
  - `timeout`: milliseconds. Six seconds for a message alone; a message with an action stays until it is taken or closed. Kanso's least is six seconds for a message alone and ten with an action, so a shorter `timeout` is lengthened to that, warning once in development. `0` keeps any message up until something closes it; give it an action or a close button. Timers pause while the region is hovered or focused.
  - `onClose`: runs however the snackbar closes, including being replaced.
- `close(key)` closes one message; `clear()` closes the one on screen. A snackbar fades out as it leaves.

## Example

```jsx
const { Snackbar } = window.KansoLabsKansoUi
const messages = new Snackbar.Queue()

<Snackbar queue={messages} />

messages.add('First item saved', {
  action: { label: 'Undo', onPress: undo },
})
```

Spec: Kanso's Snackbar page, on Material Design's snackbar, https://m3.material.io/components/snackbar/specs
