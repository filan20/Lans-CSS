/* Docs-only interactivity: Theme Switcher, Live Theme Customizer v2, Copy & Demo Stepper */
(function () {
  const root = document.documentElement;
  const themeBtn = document.getElementById("theme-toggle");
  const swatches = document.querySelectorAll(".swatch[data-color]");
  const customColorInput = document.getElementById("custom-primary");
  const radiusSelect = document.getElementById("radius-preset");
  const themeModeSelect = document.getElementById("theme-mode");
  const presetSelect = document.getElementById("theme-preset");
  const cssOutput = document.getElementById("customizer-css");
  const copyCssBtn = document.getElementById("copy-css-btn");
  const resetThemeBtn = document.getElementById("reset-theme-btn");
  const copyInstallBtn = document.getElementById("copy-install-btn");

  const defaults = {
    primary: "#0d9488",
    radius: "soft",
    mode: "auto",
    preset: "default",
  };

  const radiusPresets = {
    compact: { sm: "4px", md: "6px", lg: "10px", xl: "12px" },
    soft: { sm: "6px", md: "10px", lg: "14px", xl: "18px" },
    pillowy: { sm: "10px", md: "14px", lg: "20px", xl: "24px" },
  };

  let state = { ...defaults };

  function isCurrentlyDark() {
    const attr = root.getAttribute("data-theme");
    if (attr === "dark") return true;
    if (attr === "light") return false;
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  }

  function updateThemeButton() {
    if (!themeBtn) return;
    themeBtn.textContent = isCurrentlyDark() ? "Light Mode" : "Dark Mode";
  }

  function applyTheme() {
    if (state.mode === "auto") {
      root.removeAttribute("data-theme");
    } else {
      root.setAttribute("data-theme", state.mode);
    }

    if (state.preset === "default") {
      root.removeAttribute("data-preset");
    } else {
      root.setAttribute("data-preset", state.preset);
    }

    if (state.primary === defaults.primary) {
      root.style.removeProperty("--lans-primary");
    } else {
      root.style.setProperty("--lans-primary", state.primary);
    }

    const r = radiusPresets[state.radius] || radiusPresets.soft;
    if (state.radius === defaults.radius) {
      root.style.removeProperty("--lans-radius-sm");
      root.style.removeProperty("--lans-radius-md");
      root.style.removeProperty("--lans-radius-lg");
      root.style.removeProperty("--lans-radius-xl");
    } else {
      root.style.setProperty("--lans-radius-sm", r.sm);
      root.style.setProperty("--lans-radius-md", r.md);
      root.style.setProperty("--lans-radius-lg", r.lg);
      root.style.setProperty("--lans-radius-xl", r.xl);
    }

    swatches.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.color.toLowerCase() === state.primary.toLowerCase());
    });

    if (customColorInput) customColorInput.value = state.primary;
    if (radiusSelect) radiusSelect.value = state.radius;
    if (themeModeSelect) themeModeSelect.value = state.mode;
    if (presetSelect) presetSelect.value = state.preset;

    renderSnippet(r);
    updateThemeButton();
  }

  function renderSnippet(r) {
    if (!cssOutput) return;
    const lines = [];
    const htmlAttrs = [];

    if (state.preset !== "default") htmlAttrs.push(`data-preset="${state.preset}"`);
    if (state.mode !== "auto") htmlAttrs.push(`data-theme="${state.mode}"`);

    if (htmlAttrs.length) {
      lines.push(`<!-- Set on <html>: <html ${htmlAttrs.join(" ")}> -->`);
      lines.push("");
    }

    lines.push(":root {");
    lines.push(`  --lans-primary: ${state.primary};`);
    if (state.radius !== "soft") {
      lines.push(`  --lans-radius-sm: ${r.sm};`);
      lines.push(`  --lans-radius-md: ${r.md};`);
      lines.push(`  --lans-radius-lg: ${r.lg};`);
      lines.push(`  --lans-radius-xl: ${r.xl};`);
    }
    lines.push("}");

    cssOutput.textContent = lines.join("\n");
  }

  swatches.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.primary = btn.dataset.color;
      applyTheme();
    });
  });

  if (customColorInput) {
    customColorInput.addEventListener("input", (e) => {
      state.primary = e.target.value;
      applyTheme();
    });
  }

  if (radiusSelect) {
    radiusSelect.addEventListener("change", (e) => {
      state.radius = e.target.value;
      applyTheme();
    });
  }

  if (themeModeSelect) {
    themeModeSelect.addEventListener("change", (e) => {
      state.mode = e.target.value;
      applyTheme();
    });
  }

  if (presetSelect) {
    presetSelect.addEventListener("change", (e) => {
      state.preset = e.target.value;
      applyTheme();
    });
  }

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      state.mode = isCurrentlyDark() ? "light" : "dark";
      applyTheme();
    });
  }

  if (resetThemeBtn) {
    resetThemeBtn.addEventListener("click", () => {
      state = { ...defaults };
      applyTheme();
    });
  }

  async function copyText(text, button, label) {
    try {
      await navigator.clipboard.writeText(text);
      const original = button.textContent;
      button.textContent = label || "Copied!";
      setTimeout(() => {
        button.textContent = original;
      }, 1400);
    } catch {
      button.textContent = "Copy failed";
    }
  }

  if (copyCssBtn && cssOutput) {
    copyCssBtn.addEventListener("click", () => copyText(cssOutput.textContent, copyCssBtn, "Copied CSS!"));
  }

  if (copyInstallBtn) {
    copyInstallBtn.addEventListener("click", () => {
      const snippet = `<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/filan20/Lans-CSS@main/dist/lans.min.css">`;
      copyText(snippet, copyInstallBtn, "Copied!");
    });
  }

  // Click-to-copy class name pills inside Specimen grids
  document.querySelectorAll(".copy-pill[data-copy]").forEach((pill) => {
    pill.addEventListener("click", () => copyText(pill.dataset.copy, pill, "Copied!"));
  });

  // Demo Stepper interaction in Motion Specimen
  const stepperVal = document.getElementById("demo-stepper-val");
  const stepperDec = document.getElementById("demo-stepper-dec");
  const stepperInc = document.getElementById("demo-stepper-inc");
  if (stepperVal && stepperDec && stepperInc) {
    let count = 3;
    stepperDec.addEventListener("click", () => {
      count = Math.max(0, count - 1);
      stepperVal.textContent = String(count);
    });
    stepperInc.addEventListener("click", () => {
      count = Math.min(99, count + 1);
      stepperVal.textContent = String(count);
    });
  }

  // Live Command Palette (Ctrl + K / Cmd + K + Search Filter)
  const cmdDialog = document.getElementById("cmd-palette");
  const openCmdBtn = document.getElementById("open-cmd-btn");
  const cmdInput = document.getElementById("cmd-input");
  const cmdItems = Array.from(document.querySelectorAll("#cmd-list .cmd-item"));

  function openCmdPalette() {
    if (!cmdDialog) return;
    if (!cmdDialog.open) cmdDialog.showModal();
    if (cmdInput) {
      cmdInput.value = "";
      cmdItems.forEach((item) => { item.style.display = ""; });
      cmdInput.focus();
    }
  }

  if (openCmdBtn) {
    openCmdBtn.addEventListener("click", openCmdPalette);
  }

  window.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (cmdDialog && cmdDialog.open) cmdDialog.close();
      else openCmdPalette();
    }
  });

  if (cmdInput) {
    cmdInput.addEventListener("input", () => {
      const q = cmdInput.value.trim().toLowerCase();
      cmdItems.forEach((item) => {
        item.style.display = item.textContent.toLowerCase().includes(q) ? "" : "none";
      });
    });
  }

  if (cmdDialog) {
    cmdDialog.addEventListener("click", (e) => {
      if (e.target === cmdDialog) cmdDialog.close();
    });
    cmdItems.forEach((item) => {
      item.addEventListener("click", () => cmdDialog.close());
    });
  }

  // Live Toast demo trigger
  const toastBtn = document.getElementById("demo-toast-btn");
  const toastStack = document.getElementById("docs-toast-stack");
  if (toastBtn && toastStack) {
    const variants = [
      { cls: "toast-success", title: "Saved successfully", desc: "Your dashboard layout changes are live." },
      { cls: "toast-info", title: "Sync completed", desc: "All 24 transactions refreshed in 118 ms." },
      { cls: "toast-warning", title: "Quota at 80%", desc: "Consider archiving older logs soon." },
    ];
    let toastIdx = 0;
    toastBtn.addEventListener("click", () => {
      const item = variants[toastIdx % variants.length];
      toastIdx += 1;
      const el = document.createElement("div");
      el.className = `toast ${item.cls}`;
      el.innerHTML = `<div><div class="toast-title">${item.title}</div><div class="toast-desc">${item.desc}</div></div>`;
      toastStack.appendChild(el);
      setTimeout(() => el.remove(), 3200);
    });
  }

  // Sidebar Scroll-Spy & Active Highlight + Mobile Drawer auto-close
  const sidebarToggle = document.getElementById("sidebar-toggle");
  const navLinks = Array.from(document.querySelectorAll('.sidebar .nav-link[href^="#"]'));
  const navSections = navLinks
    .map((link) => ({ link, el: document.querySelector(link.getAttribute("href")) }))
    .filter((item) => item.el);

  function setActiveNav(id) {
    navLinks.forEach((link) => {
      const isMatch = link.getAttribute("href") === `#${id}`;
      link.classList.toggle("active", isMatch);
      if (isMatch) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  let scrollTicking = false;
  function syncActiveNavOnScroll() {
    scrollTicking = false;
    if (!navSections.length) return;

    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24) {
      setActiveNav(navSections[navSections.length - 1].el.id);
      return;
    }

    const offset = 140;
    let activeId = navSections[0].el.id;
    for (const { el } of navSections) {
      if (el.getBoundingClientRect().top <= offset) {
        activeId = el.id;
      }
    }
    setActiveNav(activeId);
  }

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      const targetId = link.getAttribute("href").slice(1);
      if (targetId) setActiveNav(targetId);
      if (sidebarToggle) sidebarToggle.checked = false;
    });
  });

  window.addEventListener(
    "scroll",
    () => {
      if (!scrollTicking) {
        scrollTicking = true;
        requestAnimationFrame(syncActiveNavOnScroll);
      }
    },
    { passive: true }
  );

  applyTheme();
  syncActiveNavOnScroll();
})();
