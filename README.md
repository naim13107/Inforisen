# Inforisen - SMM Panel Landing Page

React + Vite + Tailwind CSS v4 + Framer Motion.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in /dist
```

## Structure

```
src/
  components/
    layout/   Navbar, Footer
    ui/       Button, Badge, Reveal, GlowCard, Carousel, SectionHeading, Logo, Photo
  sections/   one file per page section, in page order
  data/       content.js - all copy and list data
  hooks/      useCountUp, useScrolled
  utils/      cn.js
  index.css   Tailwind theme tokens, keyframes, helpers
public/images/  raster assets exported from Figma (see below)
```

## Artwork

Optimized WebP assets live in `public/images/`:

- `hero/` woman, dashboard, growth-chart (+ `desert.webp`, not used yet)
- `icons/` 3D social icons (facebook, instagram, linkedin, spotify, telegram, tiktok)
- `ui/sun.png` theme-toggle knob

The other sections still use the `<Photo>` placeholder until their artwork is supplied
(`/images/services-woman.png`, `/images/affiliate-woman.png`).

## Theme

Colors, font and animations are defined in the `@theme` block of `src/index.css`
(`--color-brand`, `--color-ink`, `--font-sans`, ...). Change them there.

## Highlights

- Fully responsive (mobile menu, stacked grids, scrollable platform tabs)
- Scroll-reveal animations, count-up stats, animated orbiting payment icons
- Cursor-following spotlight on cards, floating hero elements, scroll progress bar
- Accessible tabs, accordion and carousel controls; respects `prefers-reduced-motion`
