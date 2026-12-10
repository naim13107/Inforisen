import { motion } from 'framer-motion'
import { FaBitcoin } from 'react-icons/fa'
import Badge from '../components/ui/Badge'
import Button from '../components/ui/Button'
import Reveal from '../components/ui/Reveal'
import { story } from '../data/content'

export default function Story() {
  return (
    <section id="story" className="section-y relative isolate overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 right-0 size-[560px] -translate-y-1/2 translate-x-1/4 rounded-full bg-brand/25 blur-[120px]" />
        <div className="bg-grid-lines absolute inset-0 opacity-40 [mask-image:radial-gradient(60%_60%_at_70%_50%,#000,transparent)]" />
      </div>

      <div className="container-x grid items-center gap-12 lg:grid-cols-2">
        <Reveal direction="right" className="order-2 lg:order-1">
          <Badge>{story.badge}</Badge>
          <h2 className="text-gradient mt-5 text-[28px] leading-tight font-bold sm:text-4xl">
            {story.title}
          </h2>
          <div className="mt-5 space-y-4 text-[13px] leading-relaxed text-muted sm:text-sm">
            {story.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <Button as="a" href="#" className="mt-7">
            Read Our Story
          </Button>
        </Reveal>

        {/* floating coin */}
        <Reveal direction="left" className="order-1 flex justify-center lg:order-2">
          <div className="relative grid size-[260px] place-items-center sm:size-[340px]">
            {/* orbit ring */}
            <div className="animate-spin-slow absolute inset-0 rounded-full border border-dashed border-brand/40" />
            <div className="animate-spin-reverse absolute inset-6 rounded-full border border-brand/20" />
            <motion.span
              animate={{ y: [0, -12, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut' }}
              className="absolute top-3 right-6 size-3 rounded-full bg-brand shadow-[0_0_16px_4px_rgba(255,106,0,0.9)]"
            />

            <motion.div
              animate={{ y: [0, -14, 0], rotateY: [0, 18, 0, -18, 0] }}
              transition={{ repeat: Infinity, duration: 8, ease: 'easeInOut' }}
              style={{ transformPerspective: 800 }}
              className="grid size-44 place-items-center rounded-full bg-gradient-to-br from-[#ffb066] via-brand to-[#c2410c] shadow-[0_0_80px_12px_rgba(255,106,0,0.5)] sm:size-60"
            >
              <span className="grid size-[86%] place-items-center rounded-full border-4 border-white/30 bg-gradient-to-br from-brand-soft to-brand-deep">
                <FaBitcoin className="text-[88px] text-white drop-shadow-lg sm:text-[130px]" />
              </span>
            </motion.div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
