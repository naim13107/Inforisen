import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTelegramPlane, FaYoutube } from 'react-icons/fa'

const columns = [
  {
    title: 'Address',
    links: [
      'Daffodil Smart City, Birulia, Savar,',
      'Dhaka-1216, Bangladesh',
    ],
    bottomTitle: 'Email',
    bottomLink: 'info@dummy.com',
  },
  {
    title: 'Quick Links',
    links: ['Home', 'Services', 'Sign Up'],
  },
  {
    title: 'Help',
    links: ['API', 'Payment Method', 'Blog', 'Tutorial Video'],
  },
  {
    title: 'Our Services',
    links: [
      'Facebook SMM Panel',
      'Youtube SMM Channel',
      'TikTok SMM Channel',
      'X(Twitter) SMM Channel',
      'Telegram SMM Channel',
      'Spotify SMM Channel',
    ],
  },
  {
    title: 'Service Area',
    links: [
      'SMM Panel BD',
      'SMM Panel UK',
      'SMM Panel India',
      'SMM Panel Indonesia',
      'SMM Panel Thailand',
      'SMM Panel Pakistan',
    ],
  },
]

const socials = [
  { Icon: FaFacebookF, bg: '#3b5998' },
  { Icon: FaInstagram, bg: '#e1306c' },
  { Icon: FaLinkedinIn, bg: '#0077b5' },
  { Icon: FaYoutube, bg: '#333333' },
  { Icon: FaTelegramPlane, bg: '#0088cc' },
  { Icon: FaYoutube, bg: '#ff0000' }, 
]

export default function Footer() {
  return (
    <footer id="footer" className="relative isolate overflow-hidden bg-[#050505]">
      
      {/* Top ambient orange glow and pattern */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_40%_at_50%_0%,rgba(255,106,0,0.1),transparent_50%)]" />
      <div className="bg-grid-lines pointer-events-none absolute inset-0 -z-10 opacity-30" />

      <div className="container-x relative z-10 pt-16 pb-0">
        
        {/* Top Row: Logo & Socials */}
        <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-start">
          <div className="max-w-[400px]">
            {/* Fixed Outline Logo Text */}
            <h1 
              className="text-[34px] font-medium tracking-tight sm:text-[40px]"
              style={{
                color: 'transparent',
                WebkitTextStroke: '1px rgba(255, 106, 0, 0.7)',
              }}
            >
              Inforisen
            </h1>
            <p className="mt-4 text-[12px] leading-relaxed text-white/50">
              We are the World's best and cheapest wholesale SMM Panel services provider. All of our
              panels are cost-effective and genuine, with no bots or fake content.
            </p>
          </div>

          <div className="flex flex-col items-start gap-3 sm:items-end">
            <span className="text-[13px] font-medium text-[#ff6a00]">Follow Us On Social Media</span>
            <div className="flex gap-2">
              {socials.map(({ Icon, bg }, i) => (
                <a
                  key={i}
                  href="#"
                  className="grid size-8 place-items-center rounded-md text-[13px] text-white transition-opacity hover:opacity-80"
                  style={{ backgroundColor: bg }}
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Divider line */}
        <div className="mt-10 h-px w-full bg-gradient-to-r from-transparent via-[#ff6a00]/30 to-transparent" />

        {/* Main Link Columns */}
        <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 md:grid-cols-5">
          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="text-[13px] font-semibold text-[#ff6a00]">{col.title}</h4>
              <ul className="mt-4 space-y-3">
                {col.links.map((l, i) => (
                  <li key={`${l}-${i}`}>
                    <a
                      href="#"
                      className="text-[12px] text-white/60 transition-colors hover:text-white"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
              {col.bottomTitle && (
                <div className="mt-6">
                  <h4 className="text-[13px] font-semibold text-[#ff6a00]">{col.bottomTitle}</h4>
                  <ul className="mt-4">
                    <li>
                      <a href="#" className="text-[12px] text-white/60 hover:text-white">
                        {col.bottomLink}
                      </a>
                    </li>
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Bottom Bar: Copyright + Policies */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-6 pb-10 sm:flex-row">
          <p className="text-[11px] text-white/40">
            © Copyright 2026 inforisen | Owned and Operated by IT ORM | Trade License (TRAD/CHTG/001212/2025)
          </p>
          <div className="flex gap-4">
            <a href="#" className="text-[11px] text-white/60 transition-colors hover:text-white">
              Privacy Policy
            </a>
            <a href="#" className="text-[11px] text-white/60 transition-colors hover:text-white">
              Terms & Conditions
            </a>
          </div>
        </div>
      </div>

      {/* Giant Outline Wordmark Section */}
      <div className="relative flex w-full items-end justify-center overflow-hidden pt-10 pb-16">
        {/* Smooth horizontal orange glow behind the text */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[250px] bg-[radial-gradient(ellipse_60%_100%_at_50%_100%,rgba(255,106,0,0.6),transparent_70%)] blur-[40px]" />
        
        <span
          className="relative z-10 text-[22vw] leading-none font-medium tracking-tighter sm:text-[20vw] lg:text-[280px]"
          style={{
            color: 'transparent',
            WebkitTextStroke: '1.5px rgba(255, 106, 0, 0.4)', 
            textShadow: '0 0 40px rgba(255, 106, 0, 0.2)', 
          }}
        >
          Inforisen
        </span>
      </div>
    </footer>
  )
}