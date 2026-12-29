import { motion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { REVERSE } from '../lib/content'
import { REDUCED, useMedia } from '../lib/motion'
import { PhoneShot } from '../ui/Shot'
import { Container, Heading, Section } from '../ui/primitives'

/** The hero's sentence turned round. The phones fan out from behind one
 *  another as the section scrolls in. */
export function OtherWay() {
  const fan = useRef<HTMLDivElement>(null)
  const reduced = useMedia(REDUCED)
  const { scrollYProgress } = useScroll({ target: fan, offset: ['start end', 'center center'] })
  const on = !reduced
  const leftX = useTransform(scrollYProgress, [0.15, 1], on ? ['78%', '0%'] : ['0%', '0%'])
  const rightX = useTransform(scrollYProgress, [0.15, 1], on ? ['-78%', '0%'] : ['0%', '0%'])
  const leftR = useTransform(scrollYProgress, [0.15, 1], on ? [0, -5] : [0, 0])
  const rightR = useTransform(scrollYProgress, [0.15, 1], on ? [0, 5] : [0, 0])
  const midY = useTransform(scrollYProgress, [0, 1], on ? [70, 0] : [0, 0])

  return (
    <div className="field overflow-hidden" data-ground="field">
      <Section id="phone" className="on-field">
        <Container>
          <div className="grid items-center gap-x-14 gap-y-14 lg:grid-cols-2">
            <div>
              <Heading
                title={<>Your Mac,<br />on your Android.</>}
                lede="It works the other way round too. Turn on remote control and the phone becomes a trackpad, a keyboard and a media remote for the Mac."
              />
              <dl className="mt-9 grid gap-x-8 gap-y-6 sm:grid-cols-2">
                {REVERSE.map((r) => (
                  <div key={r.k}>
                    <dt className="font-semibold text-fg">{r.k}</dt>
                    <dd className="mt-1 text-[1rem]">{r.v}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div ref={fan} className="fan mx-auto flex w-full max-w-[36rem] items-center justify-center">
              <motion.div className="w-[36%]" style={{ x: leftX, rotate: leftR }}><PhoneShot file="phone-remote" alt="DroidDock on Android as a trackpad with arrow keys and a typing field for the Mac" /></motion.div>
              <motion.div className="relative z-10 -mx-[6%] w-[42%]" style={{ y: midY }}><PhoneShot file="phone-home-dark" alt="DroidDock’s Android home screen in dark mode, connected to a Mac" /></motion.div>
              <motion.div className="w-[36%]" style={{ x: rightX, rotate: rightR }}><PhoneShot file="phone-files" alt="File transfers in the DroidDock Android app" /></motion.div>
            </div>
          </div>
        </Container>
      </Section>
    </div>
  )
}
