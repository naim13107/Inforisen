import { cn } from '../../utils/cn'

// Small pill label shown above section titles.
export default function Badge({ children, className }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-[11px] font-medium tracking-wide text-white/80 backdrop-blur',
        className,
      )}
    >
      {children}
    </span>
  )
}