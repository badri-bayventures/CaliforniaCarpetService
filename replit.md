# California Janitorial Services Website

## Overview

This is a professional website for California Janitorial Services LLC (DBA California Carpet Cleaning), a family-owned cleaning company serving Tracy, CA and the Central Valley. The site showcases commercial janitorial services (primary focus ~70%) and residential carpet/specialty cleaning services (secondary focus ~30%). The design prioritizes a trustworthy, locally-owned business feel rather than a corporate or templated appearance.

**Primary Domain:** https://www.californiacarpetservice.com  
**Business Email:** info@californiacarpetservices.com  
**Phone:** (925) 383-4060  
**Address:** 1921 W. Kavanagh Ave, Tracy, CA 95376  
**Owner:** Andres Chavez

## Recent Changes (January 2026)
- Added company logo to navigation header
- Updated all service pages with actual images instead of placeholders
- Created Gallery page with lightbox functionality and category filtering
- Updated Home page hero with background image and dark overlay
- Updated business info with correct Tracy, CA address and phone
- Updated areas served to Central Valley and Bay Area cities
- Generated images for pet-odor and strip-wax services
- Added Gallery link to desktop and mobile navigation
- Fixed dropdown z-index (z-[10000]) so menus appear above fixed header
- Standardized all CTA buttons to "Get a Quote" (replaced "Request a Quote")
- Added ScrollToTop component for automatic scroll on route change
- Restructured Gallery with service-first featured cards and keyboard navigation (arrows, Escape)
- Added van animation below hero section (one-time slide-in effect)
- Added Facebook and Instagram icons to header (desktop) and footer
- Renamed "Monthly Extras" to "Extra Services (Additional Charge)" on Janitorial page
- Updated social links: Facebook (janitorialarea), Instagram (californiacarpetservice)
- Removed "Suede" from Upholstery specialty materials (now: Velvet, Chenille, Blended Fabrics)
- Improved Gallery lightbox with dark background and better navigation buttons
- Van animation absolutely positioned overlapping services section (using moving-van.png with transparent background), 2.8s CSS-only left-to-right animation ending at 75vw, desktop-only, size max-h-40/48
- Hero image shows full top (bg-top positioning, no cropping)
- Hero overlay strengthened (from-black/90 + bg-black/40) to better hide background image text

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework:** React 18 with TypeScript
- **Routing:** Wouter (lightweight React router)
- **State Management:** TanStack React Query for server state
- **Styling:** Tailwind CSS with custom CSS variables for theming
- **UI Components:** shadcn/ui component library (New York style variant)
- **Build Tool:** Vite with React plugin

The frontend follows a page-based architecture with reusable components:
- **Pages:** `client/src/pages/` (Home, About, Gallery, Testimonials, Contact)
- **Service Pages:** `client/src/pages/services/` (6 service pages)
- **Components:** `client/src/components/` (Navigation, Footer, MobileCallButton, etc.)
- **Images:** `client/public/images/` organized by service category (janitorial, carpet, tile-grout, upholstery, pet-odor, strip-wax, about, hero)

### Backend Architecture
- **Runtime:** Node.js with Express 5
- **Language:** TypeScript compiled with tsx
- **API Design:** RESTful endpoints under `/api/` prefix
- **Build Process:** esbuild for server bundling, Vite for client

The server handles quote request submissions and serves the static frontend in production. Development uses Vite's middleware mode for hot module replacement.

### Data Storage
- **ORM:** Drizzle ORM configured for PostgreSQL
- **Schema Location:** `shared/schema.ts` (shared between client and server)
- **Current Storage:** In-memory storage (`MemStorage` class) for quote requests
- **Database Ready:** Drizzle config expects `DATABASE_URL` environment variable for PostgreSQL connection

### Shared Code
The `shared/` directory contains code used by both frontend and backend:
- Form validation schemas using Zod
- Service definitions and business information
- TypeScript types for data structures

### Color Palette
- **Primary:** Blue (professional trust)
- **Secondary:** Green (eco-friendly messaging)
- **Accent:** Yellow (call-to-action highlights)

Colors are defined as CSS custom properties in `client/src/index.css` supporting light/dark modes.

## External Dependencies

### Core Libraries
- **React Query:** Server state management and API caching
- **Zod:** Schema validation (shared between client and server)
- **Drizzle ORM:** Database toolkit (PostgreSQL dialect configured)
- **React Hook Form:** Form handling with Zod resolver

### UI Framework
- **Radix UI:** Accessible primitive components (dialog, dropdown, tabs, etc.)
- **Tailwind CSS:** Utility-first styling
- **Lucide React:** Icon library
- **class-variance-authority:** Component variant management

### Database
- **PostgreSQL:** Target database (requires `DATABASE_URL` environment variable)
- **connect-pg-simple:** Session storage for PostgreSQL

### Build & Development
- **Vite:** Frontend build tool with HMR
- **esbuild:** Server bundling
- **tsx:** TypeScript execution for development

### Replit-Specific
- **@replit/vite-plugin-runtime-error-modal:** Error overlay in development
- **@replit/vite-plugin-cartographer:** Development tooling
- **@replit/vite-plugin-dev-banner:** Development banner