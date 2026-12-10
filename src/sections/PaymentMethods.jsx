import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { FiArrowUpRight } from 'react-icons/fi'
import Button from '../components/ui/Button'
import Badge from '../components/ui/Badge'
import Reveal from '../components/ui/Reveal'
import { cn } from '../utils/cn'

function Sparkle({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      className={cn('pointer-events-none text-brand', className)}
      fill="currentColor"
    >
      <path d="M12 1.5 14.4 9.6 22.5 12 14.4 14.4 12 22.5 9.6 14.4 1.5 12 9.6 9.6 12 1.5Z" />
    </svg>
  )
}

// Orbit radii as percentages of the stage container (rx = horizontal radius %, ry = vertical radius %)
const orbitTracks = [
  { rx: 19, ry: 15, speed: 0.24, direction: 1 },  // inner 3D ellipse
  { rx: 31, ry: 24, speed: 0.17, direction: -1 }, // middle 3D ellipse
  { rx: 43, ry: 34, speed: 0.12, direction: 1 },  // outer 3D ellipse
]

const orbitingBadges = [
  {
    label: 'American Express',
    image: '/images/paymentmethods/americanex.webp',
    track: 0,
    initialAngle: -2.35,
  },
  {
    label: 'Mastercard',
    image: '/images/paymentmethods/master.webp',
    track: 0,
    initialAngle: -0.78,
  },
  {
    label: 'NexusPay',
    image: '/images/paymentmethods/nexuspay.png',
    track: 0,
    initialAngle: 1.57,
  },
  {
    label: 'bKash',
    image: '/images/paymentmethods/bkash.webp',
    track: 1,
    initialAngle: 2.25,
  },
  {
    label: 'Nagad',
    image: '/images/paymentmethods/nagad.webp',
    track: 1,
    initialAngle: 0.88,
  },
  {
    label: 'Visa',
    image: '/images/paymentmethods/visa.webp',
    track: 2,
    initialAngle: 2.65,
  },
  {
    label: 'UPay',
    image: '/images/paymentmethods/upay.png',
    track: 2,
    initialAngle: 0.48,
  },
  {
    label: 'UnionPay',
    image: '/images/paymentmethods/unionpay.webp',
    track: 2,
    initialAngle: 1.57,
  },
]

const trackNodes = [
  { track: 0, angle: -1.57 },
  { track: 1, angle: -2.4 },
  { track: 1, angle: -0.74 },
  { track: 2, angle: 3.14 },
  { track: 2, angle: 0.0 },
  { track: 2, angle: 2.1 },
  { track: 2, angle: 1.04 },
]

