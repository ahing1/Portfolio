# Visual Effects Redesign — Design Spec

**Date:** 2026-12-09
**Owner:** Andrew Hing
**Supersedes (visually):** the 2026-05-13 terminal/workstation design (removed; see git history).
**Reference prototype:** [assets/2026-12-09-visual-redesign-prototype.html](assets/2026-12-09-visual-redesign-prototype.html) — open it in a browser. It is the approved look; match it unless this doc says otherwise.

> **Changed after it shipped** (the code is the source of truth where this doc disagrees):
> - The hero variant toggle and the *problem ↔ shipped* stats were removed. The stats stay in `src/data/hero.js` for later.
> - Hero callouts are "M.S. & B.S. CS — STEVENS" and "AWS / CLAUDE / SYSTEM DESIGN". The stamp is "FDE @ Physna" (no "since Nov 2026"). The spec line no longer mentions 3D geometric search.
> - The hero pitch is about implementing software inside customers' systems.
> - Stack spiral chips are billboarded (always face the viewer), back chips are faded, and hovering pauses the spin.

---

## Intent

Andrew finds the current terminal-styled site too plain and wants something new, built around a set of visual effects he picked himself: **exploded view, before-after hero, venom button, spiral gallery, image accordion, 3D parallax.** He reviewed a full-page prototype using all six and approved it ("I like it"). He plans to make minor tweaks himself after it ships, so the code should be easy to adjust by hand.

The site is a portfolio for a Forward Deployed Engineer at Physna (3D geometric search). The effects should show his work, not just decorate it. Each effect has one clear job in one section.

## Goals

- Rebuild the site in the prototype's visual language: dark blueprint grid, large serif headlines, one orange accent.
- Use each of the six chosen effects exactly where the prototype puts them (table below).
- Keep all current content and the working contact form.
- Keep it fast and usable: the effects add to the content but never block it. Everything is readable with motion turned off and on touch devices.

## Non-goals

- No new content: no new projects, no screenshots, no new photos. The accordion art is generated in code.
- No new libraries for effects. Everything is CSS, SVG filters, and small `requestAnimationFrame` loops in React. (No three.js, GSAP or Framer Motion.)
- No TypeScript, no test runner, no build changes (Vite 7 + React 19 + Tailwind v4 stay).
- No light mode. (See "Calls made".)

## Anti-goals (it fails if…)

- Content is hidden behind an interaction a visitor has to discover. The hero must show real information at rest, and the before-after sweeps once by itself.
- It janks or drains battery: animation loops run while off-screen, or there's layout thrashing on scroll.
- It's unusable on a phone or with `prefers-reduced-motion`.
- The effects feel like a template showcase: an effect that isn't attached to real content.

---

## Approaches considered

| | Approach | Trade-off | Outcome |
|---|---|---|---|
| **A** | **One effect per section** (hero = before-after + parallax, projects = exploded, stack = spiral, experience = accordion, contact = venom) | Uses all six with real content and needs no new assets; the scroll reads as a tour | **Picked**, then prototyped and approved |
| B | Projects as the centerpiece: a spiral of project cards that open into exploded view | More dramatic, but needs screenshots, and a 4-item helix looks sparse | Rejected |
| — | Keep the terminal look and add ASCII/dither effects | Andrew dropped those effects and wants to move away from the current look | Rejected |

---

## Page structure (top → bottom)

| Section | Effect | Content source |
|---|---|---|
| Floating pill nav | — | `src/data/sections.js` (update labels: Work, Stack, Experience, Contact) |
| Hero | Before-after + 3D parallax + venom CTA | Hardcoded copy (below) + `public/profile2.jpg` |
| 01 Selected work | Exploded view | `src/data/projects.js` + a new per-project `layers` field |
| 02 Stack | Spiral gallery | `src/data/stack.js` |
| 03 Experience | Image accordion | `src/data/experience.js` + a new per-entry `art` field |
| 04 Contact | Venom button (submit) | Existing EmailJS form + links |
| Footer | — | — |

### Hero — before-after + parallax

