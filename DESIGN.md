---
name: Kolaborin Navy & Cobalt
colors:
  background: '#f5f7fa'
  surface: '#f5f7fa'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f1f4f8'
  surface-container: '#eceff4'
  surface-container-high: '#e4e8f0'
  on-surface: '#111827'
  on-surface-variant: '#4b5565'
  text-muted: '#6b7487'
  outline: 'rgba(17, 24, 39, 0.16)'
  outline-variant: 'rgba(17, 24, 39, 0.08)'
  navy: '#08254d'
  primary: '#0068bd'
  on-primary: '#ffffff'
  primary-soft: '#eef4fb'
  primary-fixed: '#d9e8f8'
  secondary: '#16a34a'
  on-secondary: '#ffffff'
  secondary-container: '#dcfce7'
  tertiary: '#b45309'
  error: '#dc2626'
  on-error: '#ffffff'
  error-container: '#fef2f2'
typography:
  display-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 52px
    fontWeight: '500'
    lineHeight: 1.06
    letterSpacing: -0.025em
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '500'
    lineHeight: 1.15
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '500'
    lineHeight: 1.2
    letterSpacing: -0.02em
  title-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '500'
    lineHeight: 24px
    letterSpacing: 0em
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 22px
    letterSpacing: 0em
  mono-meta:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 16px
    letterSpacing: 0em
rounded:
  sm: 6px
  DEFAULT: 8px
  md: 10px
  lg: 12px
  xl: 16px
spacing:
  scale: [4, 8, 12, 16, 20, 24, 32, 48, 64]
---

## Brand & Style

KOLABORIN is a campus collaboration network for university students and organizations (centered around ITB) to inspect study spot facilities in Campus Radar, form Open Party study groups, chat in communities, and manage campus events with QR check-in.

- **Character:** Grounded, collegial, purposeful.
- **Brand Assets:**
  - Horizontal logo: `/logo-horizontal.png` (`height: 44–48px` in headers/auth bars, `36px` in footers, `40px` in expanded sidebar; use `mix-blend-mode: multiply` on light surfaces).
  - Compact mark: `/logo.png` (`height: 28px` in collapsed sidebar or favicon).
- **Avoid:** Purple/indigo gradients, blurred ambient glow orbs, `animate-ping` / `animate-pulse` on static badges, uppercase tracked kickers, weight `700`–`900` display headings, and UI emojis.

## Colors

Built on an ink-tinted light neutral ramp with deep navy and cobalt reserved for primary actions and key focal points:

- **Background (`#f5f7fa`) & Card (`#ffffff`):** Quiet neutral paper surfaces without hue washes.
- **Raised Surface (`#eceff4`) & Hairlines (`rgba(17, 24, 39, 0.08)`):** Subtle elevation and crisp 1px borders.
- **Deep Navy (`#08254d`):** Primary CTA buttons (`.btn-primary`, `.st-cta-primary`, `.lc-submit-btn`, `.rc-submit-btn`) and high-contrast banners.
- **Cobalt Accent (`#0068bd`):** Links, active states, focus rings (`0 0 0 3px rgba(0, 104, 189, 0.14)`), and primary chart series.
- **Text Roles:** Primary `#111827`, Secondary `#4b5565`, Muted `#6b7487`.
- **Semantic:** Positive `#16a34a`, Warning `#b45309`, Error `#dc2626`.

## Typography & Copy

- **Interface Font:** `Plus Jakarta Sans` in weights `400`, `500`, and `600` (no `700`/`800`/`900`). Hierarchy comes from size and color, not heavy weight.
- **Monospace Partner:** `JetBrains Mono` for coordinates, counts, and metadata tags (`tabular-nums` on all numbers).
- **Copy Rules:** Sentence case everywhere (no `text-transform: uppercase` with wide tracking), no greeting headlines (`Selamat datang, ...`), no exclamation marks, and no emojis in labels or headings.

## Icons & Motion

- **Icons:** `Material Symbols Outlined` at `16px`–`18px` with `wght: 300`, `FILL: 0` in the muted/secondary text color.
- **Motion:** Single easing `cubic-bezier(0.22, 1, 0.36, 1)` at `120–180ms`. Transition only `color`, `background-color`, `border-color`, `opacity`, and `transform` (never `transition: all`, `hover:scale`, or infinite ping loops).
