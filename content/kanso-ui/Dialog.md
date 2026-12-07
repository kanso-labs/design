# Dialog

A modal dialog centred over the page that fills the window below the medium breakpoint.

It follows Kanso's Dialog page, Kanso's question: the `kanso-surface` fill with Kanso's 28px corner and `shadow-3`, between 280 and 400px wide, with 16px of room around it over the scrim. It pads 24 all round and leaves 16 between the title, the body and the actions. The title is in the voice face at 26/32 and weight 300, and the body in `ink-muted` at 15/22. It rises 16px as it fades in over 300ms, and under reduced motion only fades. Below 600px a dialog of the default role fills the window, as Material Design's full-screen dialog does, in Kanso's colours, with its title at 22/28 and `divider` hairlines. An alert dialog (`role="alertdialog"`) stays the centred dialog at every width.

Focus moves into the dialog as it opens: an alert dialog focuses Cancel, never a `critical` button; a dialog focuses the first control in its body, then in its footer. A call site's own `autoFocus` still wins. A body whose content fits draws its first and last lines 16px from the title and from the actions; one that scrolls is clipped 16px from them.

## When to use

- To ask for a decision or a short task that has to be finished before the page carries on.
- `role="alertdialog"` for a question that must be answered from one of its actions.
- For a panel that slides in from the edge and suits longer or secondary content, use `Sheet`. For something anchored to its trigger that leaves the page usable, use `Popover`.

## What you provide

- A `Button` or `IconButton` placed directly inside `Dialog`, which opens it.
- A `Dialog.Content` holding the dialog's parts. A `Dialog.Title` is what names the dialog for assistive technology.
- Buttons given `slot="close"` anywhere inside the content close it.
- A dialog nothing on the page opens leaves `Dialog` out and passes `isOpen` and `onOpenChange` to `Dialog.Content` directly.

## Props

`Dialog` extends React Aria's `DialogTrigger`:

- `isOpen` with `onOpenChange` to control the open state, or `defaultOpen` to let it keep its own.

`Dialog.Content` extends React Aria's `Dialog`, plus the overlay's settings:

- `isDismissable`: `boolean` — whether a press on the scrim closes it. Default `true`, the reverse of React Aria's own.
- `isKeyboardDismissDisabled`: `boolean` — stops Escape closing it. An alert dialog usually turns off both.
- `role`: `'dialog' | 'alertdialog'` — `alertdialog` is announced straight away and keeps the basic presentation at every width.
- `isOpen`, `defaultOpen`, `onOpenChange` — for a dialog used without a trigger.
- `container`: `Element` — where to portal the dialog; defaults to the surrounding theme scope, or the end of `<body>`.
- `className`, `style` and `ref` land on the dialog's container.

The scrim draws at `z-index: 900`, under a `Snackbar` and React Aria's popovers and menus.

## Parts

- `Dialog.Content` — the dialog and the scrim behind it, portalled out of the page.
- `Dialog.Header` — the row holding the title and, optionally, a close `IconButton`.
- `Dialog.Title` — the headline, in the voice face at 26/32 (22/28 when full screen); names the dialog.
- `Dialog.Body` — the supporting content, at 15/22 in `ink-muted`. The only part that scrolls, so the header and actions stay put.
- `Dialog.Footer` — the actions, aligned to the trailing edge and wrapping onto another row when they do not fit. Use the library's buttons: Cancel first as a `text` button, and the action last as the `filled` button, or `critical` for a destructive one, its label saying what it does.

## Example

```jsx
const { Dialog, Button, IconButton, Text } = window.KansoLabsKansoUi
// CloseIcon: an SVG of your own, sized 24 and filled with currentColor.

<Dialog>
  <Button variant="outlined">Open dialog</Button>
  <Dialog.Content>
    <Dialog.Header>
      <Dialog.Title>Headline</Dialog.Title>
      <IconButton aria-label="Close" slot="close"><CloseIcon /></IconButton>
    </Dialog.Header>
    <Dialog.Body>
      <Text tone="muted" variant="bodyMedium">Supporting text explains what the dialog is asking.</Text>
    </Dialog.Body>
    <Dialog.Footer>
      <Button slot="close" variant="text">Cancel</Button>
      <Button slot="close" variant="filled">Save</Button>
    </Dialog.Footer>
  </Dialog.Content>
</Dialog>
```

Spec: Kanso's Dialog page, on Material Design's dialogs, https://m3.material.io/components/dialogs/specs
