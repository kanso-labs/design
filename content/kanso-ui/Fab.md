# Fab

A floating action button: a screen's primary action, raised over its content.

It follows the Material Design FAB page and, given a `label`, the extended FAB page. It rests on the level 3 shadow and lifts to level 4 under a hovering pointer. The spec gives no disabled FAB; a disabled one takes the usual disabled opacities and drops its shadow.

## When to use

- For the one most important action on a screen, such as creating a new item.
- With a `label`, as the extended FAB, when the icon alone would not make the action clear.
- Reach for `FabMenu` when the FAB should open a few related actions, and `Button` or `IconButton` for actions that are not the screen's primary one.

## What you provide

- `children`: the icon, drawn `1em` square in `currentColor`, so it takes the size's icon size.
- `aria-label` when there is no `label`: an icon alone has no name. With a `label`, the label is its name.
- Its place on the screen, typically the bottom trailing corner: the FAB does not position itself, and `className`, `style` and `ref` land on the button.

## Props

Extends React Aria's `Button` (its `Link` given `href`), so `onPress` and `isDisabled` work as there.

- `size`: `'md' | 'lg' | 'xl'`, default `'md'`. The spec's FAB at 56px, medium FAB at 80px and large FAB at 96px, with 24, 28 and 36px icons.
- `tone`: `'primary' | 'secondary' | 'tertiary'`, default `'primary'`. The colour role it is drawn in.
- `variant`: `'tonal' | 'filled'`, default `'tonal'`. `tonal` draws the tone's container pair, the spec's default; `filled` draws the tone itself.
- `label`: a label after the icon, which makes it the extended FAB: as tall as the size, as wide as what it holds.
- `href`, `rel`, `target`: render it as a link with the same look.
- `disableRipple`: turns off the press ripple; the state layers stay.

## Example

```jsx
const { Fab } = window.KansoLabsKansoUi

<Fab aria-label="Label" onPress={create}>
  <PlusIcon />
</Fab>

<Fab label="Label" size="lg" tone="secondary">
  <PlusIcon />
</Fab>
```

Spec: https://m3.material.io/components/floating-action-button/specs and https://m3.material.io/components/extended-fab/specs
