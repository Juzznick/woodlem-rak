# Woodlem Park School — Ras Al-Khaimah

Website for Woodlem Park School, Ras Al-Khaimah (Woodlem Education's 14th education venture).
Next.js 16 · React 19 · Tailwind CSS v4 · TypeScript.

```bash
npm install
npm run dev
```

## Editing content
- **All school details** (phone, email, address, academic year, socials, enquiry endpoint) live in `lib/site.ts`.
- Copy marked "Placeholder:" in the pages still needs real text.
- Images are in `public/images/` (`campus.jpg`, `campus-wide.jpg`, `admissions-poster.jpg`); social share image is `app/opengraph-image.jpg`.
- The logo mark is a vector redraw in `components/Logo.tsx` — swap in the official SVG if available.

## Enquiry form
Set `site.enquiryEndpoint` to the admissions leads system URL. Until then the form opens a pre-filled
email to the admissions inbox so no enquiry is lost.
