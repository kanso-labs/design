# Sheet

A modal panel that arrives from the edge of the screen: a side sheet on a wide window, a bottom sheet on a narrow one.

It pairs the Material Design side sheets and bottom sheets pages by window size. Above the medium breakpoint it is a 400px side sheet pinned to the inline end, full height, with its leading corners rounded. Below it, the same panel is a full-width bottom sheet, only as tall as its content (up to 72px short of the window), rounded along the top. Everything inside — the 24dp side padding, the header, the actions area — is drawn the same in both.

## When to use

- For supplementary content or a secondary task that sits beside the page rather than interrupting it, such as filters or details.
- For a short, focused decision that has to be answered before carrying on, use `Dialog`. For a small panel anchored to its trigger that leaves the page usable, use `Popover`.

## What you provide

- A `Button` or `IconButton` placed directly inside `Sheet`, which opens it.
- A `Sheet.Content` holding the parts. A `Sheet.Title` is what names the sheet for assistive technology.
- Buttons given `slot="close"` anywhere inside the content close it, as do Escape and a press on the scrim.
- A sheet nothing on the page opens leaves `Sheet` out and passes `isOpen` and `onOpenChange` to `Sheet.Content` directly.

## Props

`Sheet` extends React Aria's `DialogTrigger`:

- `isOpen` with `onOpenChange` to control the open state, or `defaultOpen` to let it keep its own.

`Sheet.Content` extends React Aria's `Dialog`, plus the overlay's settings:

- `isDismissable`: `boolean` — whether a press on the scrim, or a swipe toward the edge the panel rests on (down on a bottom sheet, outward on a side sheet), closes it. Default `true`, the reverse of React Aria's own for the scrim, since a sheet that ignores a tap outside reads as stuck.
- `isKeyboardDismissDisabled`: `boolean` — stops Escape closing it.
- `snapPoints`: `Array<number | string>` — the heights a bottom sheet rests at, each in pixels or a percentage of the panel. It opens at the first, a swipe moves it between them, and a press on `Sheet.Handle` moves it to the next, from the last back to the first. End on `'100%'` for a sheet that can show all of itself: its body scrolls only then. A side sheet ignores them.
- `isOpen`, `defaultOpen`, `onOpenChange` — for a sheet used without a trigger.
- `container`: `Element` — where to portal the panel; defaults to the surrounding theme scope, or the end of `<body>`.
- `className`, `style` and `ref` land on the panel.

The scrim draws at `z-index: 900`, under a `Snackbar` and React Aria's popovers and menus.

## Parts

- `Sheet.Content` — the panel and the scrim behind it, portalled out of the page.
- `Sheet.Handle` — the bottom sheet's drag handle, placed first inside the content. On a sheet with `snapPoints` it is a button with a 48px target, named "Drag handle" in the reader's locale, that moves the sheet to its next height, with `aria-expanded` saying whether it rests at the last. Without them it is decoration, hidden from assistive technology, since a swipe anywhere on the panel moves it. It draws nothing on a side sheet.
- `Sheet.Header` — the row holding the title and, optionally, a close `IconButton`, over a divider.
- `Sheet.Title` — the headline, in title large; names the sheet.
- `Sheet.Body` — the content. The only part that scrolls, so the header and footer keep their place.
- `Sheet.Footer` — the actions, from the leading edge, over a divider; they wrap onto further rows when they do not fit.

## Example

```jsx
const { Sheet, Button, IconButton, Text } = window.KansoLabsKansoUi
// CloseIcon: an SVG of your own, sized 24.

<Sheet>
  <Button variant="outlined">Open</Button>
  <Sheet.Content>
    <Sheet.Handle />
    <Sheet.Header>
      <Sheet.Title>Headline</Sheet.Title>
      <IconButton aria-label="Close" slot="close"><CloseIcon /></IconButton>
    </Sheet.Header>
    <Sheet.Body>
      <Text tone="muted" variant="bodyMedium">Supporting line describing what the sheet is for.</Text>
    </Sheet.Body>
    <Sheet.Footer>
      <Button>Confirm</Button>
      <Button slot="close" variant="outlined">Cancel</Button>
    </Sheet.Footer>
  </Sheet.Content>
</Sheet>
```

Spec: https://m3.material.io/components/side-sheets/specs and https://m3.material.io/components/bottom-sheets/specs
