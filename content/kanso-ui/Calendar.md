# Calendar

A month grid for picking one date, with the selected date in a filled circle and today drawn with an outline.

It follows the docked calendar of the Material Design date pickers spec: at most 360dp wide on the high surface container, 48dp date cells holding a 40dp circle, body-large type, and primary for the selection and for today's outline. It always reserves six weeks of rows, so its height holds steady as the month changes, and it narrows to fit a smaller container.

## When to use

- To pick a single date with the month grid always on screen, such as in a side panel or a scheduling view.
- For a start and an end date, use `RangeCalendar`.
- For a date inside a form, use `DatePicker` (a field with this calendar behind a button) or `DateField` (typed only).

## What you provide

- An accessible name through `aria-label` or `aria-labelledby`. The visible month is added to that name for you.
- Dates as `@internationalized/date` values, which the package re-exports: `parseDate('2030-01-15')` or `new CalendarDate(2030, 1, 15)`.

## Props

Extends React Aria's `Calendar`.

- `value` with `onChange`, or `defaultValue` — the selected date, controlled or not.
- `minValue`, `maxValue` — dates outside the bounds fade to 38% and stop taking a press.
- `isDateUnavailable` — a function that rules individual dates out. Those stay at full contrast with a strikethrough, since a reader can still land on them.
- `visibleDuration` — `{ months: 2 }` draws two months side by side, stacked below the expanded breakpoint.
- `error` — a message under the months, which marks the calendar invalid: the selected date turns to the error colours, and its description points at the message. `isInvalid` alone marks the date with no message.
- `isDisabled` fades every date, the weekday row and the controls to 38%, and keeps the date held as a disabled filled circle. `isReadOnly` keeps every date at full strength but drops their pointer and state layers; the chevrons and menus still move the month.
- `showMonthYearMenus` — `boolean`, default `false`. Draws the month and the year as menu buttons, each opening a list in the grid's place, for a date far from the one shown (a date of birth). The year list runs a century either side, or to the bounds where they are closer. One month only: with more than one visible, the plain heading is drawn.
- `markerKinds` — `Record<string, { label, shape, tone? }>`, the kinds of mark the calendar draws, keyed by your own id. `shape` is `'dashes'` or `'dot'` and is what tells kinds apart, so two kinds take two shapes (it warns in development when two share one); `tone` is `'neutral'` (default) or `'caution'`. Their order is the legend's.
- `markers` — `{ date, kind }[]`, the marked days. A day may carry several kinds; a kind missing from `markerKinds` is skipped.
- `showMarkerLegend` — `boolean`, default `false`. Lists each kind under the months, its shape then its `label`, in the field's supporting type.
- `className`, `style` — land on the container, and may be functions of the render state. `ref` reaches the same element.

A marked day draws its marks 4px above the foot of its 40dp circle, inside it, so they cover neither today's outline, the selected fill nor the focus ring: dashes are a 14 × 3px run, a dot is 4px, side by side 2px apart when a day has both. On a plain date a mark takes its kind's tone; on a selected, invalid or disabled date it takes the date's own text colour. A marked day's name is the date followed by each kind's words, "Thursday, December 3, 2026, Label", and the marks are hidden, so the legend is for the eye. Marks change nothing a reader can do, and a neighbouring month's date carries none.

Dates from the neighbouring months are shown faded and cannot be picked. A selected today takes the fill rather than the outline. Every day, today's included, has a 48px target. Shift with Page Up or Page Down steps a year from the keyboard.

## Example

```jsx
const { Calendar, parseDate } = window.KansoLabsKansoUi
<Calendar aria-label="Label" defaultValue={parseDate('2030-01-15')} />
<Calendar
  aria-label="Label"
  markerKinds={{
    due: { label: 'First kind', shape: 'dashes', tone: 'caution' },
    note: { label: 'Second kind', shape: 'dot' },
  }}
  markers={[
    { date: parseDate('2030-01-08'), kind: 'due' },
    { date: parseDate('2030-01-08'), kind: 'note' },
    { date: parseDate('2030-01-17'), kind: 'note' },
  ]}
  showMarkerLegend
/>
```

Spec: https://m3.material.io/components/date-pickers/specs
