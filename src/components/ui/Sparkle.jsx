import { cn } from '../../utils/cn'

export default function Sparkle({ className }) {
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