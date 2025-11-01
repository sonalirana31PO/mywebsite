# Sonali Rana - Professional Portfolio & Resume

A modern, production-quality portfolio and resume website built with Next.js 16, TypeScript, Tailwind CSS, and shadcn/ui components.

## Features

- **Modern Tech Stack**: Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4
- **Component Library**: shadcn/ui with accessible, customizable components
- **SEO Optimized**: JSON-LD structured data, OpenGraph, Twitter cards, robots.txt, sitemap
- **Export Functionality**: Download CV as PDF, export data as JSON or CSV
- **Fully Accessible**: WCAG AA compliant with keyboard navigation and ARIA labels
- **Responsive Design**: Mobile-first approach with Sheet component for mobile contacts
- **Search Functionality**: Command palette (⌘/) to quickly navigate sections
- **Performance**: Static generation with ISR, optimized for Lighthouse scores ≥95

## Project Structure

```
/app
  /api/export
    /csv/route.ts          # CSV export endpoint
    /json/route.ts         # JSON export endpoint
  /resume/page.tsx         # Main resume page
  /layout.tsx              # Root layout with metadata
  /page.tsx                # Home page (redirects to /resume)
  /robots.ts               # Robots.txt configuration
  /sitemap.ts              # Sitemap generation
/components
  Header.tsx               # Header with search command
  Footer.tsx               # Footer with links
  Hero.tsx                 # Hero section with contact card
  Section.tsx              # Reusable section wrapper
  ExperienceTimeline.tsx   # Experience with accordion details
  EducationList.tsx        # Education cards
  SkillChips.tsx           # Skills with filter
  CertCards.tsx            # Certification cards
  LangBadges.tsx           # Language badges
  ReferenceCards.tsx       # References with dialog
  ContactCard.tsx          # Contact card with Sheet
  DownloadMenu.tsx         # Export dropdown menu
  /ui/*                    # shadcn/ui components
/lib
  resume-data.ts           # Typed resume data
  utils.ts                 # Utility functions
/public
  SonaliRanaResume_PM.pdf  # Resume PDF (place your PDF here)
```

## Setup

### Prerequisites

- Node.js 18+ and npm/pnpm
- Git

### Installation

1. Clone the repository or start in the current directory

2. Install dependencies:

```bash
npm install
# or
pnpm install
```

3. (If needed) Install shadcn/ui components:

```bash
npx shadcn@latest init
npx shadcn@latest add button card badge avatar tabs accordion separator tooltip sheet dialog breadcrumb command input textarea table alert alert-dialog dropdown-menu scroll-area
```

4. Add your PDF resume to `/public/SonaliRanaResume_PM.pdf`

5. Start the development server:

```bash
npm run dev
# or
pnpm dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser

## Development

### Building for Production

```bash
npm run build
npm start
```

### Linting

```bash
npm run lint
```

## Data Management

All resume data is centralized in `/src/lib/resume-data.ts`. Update this file to modify:

- Personal information
- Experience
- Education
- Skills
- Certifications
- Languages
- References
- Contact details

The data is strongly typed with TypeScript for type safety.

## SEO & Metadata

- **JSON-LD**: Person and CreativeWork structured data for search engines
- **OpenGraph**: Social media preview cards configured
- **Sitemap**: Auto-generated at `/sitemap.xml`
- **Robots.txt**: Configured at `/robots.txt`

## Accessibility

- Semantic HTML5 elements
- ARIA labels on interactive controls
- Keyboard navigation support (⌘/ for search)
- WCAG AA color contrast
- Logical heading hierarchy
- Time elements for dates
- Address element for contact info

## Export Features

The site supports three export formats:

1. **PDF**: Direct download of the resume PDF
2. **JSON**: Structured JSON export of all resume data
3. **CSV**: CSV export with sections for experience, education, skills, etc.

Access via the "Export" dropdown in the hero section or through API endpoints:
- `/api/export/json`
- `/api/export/csv`

## Performance

- Static generation with ISR (revalidate: 3600)
- Optimized bundle size with code splitting
- Next.js Image optimization
- Minimal client-side JavaScript
- Tailwind CSS purging unused styles

## Customization

### Styling

The site uses the shadcn/ui default theme with Tailwind CSS. Customize in:
- `/src/app/globals.css` - CSS variables and theme colors
- `components.json` - shadcn/ui configuration

### Components

All components are modular and can be customized independently. They're located in `/src/components/`.

## License

© 2025 Sonali Rana. All rights reserved.

## Contact

For questions or opportunities:
- Email: Sonalirana31@gmail.com
- LinkedIn: [linkedin.com/in/sonalirana31](https://www.linkedin.com/in/sonalirana31)
- Location: Hamburg, Germany
