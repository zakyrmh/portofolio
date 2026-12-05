# DESIGN.md — Personal Portfolio

> Version 1.0 · MVP · Inspired by the supplied Dub.co design system

## 1. Overview

A creative minimalist developer portfolio combining Dub.co-inspired clean surfaces, precise Inter typography, subtle borders, and a restrained purple accent. Prioritize professional credibility, readable content, and project discovery rather than decorative complexity.

This document defines visual and interaction guidelines. `PRD.md` defines product scope; `AGENTS.md` defines engineering workflow. Do not introduce features solely because a visual reference contains them.

Design principles: content first, mobile first, accessible by default, minimal motion, consistent visual hierarchy, and minimal client-side JavaScript.

## 2. Colors

Use semantic CSS custom properties mapped to Tailwind theme utilities. Components should consume semantic tokens rather than hard-coded theme-specific colors.

### Primary palette

| Token | Light | Dark | Usage |
|---|---|---|---|
| `color-brand` | `#7B61FF` | `#A99AFF` | Decorative accent, highlights |
| `color-primary` | `#6246DB` | `#A99AFF` | Primary actions, links, focus |
| `color-on-primary` | `#FFFFFF` | `#17112D` | Text on primary actions |
| `color-bg` | `#FFFFFF` | `#111111` | Page background |
| `color-surface` | `#FFFFFF` | `#18181B` | Cards, navigation surfaces |
| `color-muted-bg` | `#F9FAFB` | `#202024` | Secondary surfaces, tags |
| `color-text` | `#111111` | `#F9FAFB` | Headings, primary text |
| `color-body` | `#374151` | `#D1D5DB` | Body text |
| `color-muted` | `#6B7280` | `#A1A1AA` | Metadata, secondary text |
| `color-border` | `#E5E7EB` | `#303036` | Decorative borders, dividers |
| `color-control-border` | `#6B7280` | `#71717A` | Control boundaries when needed |
| `color-accent-bg` | `#F3F0FF` | `#29213F` | Subtle accent surfaces |

The original purple `#7B61FF` is retained as the brand accent. A darker light-mode primary is introduced for readable small text and white CTA labels. Verify contrast for actual foreground/background combinations; decorative borders are not sufficient for controls that require a visible boundary.

### Semantic colors

| Token | Light | Dark | Usage |
|---|---|---|---|
| `color-success` | `#15803D` | `#86EFAC` | Confirmed positive status, if needed |
| `color-error` | `#B91C1C` | `#FCA5A5` | Error feedback, if needed |
| `color-warning` | `#92400E` | `#FCD34D` | Warning feedback, if needed |

Do not create status indicators or error components without an actual use case. Never communicate meaning through color alone.

## 3. Typography

Use Inter with `system-ui, sans-serif` fallback. Prefer a single locally hosted variable WOFF2 font with its license, if available. Do not block content rendering on font loading (`font-display: swap`).

| Role | Mobile | Desktop | Weight | Line height |
|---|---|---|---|---|
| Display / H1 | 36px | 48px | 800 | 1.1 |
| Section / H2 | 24px | 28px | 700 | 1.2 |
| Card / H3 | 18px | 20px | 600 | 1.3 |
| Lead | 18px | 20px | 400 | 1.6 |
| Body | 16px | 16px | 400 | 1.6 |
| Small / metadata | 14px | 14px | 400 | 1.5 |
| Tag | 12px | 12px | 500 | 1.5 |

Use rem equivalents and allow browser text resizing. Use one H1, H2 for section titles, and H3 for item headings. Keep long prose near 60–70 characters per line. Avoid all-caps paragraphs and artificial skill percentages. Allow Indonesian and English text to wrap naturally; do not use fixed text heights.

## 4. Spacing and layout

| Token | Value | Usage |
|---|---|---|
| `space-1` | 4px | Small inline gaps |
| `space-2` | 8px | Tags, icon/text gaps |
| `space-3` | 12px | Compact groups |
| `space-4` | 16px | Mobile card padding, grid gaps |
| `space-6` | 24px | Desktop card padding, grid gaps |
| `space-8` | 32px | Section heading to content |
| `space-12` | 48px | Compact section separation |
| `space-16` | 64px | Mobile section spacing |
| `space-24` | 96px | Desktop section spacing |

