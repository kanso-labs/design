# Calendar

A calendar shows a month of days to pick one from, and can mark the few kinds of day worth seeing at a glance, each named in a legend under it.

## When to use

- Use it to pick a single date with the month always in view, such as in a side pane or a planning view.
- Use its marked days for a few kinds of day worth seeing across a month: what was due, what has a session. Two or three kinds, each named.
- Don't use it for a date in a form: use a date field with the calendar behind a button. For a start and an end, use a range calendar.

## Anatomy

1. Head (`k-cal__head`): the month and year (`k-cal__title`) and the previous and next month buttons.
2. Weekday row: the days' short names, in `ink-muted`.
3. Days (`k-cal__day`): 48 px cells around a 40 px circle. Six weeks of rows are always held, so the height stays as the month changes.
4. Marks (`k-cal__marks`): up to two per day, 4 px above the foot of the circle and inside it, side by side 2 px apart. Dashes (`k-cal__mark--dashes`) are a 14 × 3 px run; a dot (`k-cal__mark--dot`) is 4 px.
5. Legend (`k-cal__legend`): under the months, each kind's mark then its label, in 13/18 `ink-muted`.

## Variants

- Plain: a month to pick from.
- Marked: `markerKinds` names each kind with a label, a shape and a tone; `markers` puts a kind on a date; the legend lists every kind.

Shape tells the kinds apart, and tone only adds to it: two kinds never share a shape. The shapes are dashes and a dot; the tones are neutral, in `ink-muted`, and caution, in `caution`.

## States

| Day | Drawn | Its marks |
| --- | --- | --- |
| Rest | The number in `ink` | In their tone |
| Today | A 1 px `ink` outline round the circle | In their tone |
| Selected | Filled `ink`, the number in `on-ink` | In `on-ink`, the day's own colour |
| Disabled | The day faded to 38% | Faded with the number |
| Unavailable | The number struck through, at full contrast | In their tone |
| From the next or last month | Faded, and cannot be picked | None |

A selected today takes the fill, not the outline. Forced colours: the selection is `Highlight` under `HighlightText`, today's outline and the marks `CanvasText`, and a selected day's marks `HighlightText`.

## Accessibility

- The calendar is a grid of buttons under a name of its own; the visible month joins that name.
- The marks are hidden from assistive technology. A marked day's name says its kinds after the date, joined as the reader's language joins a list: "Thursday, January 8, 2030, Was due, Session". So the legend is for the eye, and every word in it is heard on the days.
- Every day has a 48 px target. The arrow keys move a day or a week, Page Up and Page Down a month, and with Shift a year.
- Contrast: the numbers 4.5:1 on the calendar's ground; the marks 3:1 against it, `caution` 4.6:1 in light and 11.0:1 in dark, `ink-muted` 6.4:1 and 8.9:1; on a selected day, `on-ink` on `ink`.

## Do and don't

- Do give each kind a short label in the product's words, and show the legend.
- Do keep to two or three kinds, each with its own shape.
- Do use the caution tone only for a kind that needs attention.
- Don't tell two kinds apart by tone alone.
- Don't use marks for something a person must act on: say it in words beside the calendar.

## What you provide

- A name for the calendar.
- The selected date, if there is one, and any bounds or unavailable days.
- For marked days: each kind's label, shape and tone, and the dates each kind falls on.

## Tokens

`surface`, `ink`, `on-ink`, `ink-muted`, `caution`, `radius-lg`, `space-xs`, `space-sm`, `space-md`, `space-lg`, `state-hover`, `font-plain`.

## In code

`k-cal`, `k-cal__head`, `k-cal__title`, `k-cal__grid`, `k-cal__day`, `is-today`, `is-outside`, `is-unavailable`, `k-cal__marks`, `k-cal__mark`, `k-cal__mark--dashes`, `k-cal__mark--dot`, `k-cal__legend`.

New in Kanso's pages, on Material Design's docked date picker. kanso-ui builds it as `Calendar` since 0.21.0, with marked days and their legend since 0.62.0; react-native-kanso-ui builds `Calendar` with marked days and their legend since 0.25.0.
