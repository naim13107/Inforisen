import { FaStar } from 'react-icons/fa'
import Reveal from '../components/ui/Reveal'
import SectionHeading from '../components/ui/SectionHeading'
import { testimonials } from '../data/content'

const avatars = {
  'Rafiq Ahmed': '/images/testimonials/rafiq.png',
  'Sadia Rahman': '/images/testimonials/sadia.png',
  'Tanvir Hossain': '/images/testimonials/tanvir.png',
  'Nusrat Jahan': '/images/testimonials/nusrat.png',
  'Imran Khan': '/images/testimonials/imran.png',
}

const initials = (name) =>
  name.split(' ').map((n) => n[0]).join('').slice(0, 2)

export default function Testimonials() {
  const duplicatedTestimonials = [...testimonials, ...testimonials, ...testimonials]

  const handleImageError = (e) => {
    e.target.style.display = 'none';
    e.target.nextSibling.style.display = 'flex';
  };

  return (
    <section className="section-y relative isolate overflow-hidden bg-black">
      <div className="container-x">
        <SectionHeading
          badge="Testimonial"
          title="Client feedback on our Cheap SMM Panel Services"
          subtitle="Nothing speaks louder than the voices of satisfied customers. At Inforisen, we pride ourselves on the positive impacts we've made on our clients."
        />

        {/* Marquee Container - Increased bottom padding to pb-24 to clear the author info */}
        <Reveal delay={0.1} className="mt-16 w-full overflow-hidden">
          <div className="flex w-max animate-marquee gap-6 pb-24 pt-4 hover:[animation-play-state:paused]">
            {duplicatedTestimonials.map((t, index) => (
              <div
                key={`${t.name}-${index}`}
                className="relative w-[320px] shrink-0 sm:w-[380px]"
              >
                {/* Card */}
                <div className="relative h-full min-h-[220px] rounded-2xl border border-[#ff6a00]/30 bg-gradient-to-b from-[#1a100a] to-[#0d0806] p-6 pb-10 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
                  
                  <div className="flex gap-1 text-white">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <FaStar key={i} className="text-[13px]" />
                    ))}
                  </div>
                  
                  <p className="mt-4 text-[13px] leading-relaxed text-white/70">
                    {t.text}
                  </p>

                  {/* Diamond Pointer */}
                  <div className="absolute -bottom-[10px] left-10 size-5 rotate-45 border-b border-r border-[#ff6a00]/30 bg-[#0d0806]" />
                </div>

                {/* Author Info */}
                <div className="relative z-10 ml-6 mt-4 flex items-center gap-3">
                  {/* Avatar Container */}
                  <div className="relative size-12 shrink-0 overflow-hidden rounded-full border-2 border-[#1a100a] bg-[#1a100a] shadow-lg">
                    {avatars[t.name] ? (
                      <>
                        <img 
                          src={avatars[t.name]} 
                          alt={t.name} 
                          className="h-full w-full object-cover"
                          onError={handleImageError}
                        />
                        <span className="absolute inset-0 hidden items-center justify-center bg-gradient-to-br from-[#ff6a00] to-[#ff8c00] text-sm font-bold text-black">
                          {initials(t.name)}
                        </span>
                      </>
                    ) : (
                      <span className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#ff6a00] to-[#ff8c00] text-sm font-bold text-black">
                        {initials(t.name)}
                      </span>
                    )}
                  </div>

                  {/* Name and Role */}
                  <span>
                    <span className="block text-sm font-semibold text-white">{t.name}</span>
                    <span className="block text-[11px] text-white/50">{t.role}</span>
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Animated Progress Bar - Increased top margin to mt-10 to ensure no overlap */}
        <Reveal className="mx-auto mt-10 max-w-4xl px-4">
          <div className="relative h-1 w-full rounded-full bg-white/10">
            
            {/* The moving track */}
            <div className="absolute top-0 h-full rounded-full bg-gradient-to-r from-[#26a17b] via-[#f7931e] to-[#ff5c00] animate-progress" />
            
            {/* Tick marks */}
            <div className="absolute top-1/2 left-[66.6%] h-3 w-[2px] -translate-y-1/2 bg-white/20" />
            <div className="absolute top-1/2 left-[83.3%] h-3 w-[2px] -translate-y-1/2 bg-white/20" />
            
            {/* The glowing dot that moves with the bar */}
            <div className="absolute top-0 h-full w-1/3 animate-progress">
               <div className="absolute right-0 top-1/2 size-3 -translate-y-1/2 translate-x-1/2 rounded-full bg-[#ff5c00] shadow-[0_0_10px_2px_rgba(255,92,0,0.8)]" />
            </div>

          </div>
        </Reveal>
      </div>
    </section>
  )
}