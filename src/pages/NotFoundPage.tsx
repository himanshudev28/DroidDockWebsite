import { Shell } from '../Shell'
import { ROUTES } from '../lib/paths'
import { Button, Container, Section } from '../ui/primitives'
import { PageIntro } from './PageIntro'

export function NotFoundPage() {
  return (
    <Shell>
      <PageIntro title="This page isn't paired." lede="Nothing lives at this address. The link may be old, or have a typo in it." />
      <Section>
        <Container className="flex flex-wrap gap-3">
          <Button href={ROUTES.home}>Back to the home page</Button>
          <Button href={ROUTES.docs} variant="outline">Read the docs</Button>
        </Container>
      </Section>
    </Shell>
  )
}
