# Design Brief: Ninja Bug Tracker

## Purpose & Tone
Precision bug tracking tool with martial arts aesthetic. Dark green forest-inspired UI with electric lime accents. Sharp, focused, lethal simplicity — every pixel serves function.

## Color Palette

| Name | OKLCH | Usage |
|------|-------|-------|
| Deep Jungle | 0.12 0 0 | Background, primary surface |
| Forest Edge | 0.16 0 0 | Cards, elevated surfaces |
| Midnight | 0.14 0 0 | Sidebar, dark overlays |
| Muted Green | 0.22 0.08 160 | Borders, dividers, muted text |
| Primary Blue | 0.35 0.28 160 | Interactive, links, secondary buttons |
| Accent Lime | 0.75 0.24 96 | Ninja stars, alerts, CTAs (pops against dark) |
| Foreground | 0.92 0 0 | Default text, high contrast |
| Destructive Red | 0.58 0.26 30 | Errors, delete actions |

## Typography

| Family | Role | Weight | Usage |
|--------|------|--------|-------|
| Space Grotesk | Display | 400–700 | Headers, module titles, sharp hierarchy |
| Figtree | Body | 400–600 | Content, labels, readable body text |
| JetBrains Mono | Mono | 400–700 | Bug IDs, code snippets, data display |

## Shape Language
- Border radius: 6px (lg), 4px (md), 2px (sm) — sharp but not harsh
- Buttons: pop scale 1.0→1.08 on hover (400ms cubic-bezier(0.34, 1.56, 0.64, 1))
- Star filter panel: CSS clip-path polygon for shuriken shape
- Tooltips: 2px sharp borders, dark background, bright yellow text (high contrast)
- Sidebar: white-only icons, no text labels

## Structural Zones

| Zone | Background | Border | Elevation | Notes |
|------|------------|--------|-----------|-------|
| Header/Nav | card (0.16 0 0) | border (0.28 0.12 160) | shadow-sm | Module tabs: Projects, Bugs, Activity, Dashboard |
| Sidebar | midnight (0.14 0 0) | subtle border | depth | Icon-only, white glyphs, hover lime glow |
| Main Content | background (0.12 0 0) | none | flat | Dark canvas for table/form content |
| Tables | background | border/divider | flat | Green grid lines, data in Figtree/JetBrains |
| Filter Panel | popover (0.2 0 0) | accent lime | shadow-lg | Absolutely positioned star shape above table, no layout shift |
| Tooltips | black overlay | yellow-500/50 | fixed | Ninja scroll style, sharp borders, bright text |
| Buttons | primary/accent | none | shadow-xs | Scale pop on hover, all interactive |
| Footer/Status | muted-bg (0.22 0.08 160) | border-t | subtle | Activity timeline, status counts |

## Component Patterns
- **Buttons**: All use `animate-ninja-pop` on hover. Primary = lime accent, secondary = blue primary. No rounded corners on toggle groups.
- **Tables**: Striped rows (alternating muted/background), lime accent for active row, white text. Column headers bold Space Grotesk.
- **Dropdowns**: Status/Priority/Severity fields use navy blue background with lime text, sharp borders.
- **Search & Filter**: Filter icon triggers star-shaped overlay panel (positioned absolute, no table layout shift). Search uses monospace for bug IDs.
- **Sidebar Icons**: White only, 24px. Hover: lime glow + pop. No text labels.
- **Tooltips**: Dark background (#000), yellow-300 text, 2px yellow border, 4px padding, fixed positioning, appear on hover.

## Motion & Animation
- **Buttons/Interactive**: `animate-ninja-pop` (0.4s, cubic-bezier(0.34, 1.56, 0.64, 1)) — snappy bounce pop
- **Background Splashes**: Green dot splashes animate with `dot-pulse` (4s ease-in-out infinite) — opacity 0.3→0.8, scale 1→1.2
- **Transitions**: Global `transition-smooth` (0.3s cubic-bezier(0.4, 0, 0.2, 1)) for smooth state changes
- **Hover Effects**: Sidebar icons, buttons, rows all use smooth pop/scale, no sudden jumps

## Constraints & Signature Detail
- **No rounded corners on primary interactive elements** — keep sharp ninja aesthetic
- **Animated GIF-style dark green background** with floating lime dot splashes — sets visual tone immediately
- **Star-shaped filter panel** — visually distinctive, uses CSS clip-path, absolutely positioned to avoid layout shift
- **Ninja scroll tooltips** — high contrast, dark background + bright yellow text + sharp borders — visible and thematic
- **White sidebar icons only** — high contrast against midnight background, lime glow on hover
- **All buttons scale pop on hover** — consistent feel across entire app
- **OKLCH palette strictly enforced** — no hex colors, no RGB, no opacity fallbacks

## Differentiation
Ninja bug tracker stands apart through:
1. **Dark forest green base** — not another blue SaaS clone
2. **Electric lime accent** — ninja stars pop with energy and urgency
3. **Animated background with splashes** — living, dynamic interface (not static)
4. **Star-shaped filter UI** — thematic and functional, impossible to mistake for any other tool
5. **Sharp typography + sharp shapes** — geometric, intentional, premium

## Accessibility
- Foreground text on dark background: 0.92 vs 0.12 = 0.80 lightness delta (AA+ compliant)
- Accent lime on dark: 0.75 vs 0.12 + chroma 0.24 = high contrast, readable
- Buttons sized 44px+ for touch targets
- Tooltips appear on hover + keyboard focus
- All icons have aria-labels
- Color not sole information carrier — use text + icons + position