- Two full-bleed layers stacked on top of each other. **Left/"before" = blueprint side** (dark, grid background, outlined mono name, spec-sheet lines, grayscale photo in a dashed frame with "FIG.01" and two leader-line callouts). **Right/"after" = editorial side** (cream paper `#EFEADF`, serif name with the orange italic "Hing", one-line pitch, color photo with a soft shadow, a small italic stamp "FDE @ Physna, since Nov 2026").
- The editorial layer is revealed with `clip-path: inset(0 0 0 X%)`. The divider is a 1px orange line with a 44px round handle.
- **Intro sweep:** on load, the divider animates 100% → 15% → ~50% over about 2.2s, then follows the pointer horizontally with easing. With reduced motion it starts static at 50%. On touch, dragging moves the divider.
- **Two variants**, switched by a pill toggle in the hero:
  - *engineer ↔ person* (default): spec-sheet lines vs. the pitch.
  - *problem ↔ shipped*: three stats in the same positions. Before: `7 hrs` / `20 min` / `hours`. After: `<2 min` (Granite LangGraph pipeline) / `<25 s` (Anote AI fusion pipeline) / `<60 s` (ComplianceAI).
- **Parallax:** every hero layer has a depth value (`data-d`: name 28, tagline/stats 18, photo 50, callouts 60, stamp 40) and translates by `-cursor × depth` px. Both sides use identical positions so the wipe lines up. Layers reset when the pointer leaves. Parallax is off on touch and with reduced motion.
- **Pitch copy:** "I take AI out of the demo and into real engineering teams — wiring it into the tools and workflows they already use." (Andrew may edit.)
- The hero CTA "Get in touch →" is a venom button that scrolls to #contact. The hero also links the resume (`/Andrew_Hing_Resume.pdf`), which the prototype left out. Add it as a quiet secondary link next to the CTA.

### 01 Selected work — exploded view

- 2-column grid (1 column under ~820px). Each card is about 430px tall, rounded 14px, with the meta block at top-left: index "0N / 04", serif title, description, chips. At the bottom-left is an orange headline metric (`<60s` / `98%` / `SaaS` / `RF` + caption).
- **At rest:** a collapsed isometric "slab" of the project's layers sits in the card's lower-right (`rotateX(58deg) rotateZ(-32deg) scale(.55)`, plates spaced 1/7 of their exploded distance).
- **On hover/focus/tap:** the meta fades out, the slab moves to the center, scales to .95, and plates spread along Z (44px apart). A legend on the left lists each layer (`UI Next.js · SSE streaming`, …). The top plate has an orange border.
- Layers per project (add a `layers: [[label, detail], …]` field to `projects.js`):
  - ComplianceAI: UI Next.js · SSE streaming / API FastAPI · JWT auth / AGENT LangGraph · self-verify loop / QUEUE Redis pub/sub · Celery / DATA PostgreSQL · pgvector / INFRA Docker · AWS · GH Actions
  - NOC Agent: AGENT LangGraph · DSPy / EVENTS Kafka / JOBS GCP Cloud Tasks / DATA PostgreSQL / INFRA Docker · GCP
  - Prospra: UI Next.js · Clerk / API FastAPI · ChatGPT API / BILLING Stripe / DATA PostgreSQL / INFRA Docker · AWS EC2
  - Fraud Detector: UI React / API Express / MODEL Flask · Random Forest / EDGE Nginx / INFRA Docker · AWS EC2
- Also add `metric: [value, caption]` per project, and shorten descriptions to the prototype's wording. The full descriptions stay in the data as `longDescription` for screen readers / future detail views.
- Cards are focusable (`tabIndex=0`, `aria-expanded`). Enter/Space toggles. Tapping toggles on touch.

### 02 Stack — spiral gallery

- A full-width band about 640px tall with a soft orange radial glow. The 25 chips (7 languages, 15 frameworks/infra, 3 focus) sit on a helix: 45° per step, radius `min(320, viewportWidth × .36)`, 20px vertical step. The order is interleaved so the 3 focus chips are spread out.
- It rotates continuously at a slow base speed. Scrolling adds velocity, and drag sets it, then it eases back to base speed. Opacity and z-order follow the depth (`cos(angle)`, minimum opacity .28).
- Chip styles: languages are blue text and border, frameworks are ink, focus chips are solid orange with serif text. A small legend sits at the bottom-right.
- **Accessibility:** the helix is `aria-hidden`. A visually hidden grouped list of the same items sits beside it. With reduced motion, it renders as a static, wrapped chip grid grouped by category instead of the helix.

