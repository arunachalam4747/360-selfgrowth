# Self Growth 360 (Phase 1)

**Tagline:** *Master Your Mind. Build Your Skills. Transform Your Life.*  
*(మీ మనసును జయించండి. నైపుణ్యాలను పెంచుకోండి. జీవితాన్ని మార్చుకోండి.)*

Self Growth 360 is a calm, bilingual (**Telugu & English**) personal growth and life-skills web application built with **React, Vite, JavaScript, CSS, Lucide Icons, and React Router**.

Phase 1 establishes a clean, modular, accessible foundation with complete Telugu (default) and English translation support, Dark and Light themes persisted in `localStorage`, original SVG illustrations, an interactive homepage, and a foundational `/dashboard` route.

---

## Setup Instructions

### Prerequisites
- **Node.js** (v18 or higher recommended)
- **npm**

### Install & Run Locally

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev
```

*(Note on Windows PowerShell: if script execution policy blocks `npm`, use `npm.cmd install` and `npm.cmd run dev`.)*

### Build for Production

```bash
npm run build
npm run preview
```

---

## Folder Structure

```text
├── index.html                          # Entry HTML with Noto Sans Telugu & Inter fonts + pre-render theme/lang script
├── package.json                        # Dependencies and Vite scripts
├── vite.config.js                      # Vite configuration
└── src/
    ├── main.jsx                        # App entry point importing styles & App
    ├── App.jsx                         # Providers, ErrorBoundary, Layout shell, and React Router routes
    ├── styles/
    │   ├── tokens.css                  # Purple, indigo & teal design tokens (light & dark themes)
    │   └── global.css                  # Base typography, accessible focus rings, skip link, reduced-motion rules
    ├── context/
    │   ├── LanguageContext.jsx         # Telugu ('te', default) & English ('en') state + localStorage persistence
    │   └── ThemeContext.jsx            # Light & Dark mode state + localStorage persistence
    ├── i18n/
    │   ├── index.js                    # Language registry & defaults
    │   ├── te.js                       # Complete natural Telugu dictionary
    │   └── en.js                       # Complete simple English dictionary
    ├── data/
    │   └── modulesData.js              # Metadata & icons for the 7 core learning modules
    ├── components/
    │   ├── common/
    │   │   ├── Navbar.jsx / .css       # Sticky responsive navbar, language/theme toggles & mobile drawer
    │   │   ├── Footer.jsx / .css       # Footer with quick links and development roadmap
    │   │   ├── SectionHeader.jsx       # Reusable section badge, title, and subtitle
    │   │   └── ErrorBoundary.jsx       # Fallback UI preventing blank-page crashes
    │   ├── illustrations/
    │   │   ├── HeroIllustration.jsx    # Custom 360° personal growth SVG artwork
    │   │   ├── JourneyIllustration.jsx # Custom 3-stage ascending growth path SVG
    │   │   └── ChallengeIllustration.jsx # Custom 90-day 3-phase cycle SVG
    │   └── home/
    │       ├── HeroSection.jsx / .css
    │       ├── ModulesSection.jsx / .css
    │       ├── FeaturesSection.jsx / .css
    │       ├── AffirmationSection.jsx / .css
    │       ├── JourneySection.jsx / .css
    │       ├── DashboardPreviewSection.jsx / .css
    │       ├── ChallengePreviewSection.jsx / .css
    │       └── AboutSection.jsx / .css
    └── pages/
        ├── HomePage.jsx                # Main landing page composing all sections
        ├── DashboardPage.jsx / .css    # Phase 1 foundational dashboard route (/dashboard)
        └── NotFoundPage.jsx            # Bilingual 404 fallback page
```

---

## Completed Features (Phase 1)

- **Bilingual Telugu & English Switch (`te` default):**
  - Natural, encouraging Telugu across all headings, buttons, descriptions, modules, affirmations, and `aria-label`s.
  - Clear, simple English across the entire interface.
  - Dynamically updates `<html lang="te|en">` and `document.title`, saved in `localStorage` (`sg360_lang`).
- **Dark & Light Themes:**
  - Accessible purple, indigo, and teal color palette (`tokens.css`) with high contrast in both light and dark modes.
  - Saved in `localStorage` (`sg360_theme`) with system preference fallback and zero flash on reload.
- **Responsive Homepage:**
  - Sticky Navigation Bar with mobile drawer (`Escape` key and `aria-expanded` support).
  - Hero Section with custom SVG illustration.
  - **7 Learning Module Cards:** Mind Mastery, Discipline and Habit Building, Communication Skills, Personality Development, Health and Wellness, Bad Habits Recovery, and Career and Skill Development (with expandable topic previews and clear *Coming Soon in Phase 2* indicators).
  - Feature Cards highlighting honest, calm, practical design.
  - Interactive Daily Affirmation Card (Previous / Next cycling + daily reflection prompt).
  - Growth Journey Preview (3 stages: Clarity, Consistency, Mastery).
  - Dashboard Preview linking to `/dashboard`.
  - 90-Day Challenge Preview (Days 1–30, 31–60, 61–90 marked for Phase 2).
  - About Section & Footer.
- **Basic Dashboard Route (`/dashboard`):**
  - Time-of-day localized greeting, saved preferences controls, today's affirmation, 7-module status overview, and Phase 1 vs. Phase 2 checklist.
- **Accessibility & Reliability:**
  - Skip-to-content link, semantic HTML landmarks, `:focus-visible` outlines, `prefers-reduced-motion` support, `ErrorBoundary`, and bilingual `404` fallback route.

---

## Future Development Phases

- **Phase 2 (Learning & Practice):**
  - Full interactive lessons, audio/reading guides, and reflection exercises for all 7 modules.
  - Interactive 90-Day Challenge tracker and daily habit check-ins.
- **Phase 3 (Persistence & Personalization):**
  - Backend API, authentication, and secure cloud storage for personal progress and journaling.
  - Deeper insights and personalized learning paths.
