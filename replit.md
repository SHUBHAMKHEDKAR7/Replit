# Sainath Electricals Website

## Overview

This is a comprehensive business website for Sainath Electricals, a manufacturer of submersible pumps and electrical equipment since 2002. The application showcases the company's product catalog, provides detailed product information, and enables customer inquiries through a quote request system. Built with modern web technologies, it features a responsive design optimized for both desktop and mobile experiences.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **Routing**: Wouter for client-side routing with pages for home, products, product details, about, and contact
- **UI Framework**: shadcn/ui component library built on Radix UI primitives with Tailwind CSS for styling
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Form Handling**: React Hook Form with Zod validation for type-safe form validation

### Backend Architecture
- **Framework**: Express.js with TypeScript running on Node.js
- **API Design**: RESTful API endpoints for products, testimonials, quotes, and company information
- **Development Server**: Vite integration for hot module replacement during development
- **Error Handling**: Centralized error handling middleware with structured error responses

### Data Storage Solutions
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Database Provider**: Neon Database (serverless PostgreSQL)
- **Schema Management**: Drizzle Kit for migrations and schema management
- **Development Storage**: In-memory storage implementation for development/testing

### Database Schema Design
- **Products**: Comprehensive product information including specifications, features, applications, and material construction stored as JSONB
- **Testimonials**: Customer feedback with ratings and profile information
- **Quotes**: Customer inquiry system with contact details and product category preferences
- **Company Info**: Business information, contact details, and company statistics
- **Users**: Basic user management with username/password authentication

### External Dependencies

#### Core Dependencies
- **@neondatabase/serverless**: Serverless PostgreSQL driver for Neon Database
- **drizzle-orm**: Type-safe ORM with PostgreSQL dialect support
- **@tanstack/react-query**: Server state management and caching
- **react-hook-form** with **@hookform/resolvers**: Form handling with validation
- **zod**: Runtime type validation and schema definition

#### UI and Styling
- **@radix-ui/***: Comprehensive set of accessible UI primitives (dialogs, forms, navigation, etc.)
- **tailwindcss**: Utility-first CSS framework with custom design system
- **class-variance-authority**: Type-safe component variant management
- **lucide-react**: Modern icon library

#### Development Tools
- **vite**: Fast build tool with TypeScript support
- **tsx**: TypeScript execution for development server
- **esbuild**: Fast JavaScript bundler for production builds
- **@replit/vite-plugin-***: Replit-specific development plugins for error handling and cartography

#### Additional Features
- **embla-carousel-react**: Touch-friendly carousel component for testimonials
- **date-fns**: Date manipulation and formatting utilities
- **wouter**: Lightweight client-side routing library