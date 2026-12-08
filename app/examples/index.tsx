import {
  AppBar,
  Avatar,
  Badge,
  Breadcrumbs,
  Button,
  ButtonGroup,
  Calendar,
  Card,
  Checkbox,
  CheckboxGroup,
  Chip,
  ChipGroup,
  Dialog,
  Divider,
  EmptyState,
  Fab,
  FabMenu,
  GlyphPicker,
  Highlight,
  IconButton,
  Link,
  ListBox,
  ListItem,
  Menu,
  Meter,
  NavigationBar,
  NavigationPane,
  ProgressIndicator,
  Radio,
  RadioGroup,
  SearchField,
  SegmentedControl,
  Select,
  Sheet,
  Slider,
  Snackbar,
  Stack,
  StatusMark,
  Switch,
  Table,
  Tabs,
  Text,
  TextField,
  Timeline,
  Tooltip,
} from '@kanso-labs/kanso-ui'
import { parseDate } from '@kanso-labs/kanso-ui/date'
import { type ComponentType, useState } from 'react'

import { Icon } from '../components/marks'

// A live example of each component kanso-ui has, by the component's slug,
// with the content the design system's own pages use: a timeline, the
// Weekly review task, the Studio project, Ada and Grace. Each shows the
// component as it is in kanso-ui today, in Kanso's tokens.

function Row({ children }: { children: React.ReactNode }) {
  return (
    <Stack align="center" direction="row" gap="md" wrap>
      {children}
    </Stack>
  )
}

function Caption({ children }: { children: React.ReactNode }) {
  return (
    <Text block tone="muted" variant="labelMedium">
      {children}
    </Text>
  )
}

function Buttons() {
  return (
    <Stack gap="lg">
      <Caption>Filled, the strong action · tonal · outlined · text</Caption>
      <Row>
        <Button variant="filled">Mark as done</Button>
        <Button variant="tonal">Remind me later</Button>
        <Button variant="outlined">Skip</Button>
        <Button variant="text">Undo</Button>
      </Row>
      <Caption>
        Sizes: 32, 40 and 56px. Press one: its corners tighten and spring back
      </Caption>
      <Row>
        <Button size="xs" variant="filled">
          Add
        </Button>
        <Button size="md" variant="filled">
          Add
        </Button>
        <Button icon={<Icon name="add" />} size="lg" variant="filled">
          Add
        </Button>
      </Row>
      <Caption>
        Round and square · a toggle trades one shape for the other once selected
      </Caption>
      <Row>
        <Button shape="round" variant="tonal">
          Round
        </Button>
        <Button shape="square" variant="tonal">
          Square
        </Button>
        <Button defaultSelected variant="tonal">
          Reminder on
        </Button>
        <Button variant="outlined">Reminder off</Button>
      </Row>
      <Caption>Disabled, with the reason beside it</Caption>
      <Row>
        <Button isDisabled variant="filled">
          Save
        </Button>
        <Text tone="muted" variant="bodySmall">
          Add a title to save
        </Text>
      </Row>
    </Stack>
  )
}

function ButtonGroups() {
  return (
    <Stack gap="lg">
      <Caption>
        Standard: a pressed button widens while its neighbours narrow
      </Caption>
      <ButtonGroup aria-label="Item" variant="standard">
        <Button variant="filled">Mark as done</Button>
        <Button variant="tonal">Remind me later</Button>
        <Button variant="outlined">Skip</Button>
      </ButtonGroup>
      <Caption>Connected, choosing one</Caption>
      <ButtonGroup
        aria-label="Period"
        defaultSelectedKeys={['day']}
        disallowEmptySelection
        selectionMode="single"
        variant="connected"
      >
        <Button id="day" variant="tonal">
          Day
        </Button>
        <Button id="week" variant="tonal">
          Week
        </Button>
        <Button id="month" variant="tonal">
          Month
        </Button>
      </ButtonGroup>
    </Stack>
  )
}

