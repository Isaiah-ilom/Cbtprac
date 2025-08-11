# Ilom CBT - Nigerian UTME Preparation Platform

## Overview

Ilom CBT is a comprehensive Computer-Based Test (CBT) application designed specifically for Nigerian students preparing for the Unified Tertiary Matriculation Examination (UTME). The platform provides a full exam simulation environment with over 31,000 practice questions, AI-powered tutoring, performance analytics, and gamified learning features. Built as a Progressive Web App (PWA), it offers both online and offline capabilities to ensure accessibility for students across Nigeria.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
The client-side application is built with React 18 using TypeScript for type safety. The architecture follows a component-based design with:

- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query for server state and React Context for global application state (authentication and exam management)
- **UI Framework**: Tailwind CSS with Shadcn/UI components for consistent design
- **Form Handling**: React Hook Form with Zod validation for type-safe form management
- **Animations**: Framer Motion for smooth transitions and the signature book opening animation

### Backend Architecture
The server follows a RESTful API design pattern built with Express.js:

- **API Structure**: Organized by feature domains (auth, exams, users, questions)
- **Authentication**: JWT-based authentication with middleware protection
- **Data Storage**: PostgreSQL database with Drizzle ORM for type-safe database operations
- **Session Management**: Connect-pg-simple for PostgreSQL session storage

### Database Design
The database schema includes core entities:

- **Users**: Student profiles with educational background and preferences
- **Exam Attempts**: Complete exam sessions with timing, answers, and scoring
- **User Progress**: Subject and topic-level performance tracking
- **User Stats**: Aggregated performance metrics and leaderboard data

The schema supports both practice sessions and full UTME simulations with detailed analytics.

### Authentication & Authorization
JWT-based authentication system with:

- User registration and login with password hashing (bcrypt)
- Protected routes requiring authentication tokens
- Profile management and email verification support
- Session persistence for continuous learning

### UI/UX Design Patterns
Mobile-first responsive design with:

- **Book Opening Animation**: Custom loading experience instead of traditional spinners
- **Progressive Web App**: Installable with offline capabilities
- **Theme Support**: Dark/light mode switching
- **Accessibility**: Keyboard navigation and screen reader support through Radix UI components

### Performance Optimizations
- Code splitting and lazy loading for optimal bundle sizes
- TanStack Query for efficient data fetching and caching
- Offline question storage for uninterrupted practice
- Image optimization and lazy loading for media content

## External Dependencies

### Database & Infrastructure
- **PostgreSQL**: Primary database for user data, exam attempts, and analytics
- **Neon Database**: Cloud PostgreSQL provider via @neondatabase/serverless

### API & Data Sources
- **ALOC API**: External question bank providing 31,358+ UTME questions
- **AI Tutoring Services**: Integration planned for personalized learning assistance

### Authentication & Security
- **bcrypt**: Password hashing and security
- **jsonwebtoken**: JWT token generation and verification
- **connect-pg-simple**: PostgreSQL session store

### UI & Component Libraries
- **Radix UI**: Accessible, unstyled UI primitives for consistent components
- **Lucide React**: Icon library for modern iconography
- **Embla Carousel**: Touch-friendly carousel components

### Development & Build Tools
- **Vite**: Fast build tool and development server
- **TypeScript**: Type safety across the entire application
- **Drizzle Kit**: Database migrations and schema management
- **ESBuild**: Fast JavaScript bundling for production

### Monitoring & Analytics
- **Replit Development Tools**: Development environment integration
- **Performance Tracking**: Built-in analytics for user progress and system performance