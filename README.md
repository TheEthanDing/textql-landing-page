# TextQL Landing Page

A Next.js landing page for TextQL with a sophisticated design system featuring cream/forest color palette.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
src/
├── app/
│   ├── globals.css          # Theme & CSS variables
│   ├── page.tsx              # Home page
│   └── product/
│       ├── agents/           # Ana AI Analyst
│       ├── ontology/         # Semantic Layer
│       ├── enterprise/       # Security & Scale
│       ├── integrations/     # Data Connectors
│       └── sandcastles/      # Execution Infrastructure
├── components/
│   ├── ui/                   # Design system (Typography, Button, etc.)
│   ├── sections/             # Page sections (Hero, CTA, etc.)
│   ├── product/              # Product page components
│   ├── features/             # Feature visualizations
│   └── visualizer/           # Interactive demos
```

## Design System

### Theme Colors (defined in `globals.css`)

| Token | Usage |
|-------|-------|
| `cream-50` → `cream-400` | Light backgrounds |
| `forest-50` → `forest-950` | Dark greens, text |
| `accent-emerald` | Success, active states |
| `accent-gold` | Highlights, warnings |
| `accent-rust` | Alerts, errors |
| `accent-cyan` | Info, links |

### Using Theme Colors

```tsx
// Good - uses theme tokens
<div className="bg-cream-100 text-forest-900">
<div className="border-forest-200">
<span className="text-accent-emerald">

// Bad - hardcoded colors (will fail audit)
<div className="bg-[#f59e0b]">
<div className="text-amber-500">
<span style={{ color: 'rgb(255, 0, 0)' }}>
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run lint` | Run ESLint |
| `npm run audit:colors` | Check for hardcoded colors |
| `npm run audit:theme` | Full theme audit (colors, fonts, etc.) |

## Theme Audit

The theme audit ensures all visual properties use theme tokens, enabling full theme switching without hardcoded values.

```bash
npm run audit:theme
```

### What It Checks

| Category | What's Checked |
|----------|---------------|
| **Colors** | Hex colors, RGB/RGBA, non-theme Tailwind colors |
| **Fonts** | Hardcoded `fontFamily` (should use `var(--font-sans)`) |
| **Radius** | Hardcoded `borderRadius` px values |

### Current Status

| Metric | Count |
|--------|-------|
| Files scanned | 44 |
| Theme violations | 0 |

**Theme switching ready!**

### Excluded Files

- `logos.tsx` - Intentional brand colors for third-party logos
- `ConnectionOverlay.tsx` - SVG animation colors
- `globals.css` - Theme definition file

### Theme Tokens (defined in `globals.css`)

**Colors:**
- `cream-*`, `forest-*` - Base palette
- `accent-emerald`, `accent-gold`, `accent-rust`, `accent-cyan`
- `amber-*`, `emerald-*`, `blue-*`, etc. - Extended palette
- `dark-bg`, `dark-card`, `dark-border` - Dark mode
- `brand-slack`, `brand-slack-link` - Third-party brands

**Fonts:**
- `var(--font-sans)` - Primary font
- `var(--font-mono)` - Monospace font

**Shadows:**
- `.shadow-theme-sm/md/lg/xl` - Elevation shadows
- `.shadow-theme-glow`, `.shadow-theme-glow-green/gold` - Glow effects

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Styling**: Tailwind CSS 4
- **Animation**: Framer Motion
- **Icons**: Lucide React
- **TypeScript**: Strict mode

## Deployment

```bash
npm run build
npm run start
```

Or deploy to Vercel for automatic CI/CD.
