import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FiMinus, FiPlus } from 'react-icons/fi'
import Badge from '../components/ui/Badge'
import Button from '../components/ui/Button'
import Reveal from '../components/ui/Reveal'
import { faqs } from '../data/content'
import { cn } from '../utils/cn'

function Item({ item, open, onToggle }) {
  return (
    <div
      className={cn(
        'overflow-hidden rounded-xl border transition-colors duration-300',
        open
          ? 'border-[#ff6a00] bg-gradient-to-r from-[#ff6a00] to-[#ff8c00] text-white shadow-[0_8px_30px_rgba(255,106,0,0.3)]'
          : 'border-[#ff6a00]/20 bg-black/40 backdrop-blur-sm hover:border-[#ff6a00]/50',
      )}
    >
      <button
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
      >
        <span className={cn('text-[13px] font-medium sm:text-sm', open ? 'text-white' : 'text-white/90')}>
          {item.q}
        </span>
        <span
          className={cn(
            'grid size-6 shrink-0 place-items-center rounded-sm text-xs transition-colors',
            open ? 'bg-white text-[#ff6a00]' : 'bg-[#ff6a00] text-white',
          )}
        >
          {open ? <FiMinus /> : <FiPlus />}
        </span>
      </button>
      
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <p className="px-5 pb-5 text-[12px] leading-relaxed text-white/95 sm:text-[13px]">
              {item.a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section id="faq" className="section-y relative isolate overflow-hidden bg-black">
      {/* Background Image with Dark Overlay */}
      <div className="absolute inset-0 -z-20">
        <img
          src="/images/faq-bg.jpg"
          alt="FAQ Background"
          className="h-full w-full object-cover object-center opacity-70"
        />
        {/* Dark gradients to ensure text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
      </div>

      <div className="container-x grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <Reveal direction="right">
          <Badge>Frequently Asked Question</Badge>
          <h2 className="mt-5 text-[28px] leading-tight font-bold text-white sm:text-4xl">
            Most Asked <span className="text-[#ff6a00]">Questions</span>
            <br />
            On Our SMM Panel
          </h2>
          <p className="mt-4 max-w-sm text-[13px] leading-relaxed text-white/60 sm:text-sm">
            See our replies to some of the most asked questions about SMM panels.
          </p>
          <Button as="a" href="#footer" className="mt-7 bg-[#ff6a00] hover:bg-[#ff8c00] text-white border-none">
            Contact Us ↗
          </Button>
        </Reveal>

        <Reveal direction="left" delay={0.1} className="space-y-3">
          {faqs.map((f, i) => (
            <Item
              key={f.q}
              item={f}
              open={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
            />
          ))}
        </Reveal>
      </div>
    </section>
  )
}