function Fabs() {
  return (
    <Stack gap="lg">
      <Caption>Kanso&rsquo;s 56px FAB, extended and icon only</Caption>
      <Row>
        <Fab label="Add" tone="primary">
          <Icon name="add" />
        </Fab>
        <Fab aria-label="Add an entry" tone="primary">
          <Icon name="add" />
        </Fab>
      </Row>
      <Caption>The FAB menu: it opens into the things to add</Caption>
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
          <FabMenu.Item icon={<Icon name="timer" />} id="session">
            Session
          </FabMenu.Item>
        </FabMenu>
      </div>
    </Stack>
  )
}

function IconButtons() {
  return (
    <Stack gap="lg">
      <Caption>Standard · tonal · filled · outlined</Caption>
      <Row>
        <IconButton aria-label="Search" variant="standard">
          <Icon name="search" />
        </IconButton>
        <IconButton aria-label="Notifications" variant="tonal">
          <Icon name="notifications" />
        </IconButton>
        <IconButton aria-label="Attach file" variant="filled">
          <Icon name="attach_file" />
        </IconButton>
        <IconButton aria-label="More" variant="outlined">
          <Icon name="more_horiz" />
        </IconButton>
      </Row>
      <Caption>
        Sizes: 32, 40 and 56px · a toggle changes shape when it is on
      </Caption>
      <Row>
        <IconButton aria-label="Add, small" size="xs" variant="tonal">
          <Icon name="add" />
        </IconButton>
        <IconButton aria-label="Add" size="md" variant="tonal">
          <Icon name="add" />
        </IconButton>
        <IconButton aria-label="Add, large" size="lg" variant="tonal">
          <Icon name="add" />
        </IconButton>
        <IconButton aria-label="Pin to the top" defaultSelected variant="tonal">
          <Icon name="push_pin" />
        </IconButton>
      </Row>
    </Stack>
  )
}

function Links() {
  return (
    <Stack gap="md">
      <Text block variant="bodyLarge">
        Ada paid you 250.00 on 20 Nov.{' '}
        <Link href="#examples" tone="primary" underline="always">
          See the payments
        </Link>
      </Text>
      <Text block variant="bodyMedium">
        <Link href="#examples" tone="inherit" underline="hover">
          All projects
        </Link>
      </Text>
    </Stack>
  )
}

function Checkboxes() {
  return (
    <CheckboxGroup defaultValue={['invoice']} label="Files to delete">
      <Checkbox value="invoice">Invoice.pdf</Checkbox>
      <Checkbox value="contract">Contract.pdf</Checkbox>
      <Checkbox isDisabled value="photo">
        Photo.jpg · Ada&rsquo;s file
      </Checkbox>
    </CheckboxGroup>
  )
}

function Chips() {
  return (
    <Stack gap="lg">
      <ChipGroup
        defaultSelectedKeys={['home']}
        label="Show"
        selectionMode="multiple"
      >
        <ChipGroup.Chip id="home">Home</ChipGroup.Chip>
        <ChipGroup.Chip id="work">Work</ChipGroup.Chip>
        <ChipGroup.Chip id="due">Due today</ChipGroup.Chip>
      </ChipGroup>
      <Row>
        <Chip icon={<Icon name="event" />} variant="assist">
          Add to calendar
        </Chip>
      </Row>
    </Stack>
  )
}

function Radios() {
  return (
    <RadioGroup defaultValue="time" label="Remind me">
      <Radio value="time">At the time</Radio>
      <Radio value="quarter">15 min before</Radio>
      <Radio isDisabled value="hour">
        1 hour before
      </Radio>
    </RadioGroup>
  )
}

function Segments() {
  return (
    <SegmentedControl aria-label="View" defaultSelectedKeys={['list']}>
      <SegmentedControl.Segment id="list">List</SegmentedControl.Segment>
      <SegmentedControl.Segment id="table">Table</SegmentedControl.Segment>
      <SegmentedControl.Segment id="week">Week</SegmentedControl.Segment>
    </SegmentedControl>
  )
}

function Sliders() {
  return (
    <div className="example__narrow">
      <Slider
        defaultValue={25}
        label="Session length"
        maxValue={120}
        minValue={10}
        step={5}
      />
    </div>
  )
}

