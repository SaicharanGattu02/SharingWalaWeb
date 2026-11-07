# SharingWala (Share2Go) Web Platform

> A premium, production-grade Next.js website introducing, promoting, and supporting the **SharingWala (Share2Go)** mobile carpool & bikepool application.

[![Framework: Next.js 14](https://img.shields.io/badge/Framework-Next.js_14-black?style=flat&logo=next.js)](https://nextjs.org/)
[![Language: TypeScript](https://img.shields.io/badge/Language-TypeScript-blue?style=flat&logo=typescript)](https://www.typescriptlang.org/)
[![Styling: Tailwind CSS](https://img.shields.io/badge/Styling-Tailwind_CSS-38bdf8?style=flat&logo=tailwindcss)](https://tailwindcss.com/)
[![Animation: Framer Motion](https://img.shields.io/badge/Animation-Framer_Motion-purple?style=flat)](https://www.framer.com/motion/)

---

## Architecture Overview

```
                      Flutter Mobile App (Share2Go)
                                  │
                                  ▼
                     SharingWala Core API
                  (https://api.sharingwala.com/api/v1)
                                  ▲
                                  │ (Contact & Support API)
                                  │
                      SharingWala Next.js Website
                       (Next.js + TypeScript + Tailwind)
                                  │
                                  ├── 1. Home (/)
                                  ├── 2. About Us (/about)
                                  ├── 3. Features & Safety (/features)
                                  ├── 4. How It Works (/how-it-works)
                                  ├── 5. Explore Stranger Trips (/explore)
                                  ├── 6. Download App Hub (/download)
                                  ├── 7. Contact Us (/contact)
                                  ├── 8. Help & Support (/support)
                                  ├── 9. Searchable FAQ (/faq)
                                  ├── 10. Privacy Policy (/privacy)
                                  ├── 11. Terms & Conditions (/terms)
                                  ├── 12. Cookie Policy (/cookies)
                                  ├── 13. Safety Disclaimer (/disclaimer)
                                  ├── 14. Community Guidelines (/community-guidelines)
                                  ├── 15. Account Deletion (/account-deletion)
                                  ├── 16. Editorial Policy (/editorial-policy)
                                  ├── 17. Commuter Blog (/blog, /blog/[slug])
                                  └── 18. Custom 404 (/not-found)
```

---

## Getting Started

### Prerequisites
- **Node.js**: v18.18.0 or newer (v20+ recommended)
- **npm** or **pnpm**

### Installation
```bash
cd d:\node_projects\SharingWalaWebSite
npm install
```

### Development Mode
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build & Verification
```bash
npm run build
npm run start
```

---

## Technical SEO Implementation

1. **Structured Data (JSON-LD)**:
   - `Organization` on root layout
   - `MobileApplication` on root layout
   - `FAQPage` on `/faq`
   - `Article` on `/blog/[slug]`
   - `BreadcrumbList` on all sub-pages
2. **Metadata API**:
   - Unique title templates, meta descriptions, Open Graph, and Twitter Cards on every page.
3. **Dynamic XML Sitemap & Robots**:
   - Auto-generated at `/sitemap.xml` and `/robots.txt`.

---

## Deployment (Vercel & Domain Setup)

1. **Deploy to Vercel**:
   ```bash
   npm i -g vercel
   vercel
   ```
2. **Domain Configuration**:
   - In your Vercel Dashboard, navigate to **Settings ➔ Domains**.
   - Add `sharingwala.com` and `www.sharingwala.com`.
   - Set up the DNS records (A Record: `76.76.21.21` / CNAME: `cname.vercel-dns.com`).

---

## License & Compliance
Copyright © 2026 SharingWala Technologies Private Limited. All rights reserved.
Operating under peer-to-peer non-commercial vehicle cost-sharing guidelines.

