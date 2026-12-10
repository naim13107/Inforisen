import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

const read = () => {
  try {
    return localStorage.getItem('theme') === 'light' ? 'light' : 'dark'
  } catch {
    return 'dark'
  }
}

export default function ThemeToggle() {
  const [theme, setTheme] = useState(read)
  const light = theme === 'light'

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem('theme', theme)
    } catch {
      /* storage unavailable, ignore */
    }
  }, [theme])

  return (
    <button
      role="switch"
      aria-checked={light}
      aria-label="Toggle light theme"
      onClick={() => setTheme(light ? 'dark' : 'light')}
      className="relative flex h-[32px] w-[64px] items-center rounded-full p-[2px] shadow-[0_0_20px_rgba(255,106,0,0.3)] transition-shadow hover:shadow-[0_0_30px_rgba(255,106,0,0.6)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand overflow-hidden border border-white/20"
    >
      {/* Track Background: Desert Image */}
      <img
        src="/images/ui/desert-bg.png"
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Optional dark overlay when in dark mode to dim the desert */}
      <div className={`absolute inset-0 bg-black/40 transition-opacity duration-300 ${light ? 'opacity-0' : 'opacity-100'}`} />

      {/* Thumb: Sun Image */}
      <motion.span
        layout
        transition={{ type: 'spring', stiffness: 500, damping: 32 }}
        className="relative z-10 grid size-[28px] place-items-center overflow-hidden rounded-full bg-white shadow-md"
        style={{ marginLeft: light ? 'auto' : 0 }}
      >
        <motion.img
          src="/images/ui/sun.png"
          alt=""
          className="size-full object-cover"
          animate={{ rotate: light ? 180 : 0 }}
          transition={{ duration: 0.5 }}
        />
      </motion.span>
    </button>
  )
}