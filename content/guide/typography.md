# Typography

Three faces, one job each. Roboto Serif gives Kanso its voice, Roboto Flex runs the interface and Roboto Mono sets the numbers. All three are variable fonts under the SIL Open Font License, the faces the Kanso Labs brand uses, and both libraries ship them. The Typography view shows every style with its sample.

## The faces

| Family | Face | Job |
| --- | --- | --- |
| `--font-voice` | Roboto Serif, light (300) | Page titles, section titles, the spotlight title, dialog titles and the hero number. |
| `--font-plain` | Roboto Flex | Everything you read or press in the interface: rows, labels, buttons, fields, captions. |
| `--font-mono` | Roboto Mono, tabular | Amounts, times and counts in rows, tables, meters and fields, so they line up. |

In code the families are `--kui-typography-font-family-voice`, `-plain` and `-mono`, with `-brand` holding the serif for the components' display, headline and `titleLarge` roles. The serif is set light, so headlines never compete with the content. It appears in large sizes only: below 22px, use Roboto Flex.

## Kanso's scale

| Style | Size / line | Use |
| --- | --- | --- |
| `t-hero` | 52 / 58, serif 300 | The one number that matters on a screen. |
| `t-display` | 44 / 52, serif 300 | Page titles on wide windows. |
| `t-headline` | 34 / 40, serif 300 | Page titles on phones. |
| `t-title` | 32 / 38, serif 300 | The spotlight card's title. |
| `t-section` | 22 / 28, serif 300 | Section, dialog and empty-state titles. |
| `t-body-large` | 17 / 26 | Long text and documentation. |
| `t-body-strong` | 16 / 22, 500 | Row titles. |
| `t-body` | 15 / 20 | Body text and field values. |
| `t-body-small` | 14 / 20 | Dense web views. |
| `t-label-strong` | 15 / 20, 600 | Button labels and card titles. |
| `t-label` | 13 / 18, 500 | Labels above fields, date lines, eyebrows. |
| `t-caption` | 12 / 16, 500 | Captions and navigation labels. |
| `t-figure-large` | 24 / 30, mono 500 | A figure that leads a web card. |
| `t-figure` | 15 / 20, mono 500 | Amounts and counts in rows and tables. |
| `t-figure-small` | 13 / 18, mono 500 | Times at the start of a row. |

## Using the scale in Kanso UI

- `Text` takes the 15 Material Design roles today, `displayLarge` to `labelSmall`, and the components set their own text with them. Head pages with `headlineMedium` or `headlineLarge`, cards and dialogs with the title roles, and set running text in `bodyMedium`.
- Kanso's styles are `t-` classes in this system's tokens.css, for a design's own elements, and `--kui-typography-t-*` custom properties in code (`--kui-typography-t-hero-size`, `-line-height`, `-weight`, `-font`, `-tracking`).
- `Text` moves to Kanso's scale with the type release, and each family's labels with that family's release.
- `Currency` and `Code` set themselves in mono and take no size of their own: put them inside a `Text`. `Figure` sets the hero number in `t-hero`, a display number in `t-title`, and every other figure in mono at the size of the text around it.

## Rules

- Do use one `t-hero` per screen at most, and only for a number.
- Do set every amount and time in mono, including the ones inside a row's trailing slot.
- Do keep line length near 65 characters for running text; `Container`'s `maxInlineSize` holds a measure.
- Don't bold the serif to make it louder: make it larger, or use Roboto Flex.
- Don't set labels in capitals. Kanso writes sentence case everywhere, so screen readers and the eye read the same thing.
- Don't mix faces inside one line, except a mono figure inside plain text.

## Numbers and dates

Figures follow the person's locale, and `I18nProvider` is what sets it: wrap the app in it, and `Currency`, the date and time components and every number a component writes follow it. Use the real minus sign (U+2212, −), never a hyphen; durations as `1 h 32` and `25 min`; dates long in titles (`Tuesday, 1 December`) and short in rows (`30 Nov`).
