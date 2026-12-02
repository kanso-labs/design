# Pattern: logging

Logging adds something to the day, whatever its kind. It always happens "now", in one short form that changes with the kind. In Daily it logs an expense, a task, a dose or a focus session.

## Where it starts

- Phones: a `Fab` labelled "Log" above the navigation bar opens a `Sheet` from the bottom edge.
- Web: an ink "Log" `Button` in the `AppBar`, or a form card in the side column.
- Shortcuts: the spotlight logs its own item; an "Add receipt" opens the same form with the group filled in.

## The form

1. **Title:** "Log at 14:32", the time it will be logged at, editable with a `TimeField`.
2. **Kind:** a full-width segmented control with one segment per kind. The fields below change with it. `SegmentedButton` is the control today.
3. **Fields:** a label above each, the fewest that make sense: `TextField` for what, `NumberField` or `TextField` for an amount (in mono), `Select` for a list or a group.
4. **Action:** one ink button that names the outcome: "Add to the day".

## Rules

- Do keep the person on the same screen: the sheet closes and the new row appears in the day, with a `Snackbar` and "Undo".
- Do remember the last kind and the last group used.
- Do validate on submit, next to the field, with an example of what fits: "Enter an amount, like 12.50".
- Don't ask for anything the product can fill in itself (the time, the payer).
- Don't use the accent for the form's button when the spotlight is on the same screen: the accent belongs to the now.

## Components

`Fab`, `Sheet`, `SegmentedButton` (SegmentedControl's look coming), `TextField`, `NumberField`, `TimeField`, `Select`, `Button`, `Snackbar`.
