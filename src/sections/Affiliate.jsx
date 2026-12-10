import { motion } from 'framer-motion'
import Badge from '../components/ui/Badge'
import Button from '../components/ui/Button'
import Reveal from '../components/ui/Reveal'

export default function Affiliate() {
  return (
    <section className="section-y relative isolate overflow-hidden">
      {/* Background Glow */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(60%_70%_at_75%_50%,rgba(255,106,0,0.15),transparent_70%)]" />
      
      <div className="container-x grid items-center gap-10 lg:grid-cols-2">
        
        {/* Left Text Content */}
        <Reveal direction="right">
          <Badge>Affiliate &amp; Child Panel</Badge>
          <h2 className="text-gradient mt-5 text-[26px] leading-tight font-bold sm:text-4xl">
            Want To Earn Money With Affiliate &amp; Child Panel In Bangladesh?
          </h2>
          <p className="mt-4 max-w-lg text-[13px] leading-relaxed text-muted sm:text-sm">
            If you're interested in partnering with us and starting to earn through our affiliate
            program, this is the perfect opportunity for you. We offer a robust and reliable
            affiliate &amp; child panel service, and a full-blown earning system — even if you have
            no technical skills.
          </p>
          <p className="mt-2 max-w-lg text-[13px] leading-relaxed text-muted sm:text-sm">
            Contact Us Now &amp; Start Earning Instantly! Limited Offer!
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Button as="a" href="#" className="flex items-center gap-2">
              <span className="text-lg leading-none">💲</span> Sign up for Free
            </Button>
          </div>
        </Reveal>

        {/* Right Image Composition */}
        <Reveal direction="left" delay={0.1}>
          <div className="relative mx-auto h-[340px] w-full max-w-[420px] sm:h-[420px]">
            
            {/* 1. Orange Gradient Background Card (Smaller, Higher Opacity) */}
            <div className="absolute inset-x-10 bottom-6 top-16 rounded-[2rem] bg-gradient-to-b from-[#ff5c00] to-[#ff8c00]/80 shadow-2xl shadow-brand/10 overflow-hidden border border-white/10">
              <div className="absolute inset-0 opacity-[0.12]" style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '16px 16px' }} />
            </div>

            {/* 2. Main Woman Image (Bigger) */}
            <img
              src="/images/affiliate/woman.png"
              alt="Affiliate partner"
              className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[105%] object-contain z-10"
            />

            {/* 3. 3D Network Nodes Image (Top Right, Bigger) */}
            <motion.img
              src="/images/affiliate/nodes.png"
              alt="Network"
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
              className="absolute top-2 right-0 w-36 object-contain drop-shadow-2xl sm:w-48 z-20"
            />

            {/* 4. 3D Dashboard Image (Bottom Left, Bigger) */}
            <motion.img
              src="/images/affiliate/dashboard.png"
              alt="Dashboard Controller"
              animate={{ y: [0, 12, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut', delay: 0.5 }}
              className="absolute -bottom-6 -left-4 w-36 object-contain drop-shadow-2xl sm:w-48 z-20"
            />
            
          </div>
        </Reveal>
      </div>
    </section>
  )
}