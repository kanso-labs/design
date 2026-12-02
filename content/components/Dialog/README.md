# Dialog

A dialog stops the person with one question that needs an answer before they go on, such as skipping a dose or deleting a receipt.

## When to use

- Use it to confirm an action with weight: a health record, money shared with someone, anything that can't be undone.
- Don't use it when Undo would do: act at once, then offer Undo in a Snackbar. Don't use it for a short task with fields: use Sheet. Don't use it for a message: use InlineAlert or Snackbar.

## Anatomy

1. Scrim (`k-scrim`) over the page.
2. Container (`k-dialog`): `surface`, `radius-3xl`, `shadow-3`, `space-2xl` padding, up to 400 px wide.
3. Title (`k-dialog__title`): the question, in the voice face.
4. Body (`k-dialog__body`): what will happen, and whether it can be undone.
5. Actions (`k-dialog__actions`): Cancel first, the confirming action last, at the end of the row.

## Variants

- Confirm: Cancel (`k-btn--text`) and the action in ink (`k-btn--ink`): "Skip dose".
- Destructive: Cancel and the action in `k-btn--critical`: "Delete receipt".

## States

- Opening: the scrim fades in and the dialog rises a little, over `--k-motion-medium` with `--k-ease-enter`; under `prefers-reduced-motion` both only fade.
- Open: the page behind is inert.
- Closing: Cancel, Escape or a tap on the scrim cancel; the confirming button acts, then closes.
- The buttons show hover and pressed as state layers and focus as the ring. The destructive button says what it does in words, so it never rests on its colour alone.

## Accessibility

- On the web, use `<dialog>` opened with `showModal()`, or `role="alertdialog"` with `aria-modal="true"`, `aria-labelledby` (the title) and `aria-describedby` (the body).
- Focus moves into the dialog when it opens, to Cancel. Tab and Shift+Tab stay inside it, Escape closes it, and focus returns to the control that opened it. A destructive dialog never opens with focus on the destructive button.
- Buttons are 48 px high on phones (`size-control-lg`) and at least 40 px on the web.
- Contrast: `ink` on `surface` is 17.4:1 in light and 14.4:1 in dark; the body in `ink-muted` 6.7:1 and 8.1:1; Cancel in `accent` 7.6:1 and 8.2:1; `on-ink` on `ink` 16.7:1 and 15.9:1; `on-critical` on `critical` 6.5:1 and 7.7:1.

## Do and don't

- Do write the title as the question, with its verb: "Skip today's dose?"
- Do name the outcome on the button: "Skip dose", "Delete receipt", never "OK" or "Yes".
- Do say who else it changes things for: "for you and Marina".
- Don't open a dialog from a dialog.
- Don't put more than two actions in it.

## What you provide

- The title, the body, the confirming label and its tone (ink or critical), the Cancel label when it is not "Cancel", what each button does, and the control that gets focus back.

## Tokens

`surface`, `ink`, `ink-muted`, `accent`, `on-ink`, `critical`, `on-critical`, `scrim`, `shadow-3`, `radius-3xl`, `space-2xl`, `space-lg`, `space-sm`, `font-voice`.

## In code

`k-scrim`, `k-dialog`, `k-dialog__title`, `k-dialog__body`, `k-dialog__actions`, with `k-btn--text`, `k-btn--ink` and `k-btn--critical`.

Maps to Dialog in kanso-ui and react-native-kanso-ui.
