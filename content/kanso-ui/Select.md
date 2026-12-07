# Select

A labelled field that opens a list to choose from.

It is the Material Design exposed dropdown menu in Kanso's field: the same
label above a 48px bordered box, supporting line and error as every text field, with a chevron that points down
while closed and up while open, and a list as wide as the field beneath it, its
options drawn as ListBox's rows and padded 8px from its edge. The list opens
on `kanso-surface` with Kanso's 12px corner and `kanso-2` shadow, and the
chevron still turns on Material Design's motion; nothing else in the field
transitions. The whole box opens
the list, as a native select does. A long chosen value ends in an ellipsis.

## When to use

- One choice from a list too long, or too tight on space, for a `RadioGroup`.
- A list a person should be able to filter by typing: use `ComboBox`.
- Actions rather than a value: use `Menu`.

## What you provide

- `label` (required): what the field is for.
- `options`: one `ListBox.Item` per option, each with an `id`, and
  `ListBox.Section` (with a `header`) to group them. The list is a `ListBox`
  and takes everything one does.

## Props

Extends React Aria's `Select` props.

- `value` with `onChange` to control it, or `defaultValue` to let it keep its
  own. The value is an option's `id`.
- `isOpen` with `onOpenChange`, or `defaultOpen`, for the list.
- `variant`: deprecated. Kanso has one field, a bordered box, which `'filled'` and `'outlined'` both draw; it warns in development, so leave it out.
- `floatingLabel`: deprecated. The label sits above the box in every state; it warns in development, so leave it out.
- `leadingIcon`: Kanso's 20px icon at the start of the box, in `ink-muted`.
  An icon drawn in `em` takes its size from the slot.
- `description`: a hint under the field. Replaced by `error` when there is one.
- `error`: the problem with the current value. Its presence draws the 2px
  `critical` border and the message after its `error` icon, and sets
  `aria-invalid`.
- `isDisabled`, `isRequired`.
- `container`: where to portal the list; defaults to the surrounding
  `ThemeScope`, or the end of the body.
- `className` and `style` land on the field as a whole.

## Example

```jsx
const { Select, ListBox } = window.KansoLabsKansoUi

<Select
  label="Label"
  defaultValue="second"
  options={
    <>
      <ListBox.Item id="first">First item</ListBox.Item>
      <ListBox.Item id="second">Second item</ListBox.Item>
      <ListBox.Item id="third">Third item</ListBox.Item>
    </>
  }
/>
```

Spec: https://m3.material.io/components/menus/specs, in Kanso's field.
