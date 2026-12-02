import {
  Button,
  Card,
  Link,
  Meter,
  Stack,
  Text,
  ThemeScope,
} from '@kanso-labs/kanso-ui'

// The same few kanso-ui components twice: in the base, whose accent is ink,
// and in Daily's ai. The site loads kanso-ui's tokens.css, under which the
// library's own product theme keeps the base's colours, so Daily is
// kanso-ui-core's `.kui-theme-daily` class from that stylesheet, on a
// ThemeScope so its overrides reach the components inside. Both follow the
// reader's scheme, as the class does.
function Sample({ title }: { title: React.ReactNode }) {
  return (
    <Card className="product-sample" variant="outlined">
      <Stack gap="md">
        <Text render={<h3 />} variant="titleMedium">
          {title}
        </Text>
        <Meter label="Focus today" value={50} />
        <Text block variant="bodyMedium">
          <Link href="#daily-ai" tone="primary" underline="always">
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

export function ProductColours() {
  return (
    // Its Foundations group is a section of that name already.
    <div className="product-colours">
      <Sample title="The base: ink" />
      <ThemeScope className="kui-theme-daily">
        <Sample
          title={
            <>
              Daily: ai (<span lang="ja">藍</span>)
            </>
          }
        />
      </ThemeScope>
    </div>
  )
}
