import {
  FiArrowUpRight,
  FiBox,
  FiClipboard,
  FiSettings,
  FiTag,
  FiUser,
  FiUsers,
} from 'react-icons/fi'
import Badge from '../components/ui/Badge'
import Button from '../components/ui/Button'
import Reveal from '../components/ui/Reveal'
import { stats } from '../data/content'
import { useCountUp } from '../hooks/useCountUp'
import { cn } from '../utils/cn'

const iconMap = {
  activeUsers: FiUsers,
  services: FiSettings,
  users: FiUser,
  orders: FiClipboard,
  completed: FiBox,
  tickets: FiTag,
}

const formatNumber = (n, mode) => n.toLocaleString(mode === 'indian' ? 'en-IN' : 'en-US')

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

function StatCard({ stat, index }) {
  const [ref, value] = useCountUp(stat.value)
  const Icon = iconMap[stat.icon] ?? FiUsers

  return (
    <Reveal
      delay={index * 0.06}
      className="w-full sm:w-[calc(50%-0.5rem)] lg:w-[calc(25%-0.75rem)]"
    >
      <div className="group relative h-full overflow-hidden rounded-xl border border-brand/20 bg-[#101011] px-4 py-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-brand/50">
        {/* warm orange glow along bottom edge/corners matching screenshot */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-[radial-gradient(85%_90%_at_50%_100%,rgba(255,106,0,0.42),rgba(194,65,12,0.14)_55%,transparent_80%)]"
        />
        <div className="relative z-10">
          <span className="mx-auto grid size-8 place-items-center text-[17px] text-brand">
            <Icon />
          </span>
          <p className="mt-2.5 text-[10.5px] font-medium text-white/75">{stat.label}</p>
          <p
            ref={ref}
            className="mt-1 text-lg font-bold tracking-tight text-white tabular-nums sm:text-xl"
          >
            {formatNumber(value, stat.format)}
          </p>
        </div>
      </div>
    </Reveal>
  )
}

export default function GrowthStats() {
  return (
    <section id="growth" className="section-y relative isolate overflow-hidden bg-[#050505]">
      {/* side & center orange ambient haze */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_48%_42%_at_8%_62%,rgba(255,106,0,0.28),transparent_72%),radial-gradient(ellipse_48%_42%_at_92%_62%,rgba(255,106,0,0.28),transparent_72%),radial-gradient(ellipse_55%_35%_at_50%_68%,rgba(194,65,12,0.18),transparent_75%)]"
      />

      <Sparkle className="top-24 left-[9%] size-3 opacity-80" />
      <Sparkle className="top-12 left-[55%] size-2.5 opacity-85" />
      <Sparkle className="top-20 right-[6%] size-2.5 opacity-75" />
      <Sparkle className="top-64 left-[26%] size-4 opacity-95" />

      <div className="container-x">
        <div className="grid items-start gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
          <Reveal direction="right">
            <Badge className="rounded-md px-2.5 py-1 text-[10px]">Global Leader in SMM</Badge>
            <h2 className="mt-3.5 text-xl font-bold tracking-tight text-brand-soft sm:text-2xl">
              #1 Global Growth Platform
            </h2>
            <p className="mt-1.5 max-w-[380px] text-lg leading-[1.3] font-semibold text-white/95 sm:text-xl">
              Join us today, and let&apos;s take your social media expertise to the next level!
            </p>
          </Reveal>

          <Reveal direction="left" delay={0.1} className="lg:pt-7">
            <p className="max-w-md text-[11.5px] leading-relaxed text-white/75 sm:text-xs">
              We started as a wholesale SMM panel built for resellers. We grew into a platform
              trusted by creators, agencies, and brands across 20+ countries, with one dashboard,
              fast delivery, and pricing that actually leaves room for profit.
            </p>
            <Button
              as="a"
              href="#footer"
              shape="rounded"
              size="sm"
              className="mt-4 h-8 px-4 text-[11px]"
            >
              Get In Touch <FiArrowUpRight className="text-xs" />
            </Button>
          </Reveal>
        </div>

        {/* 4 cards on row 1, 2 centered on row 2 */}
        <div className="mt-12 flex flex-wrap justify-center gap-3.5 lg:mt-14">
          {stats.map((s, i) => (
            <StatCard key={s.label} stat={s} index={i} />
          ))}
        </div>

        <Reveal className="mt-8 flex justify-center">
          <Button
            as="a"
            href="#services"
            shape="rounded"
            size="sm"
            className="h-9 px-5 text-xs"
          >
            Starting Prices <FiArrowUpRight className="text-sm" />
          </Button>
        </Reveal>
      </div>
    </section>
  )
}