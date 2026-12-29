import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'motion/react'
import type { PointerEvent } from 'react'
import { RELEASE } from '../lib/content'
import { HOVER, REDUCED, useMedia } from '../lib/motion'
import { AndroidIcon, AppleIcon } from '../ui/icons'
import { Button, Container } from '../ui/primitives'
import { MacShot, PhoneShot } from '../ui/Shot'

/** The app icon at full size: a Mac pane and a phone pane, overlapping on
 *  violet. They slide together on load, drift apart as you scroll away,
 *  and lean towards the pointer. */
export function Hero() {
  const reduced = useMedia(REDUCED)
  const canHover = useMedia(HOVER)
  const wide = useMedia('(min-width: 640px)')
  const { scrollY } = useScroll()
  const range = [0, 900]
  const macX = useTransform(scrollY, range, reduced ? [0, 0] : [0, -36])
  const phoneY = useTransform(scrollY, range, reduced ? [0, 0] : [0, wide ? -130 : -36])

  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const soft = { stiffness: 120, damping: 18 }
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-5, 5]), soft)
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [4, -4]), soft)
  const phoneX = useSpring(useTransform(px, [-0.5, 0.5], [-16, 16]), soft)

  const lean = (e: PointerEvent<HTMLDivElement>) => {
    if (reduced || !canHover) return
    const r = e.currentTarget.getBoundingClientRect()
    px.set((e.clientX - r.left) / r.width - 0.5)
    py.set((e.clientY - r.top) / r.height - 0.5)
  }
  const rest = () => {
    px.set(0)
    py.set(0)
  }

  return (
    <div id="top" className="relative overflow-hidden">
      <div className="field absolute inset-x-0 top-0 bottom-[clamp(6rem,17vw,15rem)]" aria-hidden="true" />

      <div data-ground="field"><Container className="on-field relative pt-28 lg:pt-36">
        <div className="grid items-end gap-x-10 gap-y-8 lg:grid-cols-12">
          <h1 className="display text-[clamp(3rem,7.4vw,6.25rem)] leading-[0.95] lg:col-span-7">
            Your Android,
            <br />
            on your Mac.
          </h1>
          <div className="lg:col-span-5">
            <p className="max-w-[46ch] text-[1.125rem]">
              Answer texts, share one clipboard, move files, take calls and see your phone's screen
              without picking it up. Free, over your own Wi-Fi, with no account.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button href={RELEASE.dmg} icon={<AppleIcon size={18} />}>
                Download for Mac
              </Button>
              <Button href={RELEASE.apk} variant="outline" icon={<AndroidIcon size={18} />}>
                Get the Android app
              </Button>
            </div>
            <p className="readout mt-4">
              Version {RELEASE.version}. Needs macOS 14 and Android 8, or later.
            </p>
          </div>
        </div>
      </Container></div>

      <div data-ground="page"><Container className="relative mt-[clamp(2.5rem,5vw,4.5rem)] pb-14">
        <div onPointerMove={lean} onPointerLeave={rest}>
        <motion.div className="relative pr-[7%] pb-[7%]" style={{ rotateX, rotateY, transformPerspective: 1500 }}>
          <motion.div style={{ x: macX }}><div className="pane dock-mac rounded-[clamp(10px,1.6vw,20px)] p-[clamp(4px,0.7vw,9px)]">
            <MacShot
              file="mac-notifications"
              eager
              sizes="(min-width: 1280px) 1130px, 88vw"
              alt="DroidDock on a Mac showing Android notifications from WhatsApp, Gmail and Calendar beside a card for the connected phone"
            />
          </div></motion.div>
          <motion.div className="absolute right-0 bottom-0 w-[29%] sm:w-[23%]" style={{ x: phoneX, y: phoneY }}>
          <PhoneShot
            file="phone-home"
            eager
            className="dock-phone"
            alt="The DroidDock Android app connected to a Mac, with Send File, media controls and Mac battery"
          />
          </motion.div>
        </motion.div>
        </div>
        <p className="readout mt-4">Real screenshots of both apps, with sample data.</p>
      </Container></div>
    </div>
  )
}
