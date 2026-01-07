# Personal Portfolio / Resume Website

## Overview

This is a personal portfolio website for Raheem Shanti, built as a full-stack application. The site displays professional experience, education, skills, and projects in a modern, animated single-page layout with smooth scrolling sections. The frontend is a React SPA with Framer Motion animations, while the backend is an Express server that serves resume data through REST APIs.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight client-side routing)
- **Styling**: Tailwind CSS with CSS variables for theming (light/dark mode support)
- **UI Components**: shadcn/ui component library (Radix UI primitives)
- **Animations**: Framer Motion for scroll-based section reveals and transitions
- **State Management**: TanStack React Query for server state/data fetching
- **Build Tool**: Vite with path aliases (`@/` for client/src, `@shared/` for shared code)

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **API Pattern**: RESTful endpoints defined in `shared/routes.ts` with Zod schemas for type validation
- **Storage**: In-memory storage (`MemStorage` class) with interface supporting future database migration
- **Data Seeding**: Automatic seeding of resume data on first server start

### Shared Code Structure
- `shared/schema.ts`: Drizzle ORM table definitions and Zod insert schemas for experiences, educations, skills, and projects
- `shared/routes.ts`: API route definitions with paths and response schemas

### Key Design Patterns
1. **Full-stack TypeScript**: Shared types between frontend and backend via the `shared/` directory
2. **Schema-first API**: Route definitions include method, path, and Zod response schemas for type safety
3. **Storage Abstraction**: `IStorage` interface allows swapping between in-memory and database storage
4. **Component-based UI**: Reusable shadcn/ui components in `client/src/components/ui/`

### Build System
- Development: `tsx` for running TypeScript directly
- Production: Custom build script using esbuild (server) and Vite (client)
- Output: Server bundles to `dist/index.cjs`, client builds to `dist/public/`

## External Dependencies

### Database
- **Drizzle ORM**: Configured for PostgreSQL with schema in `shared/schema.ts`
- **DATABASE_URL**: Required environment variable for database connection
- **Migrations**: Output to `./migrations` directory via `drizzle-kit push`

### Key NPM Packages
- **@tanstack/react-query**: Server state management and caching
- **framer-motion**: Animation library for scroll effects
- **lucide-react**: Icon library
- **zod**: Runtime type validation
- **drizzle-zod**: Bridge between Drizzle schemas and Zod validation

### Replit-specific Integrations
- `@replit/vite-plugin-runtime-error-modal`: Error overlay in development
- `@replit/vite-plugin-cartographer`: Dev tooling (development only)
- `@replit/vite-plugin-dev-banner`: Development banner (development only)