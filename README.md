# UtoysTvmagz.io (`utoystvmagz.github.io`)

[![Hosting: Cloudflare Pages](https://img.shields.io/badge/Hosting-Cloudflare%20Pages-F38020?logo=cloudflare&logoColor=white)](https://pages.cloudflare.com/)
[![GitHub Pages Compatible](https://img.shields.io/badge/GitHub%20Pages-Ready-222222?logo=github&logoColor=white)](https://utoystvmagz.github.io)
[![Stack: Zero-Dependency HTML/CSS/JS](https://img.shields.io/badge/Stack-HTML5%20%7C%20CSS3%20%7C%20ES6%2B-10b981)](#)
[![License: MIT](https://img.shields.io/badge/License-MIT-ff4d4d.svg)](./LICENSE)

Dedicated media hub, product & toy review database, custom PC/studio build log, YouTube video showcase (`@UtoysTvmagz`), and creator gear inventory for **Reginald G. Coronado**.

---

## Connected Ecosystem
* **Media & Gear Hub:** `utoystvmagz.github.io` (YouTube: [@UtoysTvmagz](https://www.youtube.com/@UtoysTvmagz))
* **Corona Cut Studio & Post-Production Suite:** [reginaldcoronado.github.io](https://reginaldcoronado.github.io)
* **Enterprise IT Support & CV Portfolio:** [reginaldcoronado-it.github.io](https://reginaldcoronado-it.github.io)

---

## Repository Architecture
```text
Utoystvmagz.io/
├── index.html              # Home hub, featured reviews/builds/videos & ecosystem links
├── reviews.html            # Filterable & searchable tech/toy/gear reviews & ratings
├── builds.html             # Custom PC, studio, and project builds with status filters
├── videos.html             # @UtoysTvmagz YouTube video showcase with live search
├── gear-list.html          # Searchable camera, audio, editing & IT lab gear table
├── about.html              # Channel mission, creator bio & sibling ecosystem links
├── assets/
│   ├── css/style.css       # Unified Dark/Light studio stylesheet (WCAG 2.1 AA)
│   └── js/main.js          # Theme toggle (utoystvmagz_theme), live search & pill filters
├── _headers                # Cloudflare Pages security headers & /assets/* cache rules
├── _redirects              # Clean URL rewrites (/reviews, /builds, /videos, /gear-list, /about)
├── .nojekyll               # Disables Jekyll on GitHub Pages for parity with Cloudflare Pages
├── LICENSE                 # MIT License (Copyright 2026 Reginald G. Coronado)
├── SECURITY.md             # Vulnerability disclosure & client-side security posture
├── CONTRIBUTING.md         # Contribution rules & zero-dependency guidelines
├── CODE_OF_CONDUCT.md      # Contributor Covenant community standards
└── CITATION.cff            # CFF 1.2.0 citation metadata
```

---

## Local Development & Deployment (Windows 10)
1. Clone outside OneDrive sync folders (e.g., `C:\Users\user\Documents\Utoystvmagz.io`).
2. Preview locally by opening `index.html` in Chrome, Edge, or Firefox.
3. Push changes to `main` via **GitHub Desktop** (use `--disable-gpu` if needed) or PowerShell:
   ```powershell
   git add .
   git commit -m "feat(site): update UtoysTvmagz.io pages and assets"
   git push origin main
   ```

## Cloudflare Pages Build Settings
* **Framework preset:** `None`
* **Build command:** *(leave blank)*
* **Build output directory:** `/` (or leave blank for root)

---

## Connect & Contact
* **Creator:** Reginald G. Coronado
* **Email:** `reginaldcoronado@gmail.com`
* **LinkedIn:** [in/regcor2726](https://www.linkedin.com/in/regcor2726)
* **YouTube:** [@UtoysTvmagz](https://www.youtube.com/@UtoysTvmagz)
