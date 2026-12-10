import { useRef } from 'react'
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion'
import { FiLock } from 'react-icons/fi'
import Button from '../components/ui/Button'
import DottedGlobe from '../components/ui/DottedGlobe'

const socials = [
  { name: 'Facebook', src: '/images/icons/facebook.webp' },
  { name: 'Instagram', src: '/images/icons/instagram.webp' },
  { name: 'LinkedIn', src: '/images/icons/linkedin.webp' },
  { name: 'Spotify', src: '/images/icons/spotify.webp' },
  { name: 'Telegram', src: '/images/icons/telegram.webp' },
  { name: 'TikTok', src: '/images/icons/tiktok.webp' },
]

// Moves a layer against the pointer by `depth` px (parallax).
function Layer({ x, y, depth, className, children }) {
  const tx = useTransform(x, (v) => v * depth)
  const ty = useTransform(y, (v) => v * depth)
  return (
    <motion.div style={{ x: tx, y: ty }} className={className}>
      {children}
    </motion.div>
  )
}

const fadeUp = (delay) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.8, ease: [0.22, 1, 0.36, 1] },
})

export default function Hero() {
  const ref = useRef(null)
  const reduced = useReducedMotion()
  const mx = useSpring(useMotionValue(0), { stiffness: 80, damping: 18 })
  const my = useSpring(useMotionValue(0), { stiffness: 80, damping: 18 })

  const onMove = (e) => {
    if (reduced || !ref.current) return
    const r = ref.current.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
  }
  const onLeave = () => {
    mx.set(0)
    my.set(0)
  }

  return (
    <section
      id="home"
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="relative isolate flex min-h-[640px] items-center overflow-hidden pt-24 pb-16 lg:min-h-[min(100svh,720px)] lg:pt-20 lg:pb-8"
    >
      {/* ---------- backdrop ---------- */}
      <div className="absolute inset-0 -z-10 bg-[#0a0a0a]">
        {/* big dotted globe, centred and clipped by the section bottom */}
        <div className="absolute top-[110px] left-1/2 aspect-square w-[150vw] -translate-x-1/2 opacity-60 sm:top-[70px] sm:w-[110vw] sm:opacity-100 lg:top-[68px] lg:w-[min(1080px,78vw)]">
          {/* glowing orange rim along the top edge */}
          <div
            className="absolute inset-0 rounded-full border-2 border-brand/70 [mask-image:linear-gradient(to_bottom,#000,transparent_38%)]"
            style={{ boxShadow: '0 -10px 70px 8px rgba(255,106,0,0.55), inset 0 24px 60px rgba(255,106,0,0.35)' }}
          />
          <div className="absolute inset-[1.5%] rounded-full bg-[radial-gradient(circle_at_50%_0%,rgba(255,106,0,0.22),transparent_55%),radial-gradient(circle,#161413_0%,#0b0a0a_70%)]" />
          {/* dots fade out toward the left so the copy stays readable */}
          <div className="absolute inset-[1.5%] [mask-image:linear-gradient(to_right,transparent_8%,rgba(0,0,0,0.25)_32%,#000_58%)]">
            <DottedGlobe className="size-full opacity-90 [mask-image:radial-gradient(closest-side,#000_55%,transparent_100%)]" />
          </div>
        </div>
        {/* soft fade into the next section */}
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#1a1818] via-[#0a0a0a]/70 to-transparent" />
      </div>

      <div className="container-x grid w-full items-center gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-6">
        {/* ---------- copy ---------- */}
        <div className="relative z-10 max-w-[480px]">
          <motion.span
            {...fadeUp(0.1)}
            className="inline-flex items-center rounded-md border border-brand/50 bg-brand/10 px-3 py-1.5 text-[10px] font-semibold tracking-[0.12em] text-brand uppercase shadow-[0_0_20px_-6px_rgba(255,106,0,0.8)]"
          >
            World&apos;s #1 SMM Panel
          </motion.span>

          <motion.h1
            {...fadeUp(0.2)}
            className="font-display mt-5 text-[32px] leading-[1.15] font-bold text-white sm:text-[36px] lg:text-[36px]"
          >
            World&apos;s Best and
            <br />
            <span className="text-brand-soft">Cheapest SMM Panel</span>
            <br />
            Services Provider
          </motion.h1>

          <motion.p
            {...fadeUp(0.35)}
            className="mt-5 max-w-[440px] text-[13px] leading-relaxed text-white/85 lg:text-sm"
          >
            4,562+ services across 12 platforms. 2.4M+ orders delivered. Starting at $0.01/1K.
            Orders begin in 1 minute.
          </motion.p>
          <motion.p {...fadeUp(0.42)} className="mt-3 text-[13px] text-white/90 lg:text-sm">
            Special Offer: Deposit $100 and get a 5% Bonus instantly.
          </motion.p>

          <motion.div {...fadeUp(0.55)} className="mt-8 flex flex-wrap gap-3">
            <Button
              as="a"
              href="#"
              shape="rounded"
              className="min-w-[120px] shadow-[0_0_34px_-2px_rgba(255,106,0,0.85)]"
            >
              <FiLock /> Sign In
            </Button>
            <Button as="a" href="#" variant="glass" shape="rounded">
              Create An Account
            </Button>
          </motion.div>
        </div>

        {/* ---------- visual ---------- */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 mx-auto aspect-[400/440] w-full max-w-[400px] sm:max-w-[470px] lg:mr-0 lg:max-w-[min(520px,44vw,calc((100svh_-_120px)_*_0.909))]"
        >
          {/* orange planet behind her */}
          <Layer x={mx} y={my} depth={-10} className="absolute top-[14%] left-[23%] w-[67%]">
            <div className="aspect-square animate-pulse-glow rounded-full bg-[radial-gradient(circle_at_35%_30%,#e8672a_0%,#b8431a_45%,#6a220c_100%)] opacity-90 shadow-[0_0_80px_10px_rgba(255,106,0,0.35)]" />
          </Layer>

          {/* growth chart (behind the woman) */}
          <Layer x={mx} y={my} depth={14} className="absolute top-[34%] left-[66%] z-10 w-[34%]">
            <div className="animate-float-slow">
              <img
                src="/images/hero/growth-chart.webp"
                alt=""
                width="800"
                height="838"
                className="w-full drop-shadow-[0_10px_30px_rgba(255,106,0,0.45)]"
              />
            </div>
          </Layer>

          {/* the woman */}
          <Layer x={mx} y={my} depth={6} className="absolute top-[1%] left-[27%] z-20 w-[61%]">
            <img
              src="/images/hero/woman.webp"
              alt="Smiling marketer giving two thumbs up"
              width="660"
              height="1191"
              fetchPriority="high"
              className="w-full [mask-image:linear-gradient(to_bottom,#000_68%,transparent_96%)]"
            />
          </Layer>

          {/* dashboard card */}
          <Layer x={mx} y={my} depth={22} className="absolute top-[52%] -left-[2%] z-30 w-[40%]">
            <div className="animate-float">
              <img
                src="/images/hero/dashboard.webp"
                alt=""
                width="900"
                height="579"
                className="w-full drop-shadow-[0_16px_30px_rgba(0,0,0,0.6)]"
              />
            </div>
          </Layer>

          {/* glass card with social icons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="absolute right-[1%] bottom-0 z-40 flex h-[27%] w-[80%] flex-col items-center justify-center gap-[6%] overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.1] via-black/50 to-black/70 backdrop-blur-xl"
          >
            <span className="pointer-events-none absolute -top-6 left-1/2 h-12 w-3/4 -translate-x-1/2 rounded-full bg-brand/50 blur-2xl" />
            <span className="font-display relative text-lg font-bold text-white sm:text-xl">
              Inforisen
            </span>
            <div className="relative flex w-full items-center justify-center gap-[3%] px-[4%]">
              {socials.map((s, i) => (
                <motion.img
                  key={s.name}
                  src={s.src}
                  alt={s.name}
                  title={s.name}
                  width="320"
                  height="336"
                  loading="eager"
                  initial={{ opacity: 0, y: 20, scale: 0.7 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ delay: 1 + i * 0.08, type: 'spring', stiffness: 220, damping: 14 }}
                  whileHover={{ y: -8, scale: 1.18, rotate: i % 2 ? 6 : -6 }}
                  className="w-[14%] cursor-pointer drop-shadow-[0_8px_10px_rgba(0,0,0,0.45)]"
                />
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
