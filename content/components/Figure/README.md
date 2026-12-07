# Figure

A figure sets a number in type: the one hero number of a screen in the voice face, and every other amount, time and count in mono, with its sign.

## When to use

- Use the hero (`k-figure--hero`) for the one number that matters on a screen: "1,240.50" under "Balance". One per screen.
- Use the display size (`k-figure--display`) for that number where 52px does not fit: a sheet, a dialog, a narrow column. It takes the hero's place; it never sits beside one.
- Use mono everywhere else: every other amount, time and count set as a figure, at the end of a row, in a table cell or in a meter, is Roboto Mono with tabular figures, so columns line up. Inside running text and captions a number keeps the face of the text, as in "7-day average 133.68".
- For a figure with a bar, use Meter.

## Anatomy

1. Label above the number: the t-label style, 13px medium, `ink-muted` ("Balance").
2. Number: the voice face for the hero and display sizes, mono (`k-figure`) for the rest.
3. Sign: "+" or "−" before an amount that moves money.
4. Unit (`k-figure__unit`): "min", in the plain face and `ink-muted`.
5. Caption below (`k-caption`): "Since the last payment, 250.00 on 20 Nov".

## Variants

- `k-figure--hero`: Roboto Serif Light, 52/58px.
- `k-figure--display`: Roboto Serif Light, 32/38px.
- `k-figure`: Roboto Mono medium, tabular.
- `k-figure--positive`: `positive`, for money coming to you, with "+": "+106.20".
- `k-figure--negative`: `negative`, for a loss or a debt that needs action, with "−": "−88.00" over budget in Offsite.
- Plain `k-figure` in `ink`, with "−", for an ordinary payment out: "−11.95".
- `k-figure__unit`: the unit after a number, "50 / 100 min".

## States

Figures are static text. When a value changes, the new one replaces the old in place, with no counting animation. While a value loads, show no number rather than "0.00".

## Accessibility

- The sign carries the meaning; colour is extra. "+106.20" and "−88.00" read the same in greyscale, and screen readers say "plus" and "minus".
- Use the real minus sign (−, U+2212), not a hyphen (-): it matches the plus sign's width and height, and screen readers read it as "minus".
- Use the locale's separators. Brazilian reais take a decimal comma and a dot for thousands: "R$ 1.234,56". Keep "R$" and the number together with a no-break space.
- Put the label before the number in the source, so it is read first. Figures are not focusable.
- Contrast from tokens.json, light then dark, on `paper`: `ink` 16.7:1 and 15.9:1; `positive` 6.3:1 and 10.9:1; `negative` 6.2:1 and 11.0:1; labels, units and captions in `ink-muted` 6.4:1 and 8.9:1. On `surface`, `positive` holds 6.5:1 and 9.9:1, `negative` 6.5:1 and 10.0:1.
- Motion: none.

## Do and don't

- Do show one hero number per screen.
- Do set every other amount, time and count in mono.
- Do sign every amount that moves money, with U+2212 for minus.
- Do write amounts the way the locale does: "241.86" in English, "241,86" in Brazilian Portuguese.
- Don't tell money in from money out by colour alone.
- Don't colour an ordinary payment out: "−11.95" stays `ink`.
- Don't put a hero number in a row or a table.

## What you provide

- The value as a number, with its currency and locale; the component formats it.
- The sign rule: money in, a loss or debt, or an ordinary payment out.
- The unit, the label and the caption.
- The size: hero, display or inline.

## Tokens

`ink`, `ink-muted`, `positive`, `negative`, `font-voice`, `font-mono`, `font-plain`.

## In code

`k-figure`, `k-figure--hero`, `k-figure--display`, `k-figure--positive`, `k-figure--negative`, `k-figure__unit`, with `k-caption` for the caption. kanso-ui (since 0.57.0) builds it as `Figure`. react-native-kanso-ui has no `Figure` yet; there it still maps to `Currency`.
