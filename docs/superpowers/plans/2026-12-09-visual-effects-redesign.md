# Visual Effects Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the terminal-styled portfolio with the approved blueprint/editorial design and its six effects (before-after + parallax hero, exploded project cards, stack spiral, experience accordion, venom buttons).

**Architecture:** Each effect is one React component with its CSS in a sibling `.css` file. Shared behavior (reduced motion, hover capability, in-view gating) lives in `src/lib/useMotion.js`. All content stays in `src/data/`. Animation is CSS transitions plus a few `requestAnimationFrame` loops that only run while their section is visible.

**Tech Stack:** React 19, Vite 7, Tailwind v4 (tokens only), plain CSS, `@fontsource/instrument-serif`, `@fontsource-variable/geist`, `@fontsource/jetbrains-mono`.

**Spec:** [docs/superpowers/specs/2026-12-09-visual-effects-redesign-design.md](../specs/2026-12-09-visual-effects-redesign-design.md). Visual reference: [the prototype](../specs/assets/2026-12-09-visual-redesign-prototype.html).

## Global Constraints

- No new effect libraries. The only new dependencies are the two font packages.
- Tokens: `--bg #0B0C0F`, `--bg2 #111318`, `--line #23262E`, `--ink #ECE8E0`, `--dim #8C8A84`, `--paper #EFEADF`, `--paper-ink #1B1915`, `--acc #FF5B1F`, `--bp #7CC4FF`, `--bp-dim #2A4A66`.
- Section ids: `home`, `projects`, `skills`, `experience`, `contact`.
- Experience `description` text stays verbatim.
- Every effect has a static form under `prefers-reduced-motion: reduce`. Hover-only effects are off under `(hover: none)`.
- Animate only `transform`, `opacity` and `clip-path`.
- There is no test runner (the spec makes this a non-goal). Verify each task with `npm run lint` (0 errors), `npm run build` (succeeds), and a browser check.

## Review Focus

1. **Resizing across 820px:** the accordion must not visibly collapse. Transitions are gated behind the first interaction (Task 5).
2. **Touch devices:** the hero divider must be draggable without scrolling the page sideways, and cards/panels must open on tap (Tasks 2, 3, 5).
3. **Keyboard only:** cards and panels must be focusable and toggle with Enter/Space, and venom buttons must show a focus ring (Tasks 3, 5, 6).
4. **Off-screen performance:** the spiral and hero loops must stop when their section isn't visible (Tasks 2, 4).
5. **360px width:** no horizontal scroll anywhere. Check `document.documentElement.scrollWidth <= innerWidth` (Task 7).

---

### Task 1: Foundation (fonts, tokens, data, shared hooks, nav, removals)

**Files:** modify `package.json`, `index.html`, `src/index.css`, `src/App.jsx`, `src/data/{projects,experience,sections}.js`. Create `src/data/hero.js`, `src/lib/useMotion.js`, `src/components/Nav.jsx`, `src/components/Nav.css`. Delete `CommandPalette`, `Typer`, `StatusBar`, `NavRail`, `Frame`, `Toast`, `About`, `ExperienceLog`, `LogEntry`, `ProjectCard`, `Stack`, `usePalette`, `useTheme`, `toast.js`, `commands.js`, `dateRange.js` (if unused), `useEnterOnView.js` (if unused).

**Interfaces (produces):**
- `useReducedMotion(): boolean`, `useCanHover(): boolean`, and `useInView(ref, rootMargin?): boolean` from `src/lib/useMotion.js`
- `projects[i]`: `{ title, description, longDescription, tags, metric: [value, caption], layers: [[label, detail], …] }`
- `experience[i]`: existing fields + `company`, `title`, `art: { kind, hue }`
- `heroFacts`: `{ spec: [[key, value], …], callouts: string[], stamp, pitch, stats: [{ before, after, beforeNote, afterNote }] }`

- [ ] Install the fonts; remove `@fontsource-variable/inter-tight` (and `lucide-react` if unused).
- [ ] Rewrite the tokens and base styles in `index.css`; set `color-scheme` to dark; remove the theme script from `index.html`.
- [ ] Update the data files with the values from spec calls 7–8 and the project layers/metrics.
- [ ] Add the nav pill, which uses `useActiveSection` (header offset 0).
- [ ] Delete the old components and verify: `npm run lint && npm run build` pass.

### Task 2: Hero (before-after + parallax) and VenomButton

**Files:** create `Hero.jsx`, `Hero.css`, `VenomButton.jsx`, `VenomButton.css`.

**Interfaces:** `<VenomButton as="a"|"button" size="md"|"lg" {...rest}>label</VenomButton>`. It renders a single `<svg>` goo filter once per instance (with a unique id via `useId`).

- [ ] Divider position comes from a ref + rAF easing; the intro sweep runs over 2.2s (100 → 15 → 50); with reduced motion it starts static at 50.
- [ ] Pointer: hover devices follow on move; touch uses pointer capture with `touch-action: pan-y` on the hero.
- [ ] Parallax: depth values 28/18/50/60/40; off for touch and reduced motion.
- [ ] Add the variant toggle (A default), resume link, and a single `h1` with the pitch text for screen readers.
- [ ] Verify in the browser at desktop width and 390px.

### Task 3: Projects (exploded view)

**Files:** create `Projects.jsx`, `Projects.css` (replacing the old file).

- [ ] Rest slab, open state, and legend as in the spec; plates spaced 44px apart (1/7 of that at rest).
- [ ] `tabIndex=0`, `role="button"`, `aria-expanded`; Enter/Space toggles; hover opens (hover devices only); tap toggles.

### Task 4: Stack spiral

**Files:** create `StackSpiral.jsx`, `StackSpiral.css`.

- [ ] Interleave the items (`(i*7) % N`); 45° step; radius `min(320, innerWidth*.36)`; base velocity .012; scroll and drag add velocity.
- [ ] The rAF loop runs only while `useInView` is true; with reduced motion, render a static grouped grid; add a hidden accessible list.

### Task 5: Experience accordion

**Files:** create `Experience.jsx`, `Experience.css`, `src/lib/panelArt.js` (`panelArt(kind, hue): CSSProperties`).

- [ ] Panels are buttons with `aria-expanded`; hover, click and focus activate them; the `ready` class is added on the first interaction.
- [ ] Mobile layout is a vertical stack (64px collapsed / 380px open).

### Task 6: Contact + footer

**Files:** rewrite `Contact.jsx`, create `Contact.css`, update `Footer.jsx`.

- [ ] Keep the EmailJS logic, honeypot and status states unchanged; the submit button is a large `VenomButton`; restyle the fields; add links.

### Task 7: Verification

- [ ] `npm run lint`, `npm run build`.
- [ ] Browser: desktop, 390px, 360px scroll-width check, keyboard tab-through, reduced motion.
