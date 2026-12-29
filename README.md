# <img src="./docs/favicon.svg" alt="LansCSS" width="32" align="absmiddle" /> LansCSS

> A lightweight (~13.9 KB gzipped), soft colorful pure CSS library for modern dashboards with micro-interactions, pure CSS DataViz, AI loaders, slide-over drawers, command palette and 10 ready-to-use templates.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-0d9488?style=flat-square)](https://filan20.github.io/Lans-CSS/)
[![Version](https://img.shields.io/badge/version-v0.2.0-0284c7?style=flat-square)](https://github.com/filan20/Lans-CSS/releases)
[![Size](https://img.shields.io/badge/gzip-~13.9%20KB-10b981?style=flat-square)](./dist/lans.min.css)
[![License: MIT](https://img.shields.io/badge/License-MIT-0ea5e9?style=flat-square)](./LICENSE)
[![Zero JS](https://img.shields.io/badge/Dependencies-Zero%20JS-f59e0b?style=flat-square)](#why-lanscss)

**[Explore the Live Starter, Specimen Grid & Theme Customizer →](https://filan20.github.io/Lans-CSS/)**

---

## Why LansCSS?

* **Built for Dashboards:** Focused on what admin panels actually need, including a responsive sidebar shell, sticky topbar, stat cards, tables, forms, switches, badges, alerts, timelines, drawers and toasts.
* **Soft Colorful & Comfortable:** Calibrated light grey and dark grey surfaces, gentle semantic accents, soft shadows and automatic Light/Dark mode made for long sessions.
* **Pure CSS & Zero JS:** Powered by modern browser primitives like CSS Cascade `@layer`, Custom Properties, `color-mix()`, Container Queries (`@container`), `:has()` mobile drawer, `<dialog>`, `<details>` and `popover`.
* **What is New in v0.2.0:**
  * Tactile button micro-interactions, 3D keycaps, pill steppers, expandable search and icon hover motion.
  * Pure CSS DataViz: circular ring progress, semicircular gauge, mini bar chart, segmented meter, split-flap digits and rating pips.
  * 10 AI thinking loaders and skeleton shimmers.
  * Hairline matrix grids, reeded glass, stitched patch badges and built-in Theme Presets (`Warm Paper` and `High Contrast`).
  * Navigation & Pro Forms: breadcrumbs, zero JS accordions, nested sidebar menus, wizard steps, top navbar, floating labels, input addons, file dropzone, custom range sliders and dismissible chips.
  * Feed & Feedback: collection lists, audit timelines, detail grids, labeled dividers, prose wrapper, callout boxes, native slide-over drawers, toast stacks and floating action buttons.
  * Chat, Mockups & Pro UI: chat bubbles, terminal/window mockups, swap toggles, mobile bottom dock, scroll-snap carousels, card stacks, selection cards, avatar status dots, corner indicators, status strips, ribbons, Ctrl+K command palette, button loading states, fieldsets and interactive star ratings.
  * 10 Ready-to-Use Page Templates covering CRUD, AI Console, Billing, Status Page, Order Detail, Kanban, Analytics, Settings, Auth and 404.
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
        <article class="stat-card card-sheen">
          <span class="stat-label">Active Users</span>
          <div class="stat-value">14,820</div>
        </article>
      </div>
    </main>
  </div>
</div>
```

---

## Instant Theming & Presets

Override just **one** CSS variable and all soft tints, hover states, DataViz rings and AI loaders adapt automatically using `color-mix()`:

```css
:root {
  --lans-primary: #0ea5e9; /* Soft Sky */
  --lans-radius-md: 12px;
}
```

Switch color modes or built-in theme presets directly on `<html>`:

```html
<!-- Force Dark Mode -->
<html data-theme="dark">

<!-- Warm Paper Editorial Preset -->
<html data-preset="paper">

<!-- High Contrast Preset -->
<html data-preset="contrast">
```

---

## Included Components (v0.2.0)

| Category | Classes / Primitives |
| --- | --- |
| **Layout & Navigation** | `.app`, `.sidebar`, `.sidebar-collapse`, `.topbar`, `.navbar`, `.dock`, `.breadcrumb`, `.accordion`, `.steps`, `.grid-stats`, `.grid-2/3/4`, `.grid-main`, `.matrix-grid`, `.carousel` |
| **Cards & Surfaces** | `.card`, `.stat-card`, `.card-sheen`, `.card-view`, `.card-stack`, `.card-status-top/start`, `.ribbon`, `.glass-reeded`, `.surface-emboss`, `.text-gradient`, `.callout` |
| **Buttons & Motion** | `.btn`, `.btn.is-loading`, `.btn-pill`, `.btn-soft`, `.btn-press`, `.btn-shine`, `.btn-sweep`, `.btn-echo`, `.btn-arrow`, `.btn-shake`, `.fab`, `.swap`, `.kbd`, `.stepper`, `.search-expand`, `.icon-wiggle/bounce/spin/launch` |
| **Pure CSS DataViz** | `.ring`, `.gauge`, `.mini-bars`, `.meter-bar`, `.metric-compare`, `.digit-group` / `.digit-tile`, `.rating`, `.star-rating`, `.progress` |
| **AI Loaders & Skeletons** | `.skeleton-card`, `.loader-pulse`, `.loader-stream`, `.loader-wave`, `.loader-radar`, `.loader-dots`, `.loader-grid`, `.loader-dial`, `.loader-cursor`, `.focus-frame` |
| **Data, Chat & Mockups** | `.table-wrap`, `.table`, `.pagination`, `.list`, `.timeline`, `.dl-grid`, `.divider`, `.prose`, `.chat`, `.mockup-code`, `.mockup-window`, `.badge-*`, `.badge-patch`, `.chip`, `.avatar-wrap` + `.avatar-dot`, `.indicator` |
| **Forms** | `.field`, `.fieldset`, `.select-card`, `.floating-field`, `.input-addon`, `.file-drop`, `.range`, `.input`, `.select`, `.textarea`, `.checkbox`, `.radio`, `.switch`, `.is-valid`, `.is-invalid` |
| **Feedback & Overlays** | `.alert-*`, `.empty-state`, `.toast-stack` + `.toast`, `<dialog class="modal">`, `<dialog class="drawer">`, `<dialog class="cmd-palette">`, `<details class="dropdown">`, `.popover[popover]`, `.tabs`, `[data-tooltip]` |

---

## Ready-to-Use Templates (10 Live Pages)

* **[Users CRUD Directory](https://filan20.github.io/Lans-CSS/templates/users.html)** (`docs/templates/users.html`)
* **[AI Prompt Console](https://filan20.github.io/Lans-CSS/templates/ai-console.html)** (`docs/templates/ai-console.html`)
* **[Billing & Subscription](https://filan20.github.io/Lans-CSS/templates/billing.html)** (`docs/templates/billing.html`)
* **[System Status (Top Navbar)](https://filan20.github.io/Lans-CSS/templates/status.html)** (`docs/templates/status.html`)
* **[Order & Shipment Detail](https://filan20.github.io/Lans-CSS/templates/order-detail.html)** (`docs/templates/order-detail.html`)
* **[Kanban Task Board](https://filan20.github.io/Lans-CSS/templates/kanban.html)** (`docs/templates/kanban.html`)
* **[Analytics & Audit Log](https://filan20.github.io/Lans-CSS/templates/analytics.html)** (`docs/templates/analytics.html`)
* **[Workspace Settings](https://filan20.github.io/Lans-CSS/templates/settings.html)** (`docs/templates/settings.html`)
* **[Auth / Sign In](https://filan20.github.io/Lans-CSS/templates/auth.html)** (`docs/templates/auth.html`)
* **[404 Error Page](https://filan20.github.io/Lans-CSS/templates/404.html)** (`docs/templates/404.html`)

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
