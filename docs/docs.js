/* Docs-only interactivity: Theme Switcher, Live Theme Customizer & Copy-to-Clipboard */
(function () {
  const root = document.documentElement;
  const themeBtn = document.getElementById("theme-toggle");
  const swatches = document.querySelectorAll(".swatch[data-color]");
  const customColorInput = document.getElementById("custom-primary");
  const radiusSelect = document.getElementById("radius-preset");
  const themeModeSelect = document.getElementById("theme-mode");
  const cssOutput = document.getElementById("customizer-css");
  const copyCssBtn = document.getElementById("copy-css-btn");
  const resetThemeBtn = document.getElementById("reset-theme-btn");
  const copyInstallBtn = document.getElementById("copy-install-btn");

  const defaults = {
    primary: "#0d9488",
    radius: "soft",
    mode: "auto",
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

    renderSnippet(r);
    updateThemeButton();
  }

  function renderSnippet(r) {
    if (!cssOutput) return;
    const lines = [":root {"];
    lines.push(`  --lans-primary: ${state.primary};`);
    if (state.radius !== "soft") {
      lines.push(`  --lans-radius-sm: ${r.sm};`);
      lines.push(`  --lans-radius-md: ${r.md};`);
      lines.push(`  --lans-radius-lg: ${r.lg};`);
      lines.push(`  --lans-radius-xl: ${r.xl};`);
    }
    lines.push("}");
    if (state.mode !== "auto") {
      lines.push("");
      lines.push(`<!-- Set on <html>: data-theme="${state.mode}" -->`);
    }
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
      }, 1500);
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

  // Close mobile drawer automatically when clicking a sidebar link
  const sidebarToggle = document.getElementById("sidebar-toggle");
  document.querySelectorAll(".sidebar .nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      if (sidebarToggle) sidebarToggle.checked = false;
    });
  });

  applyTheme();
})();
