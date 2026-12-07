# Implementation

How Kanso reaches code, and where Kanso UI stands on the way.

## Where it stands

- **Tokens: done.** kanso-ui-core holds Kanso's tokens: kanso-ui 0.60.2 and react-native-kanso-ui 0.23.3 both build from kanso-ui-core 0.8.1. Kanso's own names sit beside Material Design's: `kui-color-paper`, `kui-color-ink`, `kui-color-accent`, `kui-spacing-kanso-*`, `kui-radius-kanso-*`, `kui-shadow-kanso-*`, `kui-sizing-kanso-*`, `kui-typography-t-*`. Every Material Design role is a reference to a Kanso colour (`kui-color-surface` is paper, `kui-color-on-surface` is ink, `kui-color-on-surface-variant` is ink-muted, `kui-color-primary` is accent), so the components drew in Kanso's colours the day the tokens landed.
- **Product colours: generic.** No product's colour lives in Kanso UI. A product defines its palette with `defineProductTheme`, from kanso-ui-core 0.6.1, and both libraries draw the same theme: kanso-ui 0.54.0 with `ThemeScope`'s `productTheme` and `productThemeStyle`, and react-native-kanso-ui 0.20.0 with `ThemeScope`'s `productTheme`, since a phone has no `<html>` to style. The stories show it with the sample, violet.
- **Type: the faces are in place.** Both libraries ship Roboto Serif, Flex and Mono, and Kanso's scale is published as `--kui-typography-t-*`. `Text` moves from the 15 Material Design roles to Kanso's scale with the type release.
- **Components: family by family.** Each component takes the look and states on its Kanso page with its family's release, keeping its name and props where they exist. Actions are in Kanso in both libraries, since kanso-ui 0.54.0 and react-native-kanso-ui 0.19.0: `Button`, `ButtonGroup`, `IconButton`, `Fab`, `Link`, `SplitButton` and `FabMenu`. Selection and inputs are in Kanso in kanso-ui since 0.55.0: `Checkbox`, `CheckboxGroup`, `RadioGroup`, `Switch`, `Chip`, `ChipGroup`, `SegmentedButton` and `Slider`; and the field chrome with `TextField`, `TextArea`, `NumberField`, `SearchField`, `Select`, `ComboBox` and `Autocomplete`, which `DateField`, `TimeField`, `ColorField`, `TokenField`, `DatePicker`, `DateRangePicker` and `TimePicker` draw around their own parts. In kanso-ui, content is in Kanso since 0.56.0: `Avatar`, `Badge`, `Card`, `Separator`, `ListItem`, `List` and `Table`, with `StatusMark` and `InlineAlert` new. Status since 0.57.0: `Meter`, `ProgressIndicator`, `LoadingIndicator` and `Tag`, with `Figure` and `SpotlightCard` new and fields in a `Toolbar` at Kanso's compact density. `Dialog` and `Sheet` since 0.58.0; `Snackbar`, `Tooltip` and `EmptyState` since 0.59.0; and navigation since 0.60.0: `AppBar`, `Breadcrumbs`, `Tabs`, `Menu` and `NavigationBar`, with `NavigationPane` new. A component not yet in a family keeps its current look, which follows its Material Design spec page.

## What changes name

| Kanso | Kanso UI |
| --- | --- |
| Divider | `Separator` draws Divider's look, and its `label` the now line. |
| SegmentedControl | `SegmentedButton` draws SegmentedControl's look. |
| Figure | Built in kanso-ui, to set the hero number and every other figure; coming in react-native-kanso-ui. |
| NavigationPane | Built in kanso-ui and react-native-kanso-ui, in place of `NavigationRail` and `NavigationTree`, which are deprecated. |
| StatusMark, InlineAlert | Built under these names in kanso-ui and react-native-kanso-ui. |
| SpotlightCard | Built in kanso-ui; coming in react-native-kanso-ui. |

`EmptyState` draws Kanso's status marks since kanso-ui 0.59.0.

## Rules for code

- Read colours, sizes and fonts from the tokens; never hard-code a value a token holds.
- Keep this system's component names, so designs, docs and code say the same thing.
- Every component change updates its page here: the guidelines and the preview are the contract. Each family's pull request brings its own pages, through the daily sync.
- Check both themes, keyboard use, a right-to-left locale and a screen reader before a component ships.
