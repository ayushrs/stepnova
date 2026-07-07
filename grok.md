# Stepnova Pvt Ltd — Premium Portfolio Website

> Built with Next.js • Superior to https://www.camelliagroup.co.in

## Project Overview

**Company**: Stepnova Pvt Ltd  
**Locations**: Bhilwara & Jaipur, Rajasthan  
**Website Type**: Multi-page premium corporate portfolio website

Stepnova Pvt Ltd is a distinguished Rajasthan-based conglomerate focused on crafting timeless, high-quality developments across hotels, education and healthcare. With strong roots in Bhilwara and Jaipur, the company delivers projects that combine heritage aesthetics, modern engineering, and responsible growth.

### Why This Website Is Better Than the Competitor

The competitor (Camellia Group) site is functional but dated:
- PHP-based pages with heavy layout
- Limited interactivity and animations
- Repetitive testimonial section
- Poor mobile experience
- Generic stock imagery feel
- No modern project gallery or filtering

**Our advantages**:
- Modern Next.js 16 + App Router + TypeScript + Tailwind 4
- Elegant Rajasthan-inspired premium design (deep navy, warm gold, cream)
- Rich micro-interactions with Framer Motion
- Fully responsive with beautiful mobile menu
- Multi-page architecture with dynamic project pages
- Interactive project gallery with filters + search + modal details
- Real office location emphasis on Bhilwara and Jaipur
- Professional leadership showcase + company milestones
- Functional contact form with validation + success states
- Fast, accessible, SEO-optimized, production-ready
- Smooth scrolling, sticky navigation, beautiful cards, stats counters
- Superior visual hierarchy and whitespace

---

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript (strict)
- **Styling**: Tailwind CSS v4 + custom design tokens
- **Animations**: Framer Motion
- **Icons**: Lucide-react
- **Form Handling**: React Hook Form patterns + native state (or extendable)
- **Other**: Next.js Image optimization, responsive images, metadata API

---

## Modern File & Directory Structure

```
Portfolio/
├── app/
│   ├── layout.tsx                 # Root layout: metadata, fonts, Navbar + Footer wrapper
│   ├── page.tsx                   # Home — Hero, Businesses teaser, Featured Projects, Stats, Locations, Testimonials, CTA
│   ├── about/
│   │   └── page.tsx               # Full story, Vision/Mission, Leadership, Milestones, Values, Locations
│   ├── businesses/
│   │   └── page.tsx               # Detailed verticals page with deep cards and links
│   ├── projects/
│   │   ├── page.tsx               # Master projects gallery (filters: All / Residential / Commercial / Hospitality / Infrastructure)
│   │   └── [slug]/
│   │       └── page.tsx           # Individual project page — hero image, specs, gallery, description, location, CTA
│   ├── contact/
│   │   └── page.tsx               # Elegant contact form, offices info, embedded map, quick links
│   ├── components/                # All reusable components (modern colocated structure)
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   ├── Hero.tsx
│   │   ├── SectionHeading.tsx
│   │   ├── BusinessCard.tsx
│   │   ├── ProjectCard.tsx
│   │   ├── Testimonial.tsx
│   │   ├── Stats.tsx
│   │   ├── LocationMap.tsx
│   │   ├── ProjectModal.tsx       # For quick view on projects listing
│   │   ├── ContactForm.tsx
│   │   └── ui/
│   │       ├── Button.tsx
│   │       └── Card.tsx
│   ├── lib/
│   │   └── utils.ts               # cn(), format, constants
│   └── globals.css                # Design tokens, elegant typography, component styles, responsive utilities
├── public/
│   ├── images/                    # Project photos, team photos, office shots (use high-quality royalty-free)
│   └── favicon.ico
├── grok.md
├── next.config.ts
├── tsconfig.json
├── package.json
└── README.md
```

### Key Principles of This Structure
- Everything under `app/` uses modern Next.js routing
- Components are colocated and reusable
- Projects use dynamic routes (`/projects/[slug]`) for SEO-friendly deep links
- Clean separation of layout, data, and UI
- Easy to extend with more verticals or project pages

---

## Planned Pages & Key Sections

