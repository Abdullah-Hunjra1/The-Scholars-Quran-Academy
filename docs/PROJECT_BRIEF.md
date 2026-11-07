# The Scholars Quran Academy: Project Brief

## 1. Overview
Marketing website for **The Scholars Quran Academy**, an online academy offering live one-to-one Quran and Arabic classes for kids and adults, for students worldwide. Base: H-10, Islamabad, Pakistan. Primary goal: get parents and adult learners to **book a free trial** (via form or WhatsApp). Secondary goal: rank on Google for online Quran learning searches.

## 2. Scope
- **In scope now:** public marketing site only (UI, content, SEO, animations, free-trial form, contact form, WhatsApp button).
- **Out of scope now:** student dashboard, admin dashboard, authentication, payments, database. Do NOT build or stub these. The structure must simply make adding them later easy (see section 9).
- An existing Express/MongoDB backend exists separately. Do not connect to it now.

## 3. Tech stack
- Next.js (latest stable, App Router), TypeScript (strict), Tailwind CSS
- Motion (`framer-motion`) for animation
- `lucide-react` for UI icons (WhatsApp brand icon as inline SVG)
- Radix UI primitives only where accessible behaviour is needed (Dialog for mobile menu, Accordion for FAQ). No full component library, no shadcn defaults.
- `class-variance-authority`, `clsx`, `tailwind-merge`
- Forms (Phase 4): React Hook Form + Zod, submitted to a Next.js Route Handler. Email provider is decided in Phase 4. Secrets only via environment variables.
- `next/font/google`, `next/image`
- Do not add dependencies outside this list without asking.

## 4. Brand and design system

### Colors (define as design tokens in the Tailwind theme, never hardcode hex in components)
| Token | Hex | Use |
|---|---|---|
| ink-900 | #0F1A2B | hero, footer, dark sections |
| ink-800 | #172640 | cards on dark |
| gold-500 | #C8A24A | accents, hairlines, icons on dark, hover |
| gold-700 | #8A6A1A | gold text on ivory (verify contrast >= 4.5:1, darken if not) |
| ivory-50 | #FAF6EC | page background |
| ivory-100 | #F3ECDA | alternate section background |
| line | #E6DCC3 | borders and dividers on ivory |
| text | #1B2433 | body text |
| muted | #5B6475 | secondary text |
| whatsapp | #25D366 | WhatsApp button only |
| error / success | #B42318 / #1E7B4F | form states |

### Typography
- Headings: **Fraunces** (serif). Body and UI: **DM Sans**. Arabic text only: **Amiri** (`lang="ar" dir="rtl"`).
- Use normal website sizes. Do NOT use oversized headings.
- Body 16px, line-height 1.7 (lead paragraphs 18-20px). Minimum readable text 14px.
- H1 fluid 36px to 56px (line-height 1.1, letter-spacing -0.02em). H2 28px to 40px (1.2). H3 20px to 24px (1.3).
- Nav and buttons 15-16px, weight 500-600. Form inputs 16px on all screens.
- Max line length for paragraphs about 65-75 characters.

### Layout
- Container max width 1200px, padding 16px mobile / 24px tablet / 32px desktop.
- Section vertical padding 64px mobile / 96px desktop. Alternate ivory-50 and ivory-100 and ink-900 sections for rhythm.
- Radius is restrained: 8px for buttons and inputs, 12px for cards. No pill-shaped everything.
- Cards: white or ivory, 1px `line` border, no heavy shadows.

### Look and feel: must NOT look AI-generated
Avoid: gradients as the main visual idea, glassmorphism, blobs, emoji used as icons, the repeated "three rounded cards with gradient icon squares" pattern, generic stock photos, fake statistics, buzzword copy ("unlock your potential", "world-class", "revolutionary").
Use instead: strong ivory/navy contrast, serif editorial headings, thin gold hairlines, a subtle Islamic geometric pattern (SVG, low opacity, only in hero and footer), asymmetric layouts, generous whitespace, numbered steps with real content, restrained motion.

### Imagery
No random stock photos, no AI-generated faces. Use the academy logo, geometric patterns, typography, and the founder's photo when provided. Where an asset is missing, render a clearly labelled placeholder.

### Motion
- Short and subtle: 0.4-0.7s, ease `[0.22, 1, 0.36, 1]`, animate only `opacity` and `transform`.
- Scroll reveal once (`viewport once`, amount 0.2), small stagger for groups, hover lift 2-4px, FAQ accordion, navbar shadow on scroll, WhatsApp button pulse.
- Respect `prefers-reduced-motion` (use `MotionConfig reducedMotion="user"` and CSS media query).
- Above-the-fold animation must finish within about 600ms and must not delay LCP. No parallax, no scroll-jacking.

## 5. Sitemap
`/` Home, `/courses`, `/courses/[slug]`, `/about`, `/free-trial`, `/contact`, `/faq`, `/privacy-policy`, `/terms`, custom 404.
There is intentionally **no pricing page**. Fees are not public; they are discussed personally in a meeting during the free trial.

