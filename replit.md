# CareSight - Healthcare Price Transparency Platform

## Overview

CareSight is a healthcare price transparency web application designed to help patients compare verified medical costs across hospitals and diagnostic centers before treatment. The platform targets urban Indian patients, families, and working professionals, providing a trustworthy, clinical, and premium experience for a business plan competition demo.

The application is a landing page showcasing the product concept with sections for hero messaging, trust indicators, price comparison demos, how-it-works flow, contact form, and footer. The tagline is "Know the cost before the care."

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight client-side routing)
- **Styling**: Tailwind CSS with custom medical teal color palette
- **UI Components**: shadcn/ui component library (New York style) with Radix UI primitives
- **Animations**: Framer Motion for page transitions and scroll animations
- **Icons**: Lucide React
- **State Management**: TanStack React Query for server state
- **Forms**: React Hook Form with Zod validation

### Backend Architecture
- **Runtime**: Node.js with Express 5
- **Language**: TypeScript (ESM modules)
- **API Pattern**: REST endpoints defined in shared routes file
- **Build**: Custom esbuild script for production bundling, Vite for development

### Data Layer
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema Location**: `shared/schema.ts` (shared between client and server)
- **Validation**: Drizzle-Zod for schema-based validation
- **Migrations**: Drizzle Kit (`db:push` command)

### Project Structure
```
├── client/           # React frontend
│   ├── src/
│   │   ├── components/   # UI components and page sections
│   │   ├── hooks/        # Custom React hooks
│   │   ├── lib/          # Utilities and query client
│   │   └── pages/        # Route pages
├── server/           # Express backend
│   ├── db.ts         # Database connection
│   ├── routes.ts     # API route definitions
│   ├── storage.ts    # Database operations
│   └── vite.ts       # Vite dev server integration
├── shared/           # Shared code between client/server
│   ├── routes.ts     # API contract definitions
│   └── schema.ts     # Database schema and types
```

### Design System
- Medical teal color palette (#14B8A6 primary)
- Light mode only (no dark mode)
- Clean, professional healthcare aesthetic
- Custom fonts: Inter (body), Cabinet Grotesk (display)
- Responsive design for desktop and mobile

## External Dependencies

### Database
- **PostgreSQL**: Primary database via `DATABASE_URL` environment variable
- **Connection**: node-postgres (pg) with connection pooling

### Third-Party Services
- **Google Fonts**: Inter typeface
- **Fontshare**: Cabinet Grotesk display font

### Key NPM Packages
- `drizzle-orm` / `drizzle-kit`: Database ORM and migrations
- `@tanstack/react-query`: Server state management
- `react-hook-form` / `@hookform/resolvers`: Form handling
- `zod` / `drizzle-zod`: Schema validation
- `framer-motion`: Animations
- `wouter`: Client-side routing
- Full shadcn/ui component set via Radix UI primitives