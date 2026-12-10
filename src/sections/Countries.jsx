import { motion } from 'framer-motion'
import Badge from '../components/ui/Badge'
import Reveal from '../components/ui/Reveal'
import { countries } from '../data/content'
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

const flags = [
  { key: 'us', alt: 'USA flag', src: '/images/flags/us.png' },
  { key: 'in', alt: 'India flag', src: '/images/flags/in.png' },
  { key: 'bd', alt: 'Bangladesh flag', src: '/images/flags/bd.png' },
  { key: 'gb', alt: 'UK flag', src: '/images/flags/uk.png' },
]

export default function Countries() {
  const items = countries.slice(0, 4)

  return (
    <section
      id="countries"
      className="section-y relative isolate overflow-hidden bg-[#060504]"
    >
      {/* Left and right warm amber side glows matching the screenshot */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/3 -left-24 -z-10 h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle,rgba(255,106,0,0.22),transparent_72%)] blur-2xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/2 -right-24 -z-10 h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle,rgba(255,106,0,0.2),transparent_72%)] blur-2xl"
      />

      <div className="container-x">
        {/* Centered Header */}
        <Reveal className="flex flex-col items-center text-center">
          <div className="mb-2 flex items-center gap-2">
            <Sparkle className="size-2.5 opacity-75" />
            <Sparkle className="size-3.5 opacity-95" />
            <Sparkle className="size-2.5 opacity-75" />
          </div>

          <Badge className="rounded-md px-2.5 py-1 text-[10px]">SMM Panel Provider</Badge>

          <h2 className="mt-3 text-xl font-bold tracking-tight text-white sm:text-2xl lg:text-[26px]">
            Best SMM Panel Provider <span className="text-brand-soft">By Countries</span>
          </h2>

          <p className="mt-2.5 max-w-xl text-[11px] leading-relaxed text-white/65 sm:text-xs">
            The best SMM panel provider by country varies based on specific needs and preferences,
            but several stand out in key regions
          </p>
        </Reveal>

        {/* Alternating Left / Right Timeline Layout */}
        <div className="relative mx-auto mt-12 max-w-[920px]">
          {/* Central vertical orange spine on md+ */}
          <div
            aria-hidden
            className="pointer-events-none absolute top-6 bottom-6 left-1/2 hidden w-[1.5px] -translate-x-1/2 bg-gradient-to-b from-brand/25 via-brand/70 to-brand/25 md:block"
          />

          <div className="flex flex-col gap-6 md:gap-7">
            {items.map((c, i) => {
              const isLeft = i % 2 === 0

              return (
                <div
                  key={c.title}
                  className="relative flex flex-col md:flex-row md:items-center"
                >
                  {/* Left Slot */}
                  <div className="w-full md:w-1/2 md:pr-12">
                    {isLeft && (
                      <Reveal direction="right" delay={i * 0.08}>
                        <motion.article
                          whileHover={{ y: -3 }}
                          transition={{ duration: 0.2 }}
                          className="relative rounded-xl border border-brand/35 bg-[#12100f] p-5 sm:p-6"
                        >
                          {/* Subtle orange corner accents like the screenshot */}
                          <span
                            aria-hidden
                            className="pointer-events-none absolute -top-[1px] -left-[1px] h-5 w-10 rounded-tl-xl border-t-2 border-l-2 border-brand-soft"
                          />
                          <span
                            aria-hidden
                            className="pointer-events-none absolute -right-[1px] -bottom-[1px] h-5 w-10 rounded-br-xl border-r-2 border-b-2 border-brand-soft"
                          />

                          <h3 className="text-sm font-bold text-brand-soft sm:text-[15px]">
                            {c.title}
                          </h3>
                          <p className="mt-2 text-[11.5px] leading-relaxed text-white/75 sm:text-xs">
                            {c.text}
                          </p>

                          {/* Horizontal connector line to center spine */}
                          <span
                            aria-hidden
                            className="pointer-events-none absolute top-1/2 -right-12 hidden h-[1.5px] w-12 -translate-y-1/2 bg-brand/60 md:block"
                          />
                        </motion.article>
                      </Reveal>
                    )}
                  </div>

                  {/* Center Glowing Node Dot */}
                  <span
                    aria-hidden
                    className="pointer-events-none absolute top-1/2 left-1/2 z-20 hidden size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-soft shadow-[0_0_12px_3px_rgba(255,122,20,0.85)] md:block"
                  />

                  {/* Right Slot */}
                  <div className="w-full md:w-1/2 md:pl-12">
                    {!isLeft && (
                      <Reveal direction="left" delay={i * 0.08}>
                        <motion.article
                          whileHover={{ y: -3 }}
                          transition={{ duration: 0.2 }}
                          className="relative rounded-xl border border-brand/35 bg-[#12100f] p-5 sm:p-6"
                        >
                          {/* Subtle orange corner accents like the screenshot */}
                          <span
                            aria-hidden
                            className="pointer-events-none absolute -top-[1px] -left-[1px] h-5 w-10 rounded-tl-xl border-t-2 border-l-2 border-brand-soft"
                          />
                          <span
                            aria-hidden
                            className="pointer-events-none absolute -right-[1px] -bottom-[1px] h-5 w-10 rounded-br-xl border-r-2 border-b-2 border-brand-soft"
                          />

                          <h3 className="text-sm font-bold text-brand-soft sm:text-[15px]">
                            {c.title}
                          </h3>
                          <p className="mt-2 text-[11.5px] leading-relaxed text-white/75 sm:text-xs">
                            {c.text}
                          </p>

                          {/* Horizontal connector line to center spine */}
                          <span
                            aria-hidden
                            className="pointer-events-none absolute top-1/2 -left-12 hidden h-[1.5px] w-12 -translate-y-1/2 bg-brand/60 md:block"
                          />
                        </motion.article>
                      </Reveal>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Bottom Summary Box with Flags */}
        <Reveal delay={0.15} className="mt-12">
          <div className="mx-auto flex max-w-[780px] flex-col items-center gap-4 rounded-xl border border-brand/20 bg-[#141211] px-6 py-5 text-center sm:px-8">
            <p className="text-[11.5px] leading-relaxed text-white/75 sm:text-xs">
              These providers excel in their respective countries by offering tailored solutions,
              understanding local dynamics, and delivering results that meet the unique needs of
              businesses and individuals in the UK, USA, India, and Bangladesh.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-2.5">
              {flags.map((flag) => (
                <span
                  key={flag.key}
                  className="relative h-6 w-10 overflow-hidden rounded-[3px] border border-white/15 shadow-sm transition-transform duration-200 hover:scale-105 sm:h-7 sm:w-11"
                >
                  <img
                    src={flag.src}
                    alt={flag.alt}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
