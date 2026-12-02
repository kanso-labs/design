# Tabs

Tabs switch between views of one thing without leaving the page, such as the payments, members and settings of a project.

## When to use

- Use for 2 to 5 views of the same object, at the same level, that people move between freely.
- Don't use for top-level destinations: use NavigationBar on phones and NavigationPane on the web.
- Don't use to filter a list or pick a value: use a segmented control (`k-seg`) or chips (`k-chip`). Don't use for steps that must happen in order.

## Anatomy

1. Tab list (`k-tabs`): a row with 24px between tabs and a `divider` hairline below.
2. Tab (`k-tab`): a 48px button with a one- or two-word label.
3. Indicator: a 3px `ink` bar under the selected tab, over the hairline.
4. Panel: the selected tab's content, right below the list.

## Variants

- One: `k-tabs` with `k-tab` buttons. When the tabs don't fit, the list scrolls sideways; it never wraps.

## States

- Rest: `ink-muted`, weight 500.
- Hover: the pointer cursor; nothing else changes.
- Selected (`aria-selected="true"`): `ink`, weight 600, and the 3px indicator. Weight and the bar carry the state, not colour alone.
- Focus: the 2px `focus-ring`, 2px outside the tab.
- Disabled: none. Remove a tab with nothing behind it, or show an EmptyState in its panel.

## Accessibility

- Roles: `role="tablist"` with a name (`aria-label="Studio project"`); `role="tab"` on each button, with `aria-selected` and `aria-controls`; `role="tabpanel"` on each panel, with `aria-labelledby` and `tabindex="0"`. Hide the other panels with `hidden`.
- Keyboard: Tab lands on the selected tab only (the others have `tabindex="-1"`). Left and Right arrows move to the previous or next tab and select it, wrapping at the ends; Home and End go to the first and the last. Tab again moves into the panel.
- Targets: tabs are 48px tall (`size-control-lg`) and as wide as their label.
- Contrast: rest labels, `ink-muted` on `paper`, 6.4:1 in light and 8.9:1 in dark; the selected label and the indicator, `ink` on `paper`, 16.7:1 and 15.9:1; the focus ring, 7.3:1 and 9.0:1.
- Motion: none; the indicator moves to the new tab at once.

## Do and don't

- Do write labels in sentence case, one or two words: Payments, Members, Settings.
- Do keep the selected tab when the person comes back to the page.
- Do keep the indicator ink: selection is ink, never `accent`.
- Don't put actions such as Attach file in the tab list; put them in the panel.
- Don't nest tabs inside a tab panel.

## What you provide

- The tab list's name, such as "Studio project".
- For each tab: its label, its id, the panel it controls, and which tab is selected.
- The content of each panel.

## Tokens

`ink`, `ink-muted`, `divider`, `paper`, `focus-ring`, `space-2xl`, `size-control-lg`, `font-plain`, `t-label-strong`.

## In code

`k-tabs` on the tab list and `k-tab` on each tab; the selected look follows `aria-selected="true"`. Until bundle.css has it, the preview gives `k-tabs` room for the focus ring and draws the hairline as a background, so the indicator no longer overflows into a scrollbar. In kanso-ui and react-native-kanso-ui it is `Tabs`.
