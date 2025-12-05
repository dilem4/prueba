# AutoFlow Pro - Automation Visualization Platform

## Overview

AutoFlow Pro is a web application designed to showcase automation workflows through interactive visual demonstrations. The platform allows users to view automation projects with animated flow diagrams and management dashboards, optimized for creating compelling screen recordings and content for automation agencies.

The application features a gallery of 4 automation projects across different industries, each with:
- Interactive flow visualizations using React Flow
- Management panels showing statistics, captured contacts, and configuration
- Dark, premium design aesthetic inspired by Linear and modern design systems
- Authentication via Replit Auth
- User favorites and notes for personalization
- AI-powered Instagram marketing copy generator

## Demo Projects

1. **Scraper Inmobiliario Pro** (Real Estate) - Automated property scraping from Idealista, Fotocasa, Yaencontre with AI-powered lead capture
2. **Lead Generation con IA** (Marketing) - Multi-channel lead capture from LinkedIn, web forms, Typeform with AI qualification
3. **Asistente Multicanal** (Customer Service) - WhatsApp, Telegram, Instagram automated responses with ticketing system
4. **Sistema de Reservas** (Hospitality) - Restaurant booking automation with calendar integration and confirmations

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack:**
- React 18 with TypeScript
- Vite as build tool and dev server
- Wouter for client-side routing
- TanStack Query (React Query) for data fetching and state management
- shadcn/ui component library with Radix UI primitives
- Tailwind CSS for styling with custom design tokens

**Design System:**
- Dark-first theme with glassmorphism effects
- Custom CSS variables for colors, shadows, and spacing
- Typography using Inter (sans-serif) and JetBrains Mono (monospace)
- Gradient-based accents and animated backgrounds
- New York variant of shadcn/ui components

**Key Frontend Components:**
- `FlowCanvas`: Renders automation workflows using @xyflow/react with custom nodes and animated edges, supports on-demand execution animation with sequential progress indicator
- `ManagementPanel`: Tabbed interface (Dialog modal) displaying project statistics, captured contacts, and configuration
- `CustomNode`: Two variants:
  - Regular nodes: 40x40px icon-only squares with service logos (Gmail, WhatsApp, Instagram, LinkedIn, etc.) and color-coded borders by type
  - Agent nodes: Compact rectangular cards with title/description and connected circular sub-nodes (data sources) via dashed SVG lines
- `AnimatedEdge`: Custom edges with colored label badges (success=green, error=red, warning=orange, info=blue), subtle animations only during execution, and single smooth particle movement
- `ModulesSidebar`: Right-side panel showing categorized modules (Triggers, Integrations, Actions, Logic, AI, Data)
- `Login`: Direct login page for unauthenticated users
- `ExecutionProgress`: Floating panel at bottom center during flow execution showing step counter, progress bar, current node label, and professional completion state

**Service Logos Supported:**
Gmail, WhatsApp, Instagram, LinkedIn, Telegram, OpenAI, Zendesk, HubSpot, GoogleCalendar

**Routing Strategy:**
- Unauthenticated users see login page at `/`
- Authenticated users see gallery at `/` and project details at `/proyecto/:slug`
- Client-side routing with wouter (lightweight alternative to React Router)

### Backend Architecture

**Technology Stack:**
- Express.js server
- Node.js with TypeScript
- Session-based authentication using Replit Auth (OpenID Connect)
- PostgreSQL for data persistence
- Drizzle ORM for database interactions

**Authentication Flow:**
- Passport.js with OpenID strategy for Replit authentication
- Session storage in PostgreSQL using connect-pg-simple
- Session middleware with httpOnly, secure cookies (7-day TTL)
- Protected API routes require authentication via `isAuthenticated` middleware

**API Structure:**
- `/api/auth/user` - Returns current user profile
- `/api/login` - Initiates Replit OAuth flow
- `/api/logout` - Destroys session
- `/api/callback` - OAuth callback handler
- `/api/favorites` - GET/POST/DELETE user favorites
- `/api/notes` - GET/POST/DELETE user notes per project
- `/api/generate-instagram` - POST generates AI marketing copy for Instagram

**Data Layer:**
- `storage.ts`: Abstraction layer for database operations (IStorage interface)
- `DatabaseStorage`: Implementation using Drizzle ORM
- User operations: getUser, upsertUser
- Favorites operations: getFavorites, isFavorite, addFavorite, removeFavorite
- Notes operations: getNotes, getNote, upsertNote, deleteNote

### Data Storage Solutions

**Database: PostgreSQL**
- Primary database for session storage and user data
- Connection via environment variable `DATABASE_URL`
- Drizzle ORM for type-safe queries

**Schema Design:**
- `sessions` table: Session persistence with expiration (sid, sess, expire)
- `users` table: User profiles (id, email, firstName, lastName, profileImageUrl, timestamps)
- `favorites` table: User-project favorites (userId, projectSlug)
- `notes` table: User notes per project (userId, projectSlug, content, timestamps)
- Indexes on session expiration for efficient cleanup

**Data Models:**
- Node types: trigger, scraper, filter, action, output, ai, notification, database
- Flow nodes with position, type, label, description, icon, status
- Project schema with nodes, edges, stats, contacts, and configuration
- Contact schema with status tracking (new, contacted, interested, converted)

**Project Data:**
- Currently stored in static TypeScript files (`client/src/data/projects.ts`)
- 4 demo projects with complete node definitions and mock data
- Future consideration: Move to database for dynamic content management

### Authentication and Authorization

**Replit Auth Integration:**
- OpenID Connect discovery from `ISSUER_URL` (defaults to replit.com/oidc)
- Client ID from `REPL_ID` environment variable
- Token refresh with memoized OIDC configuration (1-hour cache)
- User session includes access_token, refresh_token, and claims

**Session Management:**
- Express session middleware with PostgreSQL store
- 7-day session timeout
- Automatic session refresh on token expiration
- Secure cookie configuration (httpOnly, secure)

**Protected Routes:**
- Middleware checks for authenticated session
- Redirects to login if unauthenticated
- Returns 401 for API requests without auth

### External Dependencies

**Third-Party UI Libraries:**
- shadcn/ui: Component library built on Radix UI primitives
- Radix UI: Headless UI components (dialogs, dropdowns, tooltips, etc.)
- Lucide React: Icon library
- @xyflow/react: Flow diagram visualization library
- class-variance-authority: Type-safe variant styling
- tailwind-merge: Intelligent Tailwind class merging

**Development Tools:**
- Vite plugins: Runtime error overlay, Replit cartographer, dev banner
- tsx: TypeScript execution for dev server and build scripts
- esbuild: Fast bundling for production server code
- Drizzle Kit: Database schema management and migrations

**External Services:**
- Replit Auth: OAuth/OIDC authentication provider
- PostgreSQL: Managed database (provisioned via Replit)
- Google Fonts: Inter and JetBrains Mono web fonts
- OpenAI (via Replit AI Integrations): GPT-4o-mini for Instagram copy generation

**Build Process:**
- Client: Vite builds React app to `dist/public`
- Server: esbuild bundles Express app to `dist/index.cjs`
- Allowlist of bundled dependencies for optimized cold starts
- Source maps for debugging

**Environment Variables:**
- `DATABASE_URL`: PostgreSQL connection string (required)
- `SESSION_SECRET`: Session encryption key (required)
- `ISSUER_URL`: OIDC provider URL (optional, defaults to Replit)
- `REPL_ID`: Replit application identifier (required for auth)
- `NODE_ENV`: Development/production mode