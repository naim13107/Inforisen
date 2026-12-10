import Badge from './Badge'
import Reveal from './Reveal'
import { cn } from '../../utils/cn'

export default function SectionHeading({
  badge,
  title,
  subtitle,
  align = 'center',
  className,
  titleClassName,
}) {
  return (
    <Reveal
      className={cn(
        'flex flex-col gap-4',
        align === 'center' ? 'items-center text-center' : 'items-start text-left',
        className,
      )}
    >
      {badge && <Badge>{badge}</Badge>}
      <h2
        className={cn(
          'text-gradient max-w-3xl text-[26px] leading-tight font-bold sm:text-3xl lg:text-[38px]',
          titleClassName,
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p className="max-w-2xl text-[13px] leading-relaxed text-muted sm:text-sm">{subtitle}</p>
      )}
    </Reveal>
  )
}
