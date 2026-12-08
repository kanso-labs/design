# SpotlightCard

The one thing that needs the person now, with the actions that resolve it. A screen holds one at most, at its top.

No Material Design page draws one; Kanso's SpotlightCard page is the spec. The card is the `spotlight` fill under `on-spotlight` text, with the 28px corner, 20px of padding and 16px between its rows. `spotlight` is not `accent`: the dark scheme's `accent` turns light to read on night `paper`, so the spotlight stays a deep fill in both schemes and `on-spotlight` holds on it.

Its rows, in the order a reader meets them:

- **The top row**: the eyebrow, 13/18 at weight 600 in `on-spotlight-muted`, which counts the queue, "1 of 3"; and the status, a caution `Tag` that says in words how late the item is, its icon extra.
- **The main row**: a 56px disc in the button's fill holding the item's icon at 28px, then the title, a heading in the voice face at 32/38, and the meta line at 15/20 in `on-spotlight-muted`. The title shares the row with the disc while its widest word fits beside it whole, wrapping between words. Once a word does not fit, as one long word does on a phone or at a large text size, the title takes the whole row at its size and the disc moves below it, rather than the word breaking beside the disc. A word wider than the whole row is hyphenated in the page's language. The meta line wraps inside a long word rather than move the disc.
- **The actions**: the main one across the card, a 56px pill in `spotlight-button`, and up to two more two-up below it at 48px — the tonal one in `spotlight-tonal`, the outlined one with a 1px `spotlight-line` edge. One of the two alone takes the whole row, since a half-width button beside an empty cell reads as an action missing.

The actions are the library's `Button`, drawn in the card's colours, so they press as every Button does: hover, keyboard focus and a press lay the label colour over the button at 8%, 10% and 12%, and the round corner tightens when pressed. The focus ring is 2px, 2px outside, in `on-spotlight`, since it is drawn on the spotlight fill rather than on `paper`. Under forced colours the card and every action draw a 1px border in the mode's text colour.

A `Badge` on the card inverts: its mark is `on-spotlight` with the count in `spotlight`, ringed in the card's fill. A Card, a Toolbar, a selected row or an overlay inside the card sets the `ink` mark back on its own fill.

## When to use

- For the single item a screen puts first — the next thing due, the one that needs a decision — with the actions that settle it.
- Not for a list of items: the rest of the queue goes in a `List` below it.
- Not for a message about the app itself: use `Snackbar`, `InlineAlert` or `Banner`.

## What you provide

- `title` (required): the item, as a heading that labels the card, so a screen reader announces it before the buttons.
- `children`: the actions, as `SpotlightCard.Action`: the main one, and up to two more.
- `eyebrow`: the line above the title that counts the queue, "1 of 3".
- `meta`: the line under the title, what the item is and when it was due.
- `icon`: the item's icon, in the disc before the title. Hidden from assistive technology.
- `status`: how late the item is, in words, such as "Late". Left out when the item is on time. `statusIcon` draws an icon before it, which the words already say.

## Props

- `headingLevel`: `2 | 3 | 4 | 5 | 6`, default `2` — the level of the title's heading, which is what a reader navigating by headings finds the card by.
- `itemKey`: the item the card holds now. When it changes, the eyebrow, the status, the title and the meta line fade in as the next item's over 300ms, while the card and its actions stay mounted, so the action just pressed keeps keyboard focus. Under reduced motion the text is swapped at once.
- `render`: another element to render in place of the `<section>`.
- `className`, `style` and `ref` land on the section.

## Parts

### `SpotlightCard.Action`

- `children`: the label, which names the button. The main action's label names the outcome.
- `variant`: `'filled' | 'tonal' | 'outlined'`, default `'filled'` — `filled` is the main action, across the card; `tonal` and `outlined` are the two others, side by side below it.
- `icon`: an icon before the label, hidden from assistive technology.
- Takes Button's props otherwise, less `isDisabled` and `isPending`: Kanso's page draws no disabled action, so one that does not apply is left out.

## Example

```jsx
const { SpotlightCard } = window.KansoLabsKansoUi

<SpotlightCard
  eyebrow="1 of 3"
  itemKey={item.id}
  meta="Supporting line"
  status="Late"
  title="Headline"
>
  <SpotlightCard.Action>Mark as done</SpotlightCard.Action>
  <SpotlightCard.Action variant="tonal">Remind me later</SpotlightCard.Action>
  <SpotlightCard.Action variant="outlined">Skip</SpotlightCard.Action>
</SpotlightCard>
```

Spec: Kanso's SpotlightCard page; no Material Design counterpart.
