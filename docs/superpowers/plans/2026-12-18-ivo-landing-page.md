# Ivo Ventura (`@ivodomkt`) Landing Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a high-craft, Awwwards-grade landing page and portfolio for videomaker/editor/photographer Ivo Ventura (`@ivodomkt`) in Salvador-BA, also serving as a portfolio showcase for the developing agency.

**Architecture:** Vite + React + TypeScript static single-page application with pure CSS custom properties and hardware-accelerated `transform`/`opacity`/`clip-path` animations (no bloated UI/animation libraries). All client assets (WhatsApp number, Hero cutout/fallback media, About portrait, portfolio cases, and agency credit) live in `src/data/` for zero-code asset replacement.

**Tech Stack:** Vite, React 18, TypeScript, Vitest (for unit tests), native CSS3 (`@media (hover: hover)`, `prefers-reduced-motion`).

**Spec:** `docs/superpowers/specs/2026-12-18-ivo-landing-page-design.md`

## Global Constraints

- Dark primary background `#09090A` (surface `#121214`, text `#F4F0E8`), warm editorial band `#F4F0E8` (text `#0D0D0F`, secondary `#54514C`), single accent `#E5A93C` (no violet/lavender/neon).
- Typography: `Instrument Serif` (display + italic accent), `Plus Jakarta Sans` (body/UI), `JetBrains Mono` (short metadata).
- Services strictly: `Edição de Vídeo`, `Cobertura de Eventos` (festas e corporativos), `Fotografia Profissional` (no editorial portraits).
- Motion (`emil-design-eng`): only animate `transform`, `opacity`, `clip-path`; buttons/tabs `scale(0.97)` on `:active`; modals enter from `scale(0.95)`; `@media (hover: hover) and (pointer: fine)` for hover; `@media (prefers-reduced-motion: reduce)` disables 3D parallax and curtain motion.
- No caption clutter under portfolio tiles, no shouting marquee, no giant custom text cursor, no generic `00 -> 100%` percentage preloader.

## Review Focus

- **Hero missing cutout fallback:** When `heroMedia.foregroundCutoutUrl` is empty/undefined and only `heroMedia.backgroundUrl` is provided, `HeroDepth` must render the single image cleanly with subtle 3D tilt/depth instead of a broken `<img>` or blank layer.
- **Mixed aspect ratios in portfolio grid:** `9:16` Reels and `4:5` / `16:9` items must render with their declared `aspectRatio` without stretching or clipping faces/subjects, and fit within `90vh` inside `LightboxModal`.
- **Keyboard & touch accessibility:** `Escape` must close `LightboxModal` even after interacting with a `<video>` or prev/next buttons; `ArrowLeft`/`ArrowRight` navigate multi-photo galleries without out-of-bounds errors.
- **WhatsApp URL encoding:** Service names with accents/spaces (`Edição de Vídeo`, `Festas & Corporativos`) must be properly URL-encoded in `wa.me` links.
- **Reduced motion:** With `prefers-reduced-motion: reduce`, `IntroCurtain` must not trap the user behind an opaque overlay and `HeroDepth` must skip pointer-driven `translate3d` updates.

---

### File Structure

- `package.json`, `tsconfig.json`, `vite.config.ts`, `index.html` — Project scaffold & font imports.
- `src/styles/tokens.css`, `src/styles/global.css` — Design tokens, Emil Kowalski motion curves, responsive layout primitives.
- `src/data/siteConfig.ts` — Agency credit, WhatsApp config, Hero layered/fallback media config.
- `src/data/portfolio.ts` — Services, About Ivo data, portfolio items, and `buildWhatsAppUrl` / `filterPortfolio` helpers.
- `src/components/IntroCurtain.tsx` — 1s letterbox `clip-path` intro (`Ivo Ventura — Salvador, Bahia`).
- `src/components/HeroDepth.tsx` — Path A 3D multi-plane depth parallax Hero with single-media fallback.
- `src/components/ServicesSection.tsx` — Warm `#F4F0E8` section for the 3 services.
- `src/components/AboutSection.tsx` — "Conhecer o profissional" section with Ivo's portrait & story.
- `src/components/PortfolioSection.tsx` — Filter tabs + clean mixed-aspect grid.
- `src/components/LightboxModal.tsx` — `scale(0.95) -> 1` modal supporting MP4 `<video>`, single photo, and multi-photo gallery.
- `src/components/FooterCta.tsx` — Final WhatsApp CTA + 1-line agency credit footer.
- `src/App.tsx`, `src/main.tsx` — Page composition and Lightbox state.
- `tests/portfolio.test.ts` — Unit tests for helpers, filtering, gallery bounds, and fallback logic.

