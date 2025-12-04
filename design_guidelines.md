# Design Guidelines: Automation Showcase Gallery

## Design Approach

**Selected Approach:** Reference-Based + Design System Hybrid
- **Primary References:** Linear (clean, dark aesthetic), Aceternity UI (stunning animations), Shadcn UI (modern components)
- **Design Philosophy:** Bold, dark, futuristic - showcasing automation flows as premium, powerful solutions
- **Key Principle:** Every element should feel premium and production-ready, optimized for screen recording

## Typography

**Font Stack:**
- Primary: Inter (clean, modern sans-serif via Google Fonts)
- Monospace: JetBrains Mono (for technical details, node labels)

**Hierarchy:**
- Hero/Project Titles: text-5xl to text-6xl, font-bold
- Section Headers: text-3xl to text-4xl, font-semibold
- Node Labels: text-sm, font-medium (monospace)
- Body Text: text-base, font-normal
- Metadata/Stats: text-xs to text-sm, font-medium

## Layout System

**Spacing Primitives:** Tailwind units of 2, 4, 6, 8, 12, 16
- Consistent padding: p-6, p-8, p-12
- Card spacing: gap-6, gap-8
- Section margins: my-12, my-16

**Container Strategy:**
- Main wrapper: max-w-7xl mx-auto
- Content areas: px-6 md:px-8
- Full-bleed sections for dramatic effect

## Core Pages & Sections

### 1. Gallery/Projects Page

**Hero Section (30vh):**
- Minimal dark gradient background
- Centered typography: "Automatizaciones que Venden"
- Subtitle explaining the showcase purpose
- No hero image - focus on typography and gradients

**Projects Grid:**
- 2-column layout (lg:grid-cols-2)
- Large interactive cards with hover effects
- Each card shows: Project title, brief description, preview thumbnail of the flow, "Ver Demo" CTA
- Cards use dark glass morphism effect with subtle borders

### 2. Project Detail View (Real Estate Scraper Demo)

**Layout Structure:**
- Sticky sidebar navigation (left, 240px width) with sections: "Flujo", "Panel de Gestión", "Estadísticas"
- Main content area (fluid) with smooth scroll-spy navigation

**Flow Visualization Section:**
- Full-width canvas area (min-h-screen)
- Dark background with subtle grid pattern
- Nodes arranged in logical flow (left to right or top to bottom)
- Each node: 200px width, auto height, rounded-2xl, glass effect
- Node structure: Logo/icon top, service name, brief description, status indicator

**Node Types for Real Estate Demo:**
1. Trigger node: "Scheduler (Cada 1 hora)"
2. Scraper nodes: Apify → Idealista, Fotocasa, Yaencontre (parallel)
3. Filter node: "Anuncios < 1h + Particulares"
4. Action nodes: Email notification, AI Assistant launcher
5. Output node: Dashboard update

**Connection Animations:**
- SVG paths with animated dashed lines
- Particle effects flowing along connections
- Gradient strokes with pulse animations
- Color coding by data type (purple for data, blue for triggers, green for success)

**Management Panel Section:**
- Multi-tab interface using Shadcn-style tabs
- Tabs: "Configuración", "Estadísticas", "Capturas", "Asistente IA"
- Dark cards with statistics using grid layouts
- Charts/graphs with gradient fills
- Recent captures table with property details
- Configuration form with toggle switches and time pickers

### 3. Authentication Page

**Layout:**
- Centered card (max-w-md)
- Dark background with animated gradient mesh
- Simple form: Email, Password, "Iniciar Sesión" button
- Subtle branding at top
- No distractions - pure focus

## Component Library

**Cards:**
- Dark background (bg-gray-900/80)
- Subtle border (border-gray-800)
- Backdrop blur (backdrop-blur-xl)
- Rounded corners (rounded-2xl)
- Hover: Lift effect with glow

**Buttons:**
- Primary: Gradient background, white text, rounded-lg, px-6 py-3
- Secondary: Transparent with border, hover fills
- Icon buttons: rounded-full, p-2

**Nodes (Flow Visualization):**
- Container: rounded-2xl, glass effect, border
- Header: Logo + title, compact
- Body: Description text, muted
- Footer: Status badge (active/idle)
- Shadow and glow on hover

**Statistics Widgets:**
- Metric cards in grid (grid-cols-3)
- Large number (text-4xl, font-bold)
- Label below (text-sm, muted)
- Optional sparkline chart
- Icons with gradient backgrounds

**Tables:**
- Dark striped rows
- Compact spacing (py-2, px-4)
- Sticky headers
- Hover state with highlight

## Navigation

**Top Navigation Bar:**
- Fixed position, backdrop blur
- Logo left, user menu right
- Minimal height (h-16)
- Subtle bottom border

**Sidebar Navigation (Project Details):**
- Sticky position
- Smooth scroll navigation
- Active state highlighting
- Collapsible on mobile

## Animations & Interactions

**Node Flow Animations:**
- Continuous particle flow along connections (3-5s loop)
- Subtle node pulse when data flows through (opacity 0.8 to 1)
- Staggered entrance animations on page load (delay 100ms between nodes)

**Micro-interactions:**
- Card hover: transform scale(1.02), glow effect
- Button press: scale(0.98)
- Tab switching: smooth content fade
- Smooth scrolling between sections

**Critical:** Animations should enhance, not distract - suitable for screen recording

## Visual Style

**Dark Theme Palette:**
- Background layers: True black to dark gray gradients
- Glass morphism for elevated surfaces
- Subtle grid patterns for depth
- Accent gradients: Purple to blue for highlights

**Effects:**
- Backdrop blur on cards and modals
- Subtle box shadows with colored glows
- Gradient borders on active elements
- Noise texture overlays for depth

## Images

**Logo Placeholders:**
- Service logos in nodes: 48x48px, centered, with subtle background
- Use actual logos: Apify, Idealista, Fotocasa, Gmail, OpenAI (via CDN or placeholder comments)

**No hero images** - Design relies on typography, gradients, and the spectacular flow visualization as the visual centerpiece

## Responsive Behavior

- Desktop-first (optimized for screen recording at 1920x1080)
- Mobile: Stack cards to single column, collapsible sidebar
- Tablet: Maintain 2-column where possible
- Flow canvas: Horizontal scroll on mobile with touch gestures

---

**First Impression Priority:** The Real Estate Scraper demo must be absolutely stunning - this is what sells the service. Invest maximum design effort in making the flow visualization feel alive, professional, and impressive enough to stop Instagram scrollers.