### 1. Home (`/`)
- Premium hero with powerful tagline + dual location badges (Bhilwara | Jaipur)
- Quick nav to businesses + "Explore Projects"
- Our Businesses overview (4 elegant cards)
- Featured Projects grid (6 projects with hover effects)
- Impact Stats (animated counters): Projects Delivered, Sq Ft, Cities, Years
- Presence in Rajasthan (Bhilwara & Jaipur offices with highlights)
- Client Testimonials (smooth carousel)
- Final CTA banner to Contact

### 2. About (`/about`)
- Hero with brand story
- Our Journey / Timeline of Milestones
- Vision, Mission & Values
- Leadership Team (6–8 executives) with photos + bios
- The Stepnova Difference (why us)
- Our Footprint: Bhilwara + Jaipur offices with details

### 3. Businesses / Verticals (`/businesses`)
- Detailed view of four pillars:
  1. Real Estate Development
  2. Luxury Hospitality
  3. Commercial & Mixed-Use
  4. Sustainable Infrastructure
- Each vertical has key highlights, signature projects, and "View Projects" CTA

### 4. Projects (`/projects`)
- Filterable + searchable gallery
- Categories: All, Residential, Commercial, Hospitality, Infrastructure
- Grid of beautiful Project Cards (image, title, location, category tag, short desc)
- Click opens either modal preview OR navigates to `/projects/[slug]`
- Dynamic detail pages with:
  - Large hero
  - Project specs (Area, Completion, Units, Status)
  - Full description + features
  - Image gallery grid
  - Location map / address
  - "Enquire about this project" button linking to contact (with prefill optional)

### 5. Contact (`/contact`)
- Beautiful two-column layout
- Professional contact form (Name, Email, Phone, Subject, Message, Project interest dropdown)
- Form validation + success toast + reset
- Direct contact details + WhatsApp / Phone links
- Two office addresses:
  - Bhilwara Headquarters
  - Jaipur Corporate Office
- Embedded Google Maps (or clean iframe + static elegant map)

---

## Design System (Premium Rajasthan Aesthetic)

**Colors**:
- `#0A192F` — Deep Navy (primary)
- `#C5A46E` — Heritage Gold (accent)
- `#F8F5F0` — Warm Cream (background)
- `#1E2937` — Slate for text
- `#B4533C` — Terracotta accent (subtle)

**Typography**:
- Headings: Elegant sans + subtle tracking (Geist + Playfair Display optional)
- Body: Clean readable Geist

**Motion**:
- Subtle entrance animations
- Card lift + image scale on hover
- Smooth page transitions where appropriate

**Experience Goals**:
- Loads instantly
- Every interaction feels intentional and luxurious
- Works perfectly on mobile, tablet, desktop
- Clear visual storytelling of Rajasthan elegance + modern excellence

---

## Development Commands

```bash
npm run dev          # Start development server
npm run build        # Production build
npm run start        # Run production build
npm run lint         # Lint
```

---

## Next Steps (Implementation Order)

1. ✅ Project created + grok.md
2. Add dependencies
3. Create shared layout (Navbar + Footer)
4. Home page
5. About page
6. Projects system (listing + dynamic)
7. Businesses page
8. Contact page + working form
9. Polish + images + accessibility + SEO + favicon
10. Final build verification

---

## Content Notes

- All content is original and premium tone
- Rajasthan pride: Use references to local heritage, forts, craftsmanship, desert elegance
- Accurate locations: Emphasize offices in Bhilwara (HQ) and Jaipur
- Projects are fictional but realistic (names like "Stepnova Heritage Palace", "Stepnova Global Academy", etc.)

---

**This is the definitive reference for the project.**

---

## Current Status (Completed)

✅ grok.md created first with full plan  
✅ Modern Next.js 16 + TypeScript + Tailwind v4  
✅ Full multi-page portfolio: Home, About, Businesses, Projects (list + dynamic details), Contact  
✅ Premium Rajasthan-inspired design far superior to Camellia Group  
✅ Working interactive contact form with validation + Sonner toasts  
✅ Animated counters, carousels, hover states, modals  
✅ Responsive with elegant mobile menu  
✅ Clean component structure & dynamic project pages  
✅ Fully builds in production

To start the dev server:
```bash
npm run dev
```
