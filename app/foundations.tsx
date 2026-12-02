import {
  Button,
  ButtonGroup,
  Card,
  FabMenu,
  IconButton,
  ListBox,
  SearchField,
  Select,
  Stack,
  Text,
  TextField,
} from '@kanso-labs/kanso-ui'
import { useMemo, useState } from 'react'

import { Icon } from './components/marks'
import type { Colour, Scalar, TypeStyle } from './tokens'
import { contrast, ratio } from './tokens'

// The live parts of the Foundations pages: what a page about colour, type,
// shape, elevation, motion or icons can show better than it can say. Each is
// drawn from the tokens kanso-ui ships, or with kanso-ui's own components, so
// it shows the system as it is. Every moving part honours reduced motion:
// kanso-ui's components on their own, the site's demos through layout.css.

function Caption({ children }: { children: React.ReactNode }) {
  return (
    <Text block tone="muted" variant="bodyMedium">
      {children}
    </Text>
  )
}

/** Two colours' contrast in light and dark, and whether each meets AA. */
export function ContrastChecker({ colours }: { colours: Colour[] }) {
  const names = colours.map((colour) => colour.name)
  const [text, setText] = useState(names.includes('ink') ? 'ink' : names[0]!)
  const [ground, setGround] = useState(
    names.includes('paper') ? 'paper' : names[1]!,
  )
  const find = (name: string) => colours.find((colour) => colour.name === name)!

  const options = (
    <>
      {names.map((name) => (
        <ListBox.Item id={name} key={name}>
          {name}
        </ListBox.Item>
      ))}
    </>
  )

  return (
    <Card className="lab" variant="outlined">
      <Stack gap="lg">
        <Text render={<h3 />} variant="titleLarge">
          Check a pair
        </Text>
        <div className="lab__controls">
          <Select
            label="Text or mark"
            onChange={(key) => setText(String(key))}
            options={options}
            value={text}
          />
          <Select
            label="On"
            onChange={(key) => setGround(String(key))}
            options={options}
            value={ground}
          />
        </div>
        <div className="lab__pairs">
          {(['light', 'dark'] as const).map((scheme) => {
            const fore = find(text).value[scheme]
            const back = find(ground).value[scheme]
            const found = contrast(fore, back)
            const verdict =
              found === null
                ? 'Not measurable'
                : found >= 4.5
                  ? 'Meets AA for text'
                  : found >= 3
                    ? 'Meets AA for large text, marks and boundaries only'
                    : 'Fails AA'
            return (
              <div className="lab__pair" key={scheme}>
                <div
                  className="lab__sample"
                  style={{ background: back, color: fore }}
                >
                  <span className="lab__sample-text">Aa 1 h 32 late</span>
                </div>
                <Text block variant="titleSmall">
                  {scheme === 'light' ? 'Light' : 'Dark'}:{' '}
                  {found === null ? 'n/a' : ratio(found)}
                </Text>
                <Text block tone="muted" variant="bodySmall">
                  {verdict}
                </Text>
              </div>
            )
          })}
        </div>
      </Stack>
    </Card>
  )
}

/** Kanso's type styles, set in whatever the reader types. */
export function TypeScale({ styles }: { styles: TypeStyle[] }) {
  const [sample, setSample] = useState('')
  return (
    <Stack gap="lg">
      <div className="lab__narrow">
        <TextField
          description="Every style below sets it, at its own size, weight and family. Empty, each shows its own sample."
          label="Sample text"
          onChange={setSample}
          value={sample}
        />
      </div>
      <ul className="type-scale">
        {styles.map((style) => (
          <li className="type-scale__row" key={style.name}>
            <Text
              block
              className="type-scale__name"
              tone="muted"
              variant="labelMedium"
            >
              <code>{style.name}</code>
              <br />
              {[style.properties.size, style.properties['line-height']]
                .filter(Boolean)
                .join(' / ')}
            </Text>
            <span
              className="type-sample"
              style={{
                fontFamily: `var(--${style.property}-font)`,
                fontSize: `var(--${style.property}-size)`,
                fontWeight: `var(--${style.property}-weight)`,
                letterSpacing: `var(--${style.property}-tracking)`,
                lineHeight: `var(--${style.property}-line-height)`,
              }}
            >
              {sample || style.sample}
            </span>
          </li>
        ))}
      </ul>
    </Stack>
  )
}

