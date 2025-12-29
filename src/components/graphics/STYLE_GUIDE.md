# Product Graphics Style Guide

Canonical patterns for creating product screenshot/mockup graphics that look consistent across the site.

## Container Rules

```tsx
// NO outer border, just shadow
<div className="bg-white rounded-xl shadow-lg overflow-hidden">
  {/* content */}
</div>
```

**Do:**
- Use `shadow-lg` or `shadow-2xl` for depth
- Use `rounded-xl` for corners
- Use `overflow-hidden` to clip content

**Don't:**
- Add `border border-gray-200` on outer container
- Use sharp corners

---

## Connection Lines (SVG)

For drawing connections between nodes/entities:

```tsx
// SVG setup - use viewBox with preserveAspectRatio="none"
<svg
  className="absolute inset-0 w-full h-full pointer-events-none"
  viewBox="0 0 100 100"
  preserveAspectRatio="none"
>
  <style>
    {`
      @keyframes dashMove {
        from { stroke-dashoffset: 14; }
        to { stroke-dashoffset: 0; }
      }
      .animated-dash {
        animation: dashMove 1s linear infinite;
      }
    `}
  </style>

  {/* S-curve path */}
  <path
    d={`M ${from.x} ${from.y} C ${midX} ${from.y}, ${midX} ${to.y}, ${to.x} ${to.y}`}
    fill="none"
    className="stroke-gray-300 animated-dash"
    strokeWidth="1.5"
    strokeDasharray="4 10"
    strokeLinecap="round"
    vectorEffect="non-scaling-stroke"
  />
</svg>
```

**Key patterns:**
- `viewBox="0 0 100 100"` - coordinates are 0-100
- `preserveAspectRatio="none"` - stretch to fill container
- `vectorEffect="non-scaling-stroke"` - consistent stroke width
- `strokeDasharray="4 10"` - dashed lines (4px dash, 10px gap)
- `animated-dash` class for flowing animation
- `stroke-gray-300` - subtle gray color

**S-curve formula:**
```tsx
// Creates smooth curve: exits horizontal, enters horizontal
const midX = (from.x + to.x) / 2;
const pathD = `M ${from.x} ${from.y} C ${midX} ${from.y}, ${midX} ${to.y}, ${to.x} ${to.y}`;
```

---

## Labels on Lines

**Never use SVG text** - it gets stretched by `preserveAspectRatio="none"`.

Render labels as HTML elements:

```tsx
<div
  className="absolute pointer-events-none text-[8px] text-gray-400 font-medium bg-white/80 px-1 rounded"
  style={{
    left: `${x}%`,
    top: `${y}%`,
    transform: 'translate(-50%, -50%)',
    zIndex: 1,
  }}
>
  {label}
</div>
```

---

## Node/Entity Cards

```tsx
<button
  className={`absolute transform -translate-x-1/2 -translate-y-1/2
    flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border transition-all
    ${isSelected
      ? 'bg-white border-forest-500 shadow-lg ring-2 ring-forest-500/20'
      : 'bg-white border-gray-200 shadow-sm hover:border-gray-300 hover:shadow'
    }`}
  style={{ left: `${x}%`, top: `${y}%` }}
>
  <div className={`w-5 h-5 rounded flex items-center justify-center ${bgColor}`}>
    <Icon size={11} className="text-white" />
  </div>
  <span className="text-[11px] font-medium text-gray-800 whitespace-nowrap">
    {name}
  </span>
</button>
```

**Positioning:**
- Use `left/top` percentages with `transform: translate(-50%, -50%)` to center

**Type colors (for data models):**
- Dimension: `bg-emerald-600`
- Fact: `bg-rose-500`
- Bridge: `bg-sky-500`

---

## Typography Scale

| Element | Size | Weight | Color |
|---------|------|--------|-------|
| Header title | `text-sm` (14px) | `font-semibold` | `text-gray-900` |
| Node labels | `text-[11px]` | `font-medium` | `text-gray-800` |
| Metadata | `text-[10px]` | `font-normal` | `text-gray-500` |
| Connection labels | `text-[8px]` | `font-medium` | `text-gray-400` |
| Attribute tags | `text-[8px]` | `font-medium` | varies |

---

## Color Palette

| Use | Class |
|-----|-------|
| Connection lines | `stroke-gray-300` |
| Connection labels | `text-gray-400` |
| Borders (internal) | `border-gray-200` |
| Backgrounds | `bg-gray-50`, `bg-white` |
| Primary accent | `bg-emerald-600` |
| Loading indicator | `bg-emerald-500 animate-pulse` |

---

## Side Panels

```tsx
<div className="absolute right-0 top-0 bottom-0 w-[280px] bg-white border-l border-gray-200 flex flex-col overflow-hidden">
  {/* Header */}
  <div className="p-3 border-b border-gray-100">...</div>

  {/* Tabs */}
  <div className="flex border-b border-gray-100 px-3">...</div>

  {/* Search */}
  <div className="p-2 border-b border-gray-100">...</div>

  {/* Scrollable content */}
  <div className="flex-1 overflow-auto">...</div>
</div>
```

---

## Code Editor Style (Light Theme)

For YAML editors, code viewers:

```tsx
// Container - same as other graphics
<div className="bg-white rounded-xl shadow-lg overflow-hidden">

// Top bar - matches other graphics
<div className="px-3 py-2 bg-gray-50 border-b border-gray-200">
  <span className="font-semibold text-gray-900 text-sm">Semantic Layer</span>
</div>

// Code area with monospace font
<div className="flex-1 overflow-auto p-3 bg-white font-mono text-[11px]">

// Line numbers
<span className="w-8 text-right pr-3 text-gray-400 select-none text-[11px]">{num}</span>

// Syntax highlighting (light theme)
<span className="text-sky-600">{key}</span>  // YAML keys
<span className="text-gray-700">{value}</span>  // Values
```

**Code editor colors:**
| Use | Class |
|-----|-------|
| YAML/code keys | `text-sky-600` |
| Values | `text-gray-700` |
| Line numbers | `text-gray-400` |
| Metric badge | `text-amber-600` |
| Analysis badge | `text-emerald-600` |

---

## File Structure

```
src/components/product-graphics/
├── STYLE_GUIDE.md            # This file
├── index.ts                  # Exports
├── OntologyGraphVisual.tsx   # Data model graph (light theme)
├── SemanticLayerEditor.tsx   # YAML/IDE editor (dark theme)
└── shared/                   # Shared utilities (if needed)
```

---

## Checklist for New Graphics

- [ ] No outer border on container (shadow only)
- [ ] Connection lines use S-curve beziers
- [ ] Lines are animated with `dashMove` keyframes
- [ ] Labels rendered as HTML, not SVG text
- [ ] Font sizes follow typography scale
- [ ] Colors from the palette above
- [ ] Nodes positioned with percentage + translate(-50%, -50%)
- [ ] `vectorEffect="non-scaling-stroke"` on all SVG strokes
