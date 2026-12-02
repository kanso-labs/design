# ProgressIndicator

A progress indicator shows that the app is working on something the person asked for: a bar where the result will appear, or a spinner for a short wait in a small space.

## When to use

- Use the determinate bar when you know how much is done: uploading a receipt photo, 64%.
- Use the indeterminate bar or a spinner when you don't: syncing the Home group, loading receipts.
- Show it only once the wait passes 500 ms, so fast loads don't flash.
- Don't use it for a value against a goal, such as focus minutes or doses: use Meter. Don't cover a whole screen for a short task: keep the page usable and show the bar where the result will land.

## Anatomy

1. Label: what is loading ("Loading receipts").
2. Track (`k-progress`): 4 px, `container`.
3. Bar (`k-progress__bar`): `accent`.
4. Value, optional, in figures: "64%".
5. Spinner (`k-spinner`): a `container` ring with an `accent` arc.

## Variants

- Determinate: `k-progress` with `k-progress__bar` at the width done.
- Indeterminate: `k-progress--indeterminate`; the bar slides across the track.
- Spinner: `k-spinner` (24 px) in rows, buttons and small areas; `k-spinner--lg` (40 px) for a region or a section of a page.

## States

- In progress: the bar grows; when the share is unknown, it slides or the spinner turns.
- Done: remove the indicator and show the result. Confirm with Snackbar only when the result is out of view.
- Failed: remove it and show an InlineAlert (`k-alert--critical`) with a way to try again.
- Reduced motion: the indeterminate bar stands still as a full, lighter bar, and the spinner slows to one turn every 2.4 s, so it still shows that work is going on.

## Accessibility

- `role="progressbar"` with a name: `aria-labelledby` the visible label, or `aria-label="Loading receipts"` on a spinner shown alone.
- Determinate: `aria-valuemin="0"`, `aria-valuemax="100"` and `aria-valuenow`. Indeterminate: leave `aria-valuenow` out.
- Set `aria-busy="true"` on the region that is loading, and announce the end or the failure in a polite live region (`role="status"`).
- Contrast: the `accent` bar is 7.3:1 on paper in light and 9.0:1 in dark, and 6.3:1 and 6.8:1 on the `container` track (computed from the tokens). The track is decorative; the label and value carry the meaning.
- Motion: stop every indicator the moment the work ends (WCAG 2.2.2, Pause, Stop, Hide). Under `prefers-reduced-motion` the bar stops and the spinner slows, as above.

## Do and don't

- Do say what is loading: "Loading receipts", not "Loading".
- Do switch to the determinate bar as soon as you know the share.
- Don't show more than one spinner on a screen.
- Don't leave a spinner turning after an error: replace it with the message.

## What you provide

- The label, the value from 0 to 100 (or none when unknown), and the spinner size.

## Tokens

`accent`, `container`, `ink-muted`, `font-plain`, `font-mono`; motion from bundle.css: `--k-ease-standard`.

## In code

`k-progress`, `k-progress__bar`, `k-progress--indeterminate`, `k-spinner`, `k-spinner--lg`. The label row reuses the meter's head (`k-meter__head`, `k-meter__value`), since bundle.css has no label row for progress.

Maps to ProgressIndicator in kanso-ui and react-native-kanso-ui; `k-spinner` is the Kanso look of LoadingIndicator.
