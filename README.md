<p align="center">
  <img src="public/assets/img/logo.webp" alt="Felipe Melo Gomes" width="120" height="120" style="border-radius: 50%;">
</p>

<h1 align="center">Felipe Melo Gomes — Portfolio</h1>

<p align="center">
  <strong>Full-Stack Developer</strong> • React, Next.js, TypeScript, PHP, Laravel
</p>

<p align="center">
  <a href="https://fm-portfolio-six.vercel.app/#home" target="_blank">
    <img src="https://img.shields.io/badge/Live-fm--portfolio--six.vercel.app-1f4bff?style=flat-square" alt="Live site">
  </a>
  <a href="https://github.com/FelipeMelogomes" target="_blank">
    <img src="https://img.shields.io/badge/GitHub-FelipeMelogomes-181717?style=flat-square&logo=github" alt="GitHub">
  </a>
  <a href="https://www.linkedin.com/in/felipemelog/" target="_blank">
    <img src="https://img.shields.io/badge/LinkedIn-felipemelog-0A66C2?style=flat-square&logo=linkedin" alt="LinkedIn">
  </a>
  <a href="mailto:felipemelog@gmail.com">
    <img src="https://img.shields.io/badge/Email-felipemelog@gmail.com-EA4335?style=flat-square&logo=gmail" alt="Email">
  </a>
</p>

---

## Overview

Personal portfolio built as a **static HTML/CSS/JS site** — zero build, zero dependencies, zero framework. Faithful to the editorial mockup design with full internationalization (PT-BR/EN), dark/light theme, and interactive components.

### Features

- **Zero-dependency static site** — HTML pages share one stylesheet and one behavior script, no build step
- **Internationalization** — Portuguese (PT-BR) and English with in-browser switching
- **Dark/Light theme** — persisted in `localStorage`, respects system preference
- **Editorial design** — Archivo variable font (`wdth` 75–125%), IBM Plex Mono
- **Responsive** — breakpoints at 980 / 760 / 430 / 320 px, mobile-first
- **Accessible** — semantic HTML, ARIA labels, skip links, focus-visible
- **Performance** — Google Fonts preconnect, lazy-loaded images, relative asset paths
- **SEO** — JSON-LD Person schema, Open Graph meta, semantic structure

### Sections

| Section | Description |
|---------|-------------|
| **Hero** | Animated intro, role, CTA buttons, social links, CV download |
| **Projects** | Editorial rows with production links (FM Blog, FM Shop) |
| **About + Stack** | Merged section with facts (education, reading, focus) + tech columns |
| **Career** | Timeline with 4 entries (2022–2025) |
| **Certifications** | 12 certificates with live preview on hover/focus |
| **Books** | Horizontal shelf (≤760 px) with status filters |
| **Contact** | GitHub, LinkedIn, email — no forms, direct links |

### Tech Stack

| Category | Tools |
|----------|-------|
| **Frontend** | HTML5, CSS3 (custom properties), Vanilla JS |
| **Fonts** | Archivo (variable `wdth`), IBM Plex Mono — via Google Fonts |
| **Icons** | Inline SVG |
| **Deploy** | Vercel (static) |
| **CI/CD** | GitHub Actions (optional) |

### Project Structure

```
FM_Portfolio/
├── public/
│   ├── index.html          # PT-BR version (HTML only)
│   ├── en/index.html       # English version (HTML only)
│   └── assets/
│       ├── css/
│       │   └── styles.css       # shared stylesheet for both pages
│       ├── js/
│       │   ├── theme-init.js    # theme bootstrap (loaded in <head>)
│       │   └── main.js          # shared behavior for both pages
│       ├── img/
│       │   ├── logo.webp
│       │   ├── perfil.webp
│       │   ├── projects/
│       │   │   ├── FM-Blog.webp
│       │   │   └── FM-Shop.webp
│       │   └── books/             # 5 local book covers (.webp)
│       │       ├── entendendo-algoritmos.webp
│       │       ├── introducao-a-linguagem-sql.webp
│       │       ├── estruturas-de-dados-e-algoritmos-com-javascript.webp
│       │       ├── arquitetura-limpa.webp
│       │       └── codigo-limpo.webp
│       ├── certifications/ # 12 certificate images (.webp)
│       └── curriculo/
│           └── FelipeMeloGomesDesenvolvedorFullStack.pdf
├── mockups/
│   └── hero-concept-v2.html  # Design reference
├── vercel.json
├── .gitignore
└── README.md
```

### Local Development

```bash
# Serve locally (any static server)
npx serve public

# Or open directly in browser
open public/index.html
```

No build step, no dependencies, no Node.js required.

### Deployment

**Vercel (recommended)**

1. Import repository on [Vercel](https://vercel.com/new)
2. Configure:
   - **Framework Preset:** Other
   - **Build Command:** `echo "Static site - no build needed"`
   - **Output Directory:** `public`
3. Deploy

**Other platforms** (Netlify, Cloudflare Pages, GitHub Pages) — just point to the `public/` folder.

### Design Reference

The visual design is based on [`mockups/hero-concept-v2.html`](mockups/hero-concept-v2.html) — an editorial-style mockup with variable fonts, CSS custom properties, and smooth animations.

### License

MIT — feel free to use as reference for your own portfolio.

---

<p align="center">
  Built with care by <a href="https://github.com/FelipeMelogomes">Felipe Melo Gomes</a>
</p>