# Design Guidelines: NotificationX for Developers

## Design Approach
**Reference-Based Approach**: Drawing inspiration from modern developer-first SaaS products
- **Primary References**: Stripe (clarity & trust), Vercel (minimalism & speed), Linear (polish & workflows)
- **Key Principles**: Developer-focused elegance, technical clarity, frictionless integration experience

## Typography System
- **Primary Font**: Inter (Google Fonts) - entire application
- **Hierarchy**:
  - Hero Headlines: font-bold text-5xl md:text-6xl lg:text-7xl
  - Section Headers: font-semibold text-3xl md:text-4xl
  - Subsections: font-semibold text-xl md:text-2xl
  - Body Text: font-normal text-base leading-relaxed
  - Code/Technical: font-mono text-sm
  - Captions: font-normal text-sm

## Layout System
**Spacing Primitives**: Tailwind units of 2, 4, 8, 12, 16, 24
- Consistent use of p-8, gap-4, space-y-12, mb-16 patterns
- Section padding: py-16 md:py-24 lg:py-32
- Container: max-w-7xl mx-auto px-4 md:px-8

## Component Library

### Marketing/Landing Pages (5-7 sections)
1. **Hero Section** (80vh)
   - Split layout: Left (60%) - Headline + subheadline + dual CTA buttons + trust indicator ("Trusted by 500+ teams")
   - Right (40%) - Animated notification preview showcasing live alerts in action
   - Background: Subtle gradient mesh or dot grid pattern

2. **Live Demo/Interactive Preview Section**
   - Full-width embedded iframe or interactive widget showing notifications in real-time
   - Side controls to toggle different notification types (Sales, Reviews, Sign-ups)
   - "Try it yourself" messaging

3. **Features Grid** (3-column on desktop, 1-column mobile)
   - 6-9 feature cards with icon + title + 2-line description
   - Cards: border, rounded-lg, p-6, hover:shadow-lg transition
   - Icons from Heroicons (outline style)

4. **Integration Showcase** 
   - 2-column layout: Left - "Connect Anywhere" headline + description, Right - Logo grid of supported platforms (Stripe, WooCommerce, Shopify, Firebase, etc.)
   - Tech stack badges showing Next.js, Node.js, React compatibility

5. **Code Example Section**
   - Side-by-side: Installation steps (left) + live code snippet (right) in monospace with syntax highlighting simulation
   - Copy button on code blocks
   - Tabbed interface showing different framework examples

6. **Pricing/Plans** (3-column cards)
   - Free tier, Pro tier, Enterprise tier
   - Highlighted "most popular" card with subtle border accent
   - Feature comparison list with checkmarks

7. **Footer** (4-column grid on desktop)
   - Product links, Resources, Company, Social + Newsletter signup
   - Newsletter: inline form (email input + submit button)

### Dashboard/App Interface

**Main Navigation**
- Sidebar (fixed, 240px): Logo + main nav items (Dashboard, Notifications, Integrations, Analytics, Settings)
- Top bar: Workspace selector + user menu + documentation link

**Dashboard View**
- Stats cards row (4 cards): Total Views, Click Rate, Active Notifications, Integrations
- Recent activity table below stats
- "Create New Notification" primary CTA button (top right)

**Notification Builder**
- Multi-step wizard: Type Selection → Content → Display Rules → Preview
- Left panel (configuration), Right panel (live preview)
- Form inputs with clear labels, helper text, validation states

**Analytics Page**
- Chart area (line/bar charts for metrics)
- Filterable table of notification performance
- Export button (CSV/PDF)

### Form Components
- Input fields: border, rounded-md, p-3, focus:ring-2 pattern
- Buttons: Primary (solid), Secondary (outline), Ghost (text-only)
- Toggle switches for boolean settings
- Select dropdowns with search capability

### Notification Preview Components
- Card-based notification mockups showing different alert types
- Position indicators (bottom-left, bottom-right, top-left, top-right)
- Real-time preview updates as configuration changes

## Animations
**Minimal & Purposeful**
- Hero notification preview: Gentle slide-in animation (translate-y + fade)
- Hover states: Simple scale(1.02) or shadow transitions
- Page transitions: Fade between views (200ms)
- No scroll-triggered animations

## Images
**Required Images**:
1. **Hero**: Dashboard screenshot or notification preview montage showing multiple alert types overlaid on a clean interface (replace with actual product screenshot)
2. **Integration logos**: SVG logos for Stripe, Shopify, WooCommerce, Firebase, Supabase, etc. (use official brand assets)
3. **Code snippets**: Screenshot-style representation of integration code (can be styled HTML)

**No stock photography** - focus on product screenshots, code examples, and technical illustrations

## Accessibility
- Consistent form label association (htmlFor/id pairing)
- ARIA labels on icon-only buttons
- Keyboard navigation support throughout
- Focus indicators on all interactive elements
- Semantic HTML structure (nav, main, section, article)