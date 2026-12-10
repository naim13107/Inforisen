import { FiArrowUpRight, FiCheck } from 'react-icons/fi'
import Badge from '../components/ui/Badge'
import Button from '../components/ui/Button'
import Reveal from '../components/ui/Reveal'
import { beneficiaries } from '../data/content'

export default function Benefits() {
  const [lead, ...rest] = beneficiaries

  return (
    <section className="section-y relative isolate overflow-hidden">
      <div className="glow-bottom absolute inset-x-0 bottom-0 -z-10 h-1/2 opacity-60" />
      <div className="container-x grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <Reveal direction="right">
          <Badge>Who can benefit</Badge>
          <h2 className="text-gradient mt-5 text-[28px] leading-tight font-bold sm:text-4xl">
            Who Can Benefit From Our SMM Services?
          </h2>
          <p className="mt-4 max-w-md text-[13px] leading-relaxed text-muted sm:text-sm">
            From solo creators to large agencies, our panel serves anyone who needs faster, more
            reliable social media growth at a price that makes sense for their budget.
          </p>
          <Button as="a" href="#" className="mt-7">
            Don't Wait ↗
          </Button>
        </Reveal>

        <Reveal direction="left" delay={0.1}>
          <div className="overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-[#161617] to-[#0b0b0c]">
            {/* Highlighted lead item with Orange Gradient */}
            <div className="relative bg-gradient-to-r from-[#ff5c00] to-[#ff8c00] p-5 text-white sm:p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-base font-bold sm:text-lg">{lead.title}</h3>
                  <p className="mt-2 max-w-md text-[12px] leading-relaxed text-white/90 sm:text-[13px]">
                    {lead.text}
                  </p>
                </div>
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-white text-brand">
                  <FiArrowUpRight />
                </span>
              </div>
            </div>

            <ul>
              {rest.map((b) => (
                <li
                  key={b.title}
                  className="group flex items-center justify-between gap-4 border-t border-white/10 px-5 py-4 transition-colors hover:bg-white/[0.04] sm:px-6"
                >
                  <span className="text-[13px] font-medium text-white/85 sm:text-sm">{b.title}</span>
                  <span className="grid size-6 place-items-center rounded-full bg-[#ff6a00] text-xs text-white transition-all group-hover:bg-white group-hover:text-[#ff6a00]">
                    <FiCheck />
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  )
}