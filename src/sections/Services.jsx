import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  FaDiscord,
  FaFacebookF,
  FaGlobe,
  FaInstagram,
  FaLinkedinIn,
  FaShoppingBag,
  FaSoundcloud,
  FaSpotify,
  FaTelegramPlane,
  FaTiktok,
  FaYoutube,
} from 'react-icons/fa'
import { FaThreads, FaXTwitter } from 'react-icons/fa6'
import { FiArrowUpRight } from 'react-icons/fi'
import Button from '../components/ui/Button'
import Badge from '../components/ui/Badge'
import Reveal from '../components/ui/Reveal'
import { platformInfo, platforms } from '../data/content'
import { cn } from '../utils/cn'

const platformMeta = {
  Facebook: { Icon: FaFacebookF, pillBg: 'bg-[#1877f2] text-white' },
  Instagram: {
    Icon: FaInstagram,
    pillBg: 'bg-gradient-to-tr from-[#f58529] via-[#dd2a7b] to-[#8134af] text-white',
  },
  YouTube: { Icon: FaYoutube, pillBg: 'bg-[#ff0000] text-white' },
  LinkedIn: { Icon: FaLinkedinIn, pillBg: 'bg-[#0a66c2] text-white' },
  'X (Twitter)': { Icon: FaXTwitter, pillBg: 'bg-white text-black' },
  TikTok: { Icon: FaTiktok, pillBg: 'bg-black text-white border border-white/20' },
  Telegram: { Icon: FaTelegramPlane, pillBg: 'bg-[#229ed9] text-white' },
  Spotify: { Icon: FaSpotify, pillBg: 'bg-[#1db954] text-black' },
  'Sound Cloud': { Icon: FaSoundcloud, pillBg: 'bg-[#ff5500] text-white' },
  Threads: { Icon: FaThreads, pillBg: 'bg-white text-black' },
  Discord: { Icon: FaDiscord, pillBg: 'bg-[#5865f2] text-white' },
  Traffic: { Icon: FaGlobe, pillBg: 'bg-[#3b82f6] text-white' },
  Shopee: { Icon: FaShoppingBag, pillBg: 'bg-[#ee4d2d] text-white' },
}

const topRowPlatforms = platforms.slice(0, 6)
const bottomRowPlatforms = platforms.slice(6)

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

function PlatformTab({ p, active, onSelect }) {
  const item = platformMeta[p] ?? platformMeta.Facebook
  const Icon = item.Icon
  const on = p === active

  return (
    <button
      type="button"
      role="tab"
      aria-selected={on}
      onClick={() => onSelect(p)}
      className={cn(
        'relative inline-flex h-8 shrink-0 items-center gap-1.5 rounded-md border px-3 text-[11px] font-medium transition-colors',
        on
          ? 'border-brand/70 text-white'
          : 'border-white/10 bg-[#121213] text-white/80 hover:border-brand/40 hover:text-white',
      )}
    >
      {on && (
        <motion.span
          layoutId="tab-pill"
          className="absolute inset-0 rounded-md bg-gradient-to-r from-[#ff7714] via-brand to-[#ff9233] shadow-[0_0_22px_-4px_rgba(255,106,0,0.85)]"
          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
        />
      )}
      <span className="relative z-10 inline-flex items-center gap-1.5">
        <span
          className={cn(
            'grid size-3.5 place-items-center rounded-full text-[8px]',
            on ? 'bg-black/25 text-white' : item.pillBg,
          )}
        >
          <Icon />
        </span>
        {p}
      </span>
    </button>
  )
}

