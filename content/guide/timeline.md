# Pattern: timeline

The timeline is everything a person did and will do today, in one list ordered by time, with a line for now. Every kind of thing shares it, and their status marks tell them apart: tasks, events, sessions and payments, say.

## On phones

- Under the spotlight and the summary, a `Timeline` lists the day as two-line rows: the time in mono in a column of its own, the status mark, the title, and a `supporting` line with the kind and the state in words ("First item · next").
- The now mark sits between the rows, the time in an accent pill with an accent dot and line.
- What already happened and is done folds into "Earlier" above the now mark, collapsed to one row that counts it ("Earlier · 5 done"), so the screen stays about the rest of the day. A past row that is late, missed or still under way stays in view.
- On a narrow screen or at a large text size the time moves above its title, so the title keeps room for its words.

## On the web

- The timeline is a compact `Table` with Time, Item, Detail and Status. The item cell leads with the status mark.
- The now line sits between the last past row and the first future one, with the time: "Now · 14:32". A `Separator` with a `label` draws it: the label in an accent pill and a 2px accent rule.
- A segmented control above the table filters by kind: All, then one segment per kind. `SegmentedButton` is the control, in SegmentedControl's look.

## Status

| Row | Mark | Status |
| --- | --- | --- |
| First item, 08:04 | circle, done | Done |
| Second item, 09:10 | pill, done | Done · 50 min |
| Third item, 12:47 | diamond, done | Paid · 46.90 |
| Fourth item, 13:00 | circle, late | Late, with a caution badge |
| Fifth item, 15:00 | square, next | Upcoming |

## Rules

- Do keep the time first and in mono, so the list scans as a timeline.
- Do show late items in place, at their time, with the caution mark and a badge, and also in the spotlight.
- Don't sort the timeline by kind or by status: time is the order.
- Don't animate the now line; it moves when the list is refreshed.

## Components

`Timeline`, `ListItem`, `Table`, `StatusMark`, `Badge`, `Separator` (with its now line), `SegmentedButton` (in SegmentedControl's look).
