# Tooltip

A tooltip is a small ink label that names an icon-only control when the person points at it or reaches it with the keyboard.

## When to use

- Use it on icon buttons, to show their name ("Notifications") and, on the web, a keyboard shortcut.
- Don't use it for anything the person needs to finish a task, for links or buttons, or for more than a short phrase: write it on the page, or use InlineAlert or Sheet.
- Don't add one to a control whose name is already written on it.

## Anatomy

1. Trigger: the icon button (`k-iconbtn`).
2. Container: `ink`, `radius-sm`, `shadow-2`, up to 240 px wide.
3. Text: 12 px, one line, sentence case, no full stop.

## Variants

One style, `k-tooltip`. It opens 4 px below the trigger, centred, or above it when the trigger sits at the bottom of the screen.

## States

- Hidden: the rest state.
- Shown: after 500 ms of hover, or at once on keyboard focus.
- Hidden again: when the pointer leaves, focus moves on, the control is pressed, or Escape is pressed.
- On phones there is no hover: a long press shows it, so the icon has to be clear without it.

## Accessibility

- `role="tooltip"`. When the tooltip is the control's name, point the button's `aria-labelledby` at it; when it adds a hint, use `aria-describedby`. Never both, or the name is read twice.
- WCAG 1.4.13, content on hover or focus. Dismissible: Escape hides it without moving the pointer or focus. Hoverable: the pointer can move onto it without it closing. Persistent: it stays until the pointer or focus leaves.
- It never holds essential information: touch users and many screen reader users never see it.
- Contrast: `on-ink` on `ink` is 16.7:1 in light and 15.9:1 in dark, and the ink bubble on paper is 16.7:1 and 15.9:1, so its edge is clear without the shadow.
- Motion: it fades in over `--k-motion-short`; under `prefers-reduced-motion` it appears at once.

## Do and don't

- Do name the action in one to three words: "Notifications", "Add something".
- Do show it on keyboard focus as well as on hover.
- Don't put links, buttons or images in it.
- Don't use it to explain a disabled control: a disabled button can't take focus. Say why next to it.
- Don't repeat a label that is already visible.

## What you provide

- The text, the control it names, and the side it opens on.

## Tokens

`ink`, `on-ink`, `shadow-2`, `radius-sm`, `space-xs`; motion from bundle.css: `--k-motion-short`, `--k-ease-standard`.

## In code

`k-tooltip` for the bubble. The anchor, the position and showing and hiding (`k-tip`, `is-open`, `is-dismissed`) are written in the preview until bundle.css has them.

Maps to Tooltip in kanso-ui and react-native-kanso-ui.
