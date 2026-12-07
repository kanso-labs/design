# Avatar

A person, drawn as a circle holding their photo or, until it loads or when there is none, their initials.

It is Kanso's avatar: 28, 36 or 56px across, with the initials in the voice
face, in one of Kanso's three styles. The photo is cropped to fill the circle.
With no name to take initials from, it draws the anonymous person icon. With
`group` it draws a team as a square with 8px corners instead of the circle.
It shares its loading with `ProductIcon`, which keeps Material Design's sizes
until its own family moves, so the two no longer measure the same at a given
`size`.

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

- `size`: `'sm' | 'md' | 'lg'` (default `'md'`): 28px for a stack beside a
  title, 36px for a row's lead and the app bar, 56px for a large lead.
- `tone`: `'neutral' | 'ink' | 'accent'` (`AvatarTone`, default `'neutral'`),
  who the person is. `neutral`, the tonal style on `container`, is anyone;
  `ink` is the person signed in; `accent`, on `accent-soft`, is a persona that
  speaks for the product, never a person. Give each person one style
  everywhere. `primary`, `secondary`, `tertiary`, `positive` and `negative`
  are deprecated: they draw as `neutral` and warn in development.
- `group`: `boolean` (default `false`), draws a team as Kanso's rounded square
  in place of the circle. Use the circle for a person and the square for a
  team, never the other way round.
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
<Avatar name="Grace Hopper" src={photo} size="lg" tone="ink" />
<Avatar group name="Label" />
<>
  <Avatar decorative name="Ada Lovelace" />
  <Text variant="bodyLarge">Ada Lovelace</Text>
</>
```

Spec: Kanso's Avatar page. No Material Design page gives an avatar's
measurements, so the sizes and styles are Kanso's.
