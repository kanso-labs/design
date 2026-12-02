# Pattern: money and groups

Money in Kanso reads like a bank statement written by a friend: the balance first and large, who paid what in a single bar, then the receipts as rows with signed amounts. In Daily it is a group of people who share expenses.

## The group screen

1. **Title and people:** the group's name in `t-headline`, then the members' `Avatar`s and "You and Ada · split equally".
2. **The balance:** a label in plain words ("Ada owes you"), the amount in `t-hero`, and the context in ink-muted ("Since she paid you €25.00 on 20 Nov").
3. **Who paid:** a thick meter split into each person's share (ink for you, outline for the other person) with a marker at the fair share, and a legend with marks and mono figures. `Meter` draws one value today; the split meter comes with Kanso's look.
4. **Actions:** "Settle up", the screen's one accent button, and "Add receipt", tonal.
5. **Receipts:** a `Card` of statement rows: the payer's avatar in the `leading` slot, the receipt as the title, the date and payer in the `supporting` line ("30 Nov · you paid €21.40"), and the effect on the balance in mono with its sign in the `trailing` slot ("+10.70").

## Signs and colours

- `+` for money coming to the person, in positive.
- `−` (U+2212) for the person's share of what someone else paid, in ink. It is not a loss, only a share.
- negative only for real losses or debts that need action, such as an overdue bill.
- critical never appears for money.

`Currency` writes the sign and the locale's format; its `sign` prop decides when the sign shows, and `tone="auto"` reads positive or negative off the value. Set it inside a `Text`. Figure, which will set the hero amount in the voice face and every other in mono, is coming.

## Rules

- Do say the balance as a sentence: "Ada owes you", "You owe Ada", "You're even".
- Do keep amounts right-aligned and in mono in every list and table.
- Do show the date and who paid on every receipt row.
- Don't show a bare balance without saying who owes whom.
- Don't use red and green as the only difference between owing and being owed.

## Components

Figure (coming; `Currency` today), `Meter`, `Avatar`, `ListItem`, `Card`, `Button`.