function Switches() {
  return (
    <Stack gap="md">
      <Switch defaultSelected>Remind me at 21:00</Switch>
      <Switch>Count weekends</Switch>
      <Switch isDisabled>Share with the team</Switch>
    </Stack>
  )
}

function SearchFields() {
  return (
    <div className="example__narrow">
      <SearchField label="Search" placeholder="Search files" />
    </div>
  )
}

function Selects() {
  return (
    <div className="example__narrow">
      <Select
        defaultValue="studio"
        label="Project"
        options={
          <>
            <ListBox.Item id="me">Just me</ListBox.Item>
            <ListBox.Item id="studio">Studio</ListBox.Item>
            <ListBox.Item id="offsite">Offsite</ListBox.Item>
          </>
        }
      />
    </div>
  )
}

function TextFields() {
  return (
    <div className="example__narrow">
      <Stack gap="lg">
        <TextField defaultValue="Office supplies" label="Description" />
        <TextField
          description="What you paid"
          error="Enter an amount, like 12.50"
          label="Amount"
        />
      </Stack>
    </div>
  )
}

function Avatars() {
  return (
    <Row>
      <Avatar name="Ada Lovelace" size="sm" />
      <Avatar name="Ada Lovelace" size="md" />
      <Avatar name="Grace Hopper" size="lg" tone="secondary" />
    </Row>
  )
}

function Badges() {
  return (
    <Row>
      <Badge>Late</Badge>
      <Badge count={3} />
      <Badge count={120} max={99} />
    </Row>
  )
}

function Cards() {
  return (
    <div className="example__grid">
      <Card variant="elevated">
        <Stack gap="xs">
          <Text variant="titleMedium">Studio</Text>
          <Text tone="muted" variant="bodyMedium">
            Balance 241.86
          </Text>
        </Stack>
      </Card>
      <Card variant="filled">
        <Stack gap="xs">
          <Text variant="titleMedium">Focus</Text>
          <Text tone="muted" variant="bodyMedium">
            50 / 100 min today
          </Text>
        </Stack>
      </Card>
      <Card variant="outlined">
        <Stack gap="xs">
          <Text variant="titleMedium">Tasks</Text>
          <Text tone="muted" variant="bodyMedium">
            2 of 5 done
          </Text>
        </Stack>
      </Card>
    </div>
  )
}

function Dividers() {
  return (
    <div className="example__narrow">
      <Text block variant="bodyLarge">
        Morning check-in
      </Text>
      <Divider />
      <Text block variant="bodyLarge">
        Weekly review
      </Text>
      <Divider />
      <Text block variant="bodyLarge">
        Evening call
      </Text>
    </div>
  )
}

function ListItems() {
  return (
    <div className="example__narrow example__surface">
      <ListItem
        leading={<Avatar name="Grace Hopper" size="md" />}
        supporting="30 Nov · You paid 212.40"
        trailing={<span className="example__amount">+106.20</span>}
      >
        Office supplies
      </ListItem>
      <ListItem
        leading={<Avatar name="Ada Lovelace" size="md" tone="secondary" />}
        supporting="30 Nov · Ada paid 23.90"
        trailing={<span className="example__amount">−11.95</span>}
      >
        Coffee
      </ListItem>
    </div>
  )
}

const TIMELINE = [
  {
    id: 'check-in',
    kind: 'Event',
    status: 'Done',
    time: '08:04',
    what: 'Morning check-in',
  },
  {
    id: 'budget',
    kind: 'Session',
    status: 'Done',
    time: '09:10',
    what: 'Q4 budget review · 50 min',
  },
  {
    id: 'lunch',
    kind: 'Payment',
    status: 'Paid',
    time: '12:47',
    what: 'Team lunch · 46.90',
  },
  {
    id: 'review',
    kind: 'Task',
    status: 'Late · 1 h 32',
    time: '13:00',
    what: 'Weekly review',
  },
]

