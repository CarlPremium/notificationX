# NotifyX - Social Proof Notifications Platform

## Overview

NotifyX is a developer-first SaaS platform for social proof notifications. It enables websites to display real-time notifications (purchases, sign-ups, reviews, live visitors) to boost conversions and build trust. The application features a marketing landing page and a dashboard for managing notifications, integrations, and analytics.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite with hot module replacement
- **Routing**: Wouter (lightweight alternative to React Router)
- **State Management**: TanStack Query (React Query) for server state
- **Styling**: Tailwind CSS with CSS variables for theming
- **Component Library**: shadcn/ui (Radix UI primitives with custom styling)
- **Animations**: Framer Motion for notification previews
- **Charts**: Recharts for analytics visualization

### Backend Architecture
- **Runtime**: Node.js with Express
- **Language**: TypeScript (ES modules)
- **API Style**: REST API with JSON responses
- **Validation**: Zod schemas shared between frontend and backend

### Data Storage
- **Database**: PostgreSQL
- **ORM**: Drizzle ORM with drizzle-zod for schema-to-validation integration
- **Schema Location**: `shared/schema.ts` (shared between client and server)
- **Migrations**: Drizzle Kit with `drizzle-kit push` for development

### Project Structure
```
├── client/src/          # React frontend
│   ├── components/      # UI components (landing, dashboard, ui)
│   ├── pages/           # Route pages
│   ├── hooks/           # Custom React hooks
│   └── lib/             # Utilities and query client
├── server/              # Express backend
│   ├── routes.ts        # API route definitions
│   ├── storage.ts       # Database access layer
│   └── db.ts            # Database connection
├── shared/              # Shared code (schemas, types)
└── migrations/          # Drizzle database migrations
```

### Design System
- **Typography**: Inter font family (primary), JetBrains Mono (code)
- **Theme**: Light/dark mode support with CSS variables
- **Design References**: Stripe (clarity), Vercel (minimalism), Linear (polish)
- **Component Style**: shadcn/ui "new-york" style variant

### Key Data Models
- **Users**: Basic authentication with username/password
- **Notifications**: Configurable notification templates with type, position, timing, and analytics (views/clicks)
- **Integrations**: Third-party service connections (Stripe, Shopify, Firebase, Supabase)
- **Analytics**: Summary stats and daily time-series data

## External Dependencies

### Database
- PostgreSQL (required via DATABASE_URL environment variable)
- Connection pooling via pg Pool

### Third-Party Integrations (Planned)
- Stripe for payment notifications
- Shopify for e-commerce events
- Firebase for real-time data
- Supabase for backend services

### Frontend Libraries
- Radix UI primitives for accessible components
- react-icons for brand icons (Stripe, Shopify, etc.)
- embla-carousel for carousels
- vaul for drawer components

### Development Tools
- Replit-specific Vite plugins for development experience
- esbuild for production server bundling
- TypeScript for type safety across the stack