## 6. Business data and content rules
- All business data lives in `src/config/site.ts` and is imported everywhere. Never hardcode it in components.
  - Name: The Scholars Quran Academy. Short name: The Scholars.
  - WhatsApp (digits for wa.me): 923418466031. Display: +92 341 8466031.
  - Email: thescholarsquranacademy713@gmail.com
  - Address: H-10, Islamabad, Pakistan (the site says "online classes worldwide", never list foreign offices)
  - Instagram: https://www.instagram.com/scholarsquranacademy . Facebook URL: TODO(content).
  - Site URL from env `NEXT_PUBLIC_SITE_URL`.
- Language: English only (`<html lang="en">`).
- Tone: calm, respectful, clear, parent-friendly. Short sentences. No hype.
- Free trial: **3 days, free**.
- Courses (data in `src/data/courses.ts`): Noorani Qaida (Basic Qaida), Quran Reading with Tajweed, Quran Memorization (Hifz), Basic Arabic for Beginners, Quran Translation and Tafseer. Do not invent durations, prices or syllabi claims that are not generic and safe.
- Teachers: show **only the founder** (Quran tutor) for now. Name, bio and photo are placeholders marked TODO(content).
- **Never invent**: student counts, ratings, testimonials, awards, years of experience, certifications or Ijazah claims, office addresses abroad. Use only the facts in this brief.
- Claims needing owner confirmation (keep in config, marked TODO(confirm)): male and female tutors available; teaching languages English/Arabic/Urdu; founder qualifications; working hours.
- Do not generate Quran verses or hadith text from memory. The only Arabic allowed is the Bismillah: بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ . Any other ayah or hadith only if the owner supplies verified text with its reference.

## 7. SEO rules
- Target intents: online Quran classes, learn Quran online, online Quran teacher, Quran classes for kids, online Tajweed classes, online Hifz classes, learn Arabic online, Noorani Qaida online. Mention students in UK, USA, Canada, Australia and the Gulf naturally, never keyword-stuffed.
- Every page: unique `<title>` (max 60 chars), meta description (max 155), one H1, canonical URL, Open Graph and Twitter metadata via a shared `buildMetadata` helper. Title template: `%s | The Scholars Quran Academy`.
- JSON-LD: EducationalOrganization (site-wide), Course (course pages), FAQPage (FAQ), BreadcrumbList.
- `sitemap.ts` and `robots.ts`. Indexing is controlled by env `ALLOW_INDEXING` (default `false`) so the temporary `*.vercel.app` URL is not indexed. Set it to `true` only when the real domain is connected.
- Semantic headings, descriptive link text, meaningful `alt` text, internal links between courses, FAQ and the free-trial page.

## 8. Accessibility and performance
- Semantic landmarks, skip-to-content link, visible `focus-visible` rings, keyboard-accessible menu and accordion, WCAG AA contrast, labels on every form field, touch targets at least 44px, `aria-label` on icon-only buttons.
- `next/image` with proper `sizes`, `next/font` with `display: swap`, server components by default, `"use client"` only where needed, minimal client JavaScript.
- Target Lighthouse mobile 90+ in Performance, Accessibility, Best Practices and SEO.

## 9. Architecture (must stay expandable)
```
src/
  app/
    layout.tsx            root: <html>, <body>, fonts, MotionConfig, base metadata only
    globals.css
    not-found.tsx
    (marketing)/
      layout.tsx          Navbar + Footer + WhatsAppButton
      page.tsx            Home
      courses/page.tsx
      courses/[slug]/page.tsx
      about/page.tsx
      free-trial/page.tsx
      contact/page.tsx
      faq/page.tsx
      privacy-policy/page.tsx
      terms/page.tsx
    api/                  route handlers (Phase 4)
  components/
    ui/                   Button, Container, Section, SectionHeading, Badge, Accordion, form inputs
    layout/               Navbar, MobileMenu, Footer, WhatsAppButton, SkipLink
    sections/             page-specific sections, grouped by page (home/, courses/, ...)
    shared/               Reveal, GeometricPattern, Logo, JsonLd
  config/site.ts
  data/                   courses.ts, faqs.ts, navigation.ts, steps.ts
  lib/                    utils.ts (cn), seo.ts (buildMetadata)
  types/
```
Future dashboards will be added as route groups `(student)` and `(admin)` with their own layouts. Do not create them now. Marketing components must not depend on dashboard code.

## 10. Code quality rules
- TypeScript strict, no `any`, no unused code, absolute imports with `@/`.
- ESLint (Next core-web-vitals + TypeScript rules) and Prettier with the Tailwind plugin. Add `typecheck` script.
- Small focused components, content in `src/data`, business info in `src/config`, no copy-pasted blocks. Comments only where the reason is non-obvious.
- Conventional commits. Commit once per completed phase.

## 11. Deployment
Vercel. No hardcoded localhost URLs. Provide `.env.example` (`NEXT_PUBLIC_SITE_URL`, `ALLOW_INDEXING`, and mail variables later). Never commit secrets.

## 12. Phases
1. Setup, design system, global layout (Navbar, Footer, WhatsApp button)
2. Home page
3. Courses (list and detail), About, Free Trial page UI
4. Free-trial form, Contact form, email delivery
5. FAQ, legal pages, SEO (metadata, JSON-LD, sitemap, robots, OG image), animation polish, responsive and accessibility audit
