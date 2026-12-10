import { useCallback, useEffect, useRef, useState } from 'react'
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa'
import { cn } from '../../utils/cn'

// Scroll-snap carousel with arrows, dot pagination and optional autoplay.
// Each child becomes one slide.
export default function Carousel({ children, autoplay = 0, className, slideClassName }) {
  const trackRef = useRef(null)
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const slides = Array.isArray(children) ? children : [children]

  const goTo = useCallback(
    (i) => {
      const el = trackRef.current
      if (!el) return
      const next = (i + slides.length) % slides.length
      const child = el.children[next]
      if (child) el.scrollTo({ left: child.offsetLeft - el.offsetLeft, behavior: 'smooth' })
      setIndex(next)
    },
    [slides.length],
  )

  // sync dots with manual swipe/scroll
  useEffect(() => {
    const el = trackRef.current
    if (!el) return
    const onScroll = () => {
      const w = el.children[0]?.offsetWidth || 1
      setIndex(Math.min(slides.length - 1, Math.round(el.scrollLeft / (w + 20))))
    }
    el.addEventListener('scroll', onScroll, { passive: true })
    return () => el.removeEventListener('scroll', onScroll)
  }, [slides.length])

  useEffect(() => {
    if (!autoplay || paused) return
    const id = setInterval(() => goTo(index + 1), autoplay)
    return () => clearInterval(id)
  }, [autoplay, paused, index, goTo])

  return (
    <div
      className={className}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div
        ref={trackRef}
        className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-2"
      >
        {slides.map((s, i) => (
          <div key={i} className={cn('shrink-0 snap-start', slideClassName)}>
            {s}
          </div>
        ))}
      </div>

      <div className="mt-8 flex items-center justify-center gap-4">
        <button
          aria-label="Previous"
          onClick={() => goTo(index - 1)}
          className="grid size-8 place-items-center rounded-full border border-white/10 text-[11px] text-white/70 transition hover:border-brand hover:text-brand"
        >
          <FaChevronLeft />
        </button>
        <div className="flex items-center gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => goTo(i)}
              className={cn(
                'h-1.5 rounded-full transition-all duration-300',
                i === index ? 'w-6 bg-brand' : 'w-1.5 bg-white/25 hover:bg-white/50',
              )}
            />
          ))}
        </div>
        <button
          aria-label="Next"
          onClick={() => goTo(index + 1)}
          className="grid size-8 place-items-center rounded-full border border-white/10 text-[11px] text-white/70 transition hover:border-brand hover:text-brand"
        >
          <FaChevronRight />
        </button>
      </div>
    </div>
  )
}
