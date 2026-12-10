import { motion } from 'framer-motion'
import { FiArrowUpRight, FiCalendar } from 'react-icons/fi'
import Button from '../components/ui/Button'
import Reveal from '../components/ui/Reveal'
import SectionHeading from '../components/ui/SectionHeading'
import { blogs } from '../data/content'

// Map the images and categories to the blog array items based on index
const blogImages = [
  { src: '/images/blog/brain.png', category: 'SMM Panel' },
  { src: '/images/blog/blocks.png', category: 'Marketing' },
  { src: '/images/blog/gem.png', category: 'SMM Panel' },
]

export default function Blog() {
  return (
    <section id="blog" className="section-y relative bg-[#050505]">
      <div className="container-x">
        <SectionHeading
          badge="Our Blog"
          title={
            <span>
              Recently Posted <span className="text-brand">Blog</span>
            </span>
          }
          subtitle="This section addresses frequently asked questions to help you better understand our services, timelines, and how we deliver consistent, high-quality results."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {blogs.map((b, i) => {
            const imageData = blogImages[i] || blogImages[0]

            return (
              <Reveal key={b.title} delay={i * 0.1}>
                <motion.a
                  href="#"
                  whileHover={{ y: -6 }}
                  className="group block h-full overflow-hidden rounded-xl border border-white/5 bg-[#0d0d0e] transition-all hover:border-brand/40"
                >
                  {/* Image Container */}
                  <div className="relative h-52 w-full overflow-hidden">
                    <img
                      src={imageData.src}
                      alt={b.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    
                    {/* Category Pill */}
                    <div className="absolute bottom-3 right-3 rounded-full bg-white px-3 py-1 text-[10px] font-bold text-black shadow-lg">
                      {imageData.category}
                    </div>
                  </div>

                  {/* Text Content */}
                  <div className="p-5">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-brand">
                      <FiCalendar /> {b.date}
                    </span>
                    
                    <h3 className="mt-2 text-[15px] leading-snug font-semibold text-white transition-colors group-hover:text-brand">
                      {b.title}
                    </h3>
                    
                    {/* Excerpt (You can add a text field to your data to make this dynamic) */}
                    <p className="mt-2 text-[12px] leading-relaxed text-white/50 line-clamp-2">
                      {i === 0 && "In today's digital age, Social Media Marketing (SMM) is a fundamental part of any marketing strategy. A Social Media Marketing panel (SMM Panel) is a..."}
                      {i === 1 && "Welcome to the most complete guide on TikTok SMM Panels! If you want to improve your TikTok presence, gain more followers, likes, views, and comments..."}
                      {i === 2 && "Are you struggling to make your Facebook posts viral? A Facebook SMM panel might be your secret weapon! Here is the most complete guidance about the..."}
                    </p>

                    <span className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-brand">
                      Read More
                      <FiArrowUpRight className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </motion.a>
              </Reveal>
            )
          })}
        </div>

        <Reveal className="mt-12 flex justify-center">
          <Button 
            as="a" 
            href="#" 
            className="bg-[#ff6a00] text-white hover:bg-[#ff8c00] shadow-[0_0_20px_rgba(255,106,0,0.4)]"
          >
            View All Our Blog Post ↗
          </Button>
        </Reveal>
      </div>
    </section>
  )
}