---

### Task 1: Project Scaffold, Design Tokens & Data Layer

**Files:**
- Create: `package.json`, `tsconfig.json`, `vite.config.ts`, `index.html`
- Create: `src/styles/tokens.css`, `src/styles/global.css`
- Create: `src/data/siteConfig.ts`, `src/data/portfolio.ts`
- Test: `tests/portfolio.test.ts`

**Interfaces:**
- Produces: `SiteConfig`, `SITE_CONFIG`, `ServiceItem`, `PortfolioItem`, `PortfolioCategory`, `buildWhatsAppUrl(phone: string, serviceLabel?: string): string`, `filterPortfolio(items: PortfolioItem[], category: PortfolioCategory | 'all'): PortfolioItem[]`, `clampGalleryIndex(index: number, length: number): number`.

- [ ] **Step 1: Initialize Vite + React + TypeScript + Vitest config**
  Create `package.json` (with `react`, `react-dom`, `vite`, `@vitejs/plugin-react`, `typescript`, `vitest`), `tsconfig.json`, `vite.config.ts`, and `index.html` loading `Instrument Serif`, `Plus Jakarta Sans`, and `JetBrains Mono` from Google Fonts with `lang="pt-BR"`.

- [ ] **Step 2: Write failing unit tests in `tests/portfolio.test.ts`**
  Assert `buildWhatsAppUrl('5571999999999', 'Edição de Vídeo')` returns an encoded `https://wa.me/5571999999999?text=...` URL, `filterPortfolio(PORTFOLIO_ITEMS, 'eventos')` returns only matching items, `filterPortfolio(PORTFOLIO_ITEMS, 'all')` returns all items, and `clampGalleryIndex` wraps/clamps safely for multi-photo galleries (`length > 0`).

- [ ] **Step 3: Run tests to verify they fail**
  Run: `npx vitest run`
  Expected: FAIL (modules not created yet).

- [ ] **Step 4: Create `src/styles/tokens.css`, `src/styles/global.css`, `src/data/siteConfig.ts`, and `src/data/portfolio.ts`**
  Implement exact color tokens (`#09090A`, `#121214`, `#F4F0E8`, `#E5A93C`), Emil Kowalski curves (`--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`, `--ease-curtain: cubic-bezier(0.77, 0, 0.175, 1)`), `.btn` `:active { transform: scale(0.97); }`, `@media (hover: hover) and (pointer: fine)`, and `@media (prefers-reduced-motion: reduce)`. Populate `SITE_CONFIG` and `PORTFOLIO_ITEMS` with `@ivodomkt` case structure and `buildWhatsAppUrl` / `filterPortfolio` / `clampGalleryIndex`.

- [ ] **Step 5: Run tests to verify they pass**
  Run: `npx vitest run`
  Expected: PASS.

---

### Task 2: Intro Curtain & Path A 3D Depth Hero

**Files:**
- Create: `src/components/IntroCurtain.tsx`
- Create: `src/components/HeroDepth.tsx`

**Interfaces:**
- Consumes: `SITE_CONFIG`, `buildWhatsAppUrl` from `src/data/`
- Produces: `<IntroCurtain />`, `<HeroDepth />`

- [ ] **Step 1: Implement `src/components/IntroCurtain.tsx`**
  Render two 50vh curtain halves that open after ~850ms using `transform: translateY(-100% / 100%)` with `--ease-curtain`, displaying `Ivo Ventura` + `SALVADOR — BAHIA`. Immediately dismiss if `window.matchMedia('(prefers-reduced-motion: reduce)').matches` is true.

