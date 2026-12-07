# Link

A navigational link that takes its size and face from the text it sits in.

It is Kanso's link, drawn in the product's accent, which is ink on a page with no product colour. What says it can be followed is its underline: a 1px rule 3px below the text, in every state, that thickens to 2px on hover, so colour is never the only thing separating it from the sentence. Focus is Kanso's ring, and a disabled link takes Kanso's disabled ink.

## When to use

- For navigation inside running text, a footer, a breadcrumb trail or a nav.
- `tone="inherit"` for a quiet link in supporting lines and captions, where the accent would compete with the screen's one highlighted action.
- Reach for `Button` with `href` when the link should look like a control standing on its own, and `Breadcrumbs` for a trail of links to the current page.

## What you provide

- `children`: the link text, naming where it leads.
- `href`. Without one, or while disabled, it renders a span announced as a link, since a disabled anchor is no link at all.
- Surrounding text, usually a `Text`, to set its size and face.

## Props

Extends React Aria's `Link`, so `onPress` fires for pointer, touch and keyboard alike, `target`, `rel` and `isDisabled` work as there, and a `RouterProvider` above it turns a navigation into a client-side one. A `Breadcrumbs` or `Menu` around it reaches it through context. Every `aria-*` prop is forwarded to the element.

- `tone`: `'primary' | 'inherit'`, default `'primary'`. `primary` is Kanso's link, in the accent; `inherit` is its quiet link, in the colour of the text around it, still underlined.
- `underline`: `'always'`, the default and Kanso's link. `hover` and `none` are deprecated and still draw as before, since Kanso never drops the underline; use `tone="inherit"` for a calmer line.
- `render`: React Aria's function form, handed the anchor's props to spread onto an element of your own.

A long address breaks rather than widening the page.

## Example

```jsx
const { Link, Text } = window.KansoLabsKansoUi

<Text block variant="bodyLarge">
  A paragraph of supporting copy with <Link href="#first">a link inside it</Link>.
</Text>

<Link href="#first" tone="inherit">First item</Link>
```

Spec: no Material Design counterpart; it follows Kanso's link, nearest the text button, https://m3.material.io/components/buttons/specs
