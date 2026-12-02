# Sheet

A sheet holds a short task over the page, such as logging something at the current time, without leaving it: it rises from the bottom on phones and opens from the side on wide windows.

## When to use

- Use it for a task with a few controls that the person finishes in one go: log an expense, a task, a dose or a focus session.
- Don't use it for one question: use Dialog. Don't use it for a list of commands: use Menu. Don't use it for a long form: give that its own page.

## Anatomy

1. Scrim (`k-scrim`) over the page.
2. Container (`k-sheet`): `surface`, `radius-3xl` on its top corners, `shadow-3`.
3. Handle (`k-sheet__handle`): shows that the sheet can be dragged.
4. Title (`k-sheet__title`), with a Close icon button beside it (`k-sheet__head`).
5. Content: here a kind switch (`k-seg k-seg--fill`) and a field (`k-field`).
6. Main action: full width, in ink (`k-btn k-btn--ink k-btn--block`).

## Variants

- Bottom sheet (`k-sheet`): phones and windows under 600 px. It spans the screen's width and takes only the height it needs.
- Side sheet (`k-sheet--side`): from 600 px, the same sheet opens from the right edge, full height and 360 px wide, with `radius-3xl` on its left corners and no handle.

## States

- Opening: slides in from its edge over `--k-motion-medium` with `--k-ease-enter`; under `prefers-reduced-motion` it fades in.
- Open: the page behind is inert.
- Dragging: the bottom sheet follows the finger and closes when let go past half its height.
- Closing: Close, Escape, a tap on the scrim, or a drag down.
- Inside, the selected kind shows as a surface pill with an `outline` border and bold text, so it never rests on colour.

## Accessibility

- `role="dialog"` with `aria-modal="true"` and `aria-labelledby` (the title).
- Focus moves to the first control when it opens, stays inside while it is open, and returns to the control that opened it (Log something) when it closes.
- Dragging is never the only way (WCAG 2.5.7): Close, Escape and the scrim close it too. The handle is decorative (`aria-hidden`); Close does its job for keyboards and screen readers.
- The kind switch is a group named "Kind" (`role="group"`), with `aria-pressed` on each segment.
- Targets are at least 48 px on phones.
- Contrast: `ink` on `surface` is 17.4:1 in light and 14.4:1 in dark; field labels in `ink-muted` 6.7:1 and 8.1:1; the field border and the handle in `outline` 3.5:1 and 5.1:1 on surface; `on-ink` on `ink` 16.7:1 and 15.9:1.

## Do and don't

- Do title it with the task and the moment: "Log at 14:32".
- Do keep one main action, full width, at the bottom: "Add to the day".
- Do fit the content on a phone screen without scrolling.
- Don't open a sheet from a sheet.
- Don't make a drag the only way to close it.

## What you provide

- The title, the content (kinds and fields), the main action label and what it does, the kind selected first, and the control that gets focus back.

## Tokens

`surface`, `ink`, `ink-muted`, `outline`, `on-ink`, `scrim`, `shadow-3`, `radius-3xl`, `space-xl`, `space-2xl`, `space-lg`, `font-voice`.

## In code

`k-scrim`, `k-sheet`, `k-sheet__handle`, `k-sheet__title`, with `k-seg k-seg--fill`, `k-field` and `k-btn k-btn--ink k-btn--block`. The title row (`k-sheet__head`) and the side sheet (`k-sheet--side`) are written in the preview until bundle.css has them.

Maps to Sheet in kanso-ui and react-native-kanso-ui.
