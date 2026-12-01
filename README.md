# Jem — Personal Portfolio Website (React & Vanilla JS)

> **Personal portfolio of Clarisse Jem Salazar — Cybersecurity- and AI-focused Computer Science student with hands-on experience in cloud engineering, cybersecurity & data privacy consulting, automation workflows, and full-stack web development.**

This repository provides **two complete, standalone implementations** sharing the same warm brown glassmorphic design system and feature set:

1. **Repository Root (`/`)** — Zero-build **HTML5, CSS3, and Vanilla ES6+ JavaScript** (live on GitHub Pages).
2. **`react-app/`** — Built with **React 19 + Vite (plain JavaScript `.jsx`/`.js`, no TypeScript)** using modular components, custom hooks, and structured data modules.

---

* **Live Deployed Website:** [`https://jemslzr.github.io/Portfolio/`](https://jemslzr.github.io/Portfolio/) 

---

## 📂 Repository Structure

```text
Portfolio/
├── index.html            # Vanilla JS portfolio entry (served directly on GitHub Pages)
├── style.css             # White-canvas & warm brown glassmorphism stylesheet
├── script.js             # Slideshow, GitHub API, interactive maps, hover spotlights & email form
├── certs/, pics/, projects/, roles/
├── react-app/            # React + Vite (JavaScript) version
│   ├── public/           # Portfolio images, project screenshots, certs, and role badges
│   ├── src/
│   │   ├── components/   # Navbar, Hero, About, Skills, Projects, Experience, Certifications, Blogs, Volunteering, Contact, Modals, Footer
│   │   ├── data/         # portfolioData.js (centralized content & metadata)
│   │   ├── hooks/        # useTheme, useScrollBehavior, useRevealAnimations
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
└── README.md
```

---

## ✨ Features (Available in Both Versions)

* **White Canvas & Warm Brown Glassmorphism:** Crisp white background (`#FFFFFF`) with translucent warm-brown glass cards, burnished bronze accents, Space Grotesk + Inter + JetBrains Mono typography, top scroll progress hairline, and an optional Obsidian Espresso dark mode saved in `localStorage`.
* **Interactive Projects Slideshow:** Full project slideshow with Prev/Next navigation, Play/Pause auto-advance (auto-pauses on hover), keyboard arrow controls, thumbnail tabs, and full-screen screenshot preview modal.
* **Live GitHub API Integration:** Dynamically fetches public repositories from `@jemslzr` via `https://api.github.com/users/jemslzr/repos`, complete with loading skeletons, language indicators, star counts, refresh button, and graceful offline/rate-limit handling.
* **Animated Work & Leadership Timelines:** Dual-rail staggered scroll animations, animated timeline tracks, and All / Work / Leadership view tabs.
* **Published Blogs & Credentials:** Interactive hover-to-spotlight blog reader (Tutorials Dojo & AWS Builder Center) and master-detail certification archive with preview modals.
* **Volunteer Activities & Interactive Venue Map:** Chronological volunteer ledger paired with an interactive OpenStreetMap venue locator.
* **Accessible Contact Form:** Inline per-field validation, live email delivery via FormSubmit (`mailto:` fallback), status banner, and confirmation modal on submit.

---

## 👩‍💻 About & Affiliations

* **Education:** BS Computer Science (4th Year) at the Polytechnic University of the Philippines.
* **Global Ambassadorships:** Microsoft Student Ambassador (Beta/Associate) and UiPath Student Developer Champion.
* **Engineering & Consulting:** Cloud Engineer at Arterion Philippines; Technology Consulting Intern (Cybersecurity and Data Privacy) at R.G. Manabat & Co. (KPMG in the Philippines); Front-End Lead Intern at Start Up Podcast PH; Lead Java Developer Intern at Incub8 Space.
* **Leadership:** VP for Strategic Affairs at CyberPH, Deputy Country Lead at Microsoft Student Community Philippines, Community Lead and Founder at WorkFlow PH, and former Cybersecurity Lead at GDG on Campus – PUP & PUP Microsoft Student Community.

---

*© 2026 Clarisse Jem Salazar.*
