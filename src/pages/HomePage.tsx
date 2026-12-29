import { Shell } from '../Shell'
import { Clipboard } from '../components/Clipboard'
import { FeatureIndex } from '../components/FeatureIndex'
import { Hero } from '../components/Hero'
import { Install } from '../components/Install'
import { OtherWay } from '../components/OtherWay'
import { Protocol } from '../components/Protocol'
import { Scope } from '../components/Scope'
import { Showcase } from '../components/Showcase'

export function HomePage() {
  return (
    <Shell>
      <Hero />
      <Showcase />
      <Clipboard />
      <Protocol />
      <OtherWay />
      <FeatureIndex />
      <Install />
      <Scope />
    </Shell>
  )
}
