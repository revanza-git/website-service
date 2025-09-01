# Revanza Data Solutions - Business Services Site

AI-Powered Data Automation & Power BI Dashboard services for Jakarta businesses. This client-ready business website showcases data automation packages, case studies, and lead generation functionality built with Astro.

🌐 **Live Site**: [https://astro-aria.vercel.app](https://astro-aria.vercel.app)

## 💼 Business Services

**Data Automation & Power BI Solutions for Jakarta Businesses**

- 📧 Email: [revanza.raytama@gmail.com](mailto:revanza.raytama@gmail.com)
- 💬 WhatsApp: [+62 812-7298-4508](https://wa.me/6281272984508)
- 💼 LinkedIn: [@revanzaraytama](https://www.linkedin.com/in/revanzaraytama/)

### Service Packages:
- **Starter Package**: Rp 10-15M (Excel to Power BI migration)
- **Growth Package**: Rp 25-35M (Advanced automation & training)
- **Enterprise Package**: Scope-dependent custom quote (Complete transformation)
- **Ops Care**: Rp 3-8M/month (Ongoing maintenance)

## 🚀 Tech Stack

- [Astro](https://astro.build/) v4.8.2 - Static Site Generator
- [Tailwind CSS](https://tailwindcss.com/) v3.4.3 - CSS Framework
- [TypeScript](https://www.typescriptlang.org/) v5.4.5 - Type Safety
- [Biome](https://biomejs.dev/) v1.7.3 - Code Formatter and Linter
- [@tailwindcss/typography](https://tailwindcss.com/docs/typography-plugin) v0.5.13 - Typography Plugin
- [Sanity CMS](https://www.sanity.io/) v3.88.3 - Headless Content Management System
- [RSS](https://www.rssboard.org/rss-specification) v1.2.2 - RSS Feed Generation
- [Styled Components](https://styled-components.com/) v6.1.18 - CSS-in-JS Styling
- [WebLLM](https://github.com/mlc-ai/web-llm) v0.2.79 - Client-side AI for the interactive chatbot

## 📋 Prerequisites

- Node.js v20 or higher
- npm v6 or higher
- Sanity CLI (for local development)
- WebGPU-supported browser (Chrome 113+, Edge 113+) for AI chatbot functionality

## 🛠️ Installation

1. Clone the repository:

```bash
git clone https://github.com/revanza-git/website-service.git
cd website-service
```

2. Install dependencies using npm:

```bash
npm install
```

3. Set up environment variables:
   Create a `.env` file in the root directory with your Sanity project credentials:

```env
SANITY_PROJECT_ID=your_project_id
SANITY_DATASET=production
```

## 🚀 Development

Start the development server:

```bash
npm run dev
```

Start Sanity Studio (in a separate terminal):

```bash
npm run sanity:dev
```

The site will be available at `http://localhost:4321`
Sanity Studio will be available at `http://localhost:3333`

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm start` - Alias for dev server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run check` - Run Biome checks and auto-fix issues
- `npm run sanity` - Start Sanity Studio
- `npm run sanity:deploy` - Deploy Sanity Studio
- `npm run sanity:build` - Build Sanity Studio

## 🏗️ Project Structure

```
/
├── src/
│   ├── assets/         # Static assets like images and fonts
│   ├── collections/    # Menu configuration
│   ├── components/     # Reusable UI components
│   │   ├── button.astro         # CTA buttons
│   │   ├── Badge.astro          # KPI badges
│   │   ├── PricingCard.astro    # Service package cards with custom quote support
│   │   ├── LanguageSwitcher.astro # EN/ID language toggle
│   │   ├── ChatBot.astro        # AI client inquiry chatbot
│   │   └── schedule-meeting.astro # Google Calendar integration
│   ├── content/        # Content configuration (Sanity CMS)
│   ├── layouts/        # Page layouts with SEO & JSON-LD
│   ├── lib/           # Utility functions and Sanity client
│   ├── pages/         # Business pages
│   │   ├── index.astro           # Homepage with hero & services preview
│   │   ├── services.astro        # Service packages & pricing
│   │   ├── case-studies.astro    # Client success stories
│   │   ├── case-studies/         # Individual case study pages
│   │   ├── contact.astro         # Lead generation & contact
│   │   └── id/                   # Indonesian language pages
│   │       ├── index.astro       # Indonesian homepage
│   │       ├── services.astro    # Indonesian services page
│   │       └── contact.astro     # Indonesian contact page
│   └── schemas/       # Sanity CMS schemas
├── public/            # Public static files
│   └── chatbot.js     # Client-side AI functionality
├── astro.config.mjs  # Astro configuration
├── sanity.config.ts  # Sanity CMS configuration
├── tailwind.config.mjs # Tailwind CSS configuration
└── package.json      # Project dependencies and scripts
```

## 🎨 Business Site Features

### Core Business Pages:
- **🏠 Homepage** - AI-powered hero, KPI badges, service previews, case study teasers
- **💼 Services** - Detailed packages, process, FAQ, payment terms, SLAs
- **📊 Case Studies** - Real client results (Pertamina, Equity Life)
- **📞 Contact** - Lead magnet, WhatsApp/email integration, free audit offer

### Technical Features:
- **🌙 Dark mode support** with system preference detection
- **📱 Responsive design** optimized for all devices
- **🌍 Bilingual support** (English/Indonesian) with automatic route detection
- **🔍 SEO optimized** with meta tags, JSON-LD schema, Open Graph
- **♿ Accessibility compliant** with ARIA labels, skip navigation, proper landmarks
- **🎨 Modern UI** with Tailwind CSS and custom styling
- **⚡ Performance optimized** with Astro's static generation
- **🤖 AI-powered chatbot** for client inquiries (WebGPU compatible)
- **📅 Google Calendar integration** for client meeting scheduling
- **✨ Code quality enforcement** with Biome

### Business Conversion Features:
- **📈 Lead Generation** - Free 10-point reporting audit
- **💬 Multiple Contact Channels** - Email, WhatsApp, urgent project paths
- **🎯 Clear CTAs** - "Get Free Audit", "Schedule Discussion", "Request Custom Quote"
- **📊 Social Proof** - Real case studies with measurable outcomes
- **💰 Flexible Pricing** - Fixed packages + scope-dependent Enterprise quotes
- **🌏 Localized Experience** - Full Indonesian language support for local market

## 🌍 Internationalization (i18n)

The site supports **English and Indonesian (Bahasa Indonesia)** to serve the Jakarta business market effectively.

### Language Features:
- **🔄 Language Switcher** - Toggle between EN/ID with persistent routing
- **📍 Route-based Localization** - `/` for English, `/id/` for Indonesian pages
- **🎯 Localized Content** - All business copy, pricing, and CTAs translated
- **💼 Market-specific Pricing** - Indonesian Rupiah with local business context
- **🔗 Smart URL Handling** - Proper routing between language versions

### Implementation:
- **Component**: `src/components/LanguageSwitcher.astro` - Handles language toggle logic
- **Routing**: Astro file-based routing with `/id/` prefix for Indonesian pages
- **Detection**: Automatic language detection based on URL path
- **Fallbacks**: Graceful handling of unavailable translations

This ensures Jakarta businesses can interact with the site in their preferred language while maintaining SEO benefits for both markets.

## 🤖 AI Chat Bot

The portfolio features a **client-side AI-powered chatbot** that provides interactive exploration of portfolio content. This implementation was specifically designed to be **compatible with Vercel's free tier** by running entirely in the browser without server-side dependencies.

### ⚠️ Device Compatibility Notice:

**🖥️ Desktop Required for Full AI Experience**: The full AI chatbot requires a **desktop browser with WebGPU support**.

**📱 Mobile Devices**: Currently have **limited support** with a FAQ-based fallback system. For the complete AI-powered experience, please visit on desktop.

### Key Features:

- **🖥️ Client-side execution** - No server costs, perfect for free hosting tiers
- **🧠 WebLLM integration** - Runs AI models directly in the browser using WebGPU
- **⚡ Real-time responses** - Instant interaction without API calls (desktop only)
- **🎯 Context-aware answers** - Trained on portfolio content for accurate responses
- **🌙 Dark mode support** - Seamlessly matches the site theme
- **📱 Mobile FAQ fallback** - Basic question-answer system for mobile devices
- **⌨️ Enhanced UX** - Character counter, status indicators, smooth animations

### Technical Implementation:

- **Model**: Qwen2.5-0.5B-Instruct-q4f16_1-MLC (optimized for browser execution)
- **Runtime**: WebLLM v0.2.79 for client-side AI execution
- **Requirements**: WebGPU-supported **desktop** browser (Chrome 113+, Edge 113+, Firefox 113+)
- **Mobile Fallback**: FAQ system with predefined responses about projects, skills, experience, and contact
- **Context Management**: Sliding window approach to handle conversation length
- **Error Handling**: Graceful fallbacks and user-friendly error messages

### Deployment Benefits:

- **💰 Zero additional costs** - No AI API fees or server compute charges
- **🚀 Vercel free tier compatible** - Static files only, no serverless functions needed
- **🔒 Privacy-focused** - All processing happens locally in the user's browser
- **📈 Scalable** - No backend bottlenecks as each user runs their own AI instance

The chatbot provides visitors with an interactive way to explore the portfolio, ask questions about projects, experience, and skills. **For the best experience, use a desktop browser with WebGPU support.**

## 📅 Google Calendar Meeting Scheduler

The portfolio includes a **one-click meeting scheduler** that integrates directly with Google Calendar, making it easy for potential clients and collaborators to book time with me.

### Features:

- **🎯 Direct Google Calendar integration** - Opens Google Calendar with pre-filled meeting details
- **📧 Auto-attendee addition** - Automatically adds revanza.raytama@gmail.com as meeting attendee
- **⏰ Smart defaults** - Pre-sets meeting for next Monday at 10 AM (user can adjust)
- **📝 Professional details** - Includes meeting title and description about project discussions
- **🎨 Consistent design** - Matches portfolio theme with blue accent color and calendar icon
- **📱 Responsive placement** - Available on both homepage and about page

### Implementation:

- **Component**: `src/components/schedule-meeting.astro`
- **Integration**: Added to homepage call-to-action section and about page contact section
- **User Experience**: Single click opens Google Calendar with all meeting details pre-filled
- **Accessibility**: Includes proper ARIA attributes and focus management

This feature streamlines the client onboarding process by removing friction from meeting scheduling.

## 📝 Content Management

Content is managed through Sanity CMS, providing a user-friendly interface for managing:

- Blog posts (technical content)
- Case studies and client testimonials
- Service packages and pricing
- Company information and team details
- Media assets and project images

The content is fetched using GROQ queries and rendered using Portable Text components.

## 🌐 Deployment

### Deploying to Vercel (Recommended - Free Tier Compatible)

This portfolio is optimized for **Vercel's free tier** thanks to its static nature and client-side AI implementation. No serverless functions or server-side AI processing required!

1. Push your code to a Git repository (GitHub, GitLab, or Bitbucket)

2. Connect your repository to Vercel:

   - Go to [Vercel Dashboard](https://vercel.com/dashboard)
   - Click "Add New Project"
   - Import your repository
   - Configure the project settings:
     - Framework Preset: Astro
     - Build Command: `npm run build`
     - Output Directory: `dist`
     - Install Command: `npm install`

3. Add Environment Variables in Vercel:

   - Go to Project Settings > Environment Variables
   - Add the following variables:
     ```
     SANITY_PROJECT_ID=your_project_id
     SANITY_DATASET=production
     ```

4. Deploy Sanity Studio:

   - Create a new project in Vercel for Sanity Studio
   - Set the root directory to `.sanity`
   - Configure build settings:
     - Build Command: `npm run build`
     - Output Directory: `dist`
   - Add the same environment variables as above

5. Deploy your project:
   - Click "Deploy"
   - Vercel will automatically build and deploy your site

### Alternative: Deploy Sanity Studio Separately

If you prefer to deploy Sanity Studio separately:

1. Deploy Sanity Studio to [Sanity's hosting](https://www.sanity.io/manage):

   ```bash
   npm run sanity:deploy
   ```

2. Deploy your Astro site to Vercel as described above

### Post-Deployment

After deployment:

- Your main site will be available at `https://your-project.vercel.app`
- Sanity Studio will be available at:
  - `https://your-project.sanity.studio` (if using Sanity hosting)
  - or `https://your-sanity-studio.vercel.app` (if deployed to Vercel)
- AI chatbot will work immediately without additional setup (for WebGPU-supported browsers)

### Development Workflow

1. Local Development:

   ```bash
   # Terminal 1 - Main site
   npm run dev

   # Terminal 2 - Sanity Studio
   npm run sanity:dev
   ```

2. Production:
   - Content updates through Sanity Studio
   - Site rebuilds automatically when content changes
   - Vercel handles deployments automatically
   - AI chatbot runs client-side with no server dependencies

### Business Site Deployment Benefits

- **🆓 Free hosting**: Static site deployment = $0 hosting costs on Vercel
- **📊 No server dependencies**: Client-side AI = no backend costs
- **⚡ Fast loading**: Optimized for business conversion and user experience
- **🔍 SEO optimized**: JSON-LD schema for Google Business visibility
- **🔄 Auto-deployments**: Git-based workflow for easy updates

## 🎯 Browser Compatibility

### General Site:

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- **✅ Mobile browsers fully supported** for all site features

### AI Chatbot:

#### 🖥️ Desktop (Full AI Experience):

- Chrome 113+ (WebGPU required)
- Edge 113+ (WebGPU required)
- Firefox 113+ (WebGPU required)
- Safari: Limited support (WebGPU in development)

#### 📱 Mobile (FAQ Fallback Only):

- **⚠️ Limited AI functionality** - Basic FAQ system available
- All mobile browsers supported for FAQ mode
- For complete AI experience, please use desktop

**Important**: The AI chatbot requires WebGPU support which is not yet available on mobile devices. Mobile users will receive a helpful FAQ-based system that can answer basic questions about projects, skills, experience, and contact information.

_Note: The main portfolio site works perfectly on all devices; only the advanced AI chatbot features require desktop browsers._

## 📜 License

MIT License - feel free to use this project as inspiration for your own portfolio!
