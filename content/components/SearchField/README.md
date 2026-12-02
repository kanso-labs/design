# SearchField

A search field is the pill a person types into to find payments, tasks and events; put it at the top of anything that can be searched.

## When to use

- Use it to find items across the app or inside a long list.
- Don't use it to enter data: use TextField. To narrow a list by a few known values, use Chip filters or SegmentedControl.

## Anatomy

1. Pill (`k-search`): 44px, `surface-sunken`, `radius-pill`.
2. Search icon: `search` at 20px in `ink-muted`, decorative.
3. Input: an `<input type="search">` whose placeholder names what can be found.
4. Clear button: a 32px `k-iconbtn k-iconbtn--sm` with the `close` icon, named "Clear search", shown only while there is text.

## Variants

- Search pill (`k-search`): one size. Empty, it shows the placeholder; filled, it adds the clear button.

## States

- Rest: the placeholder in `ink-muted`.
- Hover: only the cursor changes.
- Focus: the ring goes around the whole pill (`k-search:focus-within`), a 2px `focus-ring` drawn 2px outside, because the pill is the control people see; the input draws no ring of its own. Focus shows as a shape, the ring, not as a change of fill.
- Filled: the value in `ink`, and the clear button. Clear search and Escape both empty the field and keep focus in it.
- No results: say so in the results, not in the field.

## Accessibility

- Name: `aria-label` on the input, since the pill has no visible label. The placeholder vanishes at the first keystroke and is not a dependable name, so the `aria-label` repeats its words, "Search payments, tasks, events", and voice-control users can say what they see.
- Role: `type="search"` gives the searchbox role; `enterkeyhint="search"` puts a Search key on phone keyboards. Wrap the pill in `<search>` when it searches the page.
- Keyboard: Tab reaches the field, then Clear search; Enter submits; Escape clears.
- Results that update while the person types: announce the count ("3 results") from the results list, with a polite live region.
- Targets: the input fills the pill's 44px height, so the whole row takes a tap; Clear search is 32px.
- Contrast (light, dark): value `ink` on `surface-sunken` 15.3 and 12.8:1; placeholder and icon `ink-muted` on `surface-sunken` 5.9 and 7.2:1; focus ring on `paper` 7.3 and 9.0:1. The fill is a soft recess, not a 3:1 boundary: the icon and the placeholder mark the field.
- Motion: none.

## Do and don't

- Do name what can be found: "Search payments, tasks, events".
- Do keep the `aria-label` in the placeholder's words.
- Do keep the query when the person opens a result and comes back.
- Don't drop the search icon; with the placeholder, it is what marks the pill as a field.
- Don't clear the query when the field loses focus.

## What you provide

- Placeholder, and the same words for the `aria-label`.
- The value, and what happens on input, submit and clear.

## Tokens

`paper`, `surface-sunken`, `ink`, `ink-muted`, `focus-ring`, `radius-pill`, `space-lg`, `size-control-sm`, `size-icon-md`, `state-hover`, `state-pressed`, `font-plain`.

## In code

`k-search`, `k-icon k-icon--md` for the search icon, and `k-iconbtn k-iconbtn--sm` for Clear search.

`SearchField` in kanso-ui and react-native-kanso-ui, restyled to this language.
