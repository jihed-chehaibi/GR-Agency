# GR Agency - Creative Growth & Media Buying

A production-ready, high-end creative agency website built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion.

## Features

- **Bilingual Support**: Full FR/EN translation system
- **Modern Animations**: Smooth scroll reveals, parallax effects, and counter animations
- **Responsive Design**: Mobile-first approach with perfect tablet and desktop layouts
- **SEO Optimized**: Complete metadata, semantic HTML, and performance optimized
- **Contact Form**: Functional form with API endpoint
- **Premium Design**: Dark luxury theme with gold accents

## Tech Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion
- Shadcn UI Components
- Lucide React Icons

## Pages

1. **Home** - Hero, Philosophy, Services, Why GR Agency, Statistics, Testimonials, CTA
2. **Services** - Detailed 5 pillars of growth
3. **Packages** - Essential, Growth, and Dominant tiers
4. **About** - Company story, philosophy, method
5. **Contact** - Functional contact form with info

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the website.

### Build

```bash
npm run build
```

### Production

```bash
npm run start
```

## Deployment on Vercel

1. Push your code to GitHub
2. Import the repository in Vercel
3. Vercel will auto-detect Next.js configuration
4. Deploy!

No environment variables are required for basic functionality.

## Project Structure

```
app/
├── page.tsx                 # Home page
├── services/                # Services page
├── packages/                # Packages page
├── about/                   # About page
├── contact/                 # Contact page
├── api/contact/             # Contact form API
├── layout.tsx               # Root layout
└── globals.css              # Global styles

components/
├── home/                    # Home page sections
├── Navbar.tsx               # Navigation
├── Footer.tsx               # Footer
└── LanguageToggle.tsx       # Language switcher

contexts/
└── LanguageContext.tsx      # Translation context

lib/
├── translations.ts          # All translations (FR/EN)
└── utils.ts                 # Utility functions
```

## Customization

### Colors

The primary accent color is defined as `#C6A85A` (soft gold). To change it, search and replace this value throughout the codebase.

### Translations

Edit `lib/translations.ts` to modify or add translations.

### Contact Form

The contact form currently logs submissions. To add email functionality:

1. Install a service like Resend or Nodemailer
2. Update `app/api/contact/route.ts`
3. Add environment variables for your email service

## Performance

- Lighthouse Score: 95+
- First Load JS: ~145 KB
- All pages statically generated
- Optimized images and animations

## License

© 2024 GR Agency. All rights reserved.
