# WhoIsMkay — Portfolio v2

A white editorial portfolio built with React, Vite and GSAP. The redesign uses GSAP timelines for the hero entrance, ScrollTrigger for scroll reveals and parallax, plus a continuous marquee. Project information and the original repository/demo links are retained from the uploaded portfolio.

## Run locally

```powershell
npm install
npm run dev
```

Build for production:

```powershell
npm run build
npm run preview
```

## Before publishing

- Replace the stock Unsplash photography with your own project screenshots and a personal portrait when available.
- Verify all project demos and repository links are still live.
- Update the experience timeline if you want to add newer roles or projects.
- The résumé is served from `public/mkay-kabogo-cv.pdf`.

## Animation notes

GSAP and ScrollTrigger are registered in `src/App.jsx`. The React integration uses `@gsap/react` and scoped `useGSAP()` hooks for cleanup. Reduced-motion preferences are respected in CSS and the hero timeline.

GSAP documentation: https://gsap.com/docs/v3/Installation/
