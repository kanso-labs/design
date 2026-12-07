# Table

A grid of rows and columns with optional sorting, selection, column resizing, a sticky header and a footer row.

It is Kanso's compact table. Material Design has no current data table page, so the structure follows the archived Material Design data tables page: 16px of padding on each side of a cell and an arrow beside the sorted column's name. The header row is 40px in `ink-muted` at 13 on 18, and the body rows 44px at 14 on 20 with `divider` hairlines between them. A column of `align="end"` cells is set in mono at weight 500 with tabular digits, under a header in the plain face. A row no press acts on takes `surface-sunken` under a hovering pointer, a selected row is `accent-soft`, and focus rings inside a row, a cell and a header are 2px of `focus-ring` 2px in from the edge. A `caption` draws the table's title over it in the voice face. It is built on React Aria's `Table`.

## When to use

- Records compared across several attributes, read in columns.
- Reach for **List** or **ListBox** when each row is one thing with a headline and a supporting line rather than a run of cells.

## What you provide

- An accessible name: a `caption`, which also draws Kanso's title over the table, or `aria-label` or `aria-labelledby`.
- `Table.Header` with `Table.Column` entries, one of them marked `isRowHeader` so a screen reader can read a row by it.
- `Table.Body` with `Table.Row` entries, each holding one `Table.Cell` per column.
- An `id` on every row and every column. They share one namespace, so keep the two sets apart (for example, prefix column ids with `col`); a shared value drops every column.
- A surface around it if it needs one, such as an outlined Card with no padding.

## Props

Extends React Aria's `Table` props.

- `caption`: the table's title, drawn over it in the voice face at 22 on 28, and the name a screen reader gives the table unless an `aria-label` or `aria-labelledby` names it instead. With a caption, the caption and the table sit in one wrapper, which takes the call site's `ref` and a value `className` and `style`; a function `className` or `style` stays on the table.
- `selectionMode`: `'none' | 'single' | 'multiple'`, with `selectedKeys` and `onSelectionChange`, or `defaultSelectedKeys`. `disabledKeys` fades rows that cannot be selected.
- `sortDescriptor` with `onSortChange`: which column is sorted and in which direction. Sorting the rows is the call site's job; the table draws them in the order given.
- `stickyHeader`: holds the header row in place while rows scroll under it. Needs the table inside something that scrolls.
- `resizable`: lets columns marked `resizable` be dragged. A resizable table sizes to its columns, and its container fills the width and scrolls; the edge with columns past it fades, so a reader can tell there is more. `onResize` and `onResizeEnd` report every column's width.
- `selectLabel`, `selectAllLabel`, `resizeLabel`: screen-reader names for the row checkboxes, the select-all checkbox and the resize handles. They default to React Aria's "Select", "Select All" and "Resizer".

## Parts

- `Table.Header`: the header row holding the columns, with a rule under it.
- `Table.Column`: one column; its children are its name. `isRowHeader` marks the column a row is read by, `allowsSorting` makes the header cell the control that sorts, `selection` draws the select-all checkbox, and `resizable` draws a drag handle at its trailing edge (with `defaultWidth`, `minWidth` and `maxWidth`). `align`: `'start' | 'end'`, default `'start'`; `end` is for a column of numbers, set in mono with tabular digits, with the name against the end padding and the sort arrow before it.
- `Table.Body`: the rows. `renderEmptyState` is what it shows when there are none.
- `Table.Row`: one row, with an `id`. `onAction` runs when it is pressed.
- `Table.Cell`: one cell. `selection` draws the row's checkbox in place of its content. `align`: `'start' | 'end'` — give it its column's value, since a cell does not follow the header on its own.
- `Table.Footer`: a row under the body for totals and the like, kept out of selection and keyboard navigation.
- `Table.LoadMore`: the row shown while more rows are fetched, placed inside `Table.Body` after the rows. React Aria calls `onLoadMore` when it comes into view and draws it only while `isLoading`.

## Example

```jsx
const { Table } = window.KansoLabsKansoUi
<Table caption="Headline" selectionMode="multiple">
  <Table.Header>
    <Table.Column id="colSelect" selection />
    <Table.Column id="colName" isRowHeader>Label</Table.Column>
    <Table.Column id="colValue" align="end">Value</Table.Column>
  </Table.Header>
  <Table.Body>
    <Table.Row id="first">
      <Table.Cell selection />
      <Table.Cell>First item</Table.Cell>
      <Table.Cell align="end">01</Table.Cell>
    </Table.Row>
  </Table.Body>
</Table>
```

Spec: Kanso's table; no current Material Design page, so the structure follows the archived data tables page, https://m2.material.io/components/data-tables
