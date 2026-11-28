# The Scholars Quran Academy

A modern, responsive marketing website for **The Scholars Quran Academy**, an online learning platform offering live one-to-one Quran and Arabic classes for children and adults worldwide.

The website provides detailed course information, introduces the academy and its teaching approach, and helps parents and learners book a free 3-day trial through an online form, WhatsApp, or email.

**Live Website:** https://the-scholars-quran-academy.vercel.app/

---

## About the Project

The Scholars Quran Academy website is designed to establish a professional online presence for the academy while making it easy for students and parents to explore courses and get started.

The focus was on creating a clean, trustworthy, and accessible experience with clear navigation, conversion-focused sections, and simple communication options.

## Features

- **Complete Marketing Website:** Home, Courses, About, Free Trial, Contact, FAQ, Privacy Policy, and Terms of Use.
- **Course Details:** Dedicated pages for five Quran and Arabic learning programs.
- **Free Trial Booking:** Validated trial request form with server-side email delivery.
- **Contact Form:** Allows visitors to send inquiries directly to the academy.
- **WhatsApp Integration:** Floating WhatsApp button and prefilled contact messages.
- **Email Integration:** Form submissions delivered through Resend.
- **Form Validation:** React Hook Form and Zod for client-side and server-side validation.
- **Spam Protection:** Honeypot fields to reduce automated form submissions.
- **Technical SEO:** Dynamic metadata, sitemap, robots.txt, Open Graph, and structured data.
- **Accessibility:** Keyboard navigation, visible focus states, accessible forms, and reduced-motion support.
- **Responsive Design:** Optimized layouts for desktop, tablet, and mobile devices.
- **Maintainable Architecture:** Centralized business configuration, course content, FAQs, and navigation data.
- **Custom 404 Page:** Branded not-found experience.

## Screenshots

### Homepage

![Homepage](<img width="886" height="412" alt="homepage" src="https://github.com/user-attachments/assets/d79f2674-8a26-4a2c-8a97-31fd71038493" />)

### Courses

![Courses](<img width="508" height="406" alt="SA courses" src="https://github.com/user-attachments/assets/5edbe3a8-b74d-4bae-b282-497c0e5f14c2" />)

### Course Details

![Course Details](<img width="510" height="412" alt="SA course-details" src="https://github.com/user-attachments/assets/f7105b30-f182-44a4-b65f-48f85dd51799" />)

### Free Trial

![Free Trial](<img width="489" height="408" alt="SA free-trial" src="https://github.com/user-attachments/assets/3d80ad96-5038-4fc2-aeaf-b6aee85af392" />)

### Contact

![Contact Page](<img width="529" height="410" alt="SA Contact" src="https://github.com/user-attachments/assets/8ee137d8-5b58-4efd-a74b-1a2ae0b9e738" />)

---

## Tech Stack

| Category | Technologies |
| --- | --- |
| Framework | Next.js 16 (App Router) |
| Frontend | React, TypeScript |
| Styling | Tailwind CSS v4 |
| UI Utilities | Radix UI, CVA, clsx, tailwind-merge |
| Animations | Motion |
| Forms | React Hook Form, Zod |
| Email | Resend |
| Icons | Lucide React |
| Fonts & Images | next/font, next/image |
| Deployment | Vercel |

## Pages & Routes

| Route | Description |
| --- | --- |
| `/` | Homepage with hero, courses, teaching approach, and FAQs |
| `/courses` | Overview of all five available courses |
| `/courses/[slug]` | Individual course details and learning outcomes |
| `/about` | Academy introduction, teaching principles, and founder |
| `/free-trial` | Free 3-day trial booking form |
| `/contact` | Contact information and inquiry form |
| `/faq` | Frequently asked questions |
| `/privacy-policy` | Privacy policy |
| `/terms` | Terms of use |
| Custom 404 | Custom not-found page |

## Getting Started

### Prerequisites

- Node.js 20.9 or later
- npm

### Installation

```bash
# Clone the repository
git clone https://github.com/Abdullah-Hunjra1/the-scholars-quran-academy.git

# Navigate to the project directory
cd the-scholars-quran-academy

# Install dependencies
npm install

# Create environment file
cp .env.example .env.local

# Start development server
npm run dev
```

For Windows PowerShell:

```powershell
Copy-Item .env.example .env.local
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Environment Variables

Create a `.env.local` file in the project root and configure the following variables:

| Variable | Required | Description |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Production | Public website URL used for SEO and canonical links |
| `ALLOW_INDEXING` | No | Enables search engine indexing when set to `true` |
| `RESEND_API_KEY` | For email delivery | Resend API key |
| `MAIL_FROM` | No | Sender email address |
| `MAIL_TO` | For email delivery | Destination inbox for form submissions |

See `.env.example` for the required configuration format.

**Note:** During development, form submissions can be tested without an API key, but emails will not actually be delivered.

For production email delivery, configure a verified sending domain in Resend.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Creates a production build |
| `npm run start` | Runs the production server |
| `npm run lint` | Runs ESLint |
| `npm run typecheck` | Runs TypeScript type checking |

## Project Structure

```text
src/
├── app/
│   ├── (marketing)/
│   │   ├── courses/
│   │   ├── about/
│   │   ├── free-trial/
│   │   ├── contact/
│   │   ├── faq/
│   │   ├── privacy-policy/
│   │   └── terms/
│   ├── api/
│   │   ├── trial/
│   │   └── contact/
│   ├── layout.tsx
│   ├── sitemap.ts
│   └── robots.ts
├── components/
│   ├── ui/
│   ├── layout/
│   ├── sections/
│   ├── forms/
│   └── shared/
├── config/
│   └── site.ts
├── data/
├── lib/
└── types/

docs/
└── PROJECT_BRIEF.md

public/
└── brand/
```

## SEO & Performance

The project includes several SEO and accessibility considerations:

- Unique page titles and descriptions.
- Centralized metadata generation.
- XML sitemap and configurable robots.txt.
- Open Graph metadata and social sharing image.
- JSON-LD structured data for educational organization, courses, breadcrumbs, and FAQs.
- Semantic HTML and accessible navigation.
- Optimized fonts and images.
- Reduced-motion support.

Search engine indexing is disabled by default to prevent temporary preview deployments from appearing in search results.

## Deployment

The project is configured for deployment on [Vercel](https://the-scholars-quran-academy.vercel.app/).

1. Push the project to GitHub.
2. Import the repository into Vercel.
3. Configure the environment variables.
4. Deploy the application.
5. Set the production website URL in `NEXT_PUBLIC_SITE_URL`.
6. Enable indexing using `ALLOW_INDEXING=true` once the real domain is ready.
7. Configure and verify your sending domain in Resend.

## Future Improvements

- Student dashboard and authentication.
- Admin dashboard for managing students and inquiries.
- Integration with the existing Express and MongoDB backend.
- Automated trial confirmation emails.
- Analytics and visitor tracking.

## Author

**Abdullah Iftikhar**

Full Stack MERN Developer | Founder at ABD Developers

- GitHub: [@Abdullah-Hunjra1](https://github.com/Abdullah-Hunjra1)
- Portfolio: [Visit Portfolio](https://abdullah-s-portfolio-one.vercel.app/)
- LinkedIn: [Connect on LinkedIn](https://www.linkedin.com/in/abdullah-jutt-8194bb279/)

Built with ❤️ by **[ABD Developers]**.

## License

This project is proprietary and all rights are reserved.

Unauthorized copying, modification, distribution, or reuse of this project's source code is prohibited.
