# InlineAlert

A short message beside what it is about, saying that something is late, done,
worth knowing or broken: an icon naming the tone, a bold lead, the detail, and
at most one action that fixes it.

It is Kanso's inline alert: a soft tonal fill with 12px corners, padded 12px
with 16px at the end, its parts 10px apart. The text is 14 on 20 under the
tone's `on-…-soft` colour, with a 20px icon and the lead in bold before the
detail; the component writes the space between the two. Each tone has an icon
of its own shape and the lead says the tone in words, so no tone rests on
colour alone. Under forced colours the fill is dropped for a 1px `CanvasText`
border.

## When to use

- A problem or a note tied to one part of a screen, such as a field group, a
  row or a card, that stays until it is fixed or no longer true.
- A result that should stay in view, such as "Saved" once a form is fixed.
- For a brief confirmation that goes away by itself, use `Snackbar`. For a
  problem with one field's value, use that field's `error`. For a decision
  that blocks the page, use `Dialog`.

## What you provide

- `title`: the lead, in bold — the situation in a word or a short sentence,
  such as "Late" or "Couldn't save the file."
- `children`: the detail after it: what happened and how to fix it.
- An alert ends by going away or by turning positive. Turning positive keeps a
  keyboard reader's place: when the action goes while it holds focus, the alert
  takes focus itself. A call site removing an alert whose action had focus
  moves focus somewhere sensible, such as the control the alert was about.

## Props

- `tone`: `'caution' | 'positive' | 'info' | 'critical'` (`InlineAlertTone`,
  default `'info'`).
  - `caution` on `caution-soft`, with the warning icon in `caution`.
  - `positive` on `positive-soft`, with the check icon in the text colour.
  - `info` on `accent-soft`, with the info icon in the text colour.
  - `critical` on `critical-soft`, with the error icon in `critical`, for
    something that failed.
- `action`: `{ label, onPress?, href? }` (`InlineAlertAction`) — the one action
  that fixes what the alert says, drawn at the end of the line as the ink
  `Button` at `size="xs"`, 32px, and as a link where it has an `href`.
- `icon`: an icon in place of the tone's, for a closer one in the same tone.
  It is drawn `1em` square in `currentColor`, in the tone's 20px box and
  colour, and hidden from assistive technology as the tone's is.
- `live`: set it on an alert added after the page loaded, so assistive
  technology hears it. It takes `role="status"`, or `role="alert"` when `tone`
  is `critical`, and is announced as a whole. An alert present on load takes no
  role.
- `render`: another element to render in place of the `<div>`. `className` and
  `style` land on the alert.

## Example

```jsx
const { InlineAlert } = window.KansoLabsKansoUi

<InlineAlert
  action={{ label: 'Try again', onPress: retry }}
  title="Couldn't save the file."
  tone="critical"
>
  Check the connection and try again.
</InlineAlert>
```

Spec: Kanso's inline alert. Material Design has none; Kanso's page takes the in-line alert pattern of an icon, a bold lead and plain text, so a reader who stops at the lead still knows what happened.
