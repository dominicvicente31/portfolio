# Design Roadmap

Single-page portfolio with one continuous scroll:
**Welcome → Resume → Projects → Experience → Contact**, plus a full-screen **About me** panel from the nav.

Inspired by [deckerj.com](https://www.deckerj.com/) for its feel, not its content: a calm off-white canvas, big confident display type, small mono labels, mock-UI cards instead of stock photos, and motion that is springy but restrained. The About panel takes its cue from the profile view on [beaukelsey.com](https://beaukelsey.com/).

---

## Design principles (from the reference)

| Principle | What the reference does | How we apply it |
|---|---|---|
| Text-first hero | Big 2-line statement + one sub-line, lots of whitespace | `.hero__title` at `--fs-hero`, max 14ch wide |
| Quiet palette, one loud accent | Warm off-white, near-black ink, one brand blue | `src/styles/tokens.css`. Accent is ForestGreen `#228B22` |
| Type pairing | Grotesque display + Inter body + mono labels | Bricolage Grotesque / Inter / JetBrains Mono, self-hosted via Fontsource |
| Mock UI over screenshots | Projects shown as styled cards that look like product UI | `.mock` placeholder in project cards |
| Static output | One static HTML file, vanilla JS | Astro builds to static HTML, so it deploys anywhere |
| Motion with restraint | Spring easing, reveal-on-scroll, `prefers-reduced-motion` respected | `--ease` / `--spring`, `.reveal`, reduced-motion block |
| Tiny personality moments | Floating objects, drag/play section, hand-written font | Phase 5 (optional) |

---

## File map

See the README's "Where things live" table for what to edit. In short:

```
src/data/          site.ts (links, email, facts) · resume.ts · about.ts
src/content/       projects/*.md · experience/*.md   (content collections, schema in content.config.ts)
src/components/    one .astro file per section + Avatar, AboutPanel, MailForm, GitHubActivity…
src/scripts/       ui · motion · lightbox · about · github · mail · scroll-lock
src/styles/        tokens.css (design tokens) · main.css (layout + components)
public/            Dominic-Vicente-Resume.pdf · favicon.svg
```

## Front-end stack

| Concern | Tool |
|---|---|
| Framework | Astro `7.4.13` (static output) |
| Smooth scroll | Lenis `1.3.29` |
| Scroll-linked animation | GSAP `3.15.1` + ScrollTrigger |
| Line/word text reveals | GSAP SplitText |
| Fonts | `@fontsource-variable/*` (self-hosted woff2) |
| Images | `astro:assets` (auto WebP + `srcset`) |
| Contact form | FormSubmit (no account), `mailto:` fallback |
| GitHub graph | `github-contributions-api.jogruber.de` (public, CORS) |

**How motion is gated:** an inline script in `<head>` adds `.motion` to `<html>` unless the visitor prefers reduced motion. CSS only hides "to-be-animated" elements under `.motion`. If the motion script hasn't started within 3s, the class is removed so content is never stuck invisible.

**Scroll lock:** the mobile menu, resume lightbox and About panel call `lockScroll()` / `unlockScroll()` (`src/scripts/scroll-lock.ts`), which pauses Lenis and blocks native scroll.

---

## Phases

### Phase 0: Skeleton ✅
- [x] Sticky nav with active-section highlighting
- [x] Full-height welcome screen + scroll cue
- [x] Resume / Projects / Experience / Contact sections, numbered 01–04
- [x] Scroll progress bar, staggered reveal-on-scroll
- [x] Light + dark mode tokens, reduced-motion support, basic responsive

### Phase 1: Real content
- [x] Resume PDF + preview card → lightbox (zoom, open, download PDF)
- [x] Content from resume: experience, projects, skills, certifications, coursework
- [x] Email, LinkedIn, GitHub
- [x] Live GitHub contribution graph (refreshed each page load)
- [x] Contact form: name, email, subject (Professional / Employment / Personal), message
- [x] Favicon
- [ ] Profile photo → `src/assets/profile.jpg` (nav avatar + About panel pick it up automatically)
- [ ] About panel: review the bio and add interests in `src/data/about.ts`
- [ ] Project screenshots to replace the `.mock` placeholders
- [ ] Social preview image (`og:image`)

### Phase 2: Visual identity
- [x] Accent color: ForestGreen `#228B22` (dark mode uses `#3CB43C`)
- [ ] Confirm font pairing (or swap the display face for your own personality)
- [ ] Hero visual: a portrait, illustration, or subtle interactive element on the right
- [ ] Section-specific touches: skill chips with icons, company logos on timeline

### Phase 3: Motion ✅ (all in `src/scripts/motion.ts` unless noted)
- [x] Lenis smooth scroll, synced to ScrollTrigger; in-page links glide with nav offset
- [x] Hero headline: word-by-word masked reveal on load, then sub-line/buttons fade up
- [x] Hero headline drifts up as you scroll away
- [x] Section headings: line-by-line masked reveal; section numbers count up from 00
- [x] Content blocks fade up in staggered batches (`ScrollTrigger.batch`)
- [x] Timeline accent line "draws" with scroll; dots light up as passed
- [x] Project mockups parallax against the scroll
- [x] Project cards tilt toward the pointer (mouse/trackpad only)
- [x] Mobile menu: wipe-down panel, staggered links, burger → ✕ (`main.css` + `ui.ts`)
- [x] About panel: circle expands out of the nav avatar to full screen, content staggers in, collapses back on close (`about.ts`)
- [x] GitHub graph cells ripple in week by week (CSS)
- [ ] Sticky section headings that pin while content scrolls past (try on Projects first)

### Phase 4: Project live demos
Clicking a project opens a view that **houses a live demo**, not just a description.
- [ ] `src/pages/projects/[slug].astro` per project, from the same content collection (Markdown body = case study)
- [ ] Frontmatter gets `demo: { type: figma | iframe | video, url, poster }`
- [ ] Layout: demo first (large frame), then problem → my role → how it works → what's next
- [ ] Astro View Transitions (`<ClientRouter />`) for the card → page morph; re-init motion on `astro:page-load`
- [ ] Demo staging for local-only projects: screen recording first, then a sandboxed hosted demo, then the real product
- [ ] Each demo gets a poster image + "Open full screen ↗" link; lazy-load iframes so the main page stays fast
- [ ] Fallback when a demo is down: show the recording instead of a broken frame

### Phase 5: Personality (optional)
- [ ] Hand-written annotations (e.g. Caveat font) pointing at things
- [ ] Small playful section, e.g. draggable objects or an "outside of work" strip
- [ ] An Astro island (React or Svelte + Motion) if a section needs real interactivity

### Phase 6: Ship
- [ ] Lighthouse: 95+ on Performance, Accessibility, Best Practices, SEO
- [ ] Keyboard + screen-reader pass (focus states, alt text, headings order)
- [ ] Deploy: GitHub Pages via the official `withastro/action`, plus the custom domain (`dominic-vicente.com`, registered at Network Solutions)
- [ ] Activate FormSubmit (first real submission sends a confirmation email to the inbox)
- [ ] Analytics (Plausible / Vercel Analytics), optional

---

## Track 2: Astro migration ✅

Done on `feat/astro-migration`:
1. [x] Astro project with TypeScript, static output
2. [x] Styles moved to `src/styles/`, imported in `Base.astro`
3. [x] GSAP, Lenis and fonts from npm (no CDN)
4. [x] `index.html` ported into section components
5. [x] Content collections for projects + experience with a Zod schema
6. [x] `js/main.js` split into `src/scripts/*` modules; `.motion` gate kept inline
7. [x] Resume images through `astro:assets`
8. [ ] Case-study pages with live demos (Phase 4)
9. [ ] Deploy (Phase 6)
10. [ ] Merge `feat/astro-migration` → `main`

---

## Guardrails
- Inspiration, not imitation: use your own words, images, and accent color.
- Every animation must have a reduced-motion fallback.
- Content beats effects.
