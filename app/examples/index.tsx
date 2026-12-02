import {
  AppBar,
  Avatar,
  Badge,
  Breadcrumbs,
  Button,
  ButtonGroup,
  Card,
  Checkbox,
  CheckboxGroup,
  Chip,
  ChipGroup,
  Currency,
  Dialog,
  EmptyState,
  Fab,
  FabMenu,
  IconButton,
  Link,
  ListBox,
  ListItem,
  Menu,
  Meter,
  NavigationBar,
  NavigationRail,
  ProgressIndicator,
  Radio,
  RadioGroup,
  SearchField,
  SegmentedButton,
  Select,
  Separator,
  Sheet,
  Slider,
  Snackbar,
  Stack,
  Switch,
  Table,
  Tabs,
  Text,
  TextField,
  Tooltip,
} from '@kanso-labs/kanso-ui'
import { type ComponentType, useState } from 'react'

import { Icon } from '../components/marks'

// A live example of each component kanso-ui has, by the component's slug,
// with the content the design system's own pages use: Daily's day, the
// Omega 3 dose, the Home group. Each shows the component as it is in kanso-ui
// today, in Kanso's tokens.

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
        <Button variant="filled">Mark as taken</Button>
        <Button variant="tonal">Snooze 30 min</Button>
        <Button variant="outlined">Skip today</Button>
        <Button variant="text">Undo</Button>
      </Row>
      <Caption>
        Sizes: 32, 40 and 56px. Press one: its corners tighten and spring back
      </Caption>
      <Row>
        <Button size="xs" variant="filled">
          Log
        </Button>
        <Button size="md" variant="filled">
          Log
        </Button>
        <Button icon={<Icon name="add" />} size="lg" variant="filled">
          Log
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
          Save expense
        </Button>
        <Text tone="muted" variant="bodySmall">
          Add an amount to save
        </Text>
      </Row>
    </Stack>
  )
}

function ButtonGroups() {
  return (
    <Stack gap="lg">
      <Caption>Standard: press one and its neighbours give way</Caption>
      <ButtonGroup aria-label="Dose" variant="standard">
        <Button variant="filled">Mark as taken</Button>
        <Button variant="tonal">Snooze</Button>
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
      <Caption>
        Kanso&rsquo;s 56px FAB, extended and icon only · press it to see it
        tighten
      </Caption>
      <Row>
        <Fab label="Log" tone="primary">
          <Icon name="add" />
        </Fab>
        <Fab aria-label="Log something" tone="primary">
          <Icon name="add" />
        </Fab>
      </Row>
      <Caption>The FAB menu: it opens into the things to log</Caption>
      <div className="example__fab-menu">
        <FabMenu aria-label="Log" icon={<Icon name="add" />}>
          <FabMenu.Item icon={<Icon name="payments" />} id="expense">
            Expense
          </FabMenu.Item>
          <FabMenu.Item icon={<Icon name="checklist" />} id="task">
            Task
          </FabMenu.Item>
          <FabMenu.Item icon={<Icon name="pill" />} id="dose">
            Dose
          </FabMenu.Item>
          <FabMenu.Item icon={<Icon name="timer" />} id="focus">
            Focus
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
        <IconButton aria-label="Add receipt" variant="filled">
          <Icon name="receipt_long" />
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
        <IconButton aria-label="Pin to the day" defaultSelected variant="tonal">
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
        Marina paid the receipt.{' '}
        <Link href="#examples" tone="primary" underline="always">
          See the split
        </Link>
      </Text>
      <Text block variant="bodyMedium">
        <Link href="#examples" tone="inherit" underline="hover">
          All groups
        </Link>
      </Text>
    </Stack>
  )
}

function Checkboxes() {
  return (
    <CheckboxGroup defaultValue={['omega']} label="Tonight's doses">
      <Checkbox value="omega">Omega 3</Checkbox>
      <Checkbox value="vitamin">Vitamin D</Checkbox>
      <Checkbox isDisabled value="iron">
        Iron · paused
      </Checkbox>
    </CheckboxGroup>
  )
}

function Chips() {
  return (
    <Stack gap="lg">
      <ChipGroup
        defaultSelectedKeys={['meds']}
        label="Show"
        selectionMode="multiple"
      >
        <ChipGroup.Chip id="meds">Meds</ChipGroup.Chip>
        <ChipGroup.Chip id="money">Money</ChipGroup.Chip>
        <ChipGroup.Chip id="focus">Focus</ChipGroup.Chip>
        <ChipGroup.Chip id="tasks">Tasks</ChipGroup.Chip>
      </ChipGroup>
      <Row>
        <Chip icon={<Icon name="add" />} variant="assist">
          Add to the day
        </Chip>
      </Row>
    </Stack>
  )
}

function Radios() {
  return (
    <RadioGroup defaultValue="equal" label="Split">
      <Radio value="equal">Equally</Radio>
      <Radio value="shares">By shares</Radio>
      <Radio isDisabled value="exact">
        By exact amounts
      </Radio>
    </RadioGroup>
  )
}

