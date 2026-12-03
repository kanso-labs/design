import {
  IconButton,
  Popover,
  Radio,
  RadioGroup,
  Stack,
} from '@kanso-labs/kanso-ui'

import { type Product, type Scheme, useAppearance } from '../appearance'
import { Icon } from './marks'

// The theme switch: the scheme the site draws in, and the product colour,
// so a reader sees the system in each. See app/appearance.ts.
export function AppearanceMenu() {
  const [appearance, change] = useAppearance()

  return (
    <Popover>
      <IconButton aria-label="Appearance" variant="standard">
        <Icon
          name={
            appearance.scheme === 'dark'
              ? 'dark_mode'
              : appearance.scheme === 'light'
                ? 'light_mode'
                : 'contrast'
          }
        />
      </IconButton>
      <Popover.Content align="end" side="bottom">
        <Popover.Title>Appearance</Popover.Title>
        <Stack className="appearance" gap="lg">
          <RadioGroup
            label="Theme"
            onChange={(scheme) => change({ scheme: scheme as Scheme })}
            value={appearance.scheme}
          >
            <Radio value="system">System</Radio>
            <Radio value="light">Light</Radio>
            <Radio value="dark">Dark</Radio>
          </RadioGroup>
          <RadioGroup
            description="Each product brings one colour, and only one. Violet is a sample, which belongs to no product."
            label="Product colour"
            onChange={(product) => change({ product: product as Product })}
            value={appearance.product}
          >
            <Radio value="base">The base: ink</Radio>
            <Radio value="violet">A sample: violet</Radio>
          </RadioGroup>
        </Stack>
      </Popover.Content>
    </Popover>
  )
}
