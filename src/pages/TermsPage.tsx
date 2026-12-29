import { Shell } from '../Shell'
import { RELEASE } from '../lib/content'
import { ROUTES } from '../lib/paths'
import { Container, Section } from '../ui/primitives'
import { PageIntro } from './PageIntro'

const UPDATED = '29 December 2026'

export function TermsPage() {
  return (
    <Shell>
      <PageIntro
        kicker="Terms"
        title="Free, as-is, and honest about it."
        lede="DroidDock is a personal project given away for nothing. These terms are short because the arrangement is simple."
        meta={<p className="readout text-fg-4">Last updated {UPDATED}</p>}
      />

      <Section pad="lg" rule={false}>
        <Container>
          <div className="prose-doc min-w-0 max-w-none lg:max-w-[68ch]">
            <h2>The software is provided as-is</h2>
            <p>
              DroidDock is supplied without warranty of any kind, express or implied, including
              but not limited to merchantability, fitness for a particular purpose and
              non-infringement. You run it at your own risk. To the maximum extent permitted by
              law, the author is not liable for any claim, damages, data loss or other liability
              arising from the software or its use.
            </p>
            <p>
              That is not boilerplate hedging: the app requests accessibility control, notification
              access, SMS and all-files permissions on your phone. Read{' '}
              <a href={ROUTES.docs}>the documentation</a> and grant only what you want.
            </p>

            <h2>Licence</h2>
            <p>
              DroidDock is open source under the{' '}
              <a
                href="https://github.com/himanshudev28/MacDroid/blob/main/LICENSE"
                target="_blank"
                rel="noreferrer noopener"
              >
                MIT Licence
              </a>
              . You can use, change and share the code as long as you keep the copyright notice. The
              bundled Google Nearby protocol files keep their own Apache 2.0 licence.
            </p>

            <h2>Contributions</h2>
            <p>
              Issues and pull requests are welcome, and contributors are credited in the release
              notes. By opening a pull request you agree that your contribution may be included in
              the project and distributed under the same MIT Licence.
            </p>

            <h2>Downloads</h2>
            <p>
              Builds are distributed through GitHub Releases. The macOS build is not
              notarised by Apple, which is why macOS asks you to confirm the first launch — see{' '}
              <a href={ROUTES.docs}>the install guide</a>. Only download from the official
              releases page; builds obtained anywhere else are not ours.
            </p>

            <h2>No affiliation</h2>
            <p>
              DroidDock is an independent personal project. It is not affiliated with, endorsed by
              or sponsored by Apple, Google, Samsung, or any other company whose products it
              interoperates with. Product names and trademarks belong to their respective owners.
            </p>
            <p>
              It is also unrelated to any other commercial product marketed under a similar name.
              The GitHub repository is named <code>MacDroid</code> for historical reasons; the
              application is called DroidDock.
            </p>

            <h2>Support</h2>
            <p>
              There is no support commitment. Bugs and feature requests go to{' '}
              <a href={RELEASE.issues} target="_blank" rel="noreferrer noopener">
                GitHub issues
              </a>
              , and are handled when time allows. Tips via UPI ({RELEASE.upi}) are appreciated,
              entirely optional, and buy no entitlement to support or features.
            </p>

            <h2>Changes</h2>
            <p>
              These terms may change; the date at the top will change with them. See also the{' '}
              <a href={ROUTES.privacy}>privacy policy</a>.
            </p>
          </div>
        </Container>
      </Section>
    </Shell>
  )
}
