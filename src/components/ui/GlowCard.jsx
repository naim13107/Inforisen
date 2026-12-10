import { useRef } from 'react'
import { cn } from '../../utils/cn'

// Dark card with a dotted texture and a cursor-following orange spotlight.
export default function GlowCard({ children, className, spotlight = true, ...props }) {
  const ref = useRef(null)

  const onMove = (e) => {
    if (!spotlight || !ref.current) return
    const r = ref.current.getBoundingClientRect()
    ref.current.style.setProperty('--mx', `${e.clientX - r.left}px`)
    ref.current.style.setProperty('--my', `${e.clientY - r.top}px`)
  }

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      className={cn(
        'group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-[#161617] to-[#0b0b0c] transition-all duration-500 hover:-translate-y-1 hover:border-brand/40',
        className,
      )}
      {...props}
    >
      <div className="bg-dots pointer-events-none absolute inset-0 opacity-60" />
      {spotlight && (
        <div
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background:
              'radial-gradient(320px circle at var(--mx, 50%) var(--my, 50%), rgba(255,106,0,0.20), transparent 60%)',
          }}
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </div>
  )
}
