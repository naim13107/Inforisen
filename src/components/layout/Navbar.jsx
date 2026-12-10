import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FiLock, FiMenu, FiX } from 'react-icons/fi'
import Logo from '../ui/Logo'
import Button from '../ui/Button'
import ThemeToggle from '../ui/ThemeToggle'
import { navLinks } from '../../data/content'
import { useScrolled } from '../../hooks/useScrolled'
import { cn } from '../../utils/cn'

export default function Navbar() {
  const scrolled = useScrolled()
  const [open, setOpen] = useState(false)

  // lock page scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <motion.header
      initial={{ y: -64, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        'fixed inset-x-0 top-0 z-50 border-b transition-all duration-300',
        scrolled || open
          ? 'border-white/10 bg-[#0c0c0d]/85 backdrop-blur-xl'
          : 'border-white/[0.06] bg-gradient-to-b from-[#161617] to-[#0e0e0f]',
      )}
    >
      <div className="container-x relative flex h-14 items-center justify-between lg:h-16">
        <Logo />

        {/* links are centred on the page, independent of logo/actions width */}
        <nav
          className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-7 lg:flex xl:gap-9"
          aria-label="Primary"
        >
          {navLinks.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="group relative text-[13px] font-medium text-white/80 transition-colors hover:text-white"
            >
              {l.label}
              <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-brand transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <a
            href="#"
            className="hidden items-center gap-1.5 text-[12.5px] font-semibold text-white/90 transition-colors hover:text-brand sm:inline-flex"
          >
            <FiLock className="text-[13px]" /> Sign Up
          </a>
          <ThemeToggle />
          <button
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="grid size-9 place-items-center rounded-full border border-white/10 bg-white/5 text-lg lg:hidden"
          >
            {open ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'calc(100vh - 56px)', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="overflow-hidden bg-black/95 lg:hidden"
          >
            <nav className="container-x flex flex-col gap-1 pt-6" aria-label="Mobile">
              {navLinks.map((l, i) => (
                <motion.a
                  key={l.label}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 * i }}
                  className="border-b border-white/10 py-4 text-lg font-medium text-white/85 active:text-brand"
                >
                  {l.label}
                </motion.a>
              ))}
              <div className="mt-6 flex gap-3">
                <Button as="a" href="#" shape="rounded" className="flex-1">
                  <FiLock /> Sign Up
                </Button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
