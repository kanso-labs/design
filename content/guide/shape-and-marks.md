# Shape and marks

Kanso uses shape for two things: corners that say how a thing behaves, and status marks that say what a thing is. Both keep the set small.

## Corners

| Token | Value | Shapes |
| --- | --- | --- |
| `kui-radius-kanso-xs` | 4px | Small marks and meter segments. |
| `kui-radius-kanso-sm` | 8px | Tooltips, group avatars, thumbnails. |
| `kui-radius-kanso-md` | 12px | Text fields, menus, snackbars, inline alerts, navigation pane items. |
| `kui-radius-kanso-lg` | 16px | The FAB; cards in a dense web grid. |
| `kui-radius-kanso-xl` | 20px | Cards on the web. |
| `kui-radius-kanso-2xl` | 24px | Cards on phones. |
| `kui-radius-kanso-3xl` | 28px | The spotlight card, dialogs, the top of a sheet. |
| `kui-radius-kanso-pill` | 999px | Every button, chip, badge, segmented control and the search field. |

The rule of thumb: what you press is a pill, what holds content has a clear corner, and the larger the container, the larger the corner.

Pressed controls tighten slightly and spring back when released: the FAB moves from `radius-lg` to `radius-md`. `Button` tightens while pressed today; the FAB takes it with its family.

The components still draw on Material Design's corners, `kui-radius-none` to `kui-radius-xl` (28px) with `kui-radius-pill` and `kui-radius-circle`, until each family takes Kanso's with its release.

## Status marks

A status mark is a small shape that leads a row, a table cell or a meter. It is the system's way of telling kinds of thing apart without colour. `StatusMark` draws them in kanso-ui since 0.56.0 and in react-native-kanso-ui since 0.21.0, the mark with its label, and `EmptyState` draws the four together.

| Shape | Corner | Stands for |
| --- | --- | --- |
| Circle | full | A product's first kind of thing |
| Pill | half the height | Its second |
| Diamond | `kui-radius-kanso-xs`, turned 45° | Its third |
| Square | `kui-radius-kanso-xs` | Its fourth |

A product might map them to an event, a session, a payment and a task.

| State | Looks |
| --- | --- |
| Done | Filled `kui-color-ink` |
| Next | Ink outline, empty |
| Now | Filled `kui-color-accent` |
| Late | `kui-color-caution` outline over a caution hatch at 135°, as a meter's late segment |
| Missed | Ink outline crossed by one stroke: past and not done |
| Skipped | `kui-color-ink-muted` outline with a bar across it: chosen not to do |
| Caution | Filled `kui-color-caution`: needs attention without being late |

The large mark, `StatusMark`'s `xl`, is a 24px box with 2px outlines that holds a glyph: a check on done, a cross on missed, a minus on skipped, or one the product gives. Late holds none, since the hatch leaves it no room.

- Do pair each mark with its label ("Event · late"), and hide the mark from screen readers.
- Do keep a product's mapping the same everywhere. Another product maps its own four kinds to the same four shapes.
- Don't add new shapes for a fifth kind: use a word, or split the view.
- Don't use the marks as bullets or decoration.

## Avatars

People are circles; groups are rounded squares (`kui-radius-kanso-sm`). A person keeps one avatar style everywhere: the signed-in person in ink, others in the tonal container, or accent-soft where a product needs them to stand out. `Avatar` draws people as circles at `sm`, `md` and `lg`, with a `tone` for its fill.
