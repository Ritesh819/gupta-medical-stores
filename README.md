# GUPTA MEDICAL STORES — Pharmacy Website

A modern, responsive single-page pharmacy website built for **GUPTA MEDICAL STORES** (*Master Sahab / Motilal Ji Ka Dwaakhana*), Tamkuhi Raj, Kushinagar, Uttar Pradesh.

## Business Details Used

- **Business Name:** GUPTA MEDICAL STORES
- **Local Identity:** Master Sahab / Motilal Ji Ka Dwaakhana
- **Address:** Main Road, Beside CHC/Government Hospital, Tamkuhi Raj, Kushinagar, Uttar Pradesh – 274407
- **Phone:** 07054152619
- **Google Rating:** 4.9/5 (85 Reviews)
- **Listed Service:** Medicine Delivery
- **Listed Closing Time:** 10 PM

## Technology Stack

- **Framework:** Next.js (App Router)
- **UI Library:** React.js (JavaScript / JSX — no TypeScript)
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Icons:** Lucide React

## Project Structure

```text
src/
├── app/
│   ├── globals.css
│   ├── layout.js
│   └── page.js
├── components/
│   ├── AboutSection.jsx
│   ├── ContactLocationSection.jsx
│   ├── Footer.jsx
│   ├── GoogleReviewsSection.jsx
│   ├── Header.jsx
│   ├── HeroSection.jsx
│   ├── MedicineCategories.jsx
│   ├── MotionPrimitives.jsx
│   ├── PharmacyLogo.jsx
│   ├── ServicesSection.jsx
│   ├── TrustStrip.jsx
│   └── WhyChooseSection.jsx
└── lib/
    └── pharmacyData.js
public/
└── images/
```

## Local Development

1. Install dependencies:

   ```bash
   npm install
   ```

2. Run the development server:

   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Production Build

```bash
npm run build
npm run start
```

## Deploying to Vercel

1. Push this repository to GitHub.
2. Import the repository in [Vercel](https://vercel.com/).
3. Vercel automatically detects Next.js and runs `npm run build`. No extra environment variables are required.
