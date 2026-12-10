import { FaFacebook, FaStar } from 'react-icons/fa'
import { SiTrustpilot } from 'react-icons/si'
import GlowCard from '../components/ui/GlowCard'
import Reveal from '../components/ui/Reveal'
import SectionHeading from '../components/ui/SectionHeading'
import { reviewSources } from '../data/content'

// Custom Text-Based Google Logo to match exact colors
const GoogleText = () => (
  <span className="text-[26px] font-medium tracking-tight font-sans">
    <span className="text-[#4285F4]">G</span>
    <span className="text-[#EA4335]">o</span>
    <span className="text-[#FBBC05]">o</span>
    <span className="text-[#4285F4]">g</span>
    <span className="text-[#34A853]">l</span>
    <span className="text-[#EA4335]">e</span>
  </span>
)

const brand = {
  Google: {
    label: <GoogleText />,
    star: 'text-[#f7931e]', // Orange stars to match the SS
  },
  Trustpilot: {
    Icon: SiTrustpilot,
    label: <span className="text-[24px] font-bold text-white tracking-tight">Trustpilot</span>,
    iconClass: 'text-[#00b67a]', // Standard green star
    star: 'text-[#f7931e]', 
  },
  Facebook: {
    Icon: FaFacebook,
    label: <span className="text-[24px] font-bold text-[#1877f2] tracking-tight">facebook</span>,
    iconClass: 'hidden', // Hide icon, just show text
    star: 'text-[#f7931e]',
  },
}

export default function WhyChoose() {
  return (
    <section className="section-y relative isolate overflow-hidden">
      <div className="glow-bottom absolute inset-x-0 bottom-0 -z-10 h-1/2 opacity-70" />
      <div className="container-x">
        <SectionHeading badge="Why Choose Us" title="Why Users Choose Us?" />

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {reviewSources.map((r, i) => {
            const b = brand[r.name]
            return (
              <Reveal key={r.name} delay={i * 0.1}>
                <GlowCard className="flex h-32 flex-col items-center justify-center gap-3 p-6 border-[#ff6a00]/20">
                  {/* Logo Row */}
                  <div className="flex items-center justify-center gap-2">
                    {b.Icon && b.iconClass !== 'hidden' && (
                      <b.Icon className={`text-3xl ${b.iconClass}`} />
                    )}
                    {b.label}
                  </div>
                  
                  {/* Stars Row */}
                  <div className="flex justify-center gap-1" aria-label={`${r.rating} out of 5 stars`}>
                    {Array.from({ length: r.rating }).map((_, s) => (
                      <FaStar key={s} className={`text-[15px] ${b.star}`} />
                    ))}
                  </div>
                </GlowCard>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}