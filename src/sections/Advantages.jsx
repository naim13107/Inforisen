import Button from '../components/ui/Button'
import GlowCard from '../components/ui/GlowCard'
import Reveal from '../components/ui/Reveal'
import SectionHeading from '../components/ui/SectionHeading'
import { advantages } from '../data/content'

// Map the icon keys to built-in 3D emojis (no images required)
const emojiMap = {
  quality: '⭐',
  range: '📊',
  ui: '🚀',
  cost: '💵',
  secure: '🔒',
  fast: '⏱️',
  support: '🎧',
  refill: '🔄',
  custom: '🌍',
}

export default function Advantages() {
  return (
    <section id="advantages" className="section-y relative isolate overflow-hidden">
      <div className="glow-top absolute inset-x-0 top-0 -z-10 h-1/3 opacity-50" />
      <div className="container-x">
        <SectionHeading
          badge="The Key Power"
          title="Advantages of Using Our Top SMM Panels Services"
          subtitle="Every order you place on our premium SMM panel comes backed by quality delivery, competitive pricing, and support that keeps your campaigns running without interruption."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {advantages.map((a, i) => {
            return (
              <Reveal key={a.title} delay={(i % 3) * 0.08}>
                <GlowCard className="group h-full p-6">
                  
                  {/* Built-in 3D Emoji instead of SVG or Image */}
                  <span className="grid size-11 place-items-center rounded-xl bg-white/5 border border-white/10 shadow-lg transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6 text-2xl">
                    {emojiMap[a.icon]}
                  </span>

                  <h3 className="mt-5 text-[15px] leading-snug font-semibold">{a.title}</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-muted">{a.text}</p>
                </GlowCard>
              </Reveal>
            )
          })}
        </div>

        <Reveal className="mt-10 flex justify-center">
          <Button as="a" href="#" variant="dark">
            Buy Now
          </Button>
        </Reveal>
      </div>
    </section>
  )
}