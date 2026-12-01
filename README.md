# Karan Clinic — Multi-Specialty Clinic Website

A responsive, multi-page React + Vite + Tailwind CSS website for **Karan Clinic**, ready to run locally or deploy as a static site on **GitHub Pages**, **Vercel**, or **Netlify**.

## Pages Included
- **Home (`#home`)**: Clinic hero overview, trust metrics, treatments preview, why choose us, specialist doctors, patient reviews, and wards summary.
- **Treatments (`#treatments`)**: Searchable & category-filterable directory of diseases and medical conditions treated.
- **Doctors & About (`#doctors`)**: Clinic background, medical team profiles, OPD schedules, and core care pillars.
- **Wards & Facilities (`#wards`)**: General Ward, Semi-Private Rooms, Private Deluxe Suites, ICU, Maternity & Neonatal Ward, 24/7 Emergency Bay, Pathology Lab, and In-House Pharmacy.
- **Appointments & Enquiry (`#appointments`)**: Validated Appointment Booking form and General Enquiry form with instant WhatsApp confirmation.
- **Contact & Map (`#contact`)**: Phone & emergency helplines, OPD timings, embedded location map, Turn-by-Turn Google Maps directions, and quick enquiry form.

## Customizing Clinic Details
All clinic contact details, WhatsApp number, map coordinates, doctors, treatments, and ward information are centralized in:
- `src/data/clinicData.ts`

## Local Development
```bash
npm install
npm run dev
```

## Build & Host on GitHub Pages
1. Run the production build:
   ```bash
   npm install
   npm run build
   ```
2. The static output is generated in the `dist/` folder with relative asset paths (`base: './'` in `vite.config.ts`) and hash-based multi-page routing (`#home`, `#treatments`, etc.) so sub-pages work cleanly on GitHub Pages without 404 errors.
3. Push the project to your GitHub repository and either:
   - Deploy the `dist/` folder to the `gh-pages` branch, or
   - Enable **Settings → Pages → GitHub Actions** using Vite's standard static build workflow.
