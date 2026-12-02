# Avatar

A person, drawn as a circle holding their photo or, until it loads or when there is none, their initials.

The photo is cropped to fill the circle. With no name to take initials from, it
draws Material Design's anonymous person icon. It shares its box, sizes, tones
and loading with `ProductIcon`, so a person and a thing fill the same slot.

## When to use

- To represent a person: leading a list row, in a byline, on a card.
- When what is drawn is not a person (an application, a service, a brand),
  reach for `ProductIcon`, which letterboxes a logo in a rounded square instead
  of cropping it to a circle.

## What you provide

- `name` (required, even with a photo): it supplies both the initials and the
  accessible name, so a screen reader announces the person rather than two
  letters. The initials are the first and last words of the name, passing over
  a title before it ("Dr."), a suffix after it ("Jr.", "III") and a bracketed
  aside at its end. A name written without spaces takes one initial.
- `decorative` when the person's name is already written beside the avatar, so
  a screen reader reads it once.

## Props

- `size`: `'sm' | 'md' | 'lg'` (default `'md'`): 36px, 40px or 56px across.
- `tone`: `'primary' | 'secondary' | 'tertiary' | 'positive' | 'negative'`
  (default `'primary'`), the container and on-container colour pair it is
  tinted with. Which person gets which tone is the app's decision.
- `src`: a photo shown in place of the initials. The initials stay until it
  loads, and come back if it fails.
- `imgProps`: attributes for the photo's `<img>`, such as `srcSet`, `sizes`,
  `referrerPolicy`, `crossOrigin`, `fetchPriority`, and `loading` and
  `decoding` (`lazy` and `async` unless given).
- `decorative`: `boolean` (default `false`), hides it from assistive
  technology.
- `showPersonIcon`: `boolean` (default `true`). With a blank `name`, `false`
  leaves the tinted disc empty, for a loading skeleton.
- `render`: swaps the element; `className` and `style` land on the circle.

## Example

```jsx
const { Avatar, Text } = window.KansoLabsKansoUi
<Avatar name="Ada Lovelace" />
<Avatar name="Grace Hopper" src={photo} size="lg" tone="secondary" />
<>
  <Avatar decorative name="Ada Lovelace" />
  <Text variant="bodyLarge">Ada Lovelace</Text>
</>
```

Spec: no Material Design page gives an avatar's measurements, so the sizes are
the library's control scale: `md` is 40px, the height of a `md` `Button` or
`IconButton`, so an avatar and a control line up in a row.
