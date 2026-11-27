# HomeCraft — Premium Multi-Page Website

A responsive, multi-page HomeCraft architecture and home-contracting website prototype built with vanilla HTML, CSS, and JavaScript. It intentionally has no build step or npm dependencies.

## Run locally

Requirements: Node.js 18+

```bash
npm start
```

Open **http://localhost:4173**.

The included `server.mjs` serves the website and provides client-side route fallback, so routes such as `/services`, `/projects`, `/about`, and `/get-a-quote` load directly.

## Included pages

- `/` — Home
- `/services` — Services overview
- `/services/:slug` — Individual service details
- `/about` — About HomeCraft
- `/pricing` — Pricing approach
- `/projects` — Filterable project portfolio
- `/projects/:slug` — Individual project detail
- `/testimonials` — Client stories
- `/blog` — Searchable and filterable journal
- `/blog/:slug` — Blog article
- `/contact` — Contact form
- `/get-a-quote` — Four-step quote enquiry form
- `/privacy-policy` and `/terms-of-service`
- Any unknown route — Custom 404 page

## Design and interaction notes

- Responsive layouts for desktop, tablet, and mobile.
- HomeCraft charcoal, champagne-gold, and warm-ivory visual system.
- Lenis smooth scrolling is loaded from jsDelivr when available; native smooth scrolling is the fallback.
- Page transitions use the browser View Transitions API where available, with a CSS fallback.
- Scroll reveal animations use IntersectionObserver and respect reduced-motion preferences.
- Service and project navigation, project filters, blog category/search filters, testimonial controls, FAQ accordions, mobile menu, and multi-step quote form are interactive.

## Before production launch

This is a fully navigable front-end prototype. Replace the clearly marked demonstration content with verified company information:

- Business address, phone, email, hours, licensing, certifications, statistics, and team details.
- Real project case studies and approved testimonials.
- Final pricing or quote-only policy.
- Licensed brand imagery and final project photography.
- Real video URL for the hero/media play control.
- Backend endpoint or CRM/email integration for contact and quote forms.
- Jurisdiction-specific privacy policy and terms reviewed by a qualified professional.

The forms currently validate in the browser and show an honest demo-state message; they do not transmit or store submitted information.

## Main files

- `index.html` — App shell and metadata
- `styles.css` — Complete design system and responsive styles
- `app.js` — SPA routes, page content, interactions, and Lenis initialization
- `server.mjs` — Zero-dependency local server with route fallback
- `reference-board.png` — Supplied UI/UX visual reference (for project reference only)
