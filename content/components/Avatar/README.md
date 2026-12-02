# Avatar

An avatar marks a person with their initial in a circle, or a group with its initial in a rounded square, wherever it matters who did something.

## When to use

- Use avatars where people matter: who paid a receipt, who is in a group, who is signed in.
- Use a persona (`k-persona`) when the avatar comes with the person's name and a line about them.
- Use a stack (`k-avatars`) for a group's members beside its title.
- Don't use an avatar for a thing or a category; use an icon.

## Anatomy

1. Shape: a circle for a person, a rounded square (`radius-sm`) for a group.
2. Fill: the person's one style (see Variants).
3. Initial: one letter in the voice face, Roboto Serif.
4. Ring, in stacks only: 2px of the ground colour around each avatar, set by `--k-ring` (`paper` by default).
5. Persona text: the name (`k-persona__name`) and a meta line (`k-persona__meta`).

## Variants

- Sizes: `k-avatar--sm`, 28px (`size-avatar-sm`), for stacks beside a title; the default, 36px (`size-avatar-md`), for row leads and the app bar; `k-avatar--lg`, 56px (`size-avatar-lg`), for large leads.
- `k-avatar--ink`: the signed-in person, R.
- `k-avatar`: the tonal default on `container`, for another person, Marina (M).
- `k-avatar--accent`: `accent-soft`, for a persona that speaks for the product, such as Daily itself. Never for a person.
- `k-avatar--group`: the rounded square, for a group such as Home.
- `k-avatars`: a stack that overlaps by 6px.
- `k-persona`: avatar, name and meta, "You paid 627,52".

## States

Avatars are static. An avatar that opens a profile or a menu sits inside a button (`k-iconbtn`) that carries the person's name, the 48px target on phones and the focus ring.

## Accessibility

- A person keeps one avatar style everywhere, as in Fluent's persona: R is ink in the app bar, in statement rows and in stacks, and Marina is tonal in all of them. The initial and the name tell people apart, never the colour alone.
- When a name is next to the avatar, as in a persona or a row whose meta says "You paid 212,40", the initial is `aria-hidden="true"`; otherwise a screen reader reads "R, You".
- An avatar on its own gets `role="img"` and the person's name as `aria-label`. A stack gets one label for everyone in it: "You and Marina".
- Keyboard: avatars are not tab stops; the button around one is.
- Contrast from tokens.json, light then dark: `on-ink` on `ink` 16.7:1 and 15.9:1; `ink` on `container` 14.3:1 and 12.0:1; `on-accent-soft` on `accent-soft` 9.5:1 and 9.6:1; the persona's meta, `ink-muted` on `paper`, 6.4:1 and 8.9:1. The fill is not a control boundary, so it needs no 3:1 against the ground.
- Motion: none.

## Do and don't

- Do give each person one style everywhere.
- Do hide the initial from screen readers when the name is next to it.
- Do set `--k-ring` to the ground under a stack: `var(--surface)` on a card.
- Don't switch the signed-in person's style from screen to screen.
- Don't use the accent fill for a person.
- Don't use a person's circle for a group, or a group's square for a person.

## What you provide

- The initial and the person's name.
- Who it is: the signed-in person, another person, the product or a group.
- The size.
- For a persona, the name ("You") and the meta line ("You paid 627,52").

## Tokens

`ink`, `on-ink`, `container`, `accent-soft`, `on-accent-soft`, `ink-muted`, `paper`, `surface`, `size-avatar-sm`, `size-avatar-md`, `size-avatar-lg`, `radius-sm`, `space-md`, `font-voice`, `font-plain`.

## In code

`k-avatar`, `k-avatar--sm`, `k-avatar--lg`, `k-avatar--ink`, `k-avatar--accent`, `k-avatar--group`, `k-avatars`, `k-persona`, `k-persona__text`, `k-persona__name`, `k-persona__meta`. Maps to Avatar in kanso-ui and react-native-kanso-ui; the persona is new in Kanso.
