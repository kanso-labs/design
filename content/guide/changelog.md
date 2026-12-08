# Changelog

## 0.2 · 8 December 2026

Four components and three states for the status marks, as kanso-ui 0.62.0 builds them: 41 components, in the same seven groups.

- Timeline, in Content: the day in time order, with a now mark and the done part before now folded under "Earlier".
- Calendar, in Inputs: a month to pick a day from, with marked days and their legend.
- Highlight, in Content: the searched-for term, marked in a result's text.
- GlyphPicker, in Selection: one glyph from a small set, the choice shown by an ink ring.
- StatusMark: missed, skipped and caution join done, next, now and late. Late is a hatch inside a `caution` outline at every size, and a large size, `k-mark--xl`, holds a glyph.
- The principles, Shape and marks, the timeline pattern and the `caution-stripe` token follow the new states.

## 0.1.1 · 2 December 2026

Kanso holds nothing of any one product: a product colour is the product's own, and the system shows one with a sample.

- The sample product colour, violet, in the guides, the token tables and the cover, where a product's own colour was.
- How a product defines its colours, with kanso-ui-core's `defineProductTheme` and the contrast it checks, and draws them, with `ThemeScope`'s `productTheme` in kanso-ui 0.54.0 and react-native-kanso-ui 0.20.0, and `productThemeStyle` on the web.
- The actions family in Kanso in both libraries, from kanso-ui 0.54.0 and react-native-kanso-ui 0.19.0.

## 0.1 · 1 December 2026

The first version of Kanso: Kanso Labs' brand of ink and paper, made into a design system any product can build on.

- Principles, voice and the visual foundations: ink and paper, one colour per product, the voice face, status marks, three layers of elevation, the 4px grid, two densities and spring motion.
- Tokens in light and dark for colour, type, spacing, radius, shadow, sizing and state opacity, each colour with the contrast it was built for.
- The product roles, and the steps for choosing a product's colour.
- 37 components with guidelines and live previews, in seven groups: Actions, Selection, Inputs, Content, Status, Feedback and Navigation.
- Patterns for the spotlight, the timeline, amounts and people, quick entry, the app shell, and empty, loading and error states.

Next: move kanso-ui and react-native-kanso-ui to these tokens and components, then move each product's screens to them.
