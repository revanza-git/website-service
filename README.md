# Revanza Freelance Agency Website

A modern, bilingual (EN/ID) Astro.js website for a solo freelance agency specializing in data automation, dashboards, and system integration for Indonesian SMEs.

## Tech Stack

- **Astro 7** - Static site generator with server-side rendering
- **TypeScript** - Type safety throughout
- **Tailwind CSS** - Utility-first styling
- **Content Collections** - Type-safe content management
- **Vercel** - Deployment platform

## Features

- 🌐 Bilingual support (English/Indonesian)
- 📊 Service showcase with detailed pages
- 💼 Case studies portfolio
- 💰 Transparent pricing tables
- 📝 Multi-step contact form
- 🎯 SEO optimized with JSON-LD
- 📱 Fully responsive design

## Getting Started

### Prerequisites

- Node.js 22 (22.23.4 or newer; Astro 7 requires it)
- npm or pnpm

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/revanza-agency
cd revanza-agency

# Install dependencies
npm install

# Start development server
npm run dev
```

The site will be available at `http://localhost:4321`

### Build for Production

```bash
npm run build
npm run preview # Preview the build locally
```

## Project Structure

```
src/
├── components/        # Reusable Astro components
├── content/          # Content collections
│   ├── services/     # Service markdown files
│   ├── caseStudies/  # Case study content
│   └── guides/       # Blog/guide posts
├── layouts/          # Page layouts
├── pages/           # Routes
│   ├── en/          # English pages
│   ├── id/          # Indonesian pages
│   └── api/         # API endpoints
├── utils/           # Helper functions
│   ├── i18n.ts      # Internationalization
│   └── seo.ts       # SEO utilities
└── styles/          # Global styles
```

## Adding Content

### Adding a New Service

1. Create a new markdown file in `src/content/services/`:

```markdown
---
title: "Your Service Name"
summary: "Brief description"
deliverables: ["Item 1", "Item 2"]
outcomes: ["Outcome 1", "Outcome 2"]
timeline: "X weeks"
price_from_idr: 25000000
---

## Service details here...
```

2. The service will automatically appear on the services page.

### Adding a Case Study

1. Create a new markdown file in `src/content/caseStudies/`:

```markdown
---
client: "Company Name"
industry: "Industry"
year: 2025
context: "Project context"
problem: "The challenge"
solution: "How we solved it"
impact: ["Result 1", "Result 2"]
timeline: "X weeks"
stack: ["Tech 1", "Tech 2"]
---

## Case study content...
```

### Adding a Guide/Blog Post

1. Create a new markdown file in `src/content/guides/`:

```markdown
---
title: "Guide Title"
excerpt: "Brief description"
date: 2025-01-15
readingTime: "5 min"
tags: ["tag1", "tag2"]
---

Your guide content...
```

## Environment Variables

Create a `.env` file for local development:

```bash
# Formspree endpoint for contact form
FORMSPREE_ENDPOINT=https://formspree.io/f/your-form-id

# Optional: SMTP configuration
SMTP_HOST=smtp.example.com
SMTP_PORT=587
SMTP_USER=your-email
SMTP_PASS=your-password
SMTP_TO=recipient@example.com
```

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the project in Vercel
3. Set environment variables
4. Deploy!

The site is configured for Vercel with `output: 'server'` for API routes.

### Other Platforms

For static hosting (Netlify, GitHub Pages), change `output: 'server'` to `output: 'static'` in `astro.config.mjs` and remove API routes.

## Customization

### Changing Company Info

Edit the following files:
- Navigation links in components
- Footer contact information
- SEO metadata in layouts

### Styling

- Edit Tailwind config: `tailwind.config.cjs`
- Component styles use Tailwind utilities
- Global styles in layout components

### Adding Languages

1. Create new locale folders in `src/pages/`
2. Add translations to `src/utils/i18n.ts`
3. Update `LanguageSwitcher.astro`

## License

MIT License - feel free to use for your own agency site!

## Support

For questions or issues, please open an issue on GitHub.