export default function Services() {
  const [active, setActive] = useState('Facebook')
  const info = platformInfo[active] ?? platformInfo.Facebook
  const meta = platformMeta[active] ?? platformMeta.Facebook
  const ActiveIcon = meta.Icon

  return (
    <section id="services" className="section-y relative isolate overflow-hidden bg-[#080808]">
      <div className="container-x">
        {/* centered header with four-point stars above badge */}
        <Reveal className="flex flex-col items-center text-center">
          <div className="mb-2 flex items-center gap-2">
            <Sparkle className="size-2.5 opacity-75" />
            <Sparkle className="size-3.5 opacity-95" />
            <Sparkle className="size-2.5 opacity-75" />
          </div>
          <Badge className="rounded-md px-2.5 py-1 text-[10px]">SMM Panel Services</Badge>
          <h2 className="mt-3 max-w-2xl text-xl font-bold tracking-tight text-white sm:text-2xl lg:text-[26px]">
            Our Affordable SMM Panel Services for Your Brand Success
          </h2>
          <p className="mt-2.5 max-w-xl text-[11px] leading-relaxed text-white/65 sm:text-xs">
            Our social media marketing panel services cover every major platform at prices starting at
            $0.01. Resellers, creators, and businesses use our panel to grow their follower base,
            increase engagement, and drive conversions without overspending on social media
            marketing.
          </p>
        </Reveal>

        {/* platform tabs (6 on row 1, 7 on row 2 at desktop widths) */}
        <Reveal delay={0.1} className="mt-8">
          <div
            role="tablist"
            aria-label="Platforms"
            className="no-scrollbar flex gap-2 overflow-x-auto pb-2 sm:flex-col sm:items-center sm:overflow-visible sm:pb-0"
          >
            <div className="flex shrink-0 gap-2 sm:flex-wrap sm:justify-center">
              {topRowPlatforms.map((p) => (
                <PlatformTab key={p} p={p} active={active} onSelect={setActive} />
              ))}
            </div>
            <div className="flex shrink-0 gap-2 sm:flex-wrap sm:justify-center">
              {bottomRowPlatforms.map((p) => (
                <PlatformTab key={p} p={p} active={active} onSelect={setActive} />
              ))}
            </div>
          </div>
        </Reveal>

        {/* main feature card */}
        <Reveal delay={0.15} className="mt-7">
          <div className="relative overflow-hidden rounded-2xl border border-brand/25 bg-[#0d0d0e] p-6 sm:p-8 lg:p-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.28 }}
                className="relative grid items-center gap-8 md:grid-cols-[1.05fr_1fr] md:gap-10"
              >
                {/* left 3D illustration stage */}
                <div className="relative mx-auto flex h-[270px] w-full max-w-[430px] items-end justify-center sm:h-[300px]">
                  {/* orange rounded rectangle behind lower/mid section */}
                  <div
                    aria-hidden
                    className="pointer-events-none absolute right-[21%] bottom-1 left-[23%] z-0 h-[63%] rounded-xl bg-gradient-to-b from-[#ff7a14] via-brand to-[#d9480f] shadow-[0_14px_34px_rgba(255,106,0,0.22)]"
                  />

                  {/* top-left 3D heart */}
                  <motion.img
                    src="/images/services/heart-3d.jpg"
                    alt=""
                    animate={{ y: [0, -6, 0] }}
                    transition={{ repeat: Infinity, duration: 4.5, ease: 'easeInOut' }}
                    className="pointer-events-none absolute top-9 left-5 z-20 w-14 object-contain mix-blend-lighten drop-shadow-[0_10px_18px_rgba(0,0,0,0.75)] sm:left-8 sm:w-16"
                  />

                  {/* bottom-left 3D target */}
                  <motion.img
                    src="/images/services/target-3d.jpg"
                    alt=""
                    animate={{ y: [0, 6, 0] }}
                    transition={{ repeat: Infinity, duration: 5.5, ease: 'easeInOut' }}
                    className="pointer-events-none absolute bottom-0 left-2 z-20 w-20 object-contain mix-blend-lighten drop-shadow-[0_12px_20px_rgba(0,0,0,0.8)] sm:left-4 sm:w-24"
                  />

                  {/* center woman with laptop */}
                  <img
                    src="/images/services/woman-laptop.jpg"
                    alt={`${active} marketer holding a laptop`}
                    className="relative z-10 h-full w-auto object-contain object-bottom [mask-image:radial-gradient(ellipse_68%_78%_at_50%_45%,#000_70%,transparent_100%)]"
                  />

                  {/* top-right 3D Facebook icon or active platform badge */}
                  {active === 'Facebook' ? (
                    <motion.img
                      src="/images/services/fb-3d.jpg"
                      alt="Facebook"
                      animate={{ y: [0, -7, 0] }}
                      transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut' }}
                      className="pointer-events-none absolute top-3 right-5 z-20 w-20 object-contain mix-blend-lighten drop-shadow-[0_12px_24px_rgba(24,119,242,0.35)] sm:right-8 sm:w-24"
                    />
                  ) : (
                    <motion.span
                      animate={{ y: [0, -7, 0] }}
                      transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut' }}
                      className={cn(
                        'pointer-events-none absolute top-6 right-8 z-20 grid size-16 place-items-center rounded-2xl text-2xl shadow-xl',
                        meta.pillBg,
                      )}
                    >
                      <ActiveIcon />
                    </motion.span>
                  )}

                  {/* bottom-right 3D rocket */}
                  <motion.img
                    src="/images/services/rocket-3d.jpg"
                    alt=""
                    animate={{ y: [0, -8, 0] }}
                    transition={{ repeat: Infinity, duration: 4.8, ease: 'easeInOut' }}
                    className="pointer-events-none absolute right-6 bottom-0 z-20 w-14 object-contain mix-blend-lighten drop-shadow-[0_12px_20px_rgba(255,106,0,0.35)] sm:right-10 sm:w-16"
                  />
                </div>

                {/* right description & CTA */}
                <div className="max-w-md">
                  <h3 className="text-base font-bold text-white sm:text-lg">{info.title}</h3>
                  <p className="mt-2.5 text-[11.5px] leading-relaxed text-white/70 sm:text-xs">
                    {info.text}
                  </p>
                  <Button
                    as="a"
                    href="#footer"
                    shape="rounded"
                    size="sm"
                    className="mt-4 h-8 px-4 text-[11px]"
                  >
                    Our {active} Service <FiArrowUpRight className="text-xs" />
                  </Button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>

        <Reveal className="mt-7 flex justify-center">
          <Button
            as="a"
            href="#footer"
            shape="rounded"
            size="sm"
            className="h-9 px-5 text-xs"
          >
            View More Services &amp; Prices <FiArrowUpRight className="text-sm" />
          </Button>
        </Reveal>
      </div>
    </section>
  )
}