# IconButton

A round button that shows only an icon, used for familiar actions where space is short, such as Search in the app bar or Next day beside a date.

## When to use

Use it when the icon is unmistakable: search, edit, more options, previous and next, close, and toggles such as reminders on or off. Use Button with an icon when the action needs words, Fab for the floating "Add" on phones, and Chip for filters.

## Anatomy

1. Container: a 48px circle, 32px in the small size.
2. Icon: 24px, or 20px when small, from Material Symbols Rounded.
3. State layer: the icon colour laid over the circle on hover and press.

## Variants

- `k-iconbtn`: plain, no fill, for app bars, rows and toolbars.
- `k-iconbtn--tonal`: a `container` fill for a little weight: "Edit payment".
- `k-iconbtn--ink`: the strong icon action: "Add something" in a compact bar.
- `k-iconbtn--outline`: a 1px `outline` ring: "Previous day", "Next day".
- `k-iconbtn--sm`: 32px, for dense web toolbars only.
- Toggle: any variant with `aria-pressed`.

## States

- Hover and pressed: the state layer at `state-hover` (8%) and `state-pressed` (12%).
- Focus: the 2px `focus-ring`, 2px outside the circle.
- Toggle on, `aria-pressed="true"`: an `ink` fill, an `on-ink` icon, and the icon filled with `k-icon--fill`. The shape changes from outlined to filled, so the state is not told by colour alone. Toggle off, `aria-pressed="false"`: the variant's rest look with an outlined icon.
- Disabled: there is none. When the action cannot run, leave the button out, or use a Button that can say why.

## Accessibility

- Name each one with `aria-label`, action and object: "Edit payment", "Next day", "Reminders for Weekly review". The icon is `aria-hidden`.
- A toggle keeps its name and icon in both states; `aria-pressed` tells the state.
- On the web, add a Tooltip with the same words, shown on hover and focus.
- Tab reaches it; Enter and Space press it.
- Targets: 48px on phones; 32px on the web only.
- Contrast, light / dark: `ink` on `paper` 16.7 / 15.9:1; `ink` on `container` 14.3 / 12.0:1; `on-ink` on `ink` 16.7 / 15.9:1; the `outline` ring on `paper` 3.3 / 5.6:1; the focus ring on `paper` 7.3 / 9.0:1.
- Motion: only the state layer fades, in 150ms.

## Do and don't

- Do name the object: "Edit payment", not "Edit".
- Do fill the icon only when a toggle is on.
- Don't use the small size on phones.
- Don't swap the icon or the name when a toggle flips.
- Don't invent a symbol for an action that has none: write a Button.

## What you provide

- Icon name: `search`, `edit`, `add`, `chevron_right`, `more_vert`, `notifications`.
- Accessible name.
- Variant and size.
- The press handler and, for a toggle, the pressed state.
- On the web, the tooltip text: the name.

## Tokens

`ink`, `on-ink`, `container`, `outline`, `focus-ring`, `size-control-lg`, `size-control-sm`, `size-icon-lg`, `size-icon-md`, `state-hover`, `state-pressed`.

## In code

`k-iconbtn`, `k-iconbtn--tonal`, `k-iconbtn--ink`, `k-iconbtn--outline`, `k-iconbtn--sm`; `aria-pressed` for toggles; the icon is a `k-icon`, with `k-icon--fill` when pressed.

Maps to IconButton in kanso-ui and react-native-kanso-ui.
