import assert from 'node:assert/strict'
import { test } from 'node:test'

import { propsOf } from './declarations.ts'

// The shape both libraries emit: an intersection of what a component takes
// from elsewhere and its own members, each after its documentation comment.
const button = `import type { ButtonProps as AriaButtonProps } from 'react-aria-components';
export type ButtonProps = (AriaButtonProps & {
    /**
     * How much the button stands out.
     * @default 'filled'
     */
    variant?: 'filled' | 'tonal' | 'outlined';
    /** What the button says. */
    children: React.ReactNode;
});
export declare function Button(props: ButtonProps): JSX.Element;
`

const select = `export type SelectProps<T extends object = object> = Omit<AriaSelectProps<T>, 'children'> & {
    /** The field's name, shown above it. */
    label: string;
};
`

test('propsOf reads each member, its comment, default and whether it is required', () => {
  const found = propsOf(button, 'Button')
  assert.ok(found)
  assert.deepEqual(found.extends, ['AriaButtonProps'])
  assert.deepEqual(
    found.props.map((prop) => [prop.name, prop.required, prop.default]),
    [
      ['children', true, null],
      ['variant', false, "'filled'"],
    ].sort(),
  )
  assert.equal(
    found.props.find((prop) => prop.name === 'variant')?.description,
    'How much the button stands out.',
  )
})

test('propsOf reads a generic alias', () => {
  const found = propsOf(select, 'Select')
  assert.ok(found)
  assert.deepEqual(
    found.props.map((prop) => prop.name),
    ['label'],
  )
})

test('propsOf is null where the component has no props type', () => {
  assert.equal(propsOf(button, 'Card'), null)
})
