import { cn } from '../../utils/cn'

// Text wordmark, matches the Figma navbar.
export default function Logo({ className, size = 'md' }) {
  return (
    <a
      href="#home"
      className={cn(
        'font-display leading-none font-bold tracking-tight text-white',
        size === 'lg' ? 'text-3xl' : 'text-xl',
        className,
      )}
    >
      Inforisen
    </a>
  )
}
