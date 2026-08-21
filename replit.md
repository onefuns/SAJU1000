# 사주천 - Saju Matching Application

## Overview

사주천 is a Korean Saju (Four Pillars of Destiny) compatibility matching application. The application calculates users' elemental composition based on their birth information and finds compatible matches based on traditional Korean fortune-telling principles. Users input their birth details (name, date, time, calendar type, gender), and the system analyzes their Five Elements distribution (Wood, Fire, Earth, Metal, Water) to determine personality traits and compatibility with other users.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build Tools**
- **React 18** with TypeScript for the UI layer
- **Vite** as the build tool and development server
- **Wouter** for client-side routing (lightweight React Router alternative)
- **TailwindCSS v4** for styling with custom design tokens

**UI Component System**
- **shadcn/ui** component library built on Radix UI primitives
- Custom theme configuration in `components.json` using "new-york" style
- Extensive use of Radix UI primitives for accessible, composable components
- Framer Motion for animations and transitions

**State Management & Data Fetching**
- **TanStack Query (React Query)** for server state management
- Custom `queryClient` configuration with specific error handling for 401 responses
- React Hook Form with Zod validation for form management

**Key Design Decisions**
- Single Page Application (SPA) with client-side routing
- Component-driven architecture with reusable UI primitives
- Type-safe forms using Zod schemas shared between client and server
- Korean and English bilingual UI (Korean primary, English supplementary)

### Backend Architecture

**Server Framework**
- **Express.js** running on Node.js
- TypeScript for type safety across the stack
- Custom logging middleware for request/response tracking
- Development/Production environment separation

**API Design**
- RESTful API endpoints under `/api` prefix
- Profile creation: `POST /api/profiles`
- Profile retrieval: `GET /api/profiles/:id`
- Match generation: `GET /api/profiles/:id/matches`
- JSON request/response format with Zod validation

**Core Business Logic**
- Saju calculation engine (`server/saju-calculator.ts`) implements simplified Four Pillars analysis
- Deterministic pseudo-random element distribution based on name and birth data
- Compatibility algorithm comparing elemental compositions between users
- Element weakness/strength analysis for personalized recommendations

**Key Architectural Decisions**
- Schema validation using `drizzle-zod` for type-safe database operations
- Shared schema definitions between client and server (`shared/schema.ts`)
- Storage abstraction layer (`IStorage` interface) for potential future migration
- Raw body preservation for webhook verification scenarios

### Data Storage Solutions

**Database**
- **PostgreSQL** as the primary database
- **Drizzle ORM** for type-safe database queries and migrations
- Connection pooling via `pg` library

**Database Schema**
The `profiles` table stores:
- User identification: `id` (UUID), `name`
- Birth information: `birthDate`, `birthTime`, `calendarType`, `gender`
- Derived from birth date: `zodiac` (띠), `age` (나이) - auto-calculated on profile creation
- Elemental analysis: `wood`, `fire`, `earth`, `metal`, `water` (integers 0-100, sum to 100)
- Derived attributes: `mainElement`, `weakness`, `luckyColor`, `luckyDirection`
- Metadata: `createdAt` timestamp

**Unique Constraint**
- UNIQUE index on `(name, birth_date, birth_time, calendar_type)` prevents duplicate profiles
- Same name+birthDate+birthTime+calendarType = same person (upsert instead of duplicate)
- Different calendarType (양력/음력) with same other fields = different person
- Atomic UPSERT using `onConflictDoUpdate` handles race conditions

**Storage Layer**
- `DatabaseStorage` class implements `IStorage` interface
- Methods for profile CRUD operations and match retrieval
- Query ordering by creation date (most recent first)
- Profile exclusion logic for match generation

**Design Rationale**
- Drizzle ORM chosen for excellent TypeScript integration and type inference
- UUID primary keys for scalability and security
- Denormalized elemental data (stored as integers) for query performance
- PostgreSQL dialect specified in `drizzle.config.ts`

### External Dependencies

**Development & Build Tools**
- **Replit-specific plugins**: 
  - `@replit/vite-plugin-cartographer` - Development tooling
  - `@replit/vite-plugin-dev-banner` - Development environment banner
  - `@replit/vite-plugin-runtime-error-modal` - Enhanced error display
- **esbuild** for server-side bundling with dependency allowlist
- Custom `vite-plugin-meta-images` for OpenGraph image URL rewriting

**UI & Visualization**
- **Recharts** for radar chart visualization of Five Elements distribution
- **Lucide React** for icon system
- **date-fns** for date manipulation
- **cmdk** for command palette functionality

**Form & Validation**
- **Zod** for schema validation
- **@hookform/resolvers** for React Hook Form integration
- **drizzle-zod** for converting Drizzle schemas to Zod schemas

**Session Management**
- **express-session** middleware capability (imported but not currently configured)
- **connect-pg-simple** for PostgreSQL-backed sessions (available but not active)

**CSS & Styling**
- **@tailwindcss/vite** plugin for Tailwind v4 integration
- **tailwindcss-animate** for animation utilities
- **class-variance-authority** for component variant management
- Custom fonts: Noto Serif KR, Playfair Display, Cinzel

**Build Strategy**
- Client and server built separately
- Client outputs to `dist/public`
- Server bundles to `dist/index.cjs` with selective dependency bundling
- Static file serving in production mode
- Vite dev server with HMR in development mode

**Environment Configuration**
- `DATABASE_URL` environment variable required for PostgreSQL connection
- `NODE_ENV` for development/production switching
- `REPL_ID` for Replit-specific feature detection
- `GITHUB_TOKEN` — GitHub Personal Access Token (repo scope) stored as a Replit Secret

### Git / GitHub Push 설정

코드 변경 후 GitHub에 푸시하면 Vercel이 자동으로 재배포합니다.

**자격증명 방식**: `git-credential-helper.sh` 스크립트가 `GITHUB_TOKEN` 시크릿을 읽어 `https://github.com` 에만 제공합니다 (다른 호스트로의 토큰 유출 방지).

**최초 설정 또는 새 환경 클론 시** 아래 명령어를 한 번 실행하세요:
```bash
git config credential.https://github.com.helper /home/runner/workspace/git-credential-helper.sh
```

이후 `git push origin main` 으로 바로 푸시가 가능합니다.