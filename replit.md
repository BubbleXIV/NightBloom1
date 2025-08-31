# Overview

This is a full-stack TypeScript web application for "The Golden Chalice" - a World of Warcraft-themed event venue website. The application is built using Express.js for the backend and React with Vite for the frontend, featuring a content management system for dynamic page creation, staff management, and menu administration. The application includes public-facing pages for showcasing services, staff, and menus, along with protected admin functionality for authenticated users.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **React with TypeScript**: Component-based UI architecture using functional components and hooks
- **Vite**: Modern build tool providing fast development server and optimized builds
- **TanStack Query**: Server state management for API calls with caching and synchronization
- **Wouter**: Lightweight client-side routing library
- **shadcn/ui**: Comprehensive UI component library built on Radix UI primitives
- **Tailwind CSS**: Utility-first CSS framework with custom theming for fantasy/gaming aesthetic
- **React Hook Form**: Form handling with validation using Zod schemas
- **React Beautiful DnD**: Drag-and-drop functionality for content management

## Backend Architecture
- **Express.js**: RESTful API server with TypeScript
- **Drizzle ORM**: Type-safe database operations with PostgreSQL
- **Replit Authentication**: OAuth-based authentication system integrated with user sessions
- **Session Management**: PostgreSQL-backed sessions with connect-pg-simple
- **File Upload**: Multer middleware for image uploads with validation
- **Type-Safe API**: Shared TypeScript schemas between frontend and backend

## Database Design
- **PostgreSQL**: Primary database using Neon serverless platform
- **Schema Structure**:
  - Users table with admin role management
  - Pages table for dynamic content with JSON-based page builder elements
  - Staff table with character information and ordering
  - Alt characters table for staff secondary characters
  - Menu categories and items with ingredient management
  - Images table for file management
  - Sessions table for authentication state

## Authentication & Authorization
- **Replit OAuth**: OpenID Connect integration for user authentication
- **Role-Based Access**: Admin flag in user records for protected functionality
- **Session Persistence**: Server-side sessions stored in PostgreSQL
- **Route Protection**: Middleware-based authentication checks for admin endpoints

## Content Management System
- **Dynamic Page Builder**: JSON-based element system supporting multiple content types (headers, text, images, columns, lists, buttons, videos)
- **Drag-and-Drop Interface**: Visual page construction with real-time preview
- **Staff Management**: Character profiles with image uploads and alt character support
- **Menu Administration**: Category-based menu items with ingredient lists and pricing

## API Design
- **RESTful Endpoints**: Consistent API structure with proper HTTP methods
- **Type Safety**: Shared Zod schemas for request/response validation
- **Error Handling**: Centralized error middleware with appropriate status codes
- **File Handling**: Dedicated endpoints for image uploads with validation

# External Dependencies

## Database Services
- **Neon Database**: Serverless PostgreSQL hosting with connection pooling
- **@neondatabase/serverless**: WebSocket-based database client for edge compatibility

## Authentication
- **Replit Authentication**: OAuth provider integration
- **OpenID Connect**: Standard authentication protocol implementation

## UI Components
- **Radix UI**: Accessible, unstyled component primitives
- **Lucide React**: Icon library for consistent iconography
- **Class Variance Authority**: Type-safe CSS class variants

## Development Tools
- **Drizzle Kit**: Database migration and schema management
- **ESBuild**: Fast JavaScript bundler for production builds
- **TypeScript**: Static type checking across the entire application

## File Storage
- **Local File System**: Image uploads stored in server uploads directory
- **Multer**: Multipart form data handling for file uploads

## Styling
- **Google Fonts**: Custom font integration (Cinzel, Inter, JetBrains Mono)
- **PostCSS**: CSS processing with Tailwind CSS and Autoprefixer