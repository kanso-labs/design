# Fab

A floating action button: a screen's primary action, raised over its content.

It is Kanso's FAB on the Material Design FAB and extended FAB pages: one size, 56px, at `radius-kanso-lg` on `shadow-kanso-2`, with a 24px icon and, on the extended FAB, a 16px label at weight 600. Nothing lifts on hover; hover, keyboard focus and a press lay the content's colour over the container at 8%, 10% and 12%, and focus is Kanso's ring. A press tightens the corner to `radius-kanso-md` on the emphasized curve, at once for a reader who asks for reduced motion. A disabled FAB drops its shadow and takes Kanso's disabled colours.

## When to use

- For the one most important action on a screen, such as adding a new item.
- With a `label`, as the extended FAB, when the icon alone would not make the action clear.
- `tone="accent"` when the FAB is the screen's one highlighted action; otherwise keep it ink.
- Reach for `FabMenu` when the FAB should open a few related actions, and `Button` or `IconButton` for actions that are not the screen's primary one.

## What you provide

- `children`: the icon, drawn `1em` square in `currentColor`, so it takes the 24px icon size.
- `aria-label` when there is no `label`: an icon alone has no name. With a `label`, the label is its name.
- Its place on the screen, typically the bottom trailing corner: the FAB does not position itself, and `className`, `style` and `ref` land on the button.

## Props

Extends React Aria's `Button` (its `Link` given `href`), so `onPress` and `isDisabled` work as there.

- `tone`: `'ink' | 'accent'`, default `'ink'`. `ink` is Kanso's FAB; `accent` is the product's colour. `primary` is deprecated and draws `accent`; `secondary` and `tertiary` are deprecated and draw `ink`.
- `variant`: `'filled' | 'tonal'`, default `'filled'`. `filled` draws the tone itself; `tonal` its quieter pair, `ink` on `container` or `on-accent-soft` on `accent-soft`.
- `label`: a label after the icon, which makes it the extended FAB: 56px tall, as wide as what it holds, ending in an ellipsis when its container is narrower.
- `size`: `'md'`, the one size. `lg` and `xl` are deprecated and draw at 56px, with a warning in development.
- `href`, `rel`, `target`: render it as a link with the same look.
- `disableRipple`: turns off the press ripple; the press then draws its layer flat.

## Example

```jsx
const { Fab } = window.KansoLabsKansoUi

<Fab aria-label="Add" onPress={add}>
  <PlusIcon />
</Fab>

<Fab label="Add" tone="accent">
  <PlusIcon />
</Fab>
```

Spec: https://m3.material.io/components/floating-action-button/specs and https://m3.material.io/components/extended-fab/specs, in Kanso's colours, metrics and shadow.
