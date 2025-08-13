# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

- **Development server**: `npm run dev` (uses Turbopack for faster builds)
- **Build production**: `npm run build`
- **Start production server**: `npm start`
- **Lint code**: `npm run lint`

## Architecture

This is a Next.js 15 application using the App Router architecture with:

- **Framework**: Next.js 15.4.6 with React 19.1.0
- **TypeScript**: Strict TypeScript configuration with path aliases (`@/*` maps to `./src/*`)
- **Styling**: Tailwind CSS v4 with PostCSS processing
- **Fonts**: Geist Sans and Geist Mono fonts from next/font/google
- **Structure**: 
  - `src/app/` - App Router pages and layouts
  - `src/app/layout.tsx` - Root layout with font configuration
  - `src/app/page.tsx` - Homepage component
  - `public/` - Static assets (SVG icons)

## Key Configuration Files

- `next.config.ts` - Next.js configuration (currently minimal)
- `tsconfig.json` - TypeScript with strict mode and ES2017 target
- `eslint.config.mjs` - ESLint with Next.js core-web-vitals and TypeScript rules
- `postcss.config.mjs` - PostCSS with Tailwind CSS plugin

## Development Notes

- Uses Turbopack in development for faster builds
- Path aliases configured for cleaner imports (`@/` prefix)
- Strict TypeScript configuration enabled
- ESLint configured for Next.js best practices