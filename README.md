# Dr. Sharmin Jahan Mim: Portfolio

## Setup
    npm install
    npm run dev        # http://localhost:5173
    npm run build      # production build in dist/
    npm run preview    # preview the production build locally

## Deploy
- Vercel: use `npm run build` as the build command and `dist` as the output directory.
- Other static hosts: build with `npm run build` and upload the contents of `dist/`.
- The site has no client-side routes, so no rewrite rules are required.

## Edit content
- All text, contact details, schedule and services: `src/data/site.jsx`
- Photo (optional): save her ORIGINAL photo as `public/images/doctor.jpg`, then set `photo` to `/images/doctor.jpg` in `src/data/site.jsx`. Do not edit or regenerate her face.
- Replace the placeholders marked PLACEHOLDER (phone, hospital address, map query, social links).
- Colours/fonts: the `@theme` block in `src/index.css`.
- Booking form has no backend: it validates, then opens an email to the doctor. Connect Formspree/EmailJS later if wanted.
