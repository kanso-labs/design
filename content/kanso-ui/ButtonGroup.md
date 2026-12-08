# ButtonGroup

A row of Buttons and IconButtons drawn as one standard or connected group, which can also keep a selection among them.

It follows the Material Design button groups page, in Kanso's spacing and corners, keeping that page's expressive press. The group draws nothing of its own: it gives each button its size, its corners and its part in the press. In a standard group a pressed button widens by 15% of its width while its neighbours narrow, so the group's width holds; in a connected group the buttons stay put and a pressed one tightens its inner corners while a selected one rounds them off.

## When to use

- For a few related actions that belong together in one row.
- With `selectionMode`, for buttons that toggle and whose selection the group keeps, one at a time or several.
- Reach for `SegmentedControl` for a choice between two to five options drawn as one sunken track, `Toolbar` for a set of controls a screen reader should announce as a toolbar, and `SplitButton` for an action with a menu of alternatives.

## What you provide

- `children`: `Button`s and `IconButton`s. In a group that selects, give each an `id`, which is what the selection is reported by.
- An `aria-label` or `aria-labelledby` naming the group.

## Props

A plain group is React Aria's `Group`; given `selectionMode` it is its `ToggleButtonGroup`, so `selectedKeys`, `defaultSelectedKeys`, `onSelectionChange` and `isDisabled` work as there.

- `variant`: `'standard' | 'connected'`, default `'standard'`. `standard` sets the buttons 8px apart at every size and widens a pressed one; `connected` sets them 2px apart with inner corners of 8px, or 4px at `xs`, and rounds its two ends no more than the theme's pill.
- `selectionMode`: `'single' | 'multiple'`. Makes every button a toggle: a radio group for `single`, with the arrow keys moving the choice and one tab stop, as `SegmentedControl` has; a toolbar for `multiple`. Left out, the buttons are plain buttons.
- `disallowEmptySelection`: `boolean`. Whether the checked button stays checked when pressed again. Default `true` for `single`, since a radio group always holds a choice, and `false` for `multiple`.
- `size`: `'xs' | 'md' | 'lg'`, default `'md'`. The size every button takes unless it names its own, and the size the group shapes them for. `xl` and `xxl` are deprecated and draw at `lg`, as Button's do.
- `shape`: `'round' | 'square'`, default `'round'`. The shape a connected group gives its two ends; `square` takes the size's corner, which the inner corners take too.

## Example

```jsx
const { ButtonGroup, Button } = window.KansoLabsKansoUi

<ButtonGroup aria-label="Label" variant="connected" selectionMode="single" defaultSelectedKeys={['second']}>
  <Button id="first" variant="tonal">First item</Button>
  <Button id="second" variant="tonal">Second item</Button>
  <Button id="third" variant="tonal">Third item</Button>
</ButtonGroup>
```

Spec: https://m3.material.io/components/button-groups/specs, in Kanso's colours and metrics.