- Main container: max-width 1120px, centered; horizontal padding 16px mobile, 24px tablet, 32px desktop.
- Use standard Tailwind breakpoints; primarily `md` (768px) and `lg` (1024px). Avoid custom breakpoints unless necessary.
- Projects and achievements: one column on mobile, two columns where content fits from tablet onward. No masonry or complex bento engine.
- Keep section spacing consistent; use a single-column reading flow for biography and timeline entries.
- No horizontal overflow at 360, 768, or 1440px. Ensure usable layout at 320 CSS px and 200% text zoom.

## 5. Border radius and elevation

| Token | Value | Usage |
|---|---|---|
| `radius-sm` | 4px | Tags |
| `radius-md` | 8px | Buttons, controls |
| `radius-lg` | 12px | Cards, images |
| `radius-full` | 9999px | Avatar only, where appropriate |

| Level | Light value | Usage |
|---|---|---|
| None | `none` | Default flat surfaces |
| `shadow-sm` | `0 1px 2px rgba(0,0,0,0.05)` | Optional card elevation |
| `shadow-md` | `0 4px 12px rgba(0,0,0,0.08)` | Open navigation or theme menu, if needed |

In dark mode prioritize surface contrast and borders over shadows. Avoid heavy shadows, glassmorphism, and nested cards. No modal elevation token is needed for MVP.

## 6. Page composition

Both `/` (Indonesian) and `/en/` (English) share the same composition and section IDs. The following is a layout guide, not a pixel-perfect mockup.

```text
Header: identity | section navigation | language | theme
Main
  #hero          Introduction + primary/secondary CTA
  #about         Biography and professional focus
  #skills        Grouped skill tags
  #experience    Reverse-chronological experience
  #education     Education entries
  #projects      Project card grid
  #achievements  Achievement and certificate cards
  #contact       Email and social links
Footer: identity / copyright
```

| Section | Visual direction |
|---|---|
| Hero | Strong headline, short introduction, Projects primary CTA and Contact secondary CTA. Optional approved portrait; text-first on mobile. A small purple accent is sufficient. |
| About | Readable prose with restrained emphasis; no unnecessary card wrapper. |
| Skills | Grouped text tags with neutral surfaces; icons optional, no progress bars. |
| Experience | Simple chronological list with role, organization, period and contributions. A subtle timeline line is optional. |
| Education | Compact entries with institution, program and period; reuse timeline styling where useful. |
| Projects | Two-column grid on larger screens; optional image, title, problem/solution summary, contribution, technology tags, results and available links. |
| Achievements | Compact cards for achievements and certificates; title, issuer, date and optional verification link. |
| Contact | Clear invitation, visible email address and labeled social links; no form. |

## 7. Components

### Header and navigation
- Compact identity/wordmark, section anchor links, language switcher and theme control.
- On mobile use a simple accessible disclosure menu if links do not fit. Keep language/theme controls discoverable.
- A sticky header is optional; if used, set anchor scroll margins and ensure focused elements are not obscured.
- Include a keyboard-accessible skip-to-content link. No scroll-spy dependency is required.

### Buttons and links
- Primary: `color-primary` background, `color-on-primary` text, 8px radius.
- Secondary: neutral surface, readable text, visible control border where necessary.
- Text links: primary color, underline in prose; external links clearly labeled.
- Recommended control height 44px, padding 12px 16px, text 14–16px / weight 600.
- Navigation uses real anchors; actions use native buttons. Provide hover, focus-visible and active states. Do not add disabled states where no disabled behavior exists.

### Project card
- Neutral surface, 1px decorative border, 12px radius, 16–24px padding.
- Optional image with consistent 16:9 presentation; preserve important screenshot content using contain when cropping would lose information.
- Title, concise summary, contribution, technologies, optional results, and labeled demo/repository links.
- Omit unavailable images and links; no fake metrics or dead actions. Avoid nested interactive elements and full-card click targets when multiple links exist.

### Skill tag
- Muted background, readable secondary text, 4px radius, 4px 8px padding.
- Text-first; not interactive unless a real action exists. No decorative badge overload.

### Experience / education entry
- Role or program as heading; organization and period as supporting text.
- Use semantic lists, readable descriptions and natural wrapping. Dates should use the active locale.

### Achievement / certificate card
- Title, issuer, type and optional date; optional approved thumbnail.
- Preserve certificate aspect ratio; link to a verified public credential or approved document when available.
- No mandatory modal, carousel, certificate download, or separate detail page. Do not publish private certificate identifiers without approval.