### 03 Experience — image accordion

- One panel per entry in `experience.js` (7). It's a horizontal flex row, 520px tall: the active panel is `flex:6`, the others `flex:1`. The first panel (Physna) is open by default.
- Collapsed panels show a year badge and a vertical company name. The active panel shows the period (orange mono), the role (serif), company · location, and the description over a dark bottom gradient.
- **Generated art per panel** (no image files): CSS gradient patterns keyed by `art: { kind, hue }` added to each experience entry. Kinds from the prototype: `wire` (Physna, hue 24), `grid` (TCS, 210), `rings` (Stevens M.S., 350), `radar` (Anote, 160), `strata` (Granite, 28), `dots` (Stevens CA, 265), `arcs` (Stevens B.S., 350). Inactive panels are desaturated (`saturate(.6) brightness(.8)`).
- It opens on hover (desktop), click/tap, and keyboard focus. Panels are buttons with `aria-expanded`.
- **Transitions are enabled only after the first interaction.** Otherwise a resize across the mobile breakpoint animates the flex values and the accordion visibly collapses. This is a known bug, already fixed in the prototype.
- **Under ~820px:** a vertical stack, 64px collapsed rows and a 380px open row, with horizontal labels.
- TCS has an empty description. Render no paragraph in that case, as the prototype does.
- Data needs splitting: the current `role` is `"Company · Title"`. Split it into `company` and `title` fields.

### 04 Contact — venom button

- A centered serif headline: "Let's build / something *real.*" (with "real." in orange).
- Keep the **existing EmailJS form** (name, email, message, honeypot, sending/ok/error states, env vars `VITE_SERVICE_ID`/`VITE_TEMPLATE_ID`/`VITE_PUBLIC_KEY`), restyled for the new look and placed under the headline. The **submit button is the large venom button** ("Send me a message →").
- Under the form are the links: GitHub (`https://github.com/ahing1`), LinkedIn (`https://www.linkedin.com/in/andrew-hing21/`), Email (`mailto:`, same address as today), Resume.pdf.

### Venom button (shared component)

