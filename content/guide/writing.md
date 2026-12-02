# Writing

Kanso writes the way a calm, competent friend talks: short, concrete and kind. It is the same in every product and in both languages Kanso Labs writes in, English and Brazilian Portuguese. The components write their own strings, their labels, announcements and number formats, in the locale `I18nProvider` sets; everything else on a screen is the product's copy, and follows this page.

## Voice

- **Plain.** Use the words people use: "Ada owes you", not "Outstanding balance".
- **Concrete.** Say what happened and what comes next: "Item saved. Next: Second item at 15:00."
- **Calm.** No urgency words, no exclamation marks, no emoji. Late is late, not overdue or missed.
- **Kind.** Never blame: "Couldn't save the file. Check your connection and try again."

## Mechanics

- Sentence case for every title, label, button, menu item and tab.
- Address the person as "you", and the product by its name, never "we".
- Buttons are imperatives that name the outcome: "Save changes", "Add item", "Skip today". A dialog's buttons repeat its question's verb: "Delete item", not "OK".
- Lead with the state: "Late · 1 h 32 past due", "Done", "Upcoming".
- Use the middle dot (·) to join short facts on one line: "30 Nov · you paid €21.40".
- Numbers as digits, with units: `50 min`, `400 mg`, `€69.30`. Signs for money that moves: `+106.20`, `−11.95`.
- Dates in rows are short (`30 Nov`); dates in titles are long (`Tuesday, 1 December`).
- No ellipses in labels, no "please", no "simply".

## Patterns

| Moment | Write |
| --- | --- |
| Something needs the person | "3 things need you" |
| A confirmation | "Skip today's item?" with "It will show as skipped. You can still add it later." and the buttons "Cancel" and "Skip item" |
| A success | "Item saved" with "Undo", in a `Snackbar` |
| An empty list | "No items yet" with "Add the first item and it shows here.", in an `EmptyState` |
| An error in a field | "Enter an amount, like 12.50", as the field's `error` |
| An error after an action | "Couldn't save the file. Check your connection and try again." |

## Placeholder copy

This system's previews, stories and examples use copy that names the slot it fills, so nothing reads as though it came from one product: `Headline`, `Supporting line`, `Label`, `First item`, `Second item`, `Third item`. People are `Ada Lovelace` and `Grace Hopper`. Numbers that only show a typographic property are `01`, `02`, `03`. The patterns in this system describe Daily where Daily is the worked example, and say so.

## Portuguese

The Portuguese copy follows the same rules: sentence case, "você", imperatives ("Salvar alterações", "Adicionar item"), no exclamation marks. Keep the two languages in step: a string changes in both at once.
