import { FiCode, FiCpu, FiDroplet, FiLayers, FiMapPin } from 'react-icons/fi'
import Carousel from '../components/ui/Carousel'
import GlowCard from '../components/ui/GlowCard'
import SectionHeading from '../components/ui/SectionHeading'
import Reveal from '../components/ui/Reveal'
import { keyFeatures } from '../data/content'

const iconMap = {
  api: FiCode,
  mass: FiLayers,
  drip: FiDroplet,
  track: FiMapPin,
  child: FiCpu,
}

// Map the icon keys to your public images
const imageMap = {
  api: '/images/features/api-3d.jpg',
  mass: '/images/features/mass-order-3d.jpg',
  drip: '/images/features/drip-feed-3d.jpg',
}

export default function KeyFeatures({ id }) {
  return (
    <section id={id} className="section-y relative isolate overflow-hidden">
      <div className="glow-bottom absolute inset-x-0 bottom-0 -z-10 h-1/2 opacity-60" />
      <div className="container-x">
        <SectionHeading
          badge="Features"
          title="Key Features of Our SMM Panel"
          subtitle="Powerful tools designed to save you time, cut costs and scale your social growth with confidence."
        />

        <Reveal delay={0.1} className="mt-12">
          <Carousel
            autoplay={0} // Turn off autoplay so it only moves on click
            slideClassName="w-full sm:w-[calc(50%-8px)] lg:w-[calc(33.333%-11px)]" // Exactly 3 cards on desktop
          >
            {keyFeatures.map((f) => {
              const Icon = iconMap[f.icon]
              const image = imageMap[f.icon]
              
              return (
                <GlowCard key={f.title} className="group h-full p-6 overflow-hidden">
                  
                  {/* Image / Icon Container */}
                  <div className="relative mb-5 size-12">
                    {image ? (
                      // If image exists, render image
                      <img
                        src={image}
                        alt={f.title}
                        className="size-12 rounded-xl object-cover shadow-lg transition-transform duration-300 group-hover:scale-110"
                        loading="lazy"
                      />
                    ) : (
                      // Otherwise fallback to the original Icon
                      <span className="grid size-12 place-items-center rounded-xl bg-gradient-to-br from-[#6b8cff] to-[#3b5bdb] text-xl shadow-lg shadow-blue-900/40">
                        <Icon />
                      </span>
                    )}
                  </div>

                  <h3 className="text-lg font-semibold">{f.title}</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-muted">{f.text}</p>
                  <a
                    href="#"
                    className="mt-5 inline-block text-xs font-semibold text-brand underline-offset-4 hover:underline"
                  >
                    Learn more
                  </a>
                </GlowCard>
              )
            })}
          </Carousel>
        </Reveal>
      </div>
    </section>
  )
}