function Segments() {
  return (
    <SegmentedButton aria-label="View" defaultSelectedKeys={['list']}>
      <SegmentedButton.Segment id="list">List</SegmentedButton.Segment>
      <SegmentedButton.Segment id="table">Table</SegmentedButton.Segment>
      <SegmentedButton.Segment id="week">Week</SegmentedButton.Segment>
    </SegmentedButton>
  )
}

function Sliders() {
  return (
    <div className="example__narrow">
      <Slider
        defaultValue={50}
        label="Focus length"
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
      <Switch isDisabled>Share with the group</Switch>
    </Stack>
  )
}

function SearchFields() {
  return (
    <div className="example__narrow">
      <SearchField label="Search" placeholder="Search receipts" />
    </div>
  )
}

function Selects() {
  return (
    <div className="example__narrow">
      <Select
        defaultValue="home"
        label="Group"
        options={
          <>
            <ListBox.Item id="home">Home</ListBox.Item>
            <ListBox.Item id="trip">Lisbon trip</ListBox.Item>
            <ListBox.Item id="office">Office lunch</ListBox.Item>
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
        <TextField defaultValue="Groceries" label="Description" />
        <TextField
          description="In R$, what you paid"
          error="Add an amount to save"
          label="Amount"
        />
      </Stack>
    </div>
  )
}

function Avatars() {
  return (
    <Row>
      <Avatar name="Marina Costa" size="sm" />
      <Avatar name="Marina Costa" size="md" />
      <Avatar name="Rafael Lima" size="lg" tone="secondary" />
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
          <Text variant="titleMedium">Home</Text>
          <Text tone="muted" variant="bodyMedium">
            Marina owes you R$ 241,86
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
        Omega 3
      </Text>
      <Separator />
      <Text block variant="bodyLarge">
        Vitamin D
      </Text>
      <Separator />
      <Text block variant="bodyLarge">
        Iron
      </Text>
    </div>
  )
}

function Figures() {
  return (
    <Stack gap="md">
      <Text block variant="displaySmall">
        <Currency currency="BRL" locale="pt-BR" value={241.86} />
      </Text>
      <Row>
        <Currency currency="BRL" locale="pt-BR" sign="always" value={106.2} />
        <Currency currency="BRL" locale="pt-BR" value={-11.95} />
      </Row>
    </Stack>
  )
}

function ListItems() {
  return (
    <div className="example__narrow example__surface">
      <ListItem
        leading={<Avatar name="Marina Costa" size="md" />}
        supporting="Groceries · 28 Nov"
        trailing={
          <Currency currency="BRL" locale="pt-BR" sign="always" value={46.9} />
        }
      >
        Marina paid
      </ListItem>
      <ListItem
        leading={<Avatar name="Rafael Lima" size="md" tone="secondary" />}
        supporting="Dinner · 27 Nov"
        trailing={<Currency currency="BRL" locale="pt-BR" value={-11.95} />}
      >
        You owe Rafael
      </ListItem>
    </div>
  )
}

const DAY = [
  {
    id: 'omega',
    kind: 'Dose',
    status: 'Late · 1 h 32',
    time: '08:00',
    what: 'Omega 3',
  },
  {
    id: 'focus',
    kind: 'Focus',
    status: 'Done',
    time: '10:30',
    what: 'Deep work · 50 min',
  },
  {
    id: 'lunch',
    kind: 'Money',
    status: 'Paid',
    time: '12:40',
    what: 'Lunch · R$ 46,90',
  },
  {
    id: 'call',
    kind: 'Task',
    status: 'Next',
    time: '15:00',
    what: 'Call the bank',
  },
]

function Tables() {
  return (
    <Card padding="none" variant="outlined">
      <Table aria-label="The day">
        <Table.Header>
          <Table.Column id="time" isRowHeader>
            Time
          </Table.Column>
          <Table.Column id="what">What</Table.Column>
          <Table.Column id="kind">Kind</Table.Column>
          <Table.Column id="status">Status</Table.Column>
        </Table.Header>
        <Table.Body>
          {DAY.map((row) => (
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
        <Meter label="Home budget" tone="negative" value={94} />
      </Stack>
    </div>
  )
}

function Progress() {
  return (
    <div className="example__narrow">
      <Stack gap="lg">
        <ProgressIndicator label="Uploading the receipt" value={40} />
        <ProgressIndicator isIndeterminate label="Syncing" />
        <ProgressIndicator
          isIndeterminate
          label="Loading the day"
          variant="circular"
        />
      </Stack>
    </div>
  )
}

function Dialogs() {
  return (
    <Dialog>
      <Button variant="outlined">Skip today&rsquo;s dose</Button>
      <Dialog.Content>
        <Dialog.Header>
          <Dialog.Title>Skip today&rsquo;s dose?</Dialog.Title>
        </Dialog.Header>
        <Dialog.Body>
          <Text tone="muted" variant="bodyMedium">
            Omega 3 moves to tomorrow at 08:00. You can still log it today.
          </Text>
        </Dialog.Body>
        <Dialog.Footer>
          <Button slot="close" variant="text">
            Keep it
          </Button>
          <Button slot="close" variant="text">
            Skip today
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
        action={{ label: 'Add receipt', onPress: () => {} }}
        description="Add the first receipt and Daily splits it for you."
        headingLevel={3}
        icon={<Icon name="receipt_long" />}
        title="No receipts yet"
      />
    </Card>
  )
}

function Sheets() {
  return (
    <Sheet>
      <Button variant="outlined">Log an expense</Button>
      <Sheet.Content>
        <Sheet.Header>
          <Sheet.Title>Log an expense</Sheet.Title>
        </Sheet.Header>
        <Sheet.Body>
          <Stack gap="lg">
            <TextField label="Description" />
            <TextField label="Amount" />
          </Stack>
        </Sheet.Body>
        <Sheet.Footer>
          <Button slot="close" variant="text">
            Cancel
          </Button>
          <Button slot="close" variant="filled">
            Save expense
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
          queue.add('Receipt saved', {
            action: { label: 'Undo', onPress: () => {} },
          })
        }}
        variant="outlined"
      >
        Save the receipt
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
        <AppBar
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
    <Breadcrumbs aria-label="Breadcrumbs example">
      <Breadcrumbs.Item href="#examples">Money</Breadcrumbs.Item>
      <Breadcrumbs.Item href="#examples">Groups</Breadcrumbs.Item>
      <Breadcrumbs.Item>Home</Breadcrumbs.Item>
    </Breadcrumbs>
  )
}

function Menus() {
  return (
    <Menu>
      <Button icon={<Icon name="more_horiz" />} variant="outlined">
        Group options
      </Button>
      <Menu.Content>
        <Menu.Item id="edit">Edit the group</Menu.Item>
        <Menu.Item id="members">Members</Menu.Item>
        <Menu.Separator />
        <Menu.Item id="leave">Leave the group</Menu.Item>
      </Menu.Content>
    </Menu>
  )
}

const DESTINATIONS = [
  { href: '#today', icon: 'today', label: 'Today' },
  { href: '#money', icon: 'payments', label: 'Money' },
  { href: '#focus', icon: 'timer', label: 'Focus' },
  { href: '#meds', icon: 'pill', label: 'Meds' },
  { href: '#tasks', icon: 'checklist', label: 'Tasks' },
]

function NavigationBars() {
  return (
    <div className="example__frame example__phone">
      <NavigationBar aria-label="Daily, example" selectedRoute="#today">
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
    <div className="example__frame example__rail">
      <NavigationRail
        aria-label="Daily, example"
        isExpanded
        selectedRoute="#money"
      >
        {DESTINATIONS.map((destination) => (
          <NavigationRail.Item
            href={destination.href}
            icon={<Icon name={destination.icon} />}
            key={destination.href}
          >
            {destination.label}
          </NavigationRail.Item>
        ))}
      </NavigationRail>
    </div>
  )
}

function TabSet() {
  return (
    <Tabs defaultSelectedKey="receipts">
      <Tabs.List aria-label="Group">
        <Tabs.Tab id="receipts">Receipts</Tabs.Tab>
        <Tabs.Tab id="members">Members</Tabs.Tab>
        <Tabs.Tab id="settings">Settings</Tabs.Tab>
      </Tabs.List>
      <Tabs.Panel id="receipts">
        <Text
          block
          className="example__panel"
          tone="muted"
          variant="bodyMedium"
        >
          Four receipts this month.
        </Text>
      </Tabs.Panel>
      <Tabs.Panel id="members">
        <Text
          block
          className="example__panel"
          tone="muted"
          variant="bodyMedium"
        >
          Marina, Rafael and you.
        </Text>
      </Tabs.Panel>
      <Tabs.Panel id="settings">
        <Text
          block
          className="example__panel"
          tone="muted"
          variant="bodyMedium"
        >
          Split equally, in R$.
        </Text>
      </Tabs.Panel>
    </Tabs>
  )
}

export const examples: Record<string, ComponentType> = {
  'app-bar': AppBars,
  avatar: Avatars,
  badge: Badges,
  breadcrumbs: Crumbs,
  button: Buttons,
  'button-group': ButtonGroups,
  card: Cards,
  checkbox: Checkboxes,
  chip: Chips,
  dialog: Dialogs,
  divider: Dividers,
  'empty-state': EmptyStates,
  fab: Fabs,
  figure: Figures,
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
  switch: Switches,
  table: Tables,
  tabs: TabSet,
  'text-field': TextFields,
  tooltip: Tooltips,
}

/**
 * What a component's card on the index shows: its example, except where the
 * example puts something outside the card, as the snackbar's region does.
 */
export const thumbnails: Record<string, ComponentType> = {
  ...examples,
  snackbar: () => <Button variant="outlined">Save the receipt</Button>,
}
