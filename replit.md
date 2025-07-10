# Replit.md

## Overview

This is a comprehensive Palliative Care E-Learning Platform built as a full-stack web application. The platform provides evidence-based training in palliative and end-of-life care principles, featuring 8 educational modules, progress tracking, and certification through a comprehensive assessment quiz requiring 80% pass mark.

## System Architecture

The application follows a modern full-stack architecture with clear separation between client and server:

- **Frontend**: React-based SPA using Vite for development and build tooling
- **Backend**: Express.js server with TypeScript
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **UI Framework**: Tailwind CSS with Radix UI components (shadcn/ui)
- **Deployment**: Replit-optimized with auto-scaling capabilities

## Key Components

### Frontend Architecture
- **React 18** with TypeScript for type safety
- **Vite** for fast development and optimized builds
- **Wouter** for lightweight client-side routing
- **TanStack Query** for server state management and caching
- **Tailwind CSS** with custom design system
- **Radix UI** components for accessible, consistent UI elements

### Backend Architecture
- **Express.js** server with TypeScript
- **Drizzle ORM** for PostgreSQL database interactions
- **Neon Database** (serverless PostgreSQL) as the database provider
- RESTful API design with proper error handling
- Session-based progress tracking

### Database Schema
The application uses two main tables:
- **users**: Basic user authentication (expandable for future auth needs)
- **learning_progress**: Comprehensive tracking of learner progress including:
  - Learner identification and role (clinician/carer)
  - Module completion tracking
  - Quiz answers and scoring
  - Attempt management and timestamps
  - Role-specific content delivery

### Authentication Strategy
Currently implements:
- Simple admin authentication for progress monitoring
- Local storage-based session management (24-hour sessions)
- Learner identification without complex authentication (training-focused approach)

## Data Flow

1. **Learner Onboarding**: Users enter name and select role (clinician/carer)
2. **Progress Initialization**: Creates learning progress record in database
3. **Module Progression**: Sequential module unlock based on completion
4. **Real-time Sync**: Progress automatically saved to database and localStorage
5. **Assessment Flow**: 20-question quiz unlocked after all modules completed
6. **Certification**: PDF certificate generation for passing scores (≥80%)

## External Dependencies

### Core Framework Dependencies
- React ecosystem (React, ReactDOM, React Router via Wouter)
- Vite build system with plugins for development enhancement
- Express.js for server-side functionality

### Database & ORM
- Drizzle ORM for type-safe database operations
- @neondatabase/serverless for PostgreSQL connectivity
- PostgreSQL as the primary database

### UI & Styling
- Tailwind CSS for utility-first styling
- Radix UI primitives for accessible components
- Lucide React for consistent iconography
- Custom CSS variables for theming

### Development Tools
- TypeScript for type safety across the stack
- TSX for server-side TypeScript execution
- ESBuild for server bundling in production

## Deployment Strategy

The application is configured for Replit deployment with:

### Development Environment
- Node.js 20 runtime
- PostgreSQL 16 database module
- Hot reload development server on port 5000

### Production Build Process
1. Vite builds optimized client bundle to `dist/public`
2. ESBuild bundles server code to `dist/index.js`
3. Static assets served from Express server
4. Database migrations managed via Drizzle Kit

### Deployment Configuration
- Auto-scaling deployment target
- External port 80 mapping to internal port 5000
- Environment variable management for database connection
- Optimized asset serving and caching

### Performance Considerations
- Client-side code splitting and lazy loading
- Database query optimization with Drizzle ORM
- Local storage caching for offline progress
- Responsive design for mobile compatibility

## Recent Changes

- January 10, 2025: Enhanced content to be more nursing-focused and Macmillan-style using AI models
- January 10, 2025: Implemented dual AI content generation using both Anthropic Claude and OpenAI GPT-4o
- January 10, 2025: Updated End of Life Care and Pain Management modules with nursing-specific approaches
- January 10, 2025: Added comprehensive nursing assessment frameworks (COMFORT and NOURISH models)
- January 10, 2025: Enhanced carer content with practical, compassionate guidance following Macmillan approach
- June 17, 2025: Enhanced admin dashboard with detailed assessment viewing
- June 17, 2025: Added quiz questions and answers display for each learner
- June 17, 2025: Added module progress visualization in admin panel
- June 17, 2025: Improved certificate design with unique layout and proper PDF generation
- June 17, 2025: Admin password is "Admin123" for accessing admin dashboard

## Changelog

- June 17, 2025: Initial setup
- June 17, 2025: Added audio players for enhanced learning experience  
- January 10, 2025: Enhanced content with nursing-focused approach and Macmillan-style guidance
- January 10, 2025: Implemented AI-powered content generation with dual model validation
- January 10, 2025: Ready for deployment with cleared training data and verified PDF generation

## User Preferences

Preferred communication style: Simple, everyday language.