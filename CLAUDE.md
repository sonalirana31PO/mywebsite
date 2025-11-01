# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Next.js 16 project using React 19, TypeScript, and Tailwind CSS v4. The project uses the App Router architecture (not Pages Router) with source files located in the `src/app/` directory.

## Development Commands

- **Start dev server**: `npm run dev` (runs on http://localhost:3000)
- **Build for production**: `npm run build`
- **Start production server**: `npm start`
- **Lint code**: `npm run lint` (uses ESLint with Next.js config)

## Architecture

### Framework & Routing
- Next.js 16 with App Router (not Pages Router)
- All pages and layouts are in `src/app/`
- Uses React Server Components by default

### Styling
- Tailwind CSS v4 with PostCSS integration
- Global styles in `src/app/globals.css` using Tailwind's `@import` directive
- Uses inline `@theme` directive for custom CSS variables
- Built-in dark mode support via `prefers-color-scheme`
- Custom fonts: Geist Sans and Geist Mono loaded via `next/font/google`

### TypeScript Configuration
- Path alias: `@/*` maps to `./src/*`
- Strict mode enabled
- JSX mode: `react-jsx` (not `preserve`)
- Target: ES2017

### Tooling
- ESLint with Next.js recommended configs (core-web-vitals + TypeScript)
- MCP server configured for shadcn components (in `.mcp.json`)
- shadcn package available for UI component management

## Key Implementation Details

### Root Layout
The root layout (`src/app/layout.tsx`) configures fonts and applies them as CSS variables to the document. Font variables are used in the Tailwind theme configuration.

### CSS Variables
Custom properties are defined in `globals.css` and integrated with Tailwind via the `@theme inline` directive. Color scheme adapts automatically based on system preferences.