- An SVG gooey filter (`feGaussianBlur` σ≈10 + `feColorMatrix` alpha `24 -10`) applied to a layer behind the label, holding an orange pill (`core`) and 3–4 round blobs.
- While the pointer is inside the parent section and within about 360px of the button, the blobs translate toward the pointer (each blob gets a larger fraction of the distance, clamped), with springy easing (`cubic-bezier(.3,1.7,.5,1)`). They return home when the pointer leaves. The label sits outside the filter so it stays crisp.
- Inert on touch and with reduced motion (it's just the pill). Must remain a real `<a>` / `<button>` with a visible focus ring.

---

## Visual system

- **Tokens** (replace the current ones in `src/index.css`): `--bg #0B0C0F`, `--bg2 #111318`, `--line #23262E`, `--ink #ECE8E0`, `--dim #8C8A84`, `--paper #EFEADF`, `--paper-ink #1B1915`, `--acc #FF5B1F`, `--bp #7CC4FF` (blueprint), `--bp-dim #2A4A66`. Expose them through the Tailwind `@theme` block as the current CSS does.
- **Type:** *Instrument Serif* (headlines, metrics, the editorial name), *Geist* (body), *JetBrains Mono* (labels, chips, blueprint side). Self-host them via `@fontsource` packages, as the site does today (no Google Fonts `<link>`). Replace `@fontsource-variable/inter-tight`.
- **Section header pattern:** a mono eyebrow `0N  LABEL ───────` (with an orange number), then a large serif `h2` with one orange italic word, then a dim one-line lede.
- **Nav:** a fixed, centered, blurred pill (`AH · Work · Stack · Experience · Contact`). Highlight the active section using the existing `useActiveSection` hook.
- Rounded corners are back (14px cards, pill buttons). The old "sharp corners only" rule is retired.

## Cross-cutting requirements

- **Reduced motion:** every effect has a static form (listed per section above). Check it with `matchMedia('(prefers-reduced-motion: reduce)')` in a shared hook.
- **Off-screen pause:** rAF loops (spiral, hero easing) run only while their section is intersecting (IntersectionObserver).
- **Touch:** detect with `(hover: none)`. The hero uses drag, cards and panels use tap, and parallax and venom are off.
- **Mobile hero:** the prototype's phone layout is cramped. The builder should design a phone version that keeps the before-after (drag) but hides callouts, labels and stamp, uses a smaller name, and puts the photo below the text. It must not overflow horizontally at 360px.
- **Hero height:** `100svh` with min 640 / max 900 on desktop (the prototype used a fixed 800px only because of a preview-tool constraint).
- **Accessibility:** decorative layers `aria-hidden`. The hero has one real `h1` ("Andrew Hing"). The editorial copy (pitch) is also present as real text for screen readers regardless of the divider position.
- **Performance:** animate only `transform`, `opacity`, `clip-path`. No layout reads inside rAF loops except cached rects (refreshed on resize).

## What gets removed

The terminal-era UI: `CommandPalette`, `usePalette`, `Toast`/`toast.js` (unless the contact form still needs it; then restyle it), `Typer`, `StatusBar`, `NavRail`, the left-gutter numbers in `Frame`, `useTheme` + the theme toggle + the `index.html` theme script, `ExperienceLog`/`LogEntry`, `About` (its content is folded into the hero, see below), and the old `ProjectCard`/`Stack` visuals. `commands.js` goes with the palette. Remove `@fontsource-variable/inter-tight` and `lucide-react` if they're no longer used.

**About section:** dropped as its own section. Its key facts (Stevens B.S./M.S., FDE at Physna, core stack) show up in the hero callouts/spec lines and the experience panels.

---

## Calls made (Andrew can override)

1. **Dark only.** The blueprint concept is dark, and the cream editorial half already gives contrast. Theme toggle removed.
2. **Hero variant toggle stays, visible to visitors,** defaulting to *engineer ↔ person*. Andrew didn't pick one; keeping both lets him decide after seeing it live.
3. **⌘K palette and the About section removed** (as in the prototype).
4. **Contact form kept** with venom submit, instead of the prototype's button-only contact.
5. **Fonts self-hosted** instead of Google Fonts.
6. **Resume link added** to the hero (the prototype forgot it).
7. **Experience copy stays verbatim.** The prototype shortened some descriptions and labels. Don't copy that over. Keep every current `description` exactly as it is. Add only short display labels (`company`: "Physna", "Tata Consultancy Services", "Stevens", "Anote AI", "Granite Telecommunications", "Stevens"; `title`: the part after "·" in today's `role`). Collapsed panels may abbreviate visually with CSS truncation, but the data keeps the full names.
8. **Hero facts come from today's site, not invented.** Spec-sheet lines: ROLE forward_deployed_engineer · ORG physna (3d geometric search) · FOCUS applied_ai · integrations · customer_deployments · BASE south_plainfield, nj (the current hero's location, not the job's Columbus, OH). Callouts: "M.S. & B.S. CS — STEVENS" and "LANGGRAPH / DSPY / FASTAPI". Stamp: "FDE @ Physna, since Nov 2026" (matches `experience.js`). Hardcode them in the hero, in one clearly marked constant so Andrew can edit them.
9. **Section ids stay as they are** (`#home`, `#projects`, `#skills`, `#experience`, `#contact`) so existing links keep working. Only `#about` goes away.

## Left to the builder

- Component and file structure, and hook names (keep data in `src/data/`, effects as small reusable components/hooks).
- Exact easing, durations, and breakpoints, within the prototype's feel.
- The phone layout of the hero (constraints above).
- Whether the spiral uses scroll velocity or scroll position, as long as it behaves like the prototype.
- Page `<title>`/meta stay as they are. Update `color-scheme` to `dark`.

## Verification

No test runner exists (unchanged). Check by hand with `npm run build` + `npm run lint`, then in a browser: desktop width, a 390px phone, keyboard-only navigation, `prefers-reduced-motion` on, and a real EmailJS send (or at least that the form posts with the env vars present).
