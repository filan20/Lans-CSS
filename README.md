# <img src="./docs/favicon.svg" alt="LansCSS" width="32" align="absmiddle" /> LansCSS

> A lightweight (~5.8 KB gzipped), soft colorful pure CSS library for modern dashboards and admin interfaces.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-0d9488?style=flat-square)](https://filan20.github.io/Lans-CSS/)
[![Size](https://img.shields.io/badge/gzip-~5.8%20KB-10b981?style=flat-square)](./dist/lans.min.css)
[![License: MIT](https://img.shields.io/badge/License-MIT-0ea5e9?style=flat-square)](./LICENSE)
[![Zero JS](https://img.shields.io/badge/Dependencies-Zero%20JS-f59e0b?style=flat-square)](#why-lanscss)

**[Explore the Live Starter & Theme Customizer →](https://filan20.github.io/Lans-CSS/)**

---

## Why LansCSS?

* **Built for Dashboards:** Focused on what admin panels actually need, including a responsive sidebar shell, sticky topbar, stat cards, tables, forms, switches, badges, alerts and overlays.
* **Soft Colorful & Comfortable:** Calibrated light grey and dark grey surfaces, gentle semantic accents, soft shadows and automatic Light/Dark mode made for long sessions.
* **Pure CSS & Zero JS:** Built with modern browser features like CSS Cascade `@layer`, Custom Properties, `color-mix()`, Container Queries (`@container`), `:has()` mobile drawer, `<dialog>`, `<details>` and `popover`.
* **Explicit & Familiar Classes:** Clean and readable class names (`.app`, `.sidebar`, `.card`, `.stat-card`, `.btn`, `.badge`, `.table`, `.switch`) with zero learning curve.
* **Easy to Override:** Structured with `@layer reset, tokens, base, layout, components, utilities;` so your own styles override cleanly without `!important`.

---

## Quick Start

Add one `<link>` tag into your HTML `<head>` via **jsDelivr CDN**:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/filan20/Lans-CSS@main/dist/lans.min.css">
```

### Minimal Dashboard Shell (Zero JS Mobile Drawer)

```html
<div class="app">
  <input type="checkbox" id="sidebar-toggle" class="sidebar-toggle" />
  <label for="sidebar-toggle" class="sidebar-backdrop"></label>

  <aside class="sidebar">
    <div class="sidebar-header">
      <a href="#" class="sidebar-brand">
        <span class="sidebar-brand-mark">L</span>
        <span>MyAdmin</span>
      </a>
    </div>
    <nav class="sidebar-nav">
      <a href="#" class="nav-link active">Overview</a>
      <a href="#" class="nav-link">Users</a>
      <a href="#" class="nav-link">Settings</a>
    </nav>
  </aside>

  <div class="app-main">
    <header class="topbar">
      <label for="sidebar-toggle" class="menu-toggle">☰</label>
      <span class="topbar-title">Overview</span>
    </header>
    <main class="content">
      <div class="grid-stats">
        <article class="stat-card">
          <span class="stat-label">Active Users</span>
          <div class="stat-value">14,820</div>
        </article>
      </div>
    </main>
  </div>
</div>
```

---

## Instant Theming

Override just **one** CSS variable and all soft tints, hover states, focus rings and active indicators adapt automatically using `color-mix()`:

```css
:root {
  --lans-primary: #f43f5e; /* Soft Rose */
  --lans-radius-md: 12px;
}
```

Force Light or Dark mode at any time using `data-theme`:

```html
<html data-theme="dark">
```

---

## Included Components (v0.1.0)

| Category | Classes / Primitives |
| --- | --- |
| **Layout** | `.app`, `.sidebar`, `.topbar`, `.content`, `.page-header`, `.grid-stats`, `.grid-2/3/4`, `.grid-main`, `.stack`, `.row`, `.between` |
| **Cards** | `.card`, `.card-header`, `.card-body`, `.card-footer`, `.card-hover`, `.stat-card`, `.stat-icon-*`, `.stat-trend` |
| **Buttons** | `.btn`, `.btn-primary/secondary/success/danger`, `.btn-soft`, `.btn-soft-danger`, `.btn-ghost`, `.btn-sm/lg/icon`, `.btn-group` |
| **Data Display** | `.table-wrap`, `.table`, `.table-sticky`, `.table-striped`, `.table-compact`, `.pagination`, `.badge-*`, `.badge-dot`, `.avatar`, `.avatar-group`, `.progress` |
| **Forms** | `.field`, `.label`, `.hint`, `.input`, `.select`, `.textarea`, `.input-group`, `.checkbox`, `.radio`, `.switch`, `.is-valid`, `.is-invalid` |
| **Feedback & Overlays** | `.alert-*`, `.empty-state`, `<dialog class="modal">`, `<details class="dropdown">`, `.popover[popover]`, `.tabs`, `[data-tooltip]` |

---

## Development

```bash
git clone https://github.com/filan20/Lans-CSS.git
cd Lans-CSS
npm install
npm run build
```

`npm run build` bundles `src/lans.css` using **Lightning CSS** into `dist/lans.css` and `dist/lans.min.css`, then copies `docs/lans.min.css` for GitHub Pages.

## License

MIT © [LansCSS Contributors](./LICENSE)
