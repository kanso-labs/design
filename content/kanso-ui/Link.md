# Link

A navigational link that takes its size and face from the text it sits in.

Material Design has no inline link, so this follows the nearest component, the text button: its label's primary colour on no container, and the disabled treatment every page gives content. What says it can be followed is its own underline, a 1px rule that turns fully primary on hover.

## When to use

- For navigation inside running text, a footer, a breadcrumb trail or a nav.
- Keep `underline` at its default in prose: without the rule, colour alone separates the link from the sentence, which some readers cannot see.
- Reach for `Button` with `href` when the link should look like a control standing on its own, and `Breadcrumbs` for a trail of links to the current page.

## What you provide

- `children`: the link text, naming where it leads.
- `href`. Without one, or while disabled, it renders a span announced as a link, since a disabled anchor is no link at all.
- Surrounding text, usually a `Text`, to set its size and face.

## Props

Extends React Aria's `Link`, so `onPress` fires for pointer, touch and keyboard alike, `target`, `rel` and `isDisabled` work as there, and a `RouterProvider` above it turns a navigation into a client-side one. A `Breadcrumbs` or `Menu` around it reaches it through context. Every `aria-*` prop is forwarded to the element.

- `tone`: `'primary' | 'inherit'`, default `'primary'`. `primary` marks the link out from the text around it; `inherit` takes the surrounding colour and leans on the underline, for places already understood to be links.
- `underline`: `'always' | 'hover' | 'none'`, default `'always'`. `hover` and `none` are for links whose position already announces them, such as a row of footer links.
- `render`: React Aria's function form, handed the anchor's props to spread onto an element of your own.

A long address breaks rather than widening the page.

## Example

```jsx
const { Link, Text } = window.KansoLabsKansoUi

<Text block variant="bodyLarge">
  A paragraph of supporting copy with <Link href="#first">a link inside it</Link>.
</Text>

<Link href="#first" tone="inherit" underline="hover">First item</Link>
```

Spec: no Material Design counterpart; it follows the text button's colour roles, https://m3.material.io/components/buttons/specs
