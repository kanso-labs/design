# Tooltip

A short text label for the element it wraps, shown while that element is hovered or focused.

It follows Kanso's Tooltip page, on Material Design's plain tooltip: a label on `ink` with an 8px corner and `shadow-2`, its text in `on-ink` at 12/16 and weight 500, padded 6px by 10px and at most 240px wide, wrapping past that. It opens below its control, 4px away, after 500ms of hover, and at once on focus. It fades in over 150ms and appears at once under reduced motion. The rich tooltip on Material Design's page, with a subhead and buttons, is a `Popover`.

## When to use

- To show the name of an icon-only control, for readers with a pointer or a keyboard. Kanso puts a tooltip on an icon-only control alone: a button whose name is written on it needs none.
- Never for anything a person has to read or reach: touch skips tooltips entirely and Escape dismisses them. Anything with a button in it, or worth reading twice, belongs in a `Popover`.

## What you provide

- `children`: the one element the tooltip describes. It must be able to take focus; wrap anything that cannot in `Focusable`, which the package re-exports.
- `label`: what the tooltip says, as text.

## Props

Extends React Aria's `TooltipTrigger`.

- `label`: `ReactNode`, required — the tooltip's text.
- `purpose`: `'name' | 'hint'`, default `'name'` — what the label is to its control. `name` leaves the control with no description, since the tooltip shows its name: give the control an `aria-label` of the same words, so a screen reader does not read them twice. `hint` describes the control by the tooltip while it is open, for a shortcut or a word the name does not hold.
- `side`: `'top' | 'bottom' | 'start' | 'end' | 'left' | 'right'`, default `'bottom'` — which side it opens on. It flips to the opposite side when there is no room. `start` and `end` follow the writing direction.
- `align`: `'start' | 'center' | 'end'`, default `'center'` — where it sits along that side.
- `sideOffset`, `alignOffset`: `number` — the gap from the element, default 4, and a shift along the side, in pixels.
- `isOpen` with `onOpenChange` to control it, or `defaultOpen` to let it keep its own state.
- `delay`, `closeDelay`: how long a pointer rests before it appears, default 500ms, and after it leaves.
- `container`: `Element` — where to portal it. Defaults to the surrounding `ThemeScope`'s container, or the end of `<body>`.

`className` and `style` land on the tooltip itself.

## Example

```jsx
const { Tooltip, IconButton } = window.KansoLabsKansoUi

<Tooltip label="Search">
  <IconButton aria-label="Search">
    <SearchIcon />
  </IconButton>
</Tooltip>

<Tooltip label="Ctrl F" purpose="hint">
  <IconButton aria-label="Search">
    <SearchIcon />
  </IconButton>
</Tooltip>
```

Spec: Kanso's Tooltip page, on Material Design's plain tooltip, https://m3.material.io/components/tooltips/specs
