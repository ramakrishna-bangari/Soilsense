# Agritekh – Soil Sense 🌱

> **Understand Your Soil. Make Better Farming Decisions.**

An early-stage student startup venture concept and modern frontend demonstration built for small and medium-scale farmers in India, with a specific regional focus on Telangana (Warangal, Karimnagar, Nalgonda, Khammam).

---

## 🌾 Project Overview

- **Startup Name:** Agritekh
- **Product Name:** Soil Sense
- **Focus:** Turning complex, technical laboratory soil-test reports into plain-language explanations, crop-specific guidance, and field-wise seasonal health tracking.
- **Stage:** Early-Stage Student Prototype Demonstration (Academic & Research Concept).

> **Important Disclosure:** This is a frontend demonstration only. The platform is not commercially operational, and the recommendations and data points are representative mock models designed to demonstrate UX and product value.

---

## 🛠️ Technology Stack

- **React 18** + **Vite** (Blazing fast client-side application)
- **TypeScript** (Strict types for soil metrics, crop profiles, and seasonal trajectories)
- **Tailwind CSS** (Custom palette: Forest Green, Fresh Leaf Green, Warm Off-White `#FAFAF6`, Subtle Amber/Gold Accents)
- **Lucide React** (Crisp modern iconography)
- **Zero Backend / Server Dependencies** (100% Client-Side Mock Data Engine)

---

## ✨ Key Features & Highlights

1. **Sticky Modern Navigation Bar**
   - Brand logo with sprout badge and "Soil Sense" indicator.
   - Quick navigation: Home, How It Works, Problem & Solution, Live Demo, Features, About, Contact.
   - Action CTAs for sample testing and early pilot community access.
   - Responsive mobile navigation drawer.

2. **Split Hero Section**
   - Impactful headline: *"Understand Your Soil. Grow With Confidence."*
   - Interactive micro-preview dashboard card showing real-time score calculation and nutrient gauges for Telangana soil profiles.
   - Highlights: **Simple Soil Reports**, **Crop-Specific Guidance**, **Soil Health Tracking**.

3. **Problem Section: "Good Farming Starts With Understanding Your Soil"**
   - 4 Interactive Cards depicting real-world smallholder friction:
     - Technical laboratory jargon (EC, ppm, meq/100g)
     - Hidden nutrient deficiencies diagnosed too late
     - Confusing one-size-fits-all fertilizer habits
     - Lost long-term soil memory due to paper slips
   - Interactive Before/After toggle showing traditional paper slip vs. Soil Sense digital card.

4. **Solution Section: "Introducing Soil Sense"**
   - 4 Solution Pillars: Plain-Language Translator, Crop-Specific Advisor, Seasonal Health Tracker, Fertilizer Budget Optimizer.
   - Proposed 3-step technical architecture diagram.

5. **Centerpiece: Interactive Soil Sense Report Explorer**
   - Switch between 3 realistic Telangana agro-ecological profiles:
     - **Warangal Rural (Red Sandy Loam / Chalka Soils)** – Chilli & Cotton.
     - **Karimnagar (Deep Black Cotton Soil / Nalla Regadi)** – Paddy & Maize.
     - **Nalgonda (Chalky Red-Loam Soil)** – Groundnut & Red Gram.
   - **Language Toggle:** English + Native Telugu highlights (`నత్రజని`, `భాస్వరం`, `పొటాష్`, `సేంద్రియ కర్బనం`).
   - **Mode Toggle:** Compare "Soil Sense Plain-Language Card" with "Raw Laboratory Printout".
   - **Interactive What-If Simulator:** Tweak metric values (+/-) to explore how replenishing Organic Carbon or Zinc shifts soil vitality.
   - **Crop Suitability Matrix:** Tailored basal dosages and organic interventions for Paddy, Cotton, Chilli, Red Gram, and Maize.
   - **Seasonal Trajectory:** Historical trend tracker across 4 cropping seasons.

6. **Features Grid & Village Usability Spotlight**
   - Interactive preview of WhatsApp-shareable summary cards.
   - Fertilizer cost reduction calculator showing potential savings of ₹4,450/season per holding.

7. **Student Startup Story & Transparent Disclosure**
   - Honest about being an academic student prototype.
   - Dedicated section on field immersion in rural Telangana.

8. **Voices & Mentorship Section**
   - Early validation quotes from local cultivators, researchers, and agronomists.

9. **Early Access & Pilot Feedback Modal**
   - Client-side form allowing farmers and mentors to express interest and provide feedback.

---

## 🚀 Running the Project Locally

```bash
# 1. Navigate to the project directory
cd C:\Users\ramak\.gemini\antigravity\scratch\agritekh-soil-sense

# 2. Install dependencies (already installed)
npm install

# 3. Start development server
npm run dev

# 4. Or build for production
npm run build
npm run preview
```

---

## 📂 Project Directory Structure

```
agritekh-soil-sense/
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.js
├── postcss.config.js
└── src/
    ├── main.tsx
    ├── App.tsx
    ├── index.css
    ├── types/
    │   └── index.ts
    ├── data/
    │   └── mockData.ts
    └── components/
        ├── StudentDisclaimerBanner.tsx
        ├── Navbar.tsx
        ├── Hero.tsx
        ├── ProblemSection.tsx
        ├── SolutionSection.tsx
        ├── InteractiveReportDemo.tsx
        ├── HowItWorks.tsx
        ├── Features.tsx
        ├── AboutSection.tsx
        ├── TestimonialsSection.tsx
        ├── FAQSection.tsx
        ├── ContactSection.tsx
        ├── FeedbackModal.tsx
        └── Footer.tsx
```

---

*Agritekh – Soil Sense © 2024. Built with dedication to Telangana smallholder farmers.*
