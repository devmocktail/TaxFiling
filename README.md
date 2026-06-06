# TaxEase — Income Tax Filing Service Website

A modern, responsive, professional website for an income tax filing company,
built with **Angular 20**, **Angular Material**, and **Bootstrap 5**.

> Fast, Secure and Affordable Tax Filing Services.

## ✨ Features

- **Angular 20** standalone components with the new `@if` / `@for` control flow
- **Lazy-loaded routes** (`loadComponent`) for every page
- **Signals** for reactive UI state (mobile menu, form success, submissions)
- **Angular Material** (M3 theming) — expansion-panel FAQ, form fields, select
- **Bootstrap 5** utilities + a custom SCSS design system
- Fully **responsive** for mobile, tablet and desktop
- Modern animations, hover effects and a custom colour theme
- **Floating WhatsApp button** with pulse animation and pre-filled message
- **Reactive contact form** with full validation (no backend — local state only)

## 🎨 Design Tokens

| Token       | Value     |
| ----------- | --------- |
| Primary     | `#2563EB` |
| Secondary   | `#10B981` |
| Accent      | `#F59E0B` |
| Background  | `#F8FAFC` |
| Headings    | Poppins   |
| Body        | Inter     |

## 📄 Pages

| Route       | Page     | Highlights                                                       |
| ----------- | -------- | --------------------------------------------------------------- |
| `/`         | Home     | Hero, Features, Why Choose Us, Stats, Testimonials, FAQ, CTA     |
| `/about`    | About    | Intro, Mission, Vision, Values, Team overview                   |
| `/services` | Services | 5 service cards with "Learn More", 4-step process               |
| `/contact`  | Contact  | Validated reactive form + contact info + success state          |

## 📁 Project Structure

```
src/
├── index.html
├── main.ts
├── styles.scss                 # Global design system + Material theme
└── app/
    ├── app.component.{ts,html,scss}
    ├── app.config.ts           # Router, animations, scrolling providers
    ├── app.routes.ts           # Lazy-loaded routes
    ├── pages/
    │   ├── home/
    │   ├── about/
    │   ├── services/
    │   └── contact/
    └── shared/
        ├── components/
        │   ├── navbar/         # Sticky header + mobile hamburger
        │   ├── footer/         # Company info, quick links, socials
        │   └── whatsapp-button/# Floating animated WhatsApp FAB
        ├── data/
        │   └── site-content.ts # Centralised, typed site content
        └── models/
            └── site.models.ts  # Shared interfaces
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** `^20.19.0`, `^22.12.0`, or `^24.x` (required by Angular 20)
- **npm** 10+

> ⚠️ Angular 20 does not support odd-numbered Node releases (e.g. Node 21).
> If you are on Node 21, switch to an LTS version (20 or 22) before installing —
> for example with [nvm](https://github.com/coreybutler/nvm-windows) on Windows:
> `nvm install 22 && nvm use 22`.

### Install & Run

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm start
# → open http://localhost:4200

# 3. Production build
npm run build
# → output in dist/taxease
```

## 🔧 Tech Stack

- Angular 20 · TypeScript 5.8
- Angular Material 20 (`@angular/material`, `@angular/cdk`)
- Bootstrap 5.3 (CSS utilities)
- SCSS with CSS custom properties
- Google Fonts: Poppins + Inter · Material Symbols (icons)

## 📝 Notes

- The contact form **does not** connect to a backend. Submissions are kept in
  component-local signal state (`submissions`) and a success message is shown
  before the form resets — exactly as specified.
- The WhatsApp button opens `https://wa.me/919876543210` with a pre-filled
  enquiry message. Update the number/message in
  [`src/app/shared/data/site-content.ts`](src/app/shared/data/site-content.ts).
