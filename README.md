# Aadithya Moravineni — Portfolio

Personal portfolio site for **Aadithya Ram Durga Moravineni** — Full-Stack & AI Developer.

🔗 **Live:** _(deploy to add link)_

## Highlights

- Warm, light "liquid glass" design system (Apple-style translucency, specular highlights, backdrop blur)
- Intro preloader with a real-time counter and letter-scramble text
- Buttery smooth scrolling (Lenis) with scroll progress + custom cursor
- Hero with a hover-reveal portrait, rotating headline, floating parallax chips and animated stat counters
- Scroll-filling About timeline and 3D-tilt portrait
- Sticky stacking project cards with live screenshots in browser-frame mockups
- Looping marquees, scroll-linked text reveal, animated FAQ accordion

## Sections

Hero · About + Timeline · Approach · Selected Work · Skills · Services · Pricing · Experience · Testimonials · FAQ · Contact

## Tech stack

| Layer | Tech |
|---|---|
| Framework | React 18 + Vite |
| Styling | Tailwind CSS |
| Animation | Framer Motion, Lenis |
| 3D (optional) | three.js / react-three-fiber |
| Icons | lucide-react |

## Getting started

```bash
npm install
npm run dev
```

The app runs at `http://localhost:5174`.

```bash
npm run build    # production build to dist/
npm run preview  # preview the build
```

## Editing content

All copy — bio, projects, skills, services, pricing, FAQ, testimonials — lives in a single file:

```
src/data/content.js
```

Images and the résumé live in `public/`.

## Deployment

Deploy `dist/` to any static host (Vercel, Netlify, Render). On Vercel: import the repo, framework **Vite**, build `npm run build`, output `dist`.