/** The four status marks in their four states, each named in words. */
export function Marks() {
  const shapes = [
    { kind: 'First kind', shape: 'circle' },
    { kind: 'Second kind', shape: 'pill' },
    { kind: 'Third kind', shape: 'diamond' },
    { kind: 'Fourth kind', shape: 'square' },
  ]
  const states = [
    { name: 'Done', state: 'done' },
    { name: 'Next', state: 'next' },
    { name: 'Late', state: 'late' },
    { name: 'Now', state: 'now' },
  ]
  return (
    <div
      aria-label="Status marks"
      className="prose__table"
      role="region"
      tabIndex={0}
    >
      <table className="spec-table marks-table">
        <thead>
          <tr>
            <th scope="col">Shape</th>
            {states.map((state) => (
              <th key={state.state} scope="col">
                {state.name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {shapes.map((shape) => (
            <tr key={shape.shape}>
              <th scope="row">
                {shape.shape.charAt(0).toUpperCase() + shape.shape.slice(1)}
                <span className="props-table__note"> · {shape.kind}</span>
              </th>
              {states.map((state) => (
                <td key={state.state}>
                  <span className="mark-cell">
                    <span
                      aria-hidden="true"
                      className={`mark mark--${shape.shape} mark--${state.state}`}
                    />
                    <span>{state.name}</span>
                  </span>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/** Kanso's corners, each on a box of its own. */
export function Corners({ radii }: { radii: Scalar[] }) {
  return (
    <ul className="corner-grid">
      {radii.map((token) => (
        <li key={token.name}>
          <span
            aria-hidden="true"
            className="corner-box"
            style={{ borderRadius: `var(--${token.name})` }}
          />
          <Text block variant="labelMedium">
            <code>{token.name.replace('kui-radius-kanso-', 'radius-')}</code>
          </Text>
          <Text block tone="muted" variant="bodySmall">
            {token.value.light}
          </Text>
        </li>
      ))}
    </ul>
  )
}

/** Material 3 Expressive's morphs, in the real components. */
export function Morphs() {
  return (
    <div className="morphs">
      <Card variant="outlined">
        <Stack gap="md">
          <Text render={<h3 />} variant="titleMedium">
            A press tightens the corners
          </Text>
          <Caption>
            Pressed controls tighten slightly and spring back when released.
            Button does it today.
          </Caption>
          <Stack direction="row" gap="md" wrap>
            <Button size="lg" variant="filled">
              Mark as done
            </Button>
            <Button shape="square" size="lg" variant="tonal">
              Remind me later
            </Button>
          </Stack>
        </Stack>
      </Card>
      <Card variant="outlined">
        <Stack gap="md">
          <Text render={<h3 />} variant="titleMedium">
            A toggle, selected
          </Text>
          <Caption>
            Either shape tightens while pressed, and a toggle trades one for the
            other once selected.
          </Caption>
          <Stack direction="row" gap="md" wrap>
            <Button defaultSelected size="lg" variant="tonal">
              Reminder
            </Button>
            <IconButton
              aria-label="Pin to the top"
              defaultSelected
              size="lg"
              variant="tonal"
            >
              <Icon name="push_pin" />
            </IconButton>
          </Stack>
        </Stack>
      </Card>
    </div>
  )
}

/** The springs, in the components that use them, and the scale beside them. */
export function MotionDemos() {
  const [moved, setMoved] = useState(false)
  const steps = [
    {
      name: 'short2',
      use: 'A state change on one element: hover, press, a toggle.',
      value: '150ms',
    },
    {
      name: 'medium2',
      use: "Something entering or leaving: a snackbar, a menu, a switch's thumb.",
      value: '300ms',
    },
    {
      name: 'long2',
      use: 'A whole surface: a sheet, a dialog, a page change.',
      value: '500ms',
    },
  ]
  return (
    <Stack gap="xl">
      <Text block className="motion-note" variant="bodyMedium">
        <Icon name="accessibility_new" /> With reduced motion asked for, every
        demo here changes at once or fades instead of moving, as
        kanso-ui&rsquo;s components do.
      </Text>
      <div className="morphs">
        <Card variant="outlined">
          <Stack gap="md">
            <Text render={<h3 />} variant="titleMedium">
              A pressed button tightens
            </Text>
            <Caption>
              A button tightens its corners and springs back. Button does it
              today; the FAB takes it with its family.
            </Caption>
            <Stack direction="row" gap="md" wrap>
              <Button size="lg" variant="filled">
                Continue
              </Button>
              <Button size="lg" variant="outlined">
                Skip
              </Button>
            </Stack>
          </Stack>
        </Card>
        <Card variant="outlined">
          <Stack gap="md">
            <Text render={<h3 />} variant="titleMedium">
              A toggle, selected
            </Text>
            <Caption>
              Either shape tightens while pressed, and a toggle trades one for
              the other once selected.
            </Caption>
            <Stack direction="row" gap="md" wrap>
              <Button size="lg" variant="tonal">
                Remind me
              </Button>
              <IconButton aria-label="Favourite" size="lg" variant="tonal">
                <Icon name="star" />
              </IconButton>
            </Stack>
          </Stack>
        </Card>
        <Card variant="outlined">
          <Stack gap="md">
            <Text render={<h3 />} variant="titleMedium">
              A button group
            </Text>
            <Caption>
              In a standard group a pressed button widens by 15% of its width
              while its neighbours narrow, so the group's width holds.
            </Caption>
            <ButtonGroup aria-label="Item" variant="standard">
              <Button size="lg" variant="filled">
                Done
              </Button>
              <Button size="lg" variant="tonal">
                Remind me later
              </Button>
              <Button size="lg" variant="tonal">
                Skip
              </Button>
            </ButtonGroup>
          </Stack>
        </Card>
        <Card className="morphs__fab" variant="outlined">
          <Stack gap="md">
            <Text render={<h3 />} variant="titleMedium">
              The FAB menu opens
            </Text>
            <Caption>
              The FAB opening a few related actions, in kanso-ui's FabMenu as it
              draws today.
            </Caption>
            <div className="example__fab-menu">
              <FabMenu aria-label="Add" icon={<Icon name="add" />}>
                <FabMenu.Item icon={<Icon name="payments" />} id="payment">
                  Payment
                </FabMenu.Item>
                <FabMenu.Item icon={<Icon name="checklist" />} id="task">
                  Task
                </FabMenu.Item>
                <FabMenu.Item icon={<Icon name="event" />} id="event">
                  Event
                </FabMenu.Item>
              </FabMenu>
            </div>
          </Stack>
        </Card>
      </div>
      <Card variant="outlined">
        <Stack gap="md">
          <Text render={<h3 />} variant="titleMedium">
            Durations and the spring
          </Text>
          <Caption>
            Each track moves its dot across in one of the three durations, on
            the fast spring: spatial changes with a small overshoot.
          </Caption>
          <div className="tracks">
            {steps.map((step) => (
              <div className="track" key={step.name}>
                <Text block variant="labelMedium">
                  <code>{step.name}</code> · {step.value} · {step.use}
                </Text>
                <div className="track__rail">
                  <span
                    aria-hidden="true"
                    className={
                      moved ? 'track__dot track__dot--moved' : 'track__dot'
                    }
                    style={{
                      transitionDuration: `var(--kui-motion-duration-${step.name}, ${step.value})`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
          <div>
            <Button onPress={() => setMoved((value) => !value)} variant="tonal">
              {moved ? 'Move them back' : 'Move them'}
            </Button>
          </div>
        </Stack>
      </Card>
    </Stack>
  )
}

/** The three layers, each lifted by its own shadow. */
export function Layers({ shadows }: { shadows: Scalar[] }) {
  return (
    <ul className="layers">
      {shadows.map((token, index) => (
        <li
          className="layer"
          key={token.name}
          style={{ boxShadow: `var(--${token.name})` }}
        >
          <Text block variant="titleMedium">
            {[
              'Raised: cards, a summary, the selected navigation item, the selected segment.',
              'Floating: the FAB, menus, snackbars, tooltips.',
              'Overlay: dialogs and sheets.',
            ][index] ?? token.name}
          </Text>
          <Text block tone="muted" variant="bodySmall">
            <code>{token.name.replace('kui-shadow-kanso-', 'shadow-')}</code>
          </Text>
        </li>
      ))}
    </ul>
  )
}

/** The 4px grid's steps, as bars. */
export function Spacing({ steps }: { steps: Scalar[] }) {
  return (
    <ul className="tokens">
      {steps.map((token) => (
        <li className="token" key={token.name}>
          <span aria-hidden="true" className="token__visual">
            <span className="bar" style={{ inlineSize: token.value.light }} />
          </span>
          <div className="token__body">
            <Text block variant="labelMedium">
              <code>{token.name.replace('kui-spacing-kanso-', 'space-')}</code>{' '}
              · {token.value.light}
            </Text>
          </div>
        </li>
      ))}
    </ul>
  )
}

/** The icons the design uses, in Material Symbols Rounded, to search. */
export function IconSampler({ names }: { names: string[] }) {
  const [query, setQuery] = useState('')
  const shown = useMemo(
    () =>
      names.filter((name) =>
        name.includes(query.trim().toLowerCase().replace(/\s+/g, '_')),
      ),
    [names, query],
  )
  return (
    <Stack gap="lg">
      <div className="lab__narrow">
        <SearchField
          label="Search the icons"
          onChange={setQuery}
          placeholder="attach, timer"
          value={query}
        />
      </div>
      <Text aria-live="polite" block tone="muted" variant="bodySmall">
        {shown.length} of {names.length} icons
      </Text>
      <ul className="icon-grid">
        {shown.map((name) => (
          <li key={name}>
            <Icon name={name} />
            <code>{name}</code>
          </li>
        ))}
      </ul>
    </Stack>
  )
}