### Language switcher
- Use ordinary links to the corresponding localized route, with clear ID / EN labels and accessible full language names.
- Indicate current language without relying on color; preserve the current section anchor when available.
- No flags as the sole language identifier.

### Theme switcher
- Three choices: Light, Dark, System. Use a labeled native select or an accessible simple control.
- Default System, persist explicit preference locally, respond to OS changes in System mode.
- Apply initial theme early; use CSS system preference as fallback without JavaScript. Both themes must support all content and states.

### Footer
- Minimal identity and copyright text. No extra navigation columns, newsletter, or redundant promotional blocks.

## 8. Motion and interaction

| Interaction | Duration | Behavior |
|---|---|---|
| Hover / focus color | 150ms | Subtle color or border change |
| Menu disclosure | 150–200ms | Optional short opacity transition |
| Theme change | 150ms maximum | Optional color transition after initialization |

Use CSS transitions and ease-out where useful. Never animate initial theme application. Respect `prefers-reduced-motion` by removing nonessential motion and smooth scrolling. Content must remain visible without JavaScript. No parallax, custom cursor, scroll hijacking, typing effect, mandatory entrance animation, or animation library.

## 9. Accessibility and responsive behavior

- Target WCAG 2.2 AA: 4.5:1 normal text contrast, 3:1 large text and necessary non-text control boundaries; verify actual rendered states in both themes.
- Provide visible focus indicators (e.g. 2px outline with 2px offset), logical keyboard order and accessible names.
- Aim for 44px touch targets; satisfy applicable WCAG 2.2 minimum target size requirements.
- Use semantic landmarks, meaningful alt text, and empty alt for decorative images.
- No hover-only information. Menus must be keyboard operable and expose expanded state where applicable.
- Test both languages for wrapping, navigation, zoom and mobile overflow.

## 10. Implementation guidelines

- Astro components + Tailwind CSS; use one shared stylesheet for semantic theme tokens and minimal global rules.
- Reuse section and card components only when they reduce real duplication. Do not build a separate design-system package or component catalog.
- Use CSS for layout, typography, responsive behavior and transitions. Use minimal browser scripts only for theme and navigation behavior as needed.
- Prefer optimized local images with explicit dimensions. Use SVG icons sparingly; avoid an icon dependency for a handful of icons.
- Avoid external font requests, decorative background videos and unnecessary hydration. Preserve PRD performance targets.

## 11. Do's and don'ts

### Do
- Use purple for primary actions and selective emphasis.
- Make project descriptions and professional evidence the visual priority.
- Use whitespace, readable typography and subtle borders to establish hierarchy.
- Keep light and dark modes equally polished.
- Keep visual components consistent across both languages.

### Don't
- Copy Dub.co branding, logos, SaaS dashboards, analytics charts, QR codes or link-management controls.
- Use excessive gradients, neon effects, shadows, glass surfaces or animations.
- Add fake skill ratings, testimonials, project statistics or certificate details.
- Hide essential content behind hover, animation, or JavaScript.
- Introduce new pages, dependencies or features merely to match a reference.

## 12. Design acceptance checklist

- [ ] All eight PRD sections follow the shared visual hierarchy in both locales.
- [ ] Light, Dark and System modes work and have readable contrast.
- [ ] Layout is usable at mobile, tablet and desktop sizes without overflow.
- [ ] Navigation, language and theme controls work with keyboard and touch.
- [ ] Reduced-motion preference is respected.
- [ ] Project and certificate cards handle missing optional content gracefully.
- [ ] No unapproved personal assets, fake content or unrelated SaaS components.
- [ ] Production build and PRD accessibility, SEO and performance checks are completed before release.

## 13. Reference and open decisions

Source: the user-supplied `DESIGN.md — Dub.co` excerpt. The light palette, Inter typography, spacing scale, radius and subtle elevation are adapted from that excerpt. Dark palette, accessible primary color, responsive layout, portfolio components and motion rules are proposed extensions, not claims about Dub.co's actual design system.

Final visual identity, portrait, project imagery and certificate assets require owner approval. This document provides implementation-ready visual direction, not an approved pixel-perfect design or an audited implementation. Confirm material changes to scope or visual direction before proceeding.
