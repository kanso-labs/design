# Breadcrumbs

A trail of links back up a hierarchy, ending at the page you are on.

It follows Kanso's Breadcrumbs page. The trail is an ordered list inside a `<nav>` landmark named "Breadcrumbs", in the reader's language, which is what a screen reader announces as the trail and counts the levels of. React Aria makes the last item the current one and marks it `aria-current="page"`; it is drawn as text, not a link, in `ink` at weight 600 with no underline, so the weight and the missing rule tell it from the links and colour is never the only cue.

The row is 14/20 in the plain face at weight 500 in `ink-muted`, with 6px between its parts. Every earlier item is the library's `Link` in the row's colour, underlined in `outline` in every state and at least 32px tall, with Kanso's 2px focus ring of `focus-ring` 2px outside, and followed by an 18px chevron in `ink-muted`, hidden from a screen reader, that points further in and mirrors in right-to-left layouts. The row wraps rather than cutting a name short. The trail has no motion.

## When to use

- At the top of a page deep in a hierarchy, to show where it sits and give a
  way back to each level above it.
- Below a destination of a product on the web, for the pages deeper than a
  `NavigationPane` holds. For an app's top-level destinations, use
  `NavigationBar` or `NavigationPane`.

## What you provide

- Nothing to name it: the landmark is "Breadcrumbs" in the reader's language.
  An `aria-label` or `aria-labelledby` given to the trail names the landmark
  instead.
- One `Breadcrumbs.Item` per level, in order. Give each an `href`, except the
  last, which is never a link.
- For a page that routes on its own, give each item an `id` and the trail an
  `onAction`, which reports the key that was pressed.

## Props

Extends React Aria's `Breadcrumbs`.

- `isDisabled`: disables every link in the trail, which fade together with
  their chevrons to `ink` at the 38% disabled opacity, `GrayText` under forced
  colours. Kanso's page draws no disabled trail; this is the library's own
  disabled treatment. The current item keeps its full colour.
- `onAction`: called with the pressed item's key, for items without an `href`.
- `className`, `style` and `ref` land on the list, inside the landmark.

## Parts

### `Breadcrumbs.Item`

- `children`: the item's label.
- `href`: where it leads. Leave it out on the current item, and on items the
  trail's `onAction` handles.
- `id`: the key `onAction` reports.
- `rel` and `target`: passed to the link.

## Example

```jsx
const { Breadcrumbs } = window.KansoLabsKansoUi
<Breadcrumbs>
  <Breadcrumbs.Item href="#first">First item</Breadcrumbs.Item>
  <Breadcrumbs.Item href="#second">Second item</Breadcrumbs.Item>
  <Breadcrumbs.Item>Third item</Breadcrumbs.Item>
</Breadcrumbs>
```

Spec: Kanso's Breadcrumbs page; Material Design has no breadcrumbs page.
