# DentalVision - Advanced Dental Imaging Platform

## Overview

DentalVision is a comprehensive dental imaging platform that connects dentists and patients through advanced 3D visualization, AI-powered diagnostics, and seamless communication. The platform enables dentists to upload dental images, generate reports, and share findings with patients, who can view their dental data through interactive 3D tooth models and receive AI-assisted explanations of their diagnoses.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System:**
- React 18+ with TypeScript for type-safe component development
- Vite as the build tool and development server with hot module replacement
- Wouter for lightweight client-side routing
- TanStack Query (React Query) for server state management with automatic caching and invalidation

**UI Component System:**
- Shadcn/ui component library built on Radix UI primitives (New York style variant)
- Tailwind CSS for utility-first styling with custom design tokens
- Healthcare-focused design system with trust-conveying color palette (primary blue HSL: 205 85% 45%)
- Dark mode as default theme with optional light mode support
- Custom Inter font family for primary text, JetBrains Mono for technical data

**3D Visualization:**
- React Three Fiber (@react-three/fiber) for WebGL-based 3D rendering  
- Drei (@react-three/drei) for Three.js helpers (useGLTF, OrbitControls, Environment)
- University of Dundee anatomically-accurate mandibular first molar GLTF model
- X-ray mode with MeshPhysicalMaterial transmission (enamel IOR 1.62, dentin 1.54)
- Translucent blue X-ray materials with proper light attenuation
- Auto-rotation in X-ray mode, orbit controls in normal mode
- Cavity visualization using dark sphere indicators
- Material memoization to prevent GC churn and memory leaks

**State Management:**
- React Query for all API data fetching and caching
- Query invalidation strategy for real-time data updates
- Custom hooks pattern for authentication and user state (useAuth)

### Backend Architecture

**Server Framework:**
- Express.js with TypeScript running on Node.js
- Session-based authentication with encrypted cookies
- RESTful API design pattern with `/api/*` endpoint prefix
- Middleware chain for request logging and error handling

**Authentication System:**
- Replit Auth integration using OpenID Connect (OIDC)
- Passport.js strategy for authentication flow
- Role-based access control (dentist/patient roles)
- Session persistence with PostgreSQL-backed session store (connect-pg-simple)

**API Architecture:**
- Route handlers organized by resource type (dentistries, dentists, patients, reports, images)
- Multer middleware for multipart file upload handling
- Sharp for image processing and optimization
- Authentication middleware (`isAuthenticated`) protecting all routes
- Structured error handling with appropriate HTTP status codes

**Data Layer:**
- Storage abstraction layer (IStorage interface) separating business logic from database operations
- Repository pattern implementation for each entity type
- Drizzle ORM for type-safe database queries
- Eager loading patterns for related entities (joins)

### Database Design

**ORM & Schema:**
- Drizzle ORM with PostgreSQL dialect
- Neon serverless PostgreSQL database via WebSocket connection
- Schema-first approach with Zod validation integration
- Automatic UUID generation for primary keys

**Core Tables:**
- `users` - Authentication and profile data (synced with Replit Auth)
- `dentistries` - Dental practice/clinic information
- `dentists` - Dentist profiles linked to users and dentistries
- `patients` - Patient profiles linked to users, dentistries, and assigned dentists
- `reports` - Diagnostic reports with findings and treatment plans
- `images` - Medical imaging storage (X-rays, photos) with metadata
- `sessions` - Server-side session storage with expiration

**Relationships:**
- Many-to-one: Dentists/Patients → Dentistry
- Many-to-one: Patients → Dentist (assignment)
- One-to-many: Patients → Reports
- One-to-many: Patients → Images
- One-to-one: Users → Dentists/Patients (role-based)

### Authentication & Authorization Flow

**User Journey:**
1. Initial authentication via Replit OIDC
2. Role selection (dentist or patient) on first login
3. Profile completion based on selected role
4. Role-specific dashboard access with feature permissions

**Session Management:**
- 7-day session TTL with automatic renewal
- Secure HTTP-only cookies with HTTPS enforcement
- Session data stored in PostgreSQL for persistence across server restarts

## External Dependencies

### Third-Party Services

**Authentication:**
- Replit Auth (OpenID Connect provider)
- Environment variables: `REPL_ID`, `ISSUER_URL`, `SESSION_SECRET`

**Database:**
- Neon Serverless PostgreSQL
- WebSocket-based connection pooling
- Environment variable: `DATABASE_URL`

**AI Services:**
- OpenAI API for chat interface and diagnostic assistance
- Environment variable: `OPENAI_API_KEY`

### Development Tools

**Replit Platform Integration:**
- `@replit/vite-plugin-runtime-error-modal` - Development error overlay
- `@replit/vite-plugin-cartographer` - Code navigation (dev only)
- `@replit/vite-plugin-dev-banner` - Development environment indicator (dev only)

**Build & Development:**
- TypeScript compiler with strict mode enabled
- ESBuild for server-side bundling in production
- Path aliases: `@/*` (client), `@shared/*` (shared types), `@assets/*` (static assets)

### UI Component Libraries

**Radix UI Primitives:**
- Comprehensive set of accessible, unstyled components
- Dialog, Dropdown, Popover, Select, and 20+ other primitives
- ARIA-compliant keyboard navigation and screen reader support

**Form Handling:**
- React Hook Form with Zod resolver for schema validation
- Form components from Shadcn/ui with built-in error states

**Image Processing:**
- Sharp for server-side image optimization
- Multer for handling multipart/form-data uploads
- Memory storage for temporary file buffering