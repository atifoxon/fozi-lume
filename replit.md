# Master Esthetician Personal Brand Website

## Overview

This is a personal brand website for a master esthetician, cosmetologist, and nail artist. The application showcases professional beauty services, portfolio work, client testimonials, and provides a contact form for booking inquiries. Built as a full-stack web application with a modern React frontend and Express backend, it emphasizes a luxurious yet approachable aesthetic inspired by premium beauty and wellness brands.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build Tools**
- React 18+ with TypeScript for type-safe component development
- Vite as the build tool and development server with HMR (Hot Module Replacement)
- Wouter for lightweight client-side routing (alternative to React Router)

**UI Component Strategy**
- shadcn/ui component library (Radix UI primitives with custom styling)
- "New York" style variant configured via components.json
- Component library includes 40+ pre-built accessible components (buttons, cards, dialogs, forms, etc.)

**Styling Approach**
- Tailwind CSS for utility-first styling
- Custom design tokens defined in CSS variables (HSL color system)
- Two font families from Google Fonts:
  - Playfair Display (serif) for elegant headings
  - Outfit (sans-serif) for clean body text
- Design system emphasizes:
  - Neutral color palette with rose/pink primary accent (340° hue)
  - Consistent spacing scale (2, 4, 6, 8, 12, 16, 20, 24 in Tailwind units)
  - Mobile-first responsive design

**State Management**
- TanStack Query (React Query) for server state management and API caching
- Local component state with React hooks
- Form state managed via React Hook Form with Zod validation

**Page Structure**
- Single-page application with smooth scroll navigation
- Sections: Hero, Services, Portfolio, About, Testimonials, Contact, Footer
- Reusable component architecture with props for customization

### Backend Architecture

**Server Framework**
- Express.js with TypeScript
- HTTP server (no WebSocket implementation currently)
- Middleware: JSON body parsing, URL encoding, request logging

**API Design**
- RESTful endpoints under `/api` prefix
- Current endpoints:
  - `POST /api/contact` - Submit contact inquiry
  - `GET /api/contact` - Retrieve all contact inquiries
- Validation using Zod schemas with user-friendly error messages via zod-validation-error

**Build Strategy**
- Dual build process (client + server)
- Client: Vite builds to `dist/public`
- Server: esbuild bundles to single `dist/index.cjs` file
- Static file serving in production with SPA fallback
- Dev mode: Vite middleware integration for HMR

### Data Storage Solutions

**Current Implementation**
- In-memory storage using Map data structures (MemStorage class)
- Two collections:
  - Users (id, username, password)
  - Contact inquiries (id, name, email, phone, service, message, createdAt)

**Database Schema (Configured but Not Active)**
- Drizzle ORM configured with PostgreSQL dialect
- Schema defines two tables matching in-memory structure
- Migration output directory: `./migrations`
- Schema location: `./shared/schema.ts`
- Database URL expected via `DATABASE_URL` environment variable
- Note: Schema is defined and ready, but application currently uses MemStorage instead of actual database connection

**Storage Interface**
- IStorage interface abstracts storage layer
- Enables easy swap from MemStorage to database-backed implementation
- Methods: getUser, getUserByUsername, createUser, createContactInquiry, getContactInquiries

### Authentication and Authorization

**Current State**
- User schema exists (username/password fields)
- No active authentication implementation
- No password hashing configured
- No session management active

**Configured Libraries (Not Implemented)**
- Passport.js and passport-local dependencies installed
- express-session and session stores (connect-pg-simple, memorystore) available
- JWT library (jsonwebtoken) included

### External Dependencies

**UI Component Libraries**
- @radix-ui/* - 20+ primitive component packages for accessibility
- class-variance-authority - Type-safe component variant management
- tailwind-merge & clsx - Utility class name merging
- cmdk - Command palette component
- embla-carousel-react - Carousel/slider functionality
- lucide-react - Icon library

**Form & Validation**
- react-hook-form - Form state management
- @hookform/resolvers - Form validation resolvers
- zod - Runtime type validation
- drizzle-zod - Zod schema generation from Drizzle schemas

**Data Fetching**
- @tanstack/react-query - Server state management and caching

**Backend Services**
- drizzle-orm - TypeScript ORM for PostgreSQL
- date-fns - Date manipulation utilities

**Development Tools**
- @replit/vite-plugin-* - Replit-specific development enhancements
- tsx - TypeScript execution for Node.js
- drizzle-kit - Database migration tools

**Build Tools**
- esbuild - Fast JavaScript bundler for server code
- vite - Frontend build tool and dev server
- @vitejs/plugin-react - React support for Vite

**Asset Management**
- Generated placeholder images stored in `attached_assets/generated_images/`
- Images for: hero headshot, studio interior, nail art, facial treatments, hair styling
- Assets aliased via Vite config as `@assets`