# Zubair Ali — Personal Portfolio Website

[![Vite](https://img.shields.io/badge/Vite-8.x-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![React](https://img.shields.io/badge/React-19.x-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Three.js](https://img.shields.io/badge/Three.js-r128-000000?logo=three.js&logoColor=white)](https://threejs.org/)

> **"Building with Code. Thinking with Data."**  
> Modern, editorial, 3D-inspired personal portfolio for **Zubair Ali** — Computer Science Graduate, Web Developer, and Data Analyst based in Swabi, Pakistan.

---

## 📌 Overview

This repository houses the personal portfolio and interactive engineering showcase for **Zubair Ali**. Built with React 19, TypeScript, Tailwind CSS, and Three.js, the site pairs an editorial, neo-brutalist technical aesthetic with interactive 3D components, data visualizations, live project simulators, and a one-click PDF resume generator.

### Established Brand & Visual Identity
- **Warm White (`#EFEDE6`)**: Primary base canvas color.
- **Cherry Red (`#CD0000`)**: Core technical accent and focus highlight.
- **Pure Black (`#000000`)**: Crisp borders, high-contrast typography, and offset 3D shadows.
- **Typography**: `Manrope` for editorial headings and body text, paired with `JetBrains Mono` for badges, metadata, and data metrics.

---

## ✨ Key Features

### 1. Interactive 3D & Spatial Elements
- **Dynamic Three.js Canvas**: Background with rotating wireframe geometries and floating ambient particles that automatically adapt color, opacity, and density based on the active theme (Dark / Light).
- **Mouse-Responsive 3D Tilt Cards**: Custom perspective-driven tilt on desktop that smoothly tracks cursor coordinates, with automatic fallbacks for touch devices (`hover: none`) and reduced-motion preferences (`prefers-reduced-motion`).
- **Floating WhatsApp 3D Action Button**: Fixed, quick-access WhatsApp chat trigger with direct pre-filled messaging.

### 2. Premium About Me Section
- **3D Portrait Card**: Houses Zubair's authentic portrait photo with a floating technical status badge, cherry-red accent border, and location identity strip (*Swabi, Pakistan*).
- **Academic Credentials**: Showcases the 4-year **BS in Computer Science** degree from **Government Post Graduate College, Swabi** (Class of 2026).
- **Core Capabilities Grid**: 4 cards highlighting:
  1. *Modern Web Development* (React.js, JavaScript, Tailwind CSS)
  2. *Full-Stack Development* (Node.js, Express.js, REST APIs)
  3. *Data Analysis & SQL* (Data cleaning, relational querying, structured schemas)
  4. *Interactive Dashboards* (Excel, Power BI, SQL, Python)

### 3. Interactive Project Showcases & In-Browser Simulators
- **Doctor Appointment System**: Interactive appointment booking simulator with department filtering, time slot picking, and booking confirmations.
- **E-Commerce Web Application**: Functional demo cart simulator with category tabs, item counters, promotional code validator (`ZUBAIR10`), and real-time checkout totals.
- **Executive Power BI Analytics Dashboard**: Interactive KPI metrics simulator with filtering across quarters, categories, and conversion rates.
- **Data Analytics & Cleaning Pipeline**: SQL query runner demonstration showcasing transformations and cleaned datasets.

### 4. Interactive Data Analytics Lab
- Real-time exploratory data sandbox demonstrating SQL querying, KPI cards, visual charts, and trend analyses.

### 5. Instant Resume Viewer & PDF Export
- In-modal resume preview displaying education, technical toolkit, academic projects, and certifications.
- One-click print / download functionality utilizing `html2canvas` and `jspdf`.

### 6. Interactive Contact Section
- Inquiry submission form with real-time field validation, contact reference ID generator, and fallback direct communication channels (Email, Phone, WhatsApp, GitHub, LinkedIn).

### 7. Dual Theme Support (Light / Dark Mode)
- Synchronized dark and light themes with strict color contrast compliance (`#000000` text on light cards, `#EFEDE6` on dark cards, cherry-red highlights).

---

## 🛠️ Tech Stack & Libraries

| Domain | Technology / Library |
|---|---|
| **Framework** | [React 19](https://react.dev/) |
| **Language** | [TypeScript](https://www.typescriptlang.org/) |
| **Build Tool** | [Vite 8](https://vitejs.dev/) |
| **Styling** | [Tailwind CSS v4](https://tailwindcss.com/) |
| **3D Rendering** | [Three.js](https://threejs.org/) |
| **Icons** | [Lucide React](https://lucide.dev/) |
| **Export Utilities** | [jsPDF](https://github.com/parallax/jsPDF) & [html2canvas](https://html2canvas.hertzen.com/) |
| **Micro-Interactions** | [canvas-confetti](https://www.npmjs.com/package/canvas-confetti) |

---

## 📂 Project Architecture

```plaintext
├── index.html                   # HTML entry point with Schema.org JSON-LD & meta tags
├── metadata.json                # AI Studio application metadata
├── package.json                 # Project dependencies and scripts
├── tsconfig.json                # TypeScript compiler configuration
├── vite.config.ts               # Vite configuration
├── src/
│   ├── main.tsx                 # React DOM mount point
│   ├── App.tsx                  # Root application component & section composition
│   ├── index.css                # Global Tailwind CSS imports & theme rules
│   ├── assets/
│   │   └── images/              # Optimized profile and project showcase images
│   ├── components/
│   │   ├── Navbar.tsx           # Sticky navigation with theme toggle & status pill
│   │   ├── HeroSection.tsx      # Hero section with primary CTAs & live availability
│   │   ├── Hero3DPortrait.tsx   # Hero portrait canvas integration
│   │   ├── AboutSection.tsx     # Redesigned 3D About Me section & credentials
│   │   ├── SkillsSection.tsx    # Technical skills grid & proficiency categories
│   │   ├── ProjectsSection.tsx  # Featured case studies & simulator triggers
│   │   ├── DataAnalyticsLab.tsx # Interactive data analysis lab
│   │   ├── DataAnalysisShowcase.tsx # Real-world data analysis projects showcase
│   │   ├── JourneySection.tsx   # Academic & career milestones timeline
│   │   ├── WhyWorkWithMe.tsx    # Professional value proposition cards
│   │   ├── ProcessSection.tsx   # 4-stage engineering & data process
│   │   ├── ContactSection.tsx   # Contact form, direct links, and reference ID modal
│   │   ├── Footer.tsx           # Terminal-style footer & copyright
│   │   ├── Card3D.tsx           # Reusable 3D perspective hover card component
│   │   ├── SectionBackground.tsx# Section-level decorative geometric patterns
│   │   ├── GlobalAnimatedBackground.tsx # Three.js canvas background
│   │   ├── FloatingWhatsApp3D.tsx # Floating WhatsApp quick-action button
│   │   ├── ResumeModal.tsx      # Resume preview and PDF download modal
│   │   ├── ProjectDetailModal.tsx # Extended project case study modal
│   │   └── InteractiveProjectDemoModal.tsx # In-browser live simulators
│   ├── context/
│   │   └── ThemeContext.tsx     # Theme provider (Light / Dark mode persistence)
│   ├── data/
│   │   ├── portfolioData.ts     # Centralized projects, skills, and timeline data
│   │   └── demoSimulatorsData.ts# Sample datasets for in-app project simulators
│   └── types/
│       └── portfolio.ts         # TypeScript interfaces and type definitions
```

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (version `18.0.0` or higher recommended)
- `npm` or `bun` / `pnpm`

### Installation
1. Clone the repository or navigate to the project directory:
   ```bash
   cd /path/to/portfolio
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure environment variables (optional for live production delivery):
   Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
   To deliver emails directly to `zuali312003@gmail.com` in production:
   - **Option A (Resend - Recommended)**: Set `RESEND_API_KEY="re_..."`
   - **Option B (Gmail / SMTP)**: Set `SMTP_USER="your-email@gmail.com"` and `SMTP_PASS="your-16-char-app-password"`
   *(Note: In development and preview mode without credentials, the system automatically uses verified live test SMTP delivery).*

4. Start the full-stack server:
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000` in your browser.

---

## 🔨 Available Scripts

- `npm run dev`: Starts the local development server with Vite.
- `npm run build`: Compiles TypeScript and builds production-ready static assets into `dist/`.
- `npm run lint`: Runs TypeScript validation (`tsc --noEmit`) to verify zero type errors.
- `npm run preview`: Locally previews the production build output.

---

## ♿ Accessibility & Performance

- **Semantic HTML5**: Native `<header>`, `<main>`, `<section>`, `<article>`, `<nav>`, and `<footer>` landmarks.
- **Motion Safety**: Respects the user's `prefers-reduced-motion` settings across Three.js animations, floating badges, and 3D card tilt effects.
- **Touch Device Safety**: Touch screens with `(hover: none)` automatically bypass mouse tracking to prevent jumpy gestures and ensure smooth mobile scrolling.
- **Color Contrast**: Compliant text-to-background contrast ratios in both light and dark modes.
- **SEO & Social Cards**: Pre-configured OpenGraph tags, Twitter cards, and Schema.org `Person` JSON-LD structured data for rich search engine indexing.

---

## 👤 Author

**Zubair Ali**  
- **Role**: Web Developer & Data Analyst
- **Education**: BS in Computer Science (2022–2026), Government Post Graduate College, Swabi
- **Location**: Swabi, Khyber Pakhtunkhwa, Pakistan
- **Email**: [zuali312003@gmail.com](mailto:zuali312003@gmail.com)
- **WhatsApp**: [+92 342 9840801](https://wa.me/923429840801)
- **GitHub**: [github.com/Zubair-ali-1](https://github.com/Zubair-ali-1)
- **LinkedIn**: [linkedin.com/in/zubair-ali-cs](https://linkedin.com/in/zubair-ali-cs)

---

## 📄 License

This project is licensed under the [MIT License](LICENSE) — feel free to use it for personal inspiration or development.
