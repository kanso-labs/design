import {
  Button,
  Card,
  type KuiTheme,
  Link,
  Meter,
  Stack,
  Text,
  ThemeScope,
} from '@kanso-labs/kanso-ui'
import { demoProductThemes } from '@kanso-labs/kanso-ui-core/themes'

// The same few kanso-ui components twice: in the base, whose accent is ink,
// and in the sample product colour, violet, which belongs to no product. The
// sample is kanso-ui-core's own, a ProductTheme that defineProductTheme built
// and checked, handed to ThemeScope as a product hands its own. Both follow
// the reader's scheme, as the product's colours do. The base keeps its own
// colours when the reader has the whole site in the sample: `base` is the
// base's value of each colour the sample moves, from the loader.
const violet = demoProductThemes.violet

function Sample({ title }: { title: string }) {
  return (
    <Card className="product-sample" variant="outlined">
      <Stack gap="md">
        <Text render={<h3 />} variant="titleMedium">
          {title}
        </Text>
        <Meter label="Focus today" value={50} />
        <Text block variant="bodyMedium">
          <Link href="#the-sample-violet" tone="primary" underline="always">
            See the payments
          </Link>
        </Text>
        <Stack direction="row" gap="sm" wrap>
          <Button variant="filled">Continue</Button>
          <Button variant="tonal">Remind me later</Button>
        </Stack>
      </Stack>
    </Card>
  )
}

export function ProductColours({ base }: { base: KuiTheme }) {
  return (
    // Its Foundations group is a section of that name already.
    <div className="product-colours">
      <ThemeScope theme={base}>
        <Sample title="The base: ink" />
      </ThemeScope>
      <ThemeScope productTheme={violet.productTheme}>
        <Sample title={`A sample: ${violet.label.toLowerCase()}`} />
      </ThemeScope>
    </div>
  )
}
