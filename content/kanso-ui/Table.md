# Table

A grid of rows and columns with optional sorting, selection, column resizing, a sticky header and a footer row.

Material Design has no current data table page, so the geometry follows the archived Material Design data tables page: a 56px header row in a medium weight, 52px body rows, 16px of padding on each side of a cell and an arrow beside the sorted column's name. Its colour roles and state layers are the current system's, the same hover, pressed and selected treatment a list row takes. It is built on React Aria's `Table`.

## When to use

- Records compared across several attributes, read in columns.
- Reach for **List** or **ListBox** when each row is one thing with a headline and a supporting line rather than a run of cells.

## What you provide

- An accessible name: `aria-label` or `aria-labelledby`.
- `Table.Header` with `Table.Column` entries, one of them marked `isRowHeader` so a screen reader can read a row by it.
- `Table.Body` with `Table.Row` entries, each holding one `Table.Cell` per column.
- An `id` on every row and every column. They share one namespace, so keep the two sets apart (for example, prefix column ids with `col`); a shared value drops every column.
- A surface around it if it needs one, such as an outlined Card with no padding.

## Props

Extends React Aria's `Table` props.

- `selectionMode`: `'none' | 'single' | 'multiple'`, with `selectedKeys` and `onSelectionChange`, or `defaultSelectedKeys`. `disabledKeys` fades rows that cannot be selected.
- `sortDescriptor` with `onSortChange`: which column is sorted and in which direction. Sorting the rows is the call site's job; the table draws them in the order given.
- `stickyHeader`: holds the header row in place while rows scroll under it. Needs the table inside something that scrolls.
- `resizable`: lets columns marked `resizable` be dragged. A resizable table sizes to its columns, and its container fills the width and scrolls; the edge with columns past it fades, so a reader can tell there is more. `onResize` and `onResizeEnd` report every column's width.
- `selectLabel`, `selectAllLabel`, `resizeLabel`: screen-reader names for the row checkboxes, the select-all checkbox and the resize handles. They default to React Aria's "Select", "Select All" and "Resizer".

## Parts

- `Table.Header`: the header row holding the columns, with a rule under it.
- `Table.Column`: one column; its children are its name. `isRowHeader` marks the column a row is read by, `allowsSorting` makes the header cell the control that sorts, `selection` draws the select-all checkbox, and `resizable` draws a drag handle at its trailing edge (with `defaultWidth`, `minWidth` and `maxWidth`). `align`: `'start' | 'end'`, default `'start'`; `end` is for a column of numbers, setting the name against the end padding with the sort arrow before it.
- `Table.Body`: the rows. `renderEmptyState` is what it shows when there are none.
- `Table.Row`: one row, with an `id`. `onAction` runs when it is pressed.
- `Table.Cell`: one cell. `selection` draws the row's checkbox in place of its content. `align`: `'start' | 'end'` — give it its column's value, since a cell does not follow the header on its own.
- `Table.Footer`: a row under the body for totals and the like, kept out of selection and keyboard navigation.
- `Table.LoadMore`: the row shown while more rows are fetched, placed inside `Table.Body` after the rows. React Aria calls `onLoadMore` when it comes into view and draws it only while `isLoading`.

## Example

```jsx
const { Table } = window.KansoLabsKansoUi
<Table aria-label="Label" selectionMode="multiple">
  <Table.Header>
    <Table.Column id="colSelect" selection />
    <Table.Column id="colName" isRowHeader>Label</Table.Column>
    <Table.Column id="colValue">Value</Table.Column>
  </Table.Header>
  <Table.Body>
    <Table.Row id="first">
      <Table.Cell selection />
      <Table.Cell>First item</Table.Cell>
      <Table.Cell>01</Table.Cell>
    </Table.Row>
  </Table.Body>
</Table>
```

Spec: no current Material Design page; follows the archived data tables page, https://m2.material.io/components/data-tables
