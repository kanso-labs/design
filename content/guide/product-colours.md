# Product colours

Kanso Labs' brand is ink and paper with no colour of its own. Each product brings one colour, and only one: it fills the product roles (`accent`, `on-accent`, `accent-soft`, `on-accent-soft`, `accent-on-ink`, and `spotlight` with its `on-` tokens) and nothing else changes. Every Material Design role that follows those roles, `kui-color-primary` and the focus ring among them, follows the product too.

## Daily: ai (藍)

Ai is the Japanese indigo dye, deep and calm. It reads as trust and focus, it sits far from the status colours (green, amber, rust, red), and it holds high contrast with white. In this system its values are the `daily-*` tokens.

| Role | Token | Light | Dark |
| --- | --- | --- | --- |
| accent | `daily-accent` | `#2e46c0` (7.3:1 on paper) | `#9fb0ff` (9.0:1 on paper) |
| on-accent | `daily-on-accent` | `#ffffff` (7.6:1) | `#0e1a5c` (7.7:1) |
| accent-soft / on-accent-soft | `daily-accent-soft`, `daily-on-accent-soft` | `#e4e8fb` / `#1f2f86` (9.5:1) | `#25306b` / `#dde3ff` (9.6:1) |
| accent-on-ink | `daily-accent-on-ink` | `#9fb0ff` (8.4:1 on ink) | `#2e46c0` (6.5:1 on ink) |
| spotlight | `daily-spotlight` | `#2e46c0` | `#283c9f` |

## Using a product's colours

- `productTheme.daily`, as a class on `<html>`, draws everything in Daily's colours in whichever scheme is in force. Pinning the scheme beside it is swapping the `colorScheme` class alone.
- `<ThemeScope product="daily">` does the same for part of a page, and takes its overlays along. A scheme pinned inside it keeps the product.
- A product names no scheme, so it composes with `colorScheme.light`, `colorScheme.dark` or a scope's `scheme` around it or inside it.
- kanso-ui-core's `tokens.css` carries the same colours as a `.kui-theme-daily` class that follows `prefers-color-scheme` alone. An app that pins a scheme or a product uses the library's classes and `ThemeScope`, and does not load `tokens.css`, whose declarations win over a pin.

```jsx
import { Button, ThemeScope } from '@kanso-labs/kanso-ui'

<ThemeScope product="daily">
  <Button variant="filled">Label</Button>
</ThemeScope>
```

## Choosing a colour for another product

1. Pick a hue that no status colour uses: keep away from green (positive), amber and orange (caution), rust (negative) and red (critical).
2. Find the light-theme accent tone that holds at least 4.5:1 on paper and on surface, and at least 4.5:1 with white text on it. Aim for 7:1, like ai.
3. Find the dark-theme tone again for the same targets on `#121212` and `#1c1c1c`, with dark text on it (on-accent). Do not invert the light value.
4. Derive accent-soft (a near-white tint in light, a deep tint in dark) and check its on-accent-soft text at 4.5:1 or more.
5. Check accent-on-ink at 4.5:1 on ink in both themes.
6. Record the values and ratios here, as tokens beside Daily's, before using them. A product becomes a `productTheme` and a `ThemeScope` `product` with a kanso-ui-core release.

## Products without a colour

The Kanso Labs home page and the documentation keep the brand as it is: their accent is ink, and their one highlighted action is the ink button. That is Kanso UI's base, with no product set.
