# Design Roadmap

Single-page portfolio with one continuous scroll:
**Welcome → Resume → Projects → Experience → Contact**.

Inspired by [deckerj.com](https://www.deckerj.com/) for its feel, not its content: a calm off-white canvas, big confident display type, small mono labels, mock-UI cards instead of stock photos, and motion that is springy but restrained.

---

## Design principles (from the reference)

| Principle | What the reference does | How we apply it |
|---|---|---|
| Text-first hero | Big 2-line statement + one sub-line, lots of whitespace | `.hero__title` at `--fs-hero`, max 14ch wide |
| Quiet palette, one loud accent | Warm off-white, near-black ink, one brand blue | `css/tokens.css`. Accent is ForestGreen `#228B22` |
| Type pairing | Grotesque display + Inter body + mono labels | Bricolage Grotesque / Inter / JetBrains Mono (swappable) |
| Mock UI over screenshots | Projects shown as styled cards that look like product UI | `.mock` placeholder in project cards |
| Hand-built, no framework | One static HTML file, vanilla JS, IntersectionObserver, sticky | Same: no build step, deploys anywhere |
| Motion with restraint | Spring easing, reveal-on-scroll, `prefers-reduced-motion` respected | `--ease` / `--spring`, `.reveal`, reduced-motion block |
| Tiny personality moments | Floating objects, drag/play section, hand-written font | Phase 4 (optional) |

---

## File map

```
index.html        All sections; content placeholders are marked TODO(content)
css/tokens.css    Colors, fonts, type scale, spacing, motion. Restyle from here
css/main.css      Layout + components, organized by section
js/main.js        Progress bar, active nav, copy email, then all GSAP/Lenis motion
assets/           Resume PDF + preview images; add project images, favicon
```

Run locally: `npx serve .` (or the VS Code "Live Server" extension).

## Front-end stack (Track 1, current)

| Concern | Tool | Loaded from |
|---|---|---|
| Smooth scroll | Lenis `1.3.29` | jsDelivr CDN |
| Scroll-linked animation | GSAP `3.15.1` + ScrollTrigger | jsDelivr CDN |
| Line/word text reveals | GSAP SplitText (free since 3.13) | jsDelivr CDN |
| Everything else | Plain HTML / CSS / JS | this repo |

**How motion is gated:** an inline script in `<head>` adds `.motion` to `<html>` unless the visitor prefers reduced motion. CSS only hides "to-be-animated" elements under `.motion`. If a CDN script fails, `main.js` removes `.motion` and the page renders fully static, so content is never stuck invisible.

---

## Phases

### Phase 0: Skeleton ✅
- [x] Sticky nav with active-section highlighting
- [x] Full-height welcome screen + scroll cue
- [x] Resume / Projects / Experience / Contact sections, numbered 01–04
- [x] Scroll progress bar, staggered reveal-on-scroll
- [x] Light + dark mode tokens, reduced-motion support, basic responsive

### Phase 1: Real content (do this before polishing)
- [ ] Positioning line for the hero (who you are + what you do, ≤ 12 words)
- [x] Resume → `assets/Dominic-Vicente-Resume.pdf` + preview/lightbox images
- [x] Content from resume: experience, projects, skills, certifications
- [ ] Summary, skills, education/certs
- [ ] 3–4 projects: title, year, 1-line problem, 1 result, stack, links
- [ ] Experience: role, company, dates, 2–3 impact bullets each
- [ ] Email, LinkedIn, GitHub
- [ ] Favicon + social preview image (`og:image`)

- [x] Resume preview card → lightbox (zoom, open, download PDF)
- [x] Live GitHub contribution graph (public proxy API, refreshed each page load)

### Phase 2: Visual identity
- [x] Accent color: ForestGreen `#228B22` (dark mode uses `#3CB43C`)
- [ ] Confirm font pairing (or swap the display face for your own personality)
- [ ] Hero visual: a portrait, illustration, or subtle interactive element on the right
- [ ] Replace `.mock` placeholders with real screenshots or styled CSS mockups
- [ ] Section-specific touches: skill chips with icons, company logos on timeline

### Phase 3: Scroll experience (Track 1: Lenis + GSAP)
- [x] Lenis smooth scroll, synced to ScrollTrigger; in-page links glide with nav offset
- [x] Hero headline: word-by-word masked reveal on load, then sub-line/buttons fade up
- [x] Section headings: line-by-line masked reveal on enter
- [x] Content blocks fade up in staggered batches (`ScrollTrigger.batch`)
- [x] Timeline accent line "draws" with scroll; dots light up as passed
- [x] Project mockups parallax against the scroll
- [ ] Project cards: tilt on hover (desktop only, `@media (hover:hover)`)
- [ ] Mobile menu (currently only "Contact" shows under 600px)
- [ ] Sticky section headings that pin while content scrolls past (try on Projects first)

### Phase 4: Project live demos
Clicking a project opens a view that **houses a live demo**, not just a description.
- [ ] Project view: overlay (`<dialog>` + View Transitions) in Track 1, then a real `/projects/<slug>` page in Track 2
- [ ] Layout: demo first (large frame), then problem → my role → how it works → what's next
- [ ] **AI Construction Safety Platform:** embed the interactive Figma prototype (`figma.com/embed?...`, no hosting needed)
- [ ] **Jobsite Safety Agent:** it runs locally today, so stage the demo in three steps:
  1. Short screen recording (MP4/WebM, autoplay muted, with captions) as a fallback that always works
  2. Sandboxed web demo with sample data, embedded via `<iframe>` (host on Vercel/Render/Fly; rate-limit any LLM calls)
  3. Link to the real hosted product once it moves to a server
- [ ] Each demo gets a poster image + "Open full screen ↗" link; lazy-load iframes so the main page stays fast
- [ ] Fallback when a demo is down: show the recording instead of a broken frame

### Phase 5: Personality (optional)
- [ ] Hand-written annotations (e.g. Caveat font) pointing at things
- [ ] Small playful section, e.g. draggable objects or an "outside of work" strip
- [ ] Contact form (Formspree / Netlify Forms) in addition to email

### Phase 6: Ship
- [ ] Lighthouse: 95+ on Performance, Accessibility, Best Practices, SEO
- [ ] Keyboard + screen-reader pass (focus states, alt text, headings order)
- [ ] Self-host fonts as `woff2` + preload (the reference does this)
- [ ] Compress images to WebP/AVIF with `srcset`
- [ ] Deploy: GitHub Pages, Netlify or Vercel, plus a custom domain
- [ ] Analytics (Plausible / Vercel Analytics), optional

---

## Track 2: Migrate to Astro (planned)

**When:** after Phase 1 content is in and Phase 3 feels right. Migrating a finished design is easier than migrating a moving target.

**Why:** you get components and content collections (projects/experience as Markdown or JSON instead of hand-copied HTML), per-project case-study pages, a build step that bundles and self-hosts fonts and libraries, and image optimization. Output is still static HTML, so the behavior and hosting stay the same.

### Target structure
```
src/
  layouts/Base.astro            <head>, fonts, nav, footer, motion gate
  components/
    Nav.astro  Hero.astro  SectionHead.astro
    ResumeSection.astro  ProjectCard.astro  Timeline.astro  Contact.astro
  content/
    projects/*.md               frontmatter: title, year, kind, stack, links, featured, cover
    experience/*.md             frontmatter: role, company, start, end; body = bullets
  pages/
    index.astro                 the continuous-scroll page
    projects/[slug].astro       case-study pages (new)
  styles/tokens.css  main.css   moved as-is
  scripts/motion.ts             main.js split: ui.ts + motion.ts
public/Dominic-Vicente-Resume.pdf  favicon.svg
```

### Steps
1. [ ] `npm create astro@latest` in a branch (`astro-migration`), using the minimal template + TypeScript.
2. [ ] Move `css/` → `src/styles/` unchanged; import in `Base.astro`.
3. [ ] Install deps from npm instead of CDN: `gsap`, `lenis`; self-host fonts with `@fontsource-variable/*`.
4. [ ] Port `index.html` section-by-section into components. Diff screenshots against Track 1 after each.
5. [ ] Define content collections (`src/content.config.ts`) with a Zod schema; move projects + jobs into Markdown.
6. [ ] Port `js/main.js` → `src/scripts/` as a bundled `<script>` in `Base.astro`; keep the `.motion` gate inline.
7. [ ] Add `projects/[slug].astro` pages that house each live demo (see Phase 4); frontmatter gets `demo: { type: figma | iframe | video, url, poster }`. Use Astro View Transitions for the card → page morph.
8. [ ] Replace `.mock` placeholders with `<Image>` (auto WebP/AVIF + `srcset`).
9. [ ] Deploy: GitHub Pages via the official `withastro/action`, or Netlify/Vercel (zero config).
10. [ ] Parity check (Lighthouse + visual) → merge to `main`.

**Optional later:** an Astro island (React or Svelte + Motion) for a playful interactive section (Phase 4).

---

## Guardrails
- Inspiration, not imitation: use your own words, images, and accent color.
- Every animation must have a reduced-motion fallback.
- Content beats effects: finish Phase 1 before Phase 3.
