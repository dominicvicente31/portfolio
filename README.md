# portfolio
professional portfolio for Dominic Vicente.

Built with [Astro](https://astro.build), GSAP + ScrollTrigger and Lenis. Requires Node 22.23+.

```
npm install
npm run dev       # local dev server with hot reload
npm run build     # static site → dist/
npm run preview   # serve the built site
```

## Where things live

| Change | Edit |
|---|---|
| Name, email, links, hero facts | `src/data/site.ts` |
| Resume section (skills, certs, coursework…) | `src/data/resume.ts` |
| Projects | `src/content/projects/*.md` (one file each) |
| Experience timeline | `src/content/experience/*.md` |
| Colors, fonts, spacing | `src/styles/tokens.css` |
| Animations | `src/scripts/motion.ts` |
| Resume PDF | `public/Dominic-Vicente-Resume.pdf` (and `src/assets/resume.webp` preview) |
| Boulder Climber live demo | `src/components/BoulderClimberDemo.astro`; the widget build lives in `public/boulder-climber/`. Refresh it with `npm run build:lib` in `climbingvisualiser/web`, then `npm run sync:climber` here. The model loads from Hugging Face |

See [ROADMAP.md](ROADMAP.md) for the design plan and next steps.

## License

© 2026 Dominic Vicente. All rights reserved. The source is public for viewing only; see [LICENSE](LICENSE).
