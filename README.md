# Karan Clinic (Etawah, U.P.) — Multi-Specialty Clinic Website

A responsive, bilingual (**English & Hindi**) multi-page website for **Karan Clinic**, ready to host on **GitHub Pages**.

## Why GitHub Pages Shows a White Page (and How to Fix It)
A React/Vite project cannot run directly from the raw root `index.html` (`src/main.tsx`) because browsers do not execute `.tsx` files without building first.

This repository includes **two ready-to-use ways** to host on GitHub Pages with zero white-screen errors:

### Method 1 (Easiest — Already Pre-Built): Branch `/docs` Folder
1. Push all files (including the `docs/` folder) to your GitHub repository.
2. Open your repository on GitHub → **Settings** → **Pages**.
3. Under **Build and deployment → Source**, choose **Deploy from a branch**.
4. Select Branch: **`main`** and Folder: **`/docs`** (not `/ (root)`), then click **Save**.
5. Wait 1–2 minutes and refresh your GitHub Pages link.

### Method 2 (Automatic on Every Edit): GitHub Actions
1. Open your repository on GitHub → **Settings** → **Pages**.
2. Under **Build and deployment → Source**, select **GitHub Actions**.
3. The included `.github/workflows/deploy.yml` file will automatically run `npm install && npm run build` and publish `dist/` whenever you push to `main` or `master`.

## Customizing Clinic Details
Update the clinic phone number, WhatsApp number, Etawah address, map coordinates, doctors, treatments, and ward info in `src/data/clinicData.ts`, then run:
```bash
npm install
npm run build
npx vite build --outDir docs
```
