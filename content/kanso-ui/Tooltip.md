# Tooltip

A short text label for the element it wraps, shown while that element is hovered or focused.

It is Material Design's plain tooltip: a 24dp container on inverse surface with 8dp of padding, holding body small text in inverse on surface, at the smallest corner the library has and with no elevation. A long label wraps at 320px wide. The rich tooltip on the same page, with a subhead and buttons, is a `Popover`.

## When to use

- To name an icon-only control, or repeat what an element already means, for readers with a pointer or a keyboard.
- Never for anything a person has to read or reach: touch skips tooltips entirely and Escape dismisses them. Anything with a button in it, or worth reading twice, belongs in a `Popover`.

## What you provide

- `children`: the one element the tooltip describes. It must be able to take focus; wrap anything that cannot in `Focusable`, which the package re-exports.
- `label`: what the tooltip says, as text.

## Props

Extends React Aria's `TooltipTrigger`.

- `label`: `ReactNode`, required — the tooltip's text.
- `side`: `'top' | 'bottom' | 'start' | 'end' | 'left' | 'right'`, default `'top'` — which side it opens on. It flips to the opposite side when there is no room. `start` and `end` follow the writing direction.
- `align`: `'start' | 'center' | 'end'`, default `'center'` — where it sits along that side.
- `sideOffset`, `alignOffset`: `number` — the gap from the element, and a shift along the side, in pixels.
- `isOpen` with `onOpenChange` to control it, or `defaultOpen` to let it keep its own state.
- `delay`, `closeDelay`: how long a pointer rests before it appears and after it leaves.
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
```

Spec: https://m3.material.io/components/tooltips/specs