- [ ] **Step 2: Implement `src/components/HeroDepth.tsx`**
  Render full-bleed Hero with minimal top nav (`IVO VENTURA @IVODOMKT`, links to `#servicos`, `#sobre`, `#portfolio`), editorial H1, subtitle, and single primary WhatsApp CTA (`buildWhatsAppUrl`). On `pointermove` (desktop fine pointer, reduced-motion off), apply `translate3d` parallax to background atmosphere and foreground subject cutout; if `foregroundCutoutUrl` is absent, render background plate alone with subtle 3D perspective tilt so no broken image appears.

- [ ] **Step 3: Verify TypeScript compilation**
  Run: `npx tsc --noEmit`
  Expected: exit code 0.

---

### Task 3: Warm Services Band & "Conhecer o Profissional" (About Ivo)

**Files:**
- Create: `src/components/ServicesSection.tsx`
- Create: `src/components/AboutSection.tsx`

**Interfaces:**
- Consumes: `SERVICES`, `ABOUT_IVO`, `SITE_CONFIG`, `buildWhatsAppUrl` from `src/data/`
- Produces: `<ServicesSection />`, `<AboutSection />`

- [ ] **Step 1: Implement `src/components/ServicesSection.tsx`**
  Warm `#F4F0E8` editorial band listing `01 Edição de Vídeo`, `02 Cobertura de Eventos` (festas e corporativos), and `03 Fotografia Profissional` (eventos e marcas — no editorial portraits), each with a subtle direct WhatsApp link pre-filled for that service.

- [ ] **Step 2: Implement `src/components/AboutSection.tsx`**
  Dedicated asymmetric section showcasing Ivo's portrait (`aspect-ratio: 4/5`, `object-fit: cover`), his 4 years in the market, Publicidade e Propaganda background in Salvador-BA, and a clean link to `@ivodomkt` on Instagram.

- [ ] **Step 3: Verify TypeScript compilation**
  Run: `npx tsc --noEmit`
  Expected: exit code 0.

---

### Task 4: Portfolio Grid, Lightbox Modal & Agency Footer

**Files:**
- Create: `src/components/PortfolioSection.tsx`
- Create: `src/components/LightboxModal.tsx`
- Create: `src/components/FooterCta.tsx`
- Create: `src/App.tsx`, `src/main.tsx`

**Interfaces:**
- Consumes: `PORTFOLIO_ITEMS`, `filterPortfolio`, `clampGalleryIndex`, `SITE_CONFIG`, `buildWhatsAppUrl`
- Produces: Complete rendered app in `src/App.tsx`

- [ ] **Step 1: Implement `src/components/PortfolioSection.tsx`**
  Render filter tabs (`Todos`, `Edição de Vídeo`, `Festas & Corporativos`, `Fotografia`) with `scale(0.97)` press feedback and a responsive grid where each tile uses its own `aspectRatio` (`9/16`, `4/5`, `16/9`), `1.03` hover zoom inside frame (`hover: hover`), and no caption wall under cards.

- [ ] **Step 2: Implement `src/components/LightboxModal.tsx`**
  Accessible dialog opening from `scale(0.95)` + `opacity: 0` with `backdrop-filter: blur(8px)`. Supports MP4 `<video controls playsInline>`, single image, or multi-photo gallery with `ArrowLeft`/`ArrowRight` and `Escape` keyboard handlers, plus click-outside to close.

- [ ] **Step 3: Implement `src/components/FooterCta.tsx`, `src/App.tsx`, and `src/main.tsx`**
  Connect Hero, Services, About, Portfolio, LightboxModal, final WhatsApp CTA, and 1-line agency footer (`© 2026 Ivo Ventura (@ivodomkt) — Salvador, BA` + `Desenvolvido por [Sua Empresa]`).

- [ ] **Step 4: Run full verification (tests + typecheck + production build)**
  Run: `npx vitest run && npx tsc --noEmit && npm run build`
  Expected: All unit tests pass, zero TS errors, `dist/` builds cleanly.
