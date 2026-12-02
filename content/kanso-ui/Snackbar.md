# Snackbar

A brief message at the bottom of the window, with an optional action and close button, shown from a queue you can reach from anywhere.

It follows Material Design's snackbar page: an inverse surface strip at a 4dp corner and elevation 3, body medium text in inverse on surface, the action in inverse primary, 8dp from the window's edges, and between 320 and 576dp wide above the 600dp breakpoint (full width below it). It shows one message at a time: a new one replaces the one on screen, and nothing waits behind it.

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

`className` and `style` land on the region. While a full-screen `Dialog` or a `Sheet` with a footer is open, the region rises above their actions.

## Parts

### `Snackbar.Queue`

- `add(message, options)` — shows a message in place of the one on screen and returns its key. Options:
  - `action`: `{ label, onPress }` — one action after the message. Pressing it runs `onPress` and closes the snackbar.
  - `tone`: `'failure'` — leads the message with a warning glyph in the inverse error, so a failure does not look like a confirmation. Left out, the message is a confirmation. The glyph is not announced, so the words must say what failed.
  - `showCloseButton`: `boolean`, default `false` — a close button at the end.
  - `timeout`: milliseconds, held to at least four seconds so a message can be read. Five seconds for a message alone; a message with an action stays until it is taken or closed. `0` keeps any message up until something closes it. Timers pause while the region is hovered or focused.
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

Spec: https://m3.material.io/components/snackbar/specs
