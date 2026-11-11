# Divyanshi Chouhan — Ultra-Premium Animated Developer Portfolio

An ultra-modern, interactive, and motion-rich developer portfolio built for **Divyanshi Chouhan** (B.Tech Computer Science & Engineering student at Sushila Devi Bansal College of Technology, Indore). 

Designed with a **Light Premium** aesthetic, inspired by high-end creative technology studios and Awwwards-caliber interactive web experiences.

---

## 🌟 Key Highlights & Architecture

- **Visual Identity**: Soft off-white canvas (`#F8FAFC`), pure white frosted-glass surfaces, electric blue (`#2563EB`), and violet (`#7C3AED`) ambient accents with subtle tech gridlines and restrained glowing orbs.
- **Cinematic Intro**: Seamless loading screen featuring gradient initials (`DC`), animated percentage counter (0% → 100%), and a clean "Skip Intro" option.
- **3D WebGL Canvas**: High-performance interactive 3D abstract geometry powered by **Three.js**, with pointer parallax, glass-like transmission shaders, and orbit rings.
- **Interactive Custom Cursor**: Desktop cursor with dynamic outer ring expansion, contextual hover labels (`VIEW`, `EXPLORE`, `OPEN`, `GITHUB`), and automatic fallback for touch devices and `prefers-reduced-motion`.
- **Floating Island Navbar**: Frosted-glass navigation bar with active section indicator, smooth anchor scrolling, mobile slide drawer, and a direct link to the OneDrive resume.
- **Verified Project Showcase**: In-depth project cards with custom code and visual interface illustrations for:
  1. *Dairy Products Management System* (Python & SQL)
  2. *ProxiSpeak* (React.js, Geolocation API, Web Audio API, Tailwind CSS)
  3. *Lodge Booking Management System* (HTML5, CSS, Tailwind CSS, JavaScript)
- **Interactive Project Modal**: Modal deep-dive explaining technical architecture, features, and direct GitHub repository links.
- **Vertical Milestones Timeline**: Animated timeline highlighting:
  - *Frontend Developer Intern* at Infotact Technology (Scheduled / Active)
  - *B.Tech Computer Science & Engineering* at Sushila Devi Bansal College of Technology (Expected 2028)
- **Certificates & Achievements Grid**: Category-filtered showcase of all 14 authentic credentials, skill badges, and workshop participation achievements.
- **Truthful Communication Form**: Validated contact form with one-click email copying, direct `mailto:` action fallback, and explicit transparency (no simulated fake backend success).

---

## 🛠️ Technology Stack

- **Framework**: [React 19](https://react.dev/) + [Vite 6](https://vitejs.dev/)
- **Styling**: [Tailwind CSS v3](https://tailwindcss.com/) with custom glassmorphism and gradient utilities
- **Motion & Interaction**: [Framer Motion](https://motion.dev/)
- **3D Graphics**: [Three.js](https://threejs.org/)
- **Iconography**: [Lucide React](https://lucide.dev/) + Custom Brand SVGs
- **Typography**: Plus Jakarta Sans & JetBrains Mono

---

## 📂 Project Structure

```
divyanshi_portfolio/
├── index.html                   # HTML entry point with Google Fonts & metadata
├── package.json                 # Project dependencies and npm scripts
├── vite.config.js               # Vite configuration with chunk optimization
├── tailwind.config.js           # Custom theme colors, shadows, and keyframes
├── postcss.config.js            # PostCSS configuration
├── src/
│   ├── main.jsx                 # React root renderer
│   ├── App.jsx                  # Main page layout & state management
│   ├── index.css                # Base stylesheet, glass utilities, grid textures
│   ├── data/
│   │   └── portfolioData.js     # Central configuration for all data & links
│   └── components/
│       ├── BrandIcons.jsx       # Pixel-perfect SVG brand icons (GitHub, LinkedIn)
│       ├── LoadingScreen.jsx    # Cinematic 0-100% loading screen
│       ├── CustomCursor.jsx     # Desktop spring-physics custom cursor
│       ├── ScrollProgress.jsx   # Top-of-page scroll progress bar
│       ├── Navbar.jsx           # Floating glass navbar with mobile menu
│       ├── ThreeCanvas.jsx      # Interactive 3D WebGL abstract geometry
│       ├── Hero.jsx             # Hero headline, cycling text, CTAs & status badge
│       ├── About.jsx            # Two-column bio, avatar placeholder, highlight cards
│       ├── Skills.jsx           # Category-filtered technical skills grid
│       ├── Projects.jsx         # Project showcase cards with custom UI illustrations
│       ├── ProjectModal.jsx     # Modal view for project deep-dives
│       ├── Experience.jsx       # Vertical timeline for experience and education
│       ├── Certifications.jsx   # 14 authentic credentials with category filtering
│       ├── Contact.jsx          # Interactive contact form & social links
│       └── Footer.jsx           # Minimalist footer with dynamic copyright year
```

---

## 🚀 Local Development Setup

### Prerequisites
- [Node.js](https://nodejs.org/) (v18.0.0 or higher recommended)
- `npm` (or `pnpm` / `yarn`)

### 1. Clone or Open the Workspace
```bash
cd divyanshi_portfolio
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Run Development Server
```bash
npm run dev
```
Open your browser and navigate to `http://localhost:3000` (or the port Vite outputs in your terminal).

### 4. Build for Production
```bash
npm run build
```
This produces an optimized production build in the `dist/` directory with code splitting for Three.js and Framer Motion.

### 5. Preview Production Build Locally
```bash
npm run preview
```

---

## 🌐 Deployment Instructions

### Deploy to Vercel

1. Push your repository to GitHub.
2. Sign in to [Vercel](https://vercel.com/) and click **"Add New Project"**.
3. Select your GitHub repository (`divyanshi_portfolio`).
4. Keep the default settings:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
5. Click **"Deploy"**. Your site will be live on an ultra-fast global CDN.

### Deploy to Netlify

1. Push your repository to GitHub.
2. Sign in to [Netlify](https://www.netlify.com/) and click **"Add new site" → "Import an existing project"**.
3. Connect your GitHub repository.
4. Set build settings:
   - **Build Command**: `npm run build`
   - **Publish directory**: `dist`
5. Click **"Deploy site"**.

---

## ⚙️ Content Customization

All portfolio content is centralized in **`src/data/portfolioData.js`**. You can update any information without touching UI components:

- **Personal Information**: Update `personalInfo` (name, status badge, location, college, email).
- **Resume URL**: Update `personalInfo.socialLinks.resume`.
- **Projects**: Add or update entries in `projectsData` (description, features, GitHub repo, demo URL).
- **Skills**: Update `skillsData` categories and technologies.
- **Experience & Education**: Update `experienceData` and `educationData`.
- **Certificates**: Update `certificationsData` (verification URLs, credential IDs, issuers).

---

## 🛡️ Truthfulness & Verification Guarantee

- **No Fabrications**: No artificial metrics, unverified live URLs, or inflated claims.
- **Supplied Project Links**: All GitHub repository links correspond to the user's authentic repositories:
  - Dairy Products Management System: `https://github.com/Stonewap/Dairy_product_management-Syastem`
  - ProxiSpeak: `https://github.com/Stonewap/-proxispeak`
  - Lodge Booking Management System: `https://github.com/Stonewap/Online-lodge-booking-website`
- **Authentic Credentials**: All 14 certification, badge, and workshop entries reflect confirmed user records.
