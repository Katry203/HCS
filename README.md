# HAGAR Creative Studio

A bilingual English/Arabic studio website built with React, Vite, Tailwind CSS, and Framer Motion.

## Run locally

```sh
npm install
npm run dev
```

Use `npm run build` to create a production build and `npm run lint` to run ESLint.

## Content and assets

- Edit English content in `src/data/content.en.js` and Arabic content in `src/data/content.ar.js`. Keep both files in the same shape.
- Contact details (WhatsApp, phone, email) live in `src/data/site.js`.
- The language toggle saves its choice in local storage and updates the document language and direction. The `?lang=ar` URL selects Arabic directly.
- Logo: put a transparent PNG or SVG in `public/assets/` and set `LOGO_SRC` in `src/data/site.js` (for example `'/assets/hagar-logo.svg'`). While it is empty, the navbar and footer show a text wordmark.
- All imagery is served locally from `public/assets/work/`. `studio-portrait.jpg` and `studio-team.jpg` were cropped from the studio deck in `images/`.
- Favicons: `public/favicon.png` (64px) and `public/apple-touch-icon.png` (180px), generated from `src/assets/Icon.png`.

## Styles

- `src/index.css`: theme variables, base element styles and the page background.
- `src/styles/site.css`: all section and component styles. It uses logical properties (`inset-inline-start`, `margin-inline-end`, …), so the same rules work in LTR and RTL.
- `tailwind.config.js`: only the fluid type scale, exposed as `--font-*` variables.

## Motion

- `src/lib/motion.js`: shared easings, viewport settings and reveal/stagger variants.
- `src/components/Reveal.jsx`: `Reveal`, `RevealGroup` and `RevealItem` for scroll-triggered entrances.
- `src/components/motion/`: `SplitText` (word-by-word masked headings), `Magnetic` (pointer-following buttons), `Marquee` (scroll-velocity ticker) and `RotatingBadge`.
- `src/hooks/`: `useActiveSection` (navbar indicator), `useSpotlight` (card hover light) and `useLockBodyScroll` (menu and lightbox).
- The whole app sits in `<MotionConfig reducedMotion="user">`, and the CSS turns off decorative loops under `prefers-reduced-motion`, so visitors who ask for less motion get a calm page.
- When you reveal an element with `clip-path`, put `whileInView` on its parent and pass variants down. A fully clipped element never counts as "in view", so it would stay hidden.
