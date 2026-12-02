# RadioGroup

A radio group asks for exactly one choice from two to five options that stay in view, such as when a reminder should go off.

## When to use

- Use it for one choice from two to five options people compare at a glance: "At the time", "15 min before", "1 hour before".
- Don't use it for more options or a list that grows: use Select. To switch a view, use SegmentedControl; for any number of choices, Checkbox; for one setting on or off, Switch.

## Anatomy

1. Legend (`k-group__legend`): the question, "Remind me".
2. Radio: a 20px circle with a 2px `outline` ring on `surface`.
3. Dot: 10px of `ink` in the chosen radio, whose ring turns `ink`.
4. Label: the option, with an optional detail after it in `font-mono`, like the time "14:45".
5. Reason (optional): under a disabled option, saying why.

## Variants

- Stacked group (`k-group` on the `<fieldset>`, `k-radio` on each option): the only layout, so long labels wrap without crowding.
- With details: a time or a count after the label, in `k-mono k-muted`.

## States

- Not chosen: an empty `outline` ring.
- Chosen: the ring turns `ink` and a dot fills its centre. Shape and fill, not hue.
- Hover: the pointer turns into a hand.
- Focus: a 2px `focus-ring` ring 2px outside the circle.
- Disabled: ring and label drop to `ink` at 38% (`state-disabled-content`), with the reason underneath (`k-radio__reason`): "It’s already 14:32, so 1 hour before has passed".
- Error: rare, since a group starts with a choice. When nothing is chosen and an answer is required, the message goes under the group with the `error` icon.

## Accessibility

- Role and name: native radios sharing one `name`, in a `<fieldset>` whose `<legend>` names the group; each `<label>` names its option.
- Keyboard: Tab enters the group on the chosen option and leaves in one stop. The arrow keys move and choose at once, skipping disabled options; Space chooses the focused one.
- Disabled: tie the reason to the radio with `aria-describedby`.
- Targets: the whole label row, at least 48px (`size-control-lg`).
- Contrast (light, dark): ring `outline` on `paper` 3.3 and 5.6:1; dot and chosen ring `ink` on `surface` 17.4 and 14.4:1; label `ink` on `paper` 16.7 and 15.9:1; detail `ink-muted` on `paper` 6.4 and 8.9:1; focus ring 7.3 and 9.0:1.
- Motion: none.

## Do and don't

- Do start with the most common safe choice selected, like "15 min before".
- Do keep options short and parallel.
- Do show what an option means when it helps, like the time it goes off.
- Do say why an option is unavailable.
- Don't use radios to start an action or open another page.
- Don't put options side by side; stack them so long labels wrap cleanly.

## What you provide

- Legend, and a `name` for the group.
- Options: label, value, an optional detail, and disabled with its reason.
- The chosen value.

## Tokens

`paper`, `surface`, `ink`, `ink-muted`, `outline`, `focus-ring`, `size-control-lg`, `space-xs`, `space-md`, `space-3xl`, `state-disabled-content`, `font-plain`, `font-mono`.

## In code

`k-group`, `k-group__legend`, `k-radio`, `k-mono` and `k-muted` for a detail, and `k-radio__reason`.

`RadioGroup` in kanso-ui and react-native-kanso-ui, restyled to this language.
