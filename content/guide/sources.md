# Where each part comes from

Kanso was made by taking what each of four public design systems does best and fitting it to Kanso Labs' brand. This page keeps the record, so later changes can be judged against the reason a part was taken.

## Material Design

- **Colour roles:** every fill has a matching text role, and dark is the same roles at other tones. Kanso UI's components read Material Design's role names, each a reference to a Kanso colour.
- **Shape as meaning:** the status marks and the corner scale.
- **The expressive part of Material 3 Expressive, kept on purpose:** controls that change shape as they are pressed and selected, groups whose pressed button widens while its neighbours give way, and its expressive components (button groups, the split button, the FAB menu, the loading indicator, toolbars). Kanso gives them its own colour and type.
- **Components:** the extended FAB, the navigation bar with its pill, the adaptive move from bar to pane. Families that have not moved to Kanso yet follow their Material Design spec pages.
- **Motion:** springs for spatial changes, short fades for effects.
- **Left out of Material 3 Expressive:** its oversized sizes (96px and 136px buttons) and its more vibrant colour. Kanso's colour stays ink, paper and one colour per product.
- **Touch targets** of 48dp.

## Adobe Spectrum 2

- **Colour by contrast:** each colour is chosen for the ratio it must reach on its ground, in each theme.
- **Status language:** the status light (a dot with a label), which Kanso turns into shape marks; the meter; the inline alert with an icon and a bold lead.
- **Attention hierarchy:** one accent call to action per view.
- **Labels above fields** and segmented controls for small choices.
- **React Aria,** the accessibility layer of React Spectrum, which Kanso UI is built on.

## Wise

- **The number as the hero:** the balance first and large.
- **The spotlight:** a single card in the brand colour for what matters now.
- **Statement rows:** an avatar or icon, a title, a meta line and a signed amount.
- **A plain, human voice** about money.

## Microsoft Fluent 2

- **Layered surfaces** with soft two-layer shadows instead of borders.
- **Personas:** people as initials with one stable style everywhere.
- **Density:** compact on the web, comfortable on touch.
- **Token layers:** global values, semantic roles, component use.
- **The web shell:** a navigation pane with a selection indicator, search at the top.

## Kanso Labs' own

- **Ink and paper** from the brand, and no colour of the company's own.
- **One colour per product,** and the base's accent is ink.
- **Roboto Serif, Flex and Mono,** the brand's three faces, with the serif as the voice.
- **Material Symbols Rounded** for every icon.

## What was left out

- Apple's Liquid Glass and IBM Carbon were tried and turned down.
- Polaris's bevelled buttons were tried as an option and not taken.
- No component copies another company's look, logo or proprietary font.
