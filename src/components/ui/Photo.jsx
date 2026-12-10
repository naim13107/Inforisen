import { useState } from 'react'
import { cn } from '../../utils/cn'

// Image slot for the Figma raster assets (person cut-outs etc.).
// Drop the exported file in /public/images/<name>. Until then a stylised
// silhouette placeholder renders so the layout never collapses.
export default function Photo({ src, alt, className, imgClassName }) {
  const [failed, setFailed] = useState(false)

  if (!failed) {
    return (
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onError={() => setFailed(true)}
        className={cn('h-full w-full object-contain object-bottom', imgClassName, className)}
      />
    )
  }

  return (
    <svg
      viewBox="0 0 400 480"
      role="img"
      aria-label={alt}
      className={cn('h-full w-full', className)}
      preserveAspectRatio="xMidYMax meet"
    >
      <defs>
        <linearGradient id="ph-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ff8a2b" />
          <stop offset="1" stopColor="#c2410c" />
        </linearGradient>
        <linearGradient id="ph-skin" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f4c9a6" />
          <stop offset="1" stopColor="#d9a47c" />
        </linearGradient>
      </defs>
      <ellipse cx="200" cy="470" rx="150" ry="14" fill="rgba(255,106,0,0.25)" />
      <path d="M70 480c4-95 52-150 130-150s126 55 130 150z" fill="url(#ph-body)" />
      <rect x="178" y="285" width="44" height="55" rx="18" fill="url(#ph-skin)" />
      <ellipse cx="200" cy="215" rx="62" ry="74" fill="url(#ph-skin)" />
      <path d="M134 205c-6-70 34-108 78-104 44 4 72 44 56 112-8-34-30-56-66-58-30-2-56 14-68 50z" fill="#1a0f0a" />
      <circle cx="178" cy="218" r="4" fill="#2a1a12" />
      <circle cx="222" cy="218" r="4" fill="#2a1a12" />
      <path d="M184 250q16 12 32 0" stroke="#a5563a" strokeWidth="4" strokeLinecap="round" fill="none" />
    </svg>
  )
}
