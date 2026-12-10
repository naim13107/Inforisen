import { motion } from 'framer-motion'
import { cn } from '../../utils/cn'

const base =
  'group relative inline-flex items-center justify-center gap-2 overflow-hidden font-semibold whitespace-nowrap transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand'

const shapes = {
  pill: 'rounded-full',
  rounded: 'rounded-lg',
}

const variants = {
  primary:
    'bg-gradient-to-b from-brand-soft to-brand text-black shadow-[0_0_28px_-4px_rgba(255,106,0,0.7)] hover:from-[#ffa04d] hover:to-[#ff7a1a]',
  outline:
    'border border-white/15 bg-white/[0.04] text-white backdrop-blur hover:border-brand/70 hover:bg-brand/10',
  dark: 'border border-white/10 bg-black/60 text-white hover:border-brand/60',
  // orange-tinted outline used next to the hero's primary action
  glass:
    'border border-brand/40 bg-black/40 text-white backdrop-blur hover:border-brand hover:bg-brand/10',
}

const sizes = {
  sm: 'h-9 px-4 text-[13px]',
  md: 'h-11 px-6 text-sm',
  lg: 'h-12 px-7 text-[15px]',
}

export default function Button({
  as = 'button',
  variant = 'primary',
  size = 'md',
  shape = 'pill',
  className,
  children,
  ...props
}) {
  const Tag = motion[as] ?? motion.button
  return (
    <Tag
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      className={cn(base, shapes[shape], variants[variant], sizes[size], className)}
      {...props}
    >
      {/* sheen sweep on hover */}
      <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </Tag>
  )
}