export default function PaymentMethods() {
  const badgeRefs = useRef([])
  const nodeRefs = useRef([])

  useEffect(() => {
    let rafId
    const startTime = performance.now()

    const tick = (now) => {
      const elapsed = (now - startTime) / 1000

      orbitingBadges.forEach((item, index) => {
        const el = badgeRefs.current[index]
        if (!el) return
        const ring = orbitTracks[item.track]
        const theta = item.initialAngle + elapsed * ring.speed * ring.direction

        const x = 50 + ring.rx * Math.cos(theta)
        const y = 52 + ring.ry * Math.sin(theta)

        // Depth cue: top of the tilted 3D ellipse (sin < 0) feels slightly further back,
        // bottom (sin > 0) feels slightly closer.
        const depthFactor = Math.sin(theta) // -1 (back) to +1 (front)
        const scale = 0.88 + (depthFactor + 1) * 0.1
        const zIndex = depthFactor >= 0 ? 30 : 15

        el.style.left = `${x}%`
        el.style.top = `${y}%`
        el.style.transform = `translate(-50%, -50%) scale(${scale.toFixed(3)})`
        el.style.zIndex = String(zIndex)
      })

      trackNodes.forEach((node, index) => {
        const el = nodeRefs.current[index]
        if (!el) return
        const ring = orbitTracks[node.track]
        const theta = node.angle + elapsed * ring.speed * ring.direction * 0.65

        const x = 50 + ring.rx * Math.cos(theta)
        const y = 52 + ring.ry * Math.sin(theta)

        el.style.left = `${x}%`
        el.style.top = `${y}%`
      })

      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [])

  return (
    <section
      id="payments"
      className="section-y relative isolate overflow-hidden bg-[#050505]"
    >
      <div className="container-x">
        {/* Centered header & CTA */}
        <Reveal className="flex flex-col items-center text-center">
          <div className="mb-2 flex items-center gap-2">
            <motion.div
              animate={{ opacity: [0.5, 1, 0.5], scale: [0.9, 1.1, 0.9] }}
              transition={{ repeat: Infinity, duration: 2.8, ease: 'easeInOut' }}
            >
              <Sparkle className="size-2.5" />
            </motion.div>
            <motion.div
              animate={{ opacity: [0.75, 1, 0.75], scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 2.4, ease: 'easeInOut', delay: 0.3 }}
            >
              <Sparkle className="size-3.5" />
            </motion.div>
            <motion.div
              animate={{ opacity: [0.5, 1, 0.5], scale: [0.9, 1.1, 0.9] }}
              transition={{ repeat: Infinity, duration: 2.8, ease: 'easeInOut', delay: 0.6 }}
            >
              <Sparkle className="size-2.5" />
            </motion.div>
          </div>

          <Badge className="rounded-md px-2.5 py-1 text-[10px]">Payment Methods</Badge>

          <h2 className="mt-3 text-xl font-bold tracking-tight text-brand-soft sm:text-2xl lg:text-[26px]">
            10+ Payment Methods Available
          </h2>
          <p className="mt-0.5 text-lg font-bold tracking-tight text-white sm:text-xl lg:text-2xl">
            For International User and Local Users
          </p>

          <p className="mt-3 max-w-xl text-[11px] leading-relaxed text-white/65 sm:text-xs">
            Visa, Mastercard, American Express, UnionPay, bKash, Nagad, Rocket, Upay, OK Wallet,
            Tap, Islamic Wallet, CellFin, MTB, CityTouch, Dmoney, MCash, DBL Nexus, and
            MeghnaPlay — all accepted.
            <br />
            Every transaction is verified through Pay Station and EPS gateways.
          </p>

          <Button
            as="a"
            href="#footer"
            shape="rounded"
            size="sm"
            className="mt-5 h-9 px-5 text-xs"
          >
            Create An Account <FiArrowUpRight className="text-sm" />
          </Button>
        </Reveal>

        {/* 3D tilted elliptical orbital stage */}
        <Reveal delay={0.12} className="mt-8 sm:mt-10">
          <div
            className="relative mx-auto h-[330px] w-full max-w-[940px] sm:h-[395px]"
            style={{ perspective: '950px' }}
          >
            {/* Warm 3D floor/core glow */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-8 top-8 bottom-2 rounded-full bg-[radial-gradient(ellipse_62%_46%_at_50%_56%,rgba(255,106,0,0.24),rgba(194,65,12,0.08)_62%,transparent_80%)] blur-xl"
            />

            {/* 3D tilted nested elliptical rings with rim highlights */}
            <div
              style={{ transform: 'translate(-50%, -50%) rotateX(22deg)' }}
              className="pointer-events-none absolute top-[52%] left-1/2 h-[72%] w-[86%] rounded-[50%] border border-brand/25 bg-gradient-to-b from-brand/[0.12] via-brand/[0.04] to-transparent shadow-[0_18px_40px_rgba(255,106,0,0.12),inset_0_2px_18px_rgba(255,145,54,0.18)]"
            />
            <div
              style={{ transform: 'translate(-50%, -50%) rotateX(22deg)' }}
              className="pointer-events-none absolute top-[52%] left-1/2 h-[52%] w-[62%] rounded-[50%] border border-brand/30 bg-gradient-to-b from-brand/[0.16] via-brand/[0.05] to-transparent shadow-[0_14px_30px_rgba(255,106,0,0.14),inset_0_2px_16px_rgba(255,145,54,0.22)]"
            />
            <div
              style={{ transform: 'translate(-50%, -50%) rotateX(22deg)' }}
              className="pointer-events-none absolute top-[52%] left-1/2 h-[32%] w-[38%] rounded-[50%] border border-brand/35 bg-gradient-to-b from-brand/[0.22] via-brand/[0.08] to-transparent shadow-[0_10px_24px_rgba(255,106,0,0.18),inset_0_2px_14px_rgba(255,145,54,0.26)]"
            />

            {/* Orbiting glowing node dots along the 3D ellipses */}
            {trackNodes.map((node, idx) => (
              <span
                key={`node-${idx}`}
                ref={(el) => {
                  nodeRefs.current[idx] = el
                }}
                aria-hidden
                className="pointer-events-none absolute z-20 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.95)]"
              />
            ))}

            {/* Orbiting circular white payment badges */}
            {orbitingBadges.map((item, idx) => (
              <div
                key={item.label}
                ref={(el) => {
                  badgeRefs.current[idx] = el
                }}
                title={item.label}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 will-change-[left,top,transform]"
              >
                <div className="grid size-12 place-items-center overflow-hidden rounded-full border border-white/80 bg-white p-1.5 shadow-[0_8px_24px_rgba(0,0,0,0.65),0_0_22px_rgba(255,255,255,0.5)] transition-transform duration-200 hover:scale-110 sm:size-14 sm:p-2">
                  <img
                    src={item.image}
                    alt={item.label}
                    className="h-full w-full object-contain"
                    loading="lazy"
                  />
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}