function Tables() {
  return (
    <Card padding="none" variant="outlined">
      <Table aria-label="Timeline">
        <Table.Header>
          <Table.Column id="time" isRowHeader>
            Time
          </Table.Column>
          <Table.Column id="what">What</Table.Column>
          <Table.Column id="kind">Kind</Table.Column>
          <Table.Column id="status">Status</Table.Column>
        </Table.Header>
        <Table.Body>
          {TIMELINE.map((row) => (
            <Table.Row id={row.id} key={row.id}>
              <Table.Cell>{row.time}</Table.Cell>
              <Table.Cell>{row.what}</Table.Cell>
              <Table.Cell>{row.kind}</Table.Cell>
              <Table.Cell>{row.status}</Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table>
    </Card>
  )
}

function Meters() {
  return (
    <div className="example__narrow">
      <Stack gap="lg">
        <Meter label="Focus today" value={50} />
        <Meter label="Studio budget" tone="negative" value={94} />
        <Meter label="Check-ins" late={1} maxValue={4} segments={4} value={2} />
      </Stack>
    </div>
  )
}

function Progress() {
  return (
    <div className="example__narrow">
      <Stack gap="lg">
        <ProgressIndicator label="Uploading the file" value={40} />
        <ProgressIndicator isIndeterminate label="Syncing" />
        <ProgressIndicator
          isIndeterminate
          label="Loading the timeline"
          variant="circular"
        />
      </Stack>
    </div>
  )
}

function Dialogs() {
  return (
    <Dialog>
      <Button variant="outlined">Skip</Button>
      <Dialog.Content>
        <Dialog.Header>
          <Dialog.Title>Skip this item?</Dialog.Title>
        </Dialog.Header>
        <Dialog.Body>
          <Text tone="muted" variant="bodyMedium">
            Weekly review will show as skipped. You can still add it later.
          </Text>
        </Dialog.Body>
        <Dialog.Footer>
          <Button slot="close" variant="text">
            Cancel
          </Button>
          <Button slot="close" variant="text">
            Skip item
          </Button>
        </Dialog.Footer>
      </Dialog.Content>
    </Dialog>
  )
}

function EmptyStates() {
  return (
    <Card variant="outlined">
      <EmptyState
        action={{ label: 'Attach file', onPress: () => {} }}
        description="Attach the first file and it shows up here."
        headingLevel={3}
        icon={<Icon name="attach_file" />}
        title="No files yet"
      />
    </Card>
  )
}

function Sheets() {
  return (
    <Sheet>
      <Button variant="outlined">Add an entry</Button>
      <Sheet.Content>
        <Sheet.Header>
          <Sheet.Title>Add an entry</Sheet.Title>
        </Sheet.Header>
        <Sheet.Body>
          <Stack gap="lg">
            <TextField label="Title" />
            <TextField label="Amount" />
          </Stack>
        </Sheet.Body>
        <Sheet.Footer>
          <Button slot="close" variant="text">
            Cancel
          </Button>
          <Button slot="close" variant="filled">
            Save
          </Button>
        </Sheet.Footer>
      </Sheet.Content>
    </Sheet>
  )
}

function Snackbars() {
  const [queue] = useState(() => new Snackbar.Queue())
  return (
    <>
      <Button
        onPress={() => {
          queue.add('File saved', {
            action: { label: 'Undo', onPress: () => {} },
          })
        }}
        variant="outlined"
      >
        Save the file
      </Button>
      <Snackbar aria-label="Notifications" queue={queue} />
    </>
  )
}

function Tooltips() {
  return (
    <Row>
      <Tooltip label="Search">
        <IconButton aria-label="Search" variant="standard">
          <Icon name="search" />
        </IconButton>
      </Tooltip>
      <Tooltip label="Notifications">
        <IconButton aria-label="Notifications" variant="standard">
          <Icon name="notifications" />
        </IconButton>
      </Tooltip>
    </Row>
  )
}

function AppBars() {
  return (
    <div className="example__frame">
      <section aria-label="App bar example">
        {/* kanso-ui's bar always draws its headline as a heading, an h1
            unless told otherwise. Here it sits under the page's "Live in
            kanso-ui", an h2, so it is an h3 rather than a second h1. */}
        <AppBar
          headingLevel={3}
          headline="Home"
          leading={
            <IconButton aria-label="Back" variant="standard">
              <Icon name="arrow_back" />
            </IconButton>
          }
          trailing={
            <IconButton aria-label="More" variant="standard">
              <Icon name="more_horiz" />
            </IconButton>
          }
        />
      </section>
    </div>
  )
}

function Crumbs() {
  return (
    <Breadcrumbs aria-label="Example trail to Studio">
      <Breadcrumbs.Item href="#examples">Payments</Breadcrumbs.Item>
      <Breadcrumbs.Item href="#examples">Projects</Breadcrumbs.Item>
      <Breadcrumbs.Item>Studio</Breadcrumbs.Item>
    </Breadcrumbs>
  )
}

function Menus() {
  return (
    <Menu>
      <Button icon={<Icon name="more_horiz" />} variant="outlined">
        Project options
      </Button>
      <Menu.Content>
        <Menu.Item id="edit">Edit project</Menu.Item>
        <Menu.Item id="members">Members</Menu.Item>
        <Menu.Divider />
        <Menu.Item id="leave">Leave project</Menu.Item>
      </Menu.Content>
    </Menu>
  )
}

const DESTINATIONS = [
  { href: '#home', icon: 'home', label: 'Home' },
  { href: '#payments', icon: 'payments', label: 'Payments' },
  { href: '#sessions', icon: 'timer', label: 'Sessions' },
  { href: '#events', icon: 'event', label: 'Events' },
  { href: '#tasks', icon: 'checklist', label: 'Tasks' },
]

function NavigationBars() {
  return (
    <div className="example__frame example__phone">
      <NavigationBar aria-label="Navigation, example" selectedRoute="#home">
        {DESTINATIONS.map((destination) => (
          <NavigationBar.Item
            href={destination.href}
            icon={<Icon name={destination.icon} />}
            key={destination.href}
          >
            {destination.label}
          </NavigationBar.Item>
        ))}
      </NavigationBar>
    </div>
  )
}

function NavigationPanes() {
  return (
    <div className="example__frame example__pane">
      <NavigationPane
        aria-label="Navigation pane, example"
        selectedRoute="#home"
      >
        {DESTINATIONS.map((destination) => (
          <NavigationPane.Item
            href={destination.href}
            icon={<Icon name={destination.icon} />}
            key={destination.href}
          >
            {destination.label}
          </NavigationPane.Item>
        ))}
        <NavigationPane.Section title="Projects">
          <NavigationPane.Item
            href="#studio"
            icon={<Avatar group name="Studio" size="sm" />}
          >
            Studio
          </NavigationPane.Item>
          <NavigationPane.Item
            href="#archive"
            icon={<Avatar group name="Archive" size="sm" />}
          >
            Archive
          </NavigationPane.Item>
        </NavigationPane.Section>
      </NavigationPane>
    </div>
  )
}

function TabSet() {
  return (
    <Tabs defaultSelectedKey="payments">
      <Tabs.List aria-label="Project">
        <Tabs.Tab id="payments">Payments</Tabs.Tab>
        <Tabs.Tab id="members">Members</Tabs.Tab>
        <Tabs.Tab id="settings">Settings</Tabs.Tab>
      </Tabs.List>
      <Tabs.Panel id="payments">
        <Text
          block
          className="example__panel"
          tone="muted"
          variant="bodyMedium"
        >
          Four payments this month.
        </Text>
      </Tabs.Panel>
      <Tabs.Panel id="members">
        <Text
          block
          className="example__panel"
          tone="muted"
          variant="bodyMedium"
        >
          Ada, Alan and you.
        </Text>
      </Tabs.Panel>
      <Tabs.Panel id="settings">
        <Text
          block
          className="example__panel"
          tone="muted"
          variant="bodyMedium"
        >
          Reminders at 09:00.
        </Text>
      </Tabs.Panel>
    </Tabs>
  )
}

// A glyph drawn at the size of the slot it sits in, as StatusMark's and
// GlyphPicker's slots ask.
function Glyph({ name }: { name: string }) {
  return (
    <span aria-hidden="true" className="icon" style={{ fontSize: '1em' }}>
      {name}
    </span>
  )
}

function StatusMarks() {
  return (
    <Stack gap="lg">
      <Caption>Seven states on four shapes; the words say both</Caption>
      <Row>
        <StatusMark state="done">Event · done</StatusMark>
        <StatusMark shape="square" state="next">
          Task · next
        </StatusMark>
        <StatusMark shape="pill" state="now">
          Session · now
        </StatusMark>
        <StatusMark shape="diamond" state="late">
          Payment · late
        </StatusMark>
        <StatusMark shape="square" state="missed">
          Task · missed
        </StatusMark>
        <StatusMark shape="pill" state="skipped">
          Session · skipped
        </StatusMark>
        <StatusMark state="caution">Event · needs attention</StatusMark>
      </Row>
      <Caption>
        The large size holds a glyph: the state&rsquo;s own, one of yours, or
        none
      </Caption>
      <Row>
        <StatusMark size="xl" state="done">
          Event · done
        </StatusMark>
        <StatusMark shape="square" size="xl" state="missed">
          Task · missed
        </StatusMark>
        <StatusMark glyph={<Glyph name="star" />} size="xl" state="now">
          Event · now
        </StatusMark>
        <StatusMark glyph={null} shape="square" size="xl" state="missed">
          Task · missed, no glyph
        </StatusMark>
      </Row>
    </Stack>
  )
}

// A fixed day in UTC, so the server and the browser write the same times.
const at = (hour: number, minute = 0) =>
  new Date(Date.UTC(2030, 0, 15, hour, minute))
const UTC: Intl.DateTimeFormatOptions = { timeZone: 'UTC' }

function Timelines() {
  return (
    <Stack gap="xl">
      <Stack gap="sm">
        <Text render={<h3 />} variant="titleSmall">
          Now between the rows
        </Text>
        <div className="example__narrow">
          <Timeline formatOptions={UTC} now={at(14, 15)}>
            <Timeline.Item
              shape="circle"
              state="late"
              supporting="Event · late"
              time={at(11)}
            >
              Morning walk
            </Timeline.Item>
            <Timeline.Item
              action={
                <IconButton aria-label="Pause" variant="standard">
                  <Icon name="pause" />
                </IconButton>
              }
              shape="pill"
              state="now"
              supporting="Session · under way"
              time={at(14)}
            >
              Team call
            </Timeline.Item>
            <Timeline.Item
              shape="square"
              supporting="Task · next"
              time={at(16, 30)}
            >
              Reading
            </Timeline.Item>
            <Timeline.Item
              supporting="Event · next"
              time={at(20)}
              timeLabel="Tonight"
            >
              Evening run
            </Timeline.Item>
          </Timeline>
        </div>
      </Stack>
      <Stack gap="sm">
        <Text render={<h3 />} variant="titleSmall">
          Done rows folded under Earlier
        </Text>
        <div className="example__narrow">
          <Timeline formatOptions={UTC} now={at(12, 30)}>
            <Timeline.Item
              state="done"
              supporting="Event · done"
              time={at(7, 30)}
            >
              Morning walk
            </Timeline.Item>
            <Timeline.Item
              shape="square"
              state="done"
              supporting="Task · done"
              time={at(9)}
            >
              Reading
            </Timeline.Item>
            <Timeline.Item
              shape="square"
              state="missed"
              supporting="Task · missed"
              time={at(10)}
            >
              Inbox review
            </Timeline.Item>
            <Timeline.Item
              shape="pill"
              supporting="Session · next"
              time={at(14)}
            >
              Team call
            </Timeline.Item>
          </Timeline>
        </div>
      </Stack>
      <Stack gap="sm">
        <Text render={<h3 />} variant="titleSmall">
          A long time in its pill
        </Text>
        <div className="example__narrow">
          <Timeline
            formatOptions={{
              dayPeriod: 'long',
              hour: 'numeric',
              minute: '2-digit',
              timeZone: 'UTC',
            }}
            now={at(14, 15)}
          >
            <Timeline.Item
              shape="pill"
              state="now"
              supporting="Session · under way"
              time={at(14)}
            >
              Team call
            </Timeline.Item>
            <Timeline.Item
              shape="square"
              supporting="Task · next"
              time={at(16, 30)}
            >
              Reading
            </Timeline.Item>
          </Timeline>
        </div>
      </Stack>
    </Stack>
  )
}

function Calendars() {
  return (
    <Calendar
      aria-label="Plan"
      defaultValue={parseDate('2030-01-17')}
      isDateUnavailable={(date) => date.toString() === '2030-01-10'}
      markerKinds={{
        due: { label: 'Was due', shape: 'dashes', tone: 'caution' },
        session: { label: 'Session', shape: 'dot' },
      }}
      markers={[
        { date: parseDate('2030-01-03'), kind: 'due' },
        { date: parseDate('2030-01-08'), kind: 'due' },
        { date: parseDate('2030-01-08'), kind: 'session' },
        { date: parseDate('2030-01-10'), kind: 'session' },
        { date: parseDate('2030-01-17'), kind: 'session' },
        { date: parseDate('2030-01-22'), kind: 'session' },
        { date: parseDate('2030-01-24'), kind: 'due' },
      ]}
      showMarkerLegend
    />
  )
}

const RESULTS = [
  { meta: 'Session · Thursday', title: 'Team call' },
  { meta: 'Event · with the design team', title: 'Lunch at the Café' },
  { meta: 'Task · Home', title: 'Plan the team’s week' },
]

function Highlights() {
  const [query, setQuery] = useState('team cafe')
  return (
    <div className="example__narrow">
      <Stack gap="md">
        <SearchField label="Search" onChange={setQuery} value={query} />
        <div className="example__surface">
          {RESULTS.map((result) => (
            <ListItem
              key={result.title}
              supporting={<Highlight query={query}>{result.meta}</Highlight>}
            >
              <Highlight query={query}>{result.title}</Highlight>
            </ListItem>
          ))}
        </div>
      </Stack>
    </div>
  )
}

const GLYPHS = [
  { label: 'Book', name: 'menu_book' },
  { label: 'Flag', name: 'flag' },
  { label: 'Home', name: 'home' },
  { label: 'Star', name: 'star' },
  { label: 'Music', name: 'music_note' },
  { label: 'Plant', name: 'potted_plant' },
]

function GlyphPickers() {
  return (
    <GlyphPicker aria-label="Glyph" defaultValue="menu_book">
      {GLYPHS.map((glyph) => (
        <GlyphPicker.Item
          key={glyph.name}
          label={glyph.label}
          value={glyph.name}
        >
          <Glyph name={glyph.name} />
        </GlyphPicker.Item>
      ))}
    </GlyphPicker>
  )
}

export const examples: Record<string, ComponentType> = {
  'app-bar': AppBars,
  avatar: Avatars,
  badge: Badges,
  breadcrumbs: Crumbs,
  button: Buttons,
  'button-group': ButtonGroups,
  calendar: Calendars,
  card: Cards,
  checkbox: Checkboxes,
  chip: Chips,
  dialog: Dialogs,
  divider: Dividers,
  'empty-state': EmptyStates,
  fab: Fabs,
  'glyph-picker': GlyphPickers,
  highlight: Highlights,
  'icon-button': IconButtons,
  link: Links,
  'list-item': ListItems,
  menu: Menus,
  meter: Meters,
  'navigation-bar': NavigationBars,
  'navigation-pane': NavigationPanes,
  'progress-indicator': Progress,
  'radio-group': Radios,
  'search-field': SearchFields,
  'segmented-control': Segments,
  select: Selects,
  sheet: Sheets,
  slider: Sliders,
  snackbar: Snackbars,
  'status-mark': StatusMarks,
  switch: Switches,
  table: Tables,
  tabs: TabSet,
  'text-field': TextFields,
  timeline: Timelines,
  tooltip: Tooltips,
}

/**
 * What a component's card on the index shows: its example, except where the
 * example puts something outside the card, as the snackbar's region does.
 */
export const thumbnails: Record<string, ComponentType> = {
  ...examples,
  snackbar: () => <Button variant="outlined">Save the file</Button>,
}
