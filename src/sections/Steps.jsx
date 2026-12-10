import { FiArrowUpRight, FiLock } from 'react-icons/fi'
import Button from '../components/ui/Button'
import Badge from '../components/ui/Badge'
import Reveal from '../components/ui/Reveal'
import Sparkle from '../components/ui/Sparkle'

const panelSteps = [
  {
    roman: 'I',
    title: 'Sign Up',
    text: 'Sign up with your email in under 2 minutes. No verification delays, no setup fees.',
    cta: 'Sign Up Now',
    ctaHref: '#footer',
    primary: true,
    showLock: true,
  },
  {
    roman: 'II',
    title: 'Add Funds',
    text: 'Deposit from as little as $1 using 10+ payment methods. Balance updates instantly.',
    cta: 'Check Payment Methods',
    ctaHref: '#payments',
    primary: false,
    showLock: false,
  },
  {
    roman: 'III',
    title: 'Browse Our Services',
    text: '4,562+ services across 12 platforms — find the right service for your campaign.',
    cta: 'Check Our Service',
    ctaHref: '#services',
    primary: false,
    showLock: false,
  },
  {
    roman: 'IV',
    title: 'Place Your Order',
    text: 'Pick your platform, paste your link, and set your quantity. Done in under 60 seconds.',
    cta: 'Sign Up Now',
    ctaHref: '#footer',
    primary: false,
    showLock: false,
  },
  {
    roman: 'V',
    title: 'Get Result',
    text: 'Small orders start within 1 minute. Track live delivery status directly from your dashboard.',
    cta: 'Sign Up Now',
    ctaHref: '#footer',
    primary: false,
    showLock: false,
  },
]

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="section-y relative isolate overflow-hidden bg-[#050505]"
    >
      {/* Subtle global network arc & orange ambient glow behind the 2-column cards */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_55%_45%_at_50%_52%,rgba(255,106,0,0.16),transparent_72%)]"
      />
      <svg
        viewBox="0 0 1200 700"
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-28 -z-10 mx-auto h-[540px] w-full max-w-5xl opacity-25"
        fill="none"
      >
        <circle
          cx="600"
          cy="350"
          r="210"
          stroke="rgba(255,106,0,0.35)"
          strokeDasharray="4 6"
        />
        <ellipse
          cx="600"
          cy="350"
          rx="420"
          ry="170"
          stroke="rgba(255,106,0,0.28)"
          strokeDasharray="5 7"
        />
        <path
          d="M170 260 Q 600 60 1030 390"
          stroke="rgba(255,106,0,0.35)"
          strokeDasharray="4 6"
        />
        <circle cx="330" cy="145" r="9" fill="rgba(255,106,0,0.32)" />
        <circle cx="810" cy="435" r="11" fill="rgba(255,106,0,0.28)" />
        <circle cx="735" cy="595" r="14" fill="rgba(255,106,0,0.25)" />
      </svg>

      <div className="container-x">
        {/* Centered section header */}
        <Reveal className="flex flex-col items-center text-center">
          <div className="mb-2 flex items-center gap-2">
            <Sparkle className="size-2.5 opacity-75" />
            <Sparkle className="size-3.5 opacity-95" />
            <Sparkle className="size-2.5 opacity-75" />
          </div>

          <Badge className="rounded-md px-2.5 py-1 text-[10px]">How does SMM Panel Work?</Badge>

          <h2 className="mt-3 max-w-xl text-xl font-bold tracking-tight text-white sm:text-2xl lg:text-[26px]">
            Want To Start Placing Orders On Our Panel?
          </h2>
          <p className="mt-0.5 text-lg font-bold tracking-tight text-brand-soft sm:text-xl lg:text-2xl">
            Follow These Easy Steps.
          </p>
        </Reveal>

        {/* 2-column step cards with diamond-grid texture & orange Roman numeral badge */}
        <div className="mx-auto mt-10 grid max-w-[960px] gap-6 md:grid-cols-2">
          {panelSteps.map((step, index) => {
            // The 5th (last) card spans full width on the last row for a balanced layout
            const isLastOdd =
              panelSteps.length % 2 === 1 && index === panelSteps.length - 1

            return (
              <Reveal
                key={`${step.roman}-${step.title}`}
                delay={index * 0.06}
                className={isLastOdd ? 'md:col-span-2' : undefined}
              >
                <div
                  className="relative h-full rounded-2xl border border-brand/25 bg-[#121110]/95 p-6 transition-colors duration-300 hover:border-brand/55 sm:p-7"
                  style={{
                    backgroundImage:
                      'radial-gradient(circle at 1px 1px, rgba(255, 130, 40, 0.11) 1.25px, transparent 0)',
                    backgroundSize: '18px 18px',
                  }}
                >
                  {/* Left-edge orange Roman numeral badge */}
                  <div className="flex items-start gap-4">
                    <span className="-ml-2.5 inline-flex min-w-7 shrink-0 items-center justify-center rounded-md bg-gradient-to-b from-[#ff7a14] to-brand-deep px-2 py-1 text-[11px] font-bold text-white shadow-[0_6px_16px_rgba(255,106,0,0.35)]">
                      {step.roman}
                    </span>

                    <div className="min-w-0 flex-1">
                      <h3 className="text-base font-bold text-white sm:text-lg">{step.title}</h3>
                      <p className="mt-2 max-w-md text-[11.5px] leading-relaxed text-white/70 sm:text-xs">
                        {step.text}
                      </p>

                      <div className="mt-5">
                        {step.primary ? (
                          <Button
                            as="a"
                            href={step.ctaHref}
                            shape="rounded"
                            size="sm"
                            className="h-8 px-4 text-[11px]"
                          >
                            {step.showLock && <FiLock className="text-xs" />}
                            {step.cta}
                          </Button>
                        ) : (
                          <a
                            href={step.ctaHref}
                            className="inline-flex h-8 items-center justify-center rounded-md border border-brand/35 bg-[#191614] px-4 text-[11px] font-medium text-brand-soft transition-colors hover:border-brand hover:bg-brand/10 hover:text-white"
                          >
                            {step.cta}
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>

        {/* Bottom centered primary CTA */}
        <Reveal className="mt-9 flex justify-center">
          <Button
            as="a"
            href="#footer"
            shape="rounded"
            size="sm"
            className="h-9 px-5 text-xs"
          >
            Get Started <FiArrowUpRight className="text-sm" />
          </Button>
        </Reveal>
      </div>
    </section>
  )
}