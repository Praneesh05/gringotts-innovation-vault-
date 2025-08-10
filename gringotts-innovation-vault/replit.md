# Gringotts Innovation Vault - Project Documentation

## Project Overview
A magical Harry Potter-themed innovation competition website featuring interactive elements, registrations, and event information. The project has been migrated from Lovable to Replit with modern security practices and client/server separation.

## Project Architecture
- **Frontend**: React with Vite, TypeScript, TailwindCSS, shadcn/ui components
- **Backend**: Express.js with TypeScript, in-memory storage
- **Routing**: Wouter (Replit-compatible routing)
- **State Management**: TanStack Query for server state
- **Styling**: TailwindCSS with custom magical theme

## Key Features
- Interactive loading screen with magical effects
- Enchanted background with animated elements
- Interactive book components for event details
- Registration system
- Responsive magical card layouts
- Dark/light theme support

## Recent Changes
- **2025-01-08**: Migrated from Lovable to Replit
  - Replaced react-router-dom with wouter for routing
  - Created proper query client configuration
  - Fixed dependency issues
  - Established client/server separation
  - Enhanced FlipbookModal with content-aware sizing, background images, and realistic page-flip animations
  - Fixed loading screen display and enhanced magical animations
  - Updated all text colors from white/muted to navy blue with text shadows and animations
  - Added comprehensive motion effects throughout the application with spring-based transitions

## Security Practices
- Client/server separation implemented
- Proper TypeScript types throughout
- Validated request handling
- Secure storage interface pattern

## User Preferences
None specified yet.

## Development Notes
- Uses in-memory storage by default (MemStorage)
- Custom magical theme with HSL color variables
- Component library based on shadcn/ui
- Interactive elements with framer-motion animations