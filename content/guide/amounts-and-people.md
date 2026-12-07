# Pattern: amounts and people

Amounts in Kanso read like a bank statement written by a friend: the number first and large, each person's share in a single bar, then the payments as rows with signed amounts. Here it is a project that a few people share.

## The project screen

1. **Title and people:** the project's name in `t-headline`, then the members' `Avatar`s and "You and Ada · 2 people".
2. **The total:** a label in plain words ("Balance"), the amount in `t-hero`, and the context in ink-muted ("Since the last payment, on 20 Nov").
3. **Shares:** a thick meter split into each person's share (ink for you, outline for the other person) with a marker at the target, and a legend with marks and mono figures. `Meter` draws one value today; the split meter comes with Kanso's look.
4. **Actions:** "Continue", the screen's one accent button, and "Attach file", tonal.
5. **Payments:** a `Card` of statement rows: the person's avatar in the `leading` slot, the payment as the title, the date and person in the `supporting` line ("30 Nov · you, 21.40"), and the effect on the balance in mono with its sign in the `trailing` slot ("+10.70").

## Signs and colours

- `+` for money coming to the person, in positive.
- `−` (U+2212) for money going out as planned, in ink. It is not a loss, only a movement.
- negative only for real losses or debts that need action, such as an overdue bill.
- critical never appears for money.

`Currency` writes the sign and the locale's format; its `sign` prop decides when the sign shows, and `tone="auto"` reads positive or negative off the value. Set it inside a `Text`. `Figure` sets the hero amount in the voice face and every other in mono, signs a `positive` or `negative` amount by Kanso's rule, and takes a label above and a caption below.

## Rules

- Do label every total in plain words: "Balance", "Total this month", "Left to spend".
- Do keep amounts right-aligned and in mono in every list and table.
- Do show the date and the person on every payment row.
- Don't show a bare number without saying what it totals.
- Don't use red and green as the only difference between money in and money out.

## Components

`Figure`, `Currency`, `Meter`, `Avatar`, `ListItem`, `Card`, `Button`.
