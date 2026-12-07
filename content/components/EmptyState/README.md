# EmptyState

An empty state takes the place of a list or page that has nothing in it yet: it says what is missing in plain words and offers the next step, such as "No files yet" with "Attach file".

## When to use

- Use when a list or page has no items at all: a new project without files, a task list nobody has added to.
- Use the same layout, with the reason and a retry button, when a whole screen cannot load.
- Don't use it for a filter that finds nothing: say so in the list's place ("Nothing in Payments today") and offer "Show all".
- Don't use it while content loads (use `k-spinner` with a label) or after a failed action (use a critical inline alert, `k-alert--critical`).

## Anatomy

1. Container (`k-empty`): a centred column, 32px above and below, 20px at the sides.
2. Marks (`k-empty__marks`): the four status marks in their outlined "next" state, circle, pill, diamond and square (`k-mark k-mark--lg … is-next`). They are the only picture.
3. Title (`k-empty__title`): what is missing, in the voice face (`t-section`, 22px light).
4. Body (`k-empty__body`): one sentence on what will appear and why it helps, `ink-muted`, at most 320px wide.
5. Action: one button that starts the next step.

## Variants

- In a card: `k-empty` inside `k-card k-card--flush`, where the list would be. On the page: `k-empty` straight on `paper`.
- Action: `k-btn--accent` when it is the screen's one highlighted action, as here; `k-btn--tonal` when another action on the screen already holds the accent.

## States

- The empty state has no states of its own; its button has rest, hover, pressed (it scales to 98%) and focus.
- When the first item arrives, the list takes its place.

## Accessibility

- The title is a heading at its section's level (`h2` on a page, `h3` in a card); the body is a paragraph.
- The marks carry no information here, so their row is `aria-hidden="true"`; the title says what is empty.
- The button's label names the outcome ("Attach file"); its icon is `aria-hidden="true"`.
- Targets: the button is 48px tall (`size-control-lg`).
- Contrast, on `surface`: the title, `ink`, 17.4:1 in light and 14.4:1 in dark; the body, `ink-muted`, 6.7:1 and 8.1:1; the marks' `ink` outline, the same 17.4:1 and 14.4:1; the button's label, `on-accent` on `accent`, 7.6:1 and 7.7:1; the focus ring, 7.6:1 and 8.2:1.
- Motion: only the button's press, which `prefers-reduced-motion: reduce` removes.

## Do and don't

- Do use the status marks as the picture, never an illustration, a mascot or an emoji.
- Do name what is missing in the title and the outcome in the body: "Attach the first file and it shows up here."
- Do offer exactly one next step, labelled with a verb.
- Don't joke, blame or apologise, and don't use exclamation marks.
- Don't show an empty state before you know the list is empty.

## What you provide

- The title, the body sentence, the action's label, icon name (`attach_file`) and handler, and where it sits: in a card or on the page.

## Tokens

`surface`, `paper`, `ink`, `ink-muted`, `accent`, `on-accent`, `focus-ring`, `shadow-1`, `radius-2xl`, `radius-pill`, `space-sm`, `space-md`, `space-xl`, `space-3xl`, `size-control-lg`, `font-voice`, `font-plain`, `t-section`.

## In code

`k-empty`, `k-empty__marks`, `k-empty__title` and `k-empty__body`, with `k-mark k-mark--lg` plus `k-mark--circle`, `k-mark--pill`, `k-mark--diamond` and `k-mark--square`, each with `is-next`, and `k-btn k-btn--accent`. New in Kanso. kanso-ui (since 0.50.0) and react-native-kanso-ui (since 0.15.0) build it as `EmptyState`, in Kanso's look since kanso-ui 0.59.0 and react-native-kanso-ui 0.22.0.
