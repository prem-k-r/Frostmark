/* Frostmark — Liquid Glass Theme, Accent & Backdrop Manager */

(function () {
  const THEME_KEY = "glassTheme";
  const ACCENT_KEY = "glassAccent";
  const CUSTOM_ACCENT_KEY = "glassCustomAccent";
  const BACKDROP_KEY = "glassBackdrop";
  const CUSTOM_BACKDROP_KEY = "glassCustomBackdrop";
  const BACKDROP_BLUR_KEY = "glassBackdropBlur";
  const BACKDROP_OVERLAY_KEY = "glassBackdropOverlay";
  const TEXT_COLOR_KEY = "glassTextColor";
  const CUSTOM_TEXT_COLOR_KEY = "glassCustomTextColor";

  const VALID_THEMES = ["light", "dark", "system"];
  const VALID_ACCENTS = ["blue", "rose", "amber", "violet", "teal", "custom"];
  const VALID_TEXT_COLORS = ["auto", "dark", "light", "custom"];
  const TEXT_COLOR_HEX = {
    dark: "#1f2937",
    light: "#f1f5f9",
  };
  const VALID_BACKDROP_DATA_URL_RE = /^data:image\/[a-z0-9.+-]+;base64,[a-z0-9+/=]+$/i;

  function isValidBackdropDataUrl(value) {
    return typeof value === "string" && VALID_BACKDROP_DATA_URL_RE.test(value.trim());
  }

  const switcher = document.getElementById("themeSwitcher");
  const systemDarkQuery = window.matchMedia("(prefers-color-scheme: dark)");
  let currentTheme = "light";
  let isThemeInitialized = false;

  function resolveTheme(theme) {
    if (theme === "system") {
      return systemDarkQuery.matches ? "dark" : "light";
    }
    return theme === "dark" ? "dark" : "light";
  }

  function applyTheme(theme) {
    const chosen = VALID_THEMES.includes(theme) ? theme : "light";
    currentTheme = chosen;
    document.body.dataset.theme = chosen;
    const prevResolved = document.body.dataset.resolvedTheme;
    const nextResolved = resolveTheme(chosen);

    if (isThemeInitialized && prevResolved !== nextResolved) {
      document.body.classList.add("is-theme-switching");
      document.body.dataset.resolvedTheme = nextResolved;
      void document.body.offsetHeight;
      requestAnimationFrame(() => {
        document.body.classList.remove("is-theme-switching");
      });
    } else {
      document.body.dataset.resolvedTheme = nextResolved;
    }

    if (switcher) {
      const targetRadio = switcher.querySelector(`input[name="theme"][value="${chosen}"]`);
      if (targetRadio && !targetRadio.checked) {
        targetRadio.checked = true;
      }
    }

    try {
      localStorage.setItem("fm_theme", chosen);
    } catch {
      // Ignore storage errors
    }
  }

  function getContrastText(hex) {
    const clean = String(hex || "").replace("#", "");
    if (clean.length !== 6) return "#ffffff";
    const r = parseInt(clean.slice(0, 2), 16) / 255;
    const g = parseInt(clean.slice(2, 4), 16) / 255;
    const b = parseInt(clean.slice(4, 6), 16) / 255;
    const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    return luminance > 0.62 ? "#1b1b1d" : "#ffffff";
  }

  function applyAccent(accent, customColor) {
    const chosen = VALID_ACCENTS.includes(accent) ? accent : "teal";
    document.body.dataset.accent = chosen;

    const customSwatch = document.getElementById("customAccentSwatch");
    const picker = document.getElementById("accentColorPicker");

    if (chosen === "custom" && /^#[0-9a-f]{6}$/i.test(customColor || "")) {
      const textColor = getContrastText(customColor);
      document.body.style.setProperty("--c-action", customColor);
      document.body.style.setProperty("--c-action-text", textColor);
      if (customSwatch) {
        customSwatch.style.setProperty("--swatch-color", customColor);
        customSwatch.classList.add("has-custom");
      }
      if (picker) picker.value = customColor;
      try {
        localStorage.setItem("fm_accent", chosen);
        localStorage.setItem("fm_custom_accent", customColor);
        localStorage.setItem("fm_custom_accent_text", textColor);
      } catch {
        // Ignore storage errors
      }
    } else {
      document.body.style.removeProperty("--c-action");
      document.body.style.removeProperty("--c-action-text");
      if (customSwatch) customSwatch.classList.remove("has-custom");
      if (picker) {
        const computed = getComputedStyle(document.body).getPropertyValue("--c-action").trim();
        if (/^#[0-9a-f]{6}$/i.test(computed)) picker.value = computed;
      }
      try {
        localStorage.setItem("fm_accent", chosen);
        localStorage.removeItem("fm_custom_accent");
        localStorage.removeItem("fm_custom_accent_text");
      } catch {
        // Ignore storage errors
      }
    }

    document.querySelectorAll("#accentSwatches .accent-swatch").forEach((btn) => {
      const isMatch = btn.dataset.accent === chosen;
      btn.classList.toggle("active", isMatch);
      btn.setAttribute("aria-checked", String(isMatch));
    });
  }

  function applyTextColor(mode, customColor) {
    const chosen = VALID_TEXT_COLORS.includes(mode) ? mode : "auto";
    const customSwatch = document.getElementById("customTextColorSwatch");
    const picker = document.getElementById("textColorPicker");

    if (chosen === "custom" && /^#[0-9a-f]{6}$/i.test(customColor || "")) {
      document.body.style.setProperty("--c-content", customColor);
      if (customSwatch) {
        customSwatch.style.setProperty("--swatch-color", customColor);
        customSwatch.classList.add("has-custom");
      }
      if (picker) picker.value = customColor;
    } else if (chosen === "dark" || chosen === "light") {
      const hex = TEXT_COLOR_HEX[chosen];
      document.body.style.setProperty("--c-content", hex);
      if (customSwatch) customSwatch.classList.remove("has-custom");
      if (picker) picker.value = hex;
    } else {
      document.body.style.removeProperty("--c-content");
      if (customSwatch) customSwatch.classList.remove("has-custom");
      if (picker) {
        const computed = getComputedStyle(document.body).getPropertyValue("--c-content").trim();
        if (/^#[0-9a-f]{6}$/i.test(computed)) picker.value = computed;
      }
    }

    document.querySelectorAll("#textColorSwatches [data-text-color]").forEach((btn) => {
      const isMatch = btn.dataset.textColor === chosen;
      btn.classList.toggle("active", isMatch);
      btn.setAttribute("aria-checked", String(isMatch));
    });
  }

  function applyBackdrop(backdrop, customDataUrl) {
    if (backdrop === "custom" && isValidBackdropDataUrl(customDataUrl)) {
      const trimmed = customDataUrl.trim();
      document.body.style.removeProperty("--custom-bg-image");
      document.body.style.setProperty("--custom-bg-image", `url("${trimmed}")`);
      if (document.body.style.getPropertyValue("--custom-bg-image")) {
        document.body.dataset.backdrop = "custom";
        return;
      }
    }
    document.body.style.removeProperty("--custom-bg-image");
    document.body.dataset.backdrop = backdrop === "none" ? "none" : "gradient";
  }

  function applyBackdropBlur(blurPx) {
    const numeric = typeof blurPx === "number" || typeof blurPx === "string" ? Number(blurPx) : 0;
    const clamped = Math.min(24, Math.max(0, numeric || 0));
    document.body.style.setProperty("--backdrop-blur", `${clamped}px`);
    const range = document.getElementById("backdropBlurRange");
    const label = document.getElementById("backdropBlurValue");
    if (range) range.value = String(clamped);
    if (label) label.textContent = `${clamped}px`;
    try {
      localStorage.setItem("fm_backdrop_blur", String(clamped));
    } catch {
      // Ignore storage errors
    }
  }

  function applyBackdropOverlay(val) {
    const numeric = typeof val === "number" || typeof val === "string" ? Number(val) : 0;
    const clamped = Math.min(80, Math.max(-80, Math.round(numeric || 0)));
    const color =
      clamped < 0
        ? `rgba(0, 0, 0, ${(-clamped / 100).toFixed(2)})`
        : clamped > 0
          ? `rgba(255, 255, 255, ${(clamped / 100).toFixed(2)})`
          : "transparent";
    document.body.style.setProperty("--backdrop-overlay", color);
    const range = document.getElementById("backdropOverlayRange");
    const label = document.getElementById("backdropOverlayValue");
    if (range) range.value = String(clamped);
    if (label) label.textContent = clamped > 0 ? `+${clamped}%` : `${clamped}%`;
    try {
      localStorage.setItem("fm_backdrop_overlay", String(clamped));
    } catch {
      // Ignore storage errors
    }
  }

  systemDarkQuery.addEventListener("change", () => {
    if (currentTheme === "system") {
      applyTheme("system");
    }
  });

  function trackPrevious(el) {
    if (!el) return;
    const radios = el.querySelectorAll('input[type="radio"]');
    let previousValue = null;

    const initiallyChecked = el.querySelector('input[type="radio"]:checked');
    if (initiallyChecked) {
      previousValue = initiallyChecked.getAttribute("c-option");
      el.setAttribute("c-previous", previousValue);
    }

    let animTimer = 0;
    radios.forEach((radio) => {
      radio.addEventListener("change", async () => {
        if (radio.checked) {
          el.setAttribute("c-previous", previousValue ?? "");
          previousValue = radio.getAttribute("c-option");
          el.classList.remove("is-animating");
          void el.offsetWidth;
          el.classList.add("is-animating");
          clearTimeout(animTimer);
          animTimer = setTimeout(() => el.classList.remove("is-animating"), 480);
          applyTheme(radio.value);
          await storageSet({ [THEME_KEY]: radio.value });
        }
      });
    });
  }

  async function initThemeAndBackdrop() {
    const data = await storageGet([
      THEME_KEY,
      ACCENT_KEY,
      CUSTOM_ACCENT_KEY,
      BACKDROP_KEY,
      CUSTOM_BACKDROP_KEY,
      BACKDROP_BLUR_KEY,
      BACKDROP_OVERLAY_KEY,
      TEXT_COLOR_KEY,
      CUSTOM_TEXT_COLOR_KEY,
    ]);
    const savedTheme = VALID_THEMES.includes(data[THEME_KEY]) ? data[THEME_KEY] : "light";
    applyTheme(savedTheme);

    if (switcher) {
      const checked = switcher.querySelector('input[type="radio"]:checked');
      if (checked) {
        switcher.setAttribute("c-previous", checked.getAttribute("c-option"));
      }
    }

    const savedAccent = VALID_ACCENTS.includes(data[ACCENT_KEY]) ? data[ACCENT_KEY] : "teal";
    applyAccent(savedAccent, data[CUSTOM_ACCENT_KEY]);

    const savedTextColor = VALID_TEXT_COLORS.includes(data[TEXT_COLOR_KEY]) ? data[TEXT_COLOR_KEY] : "auto";
    applyTextColor(savedTextColor, data[CUSTOM_TEXT_COLOR_KEY]);

    const savedBackdrop = data[BACKDROP_KEY] || "gradient";
    applyBackdrop(savedBackdrop, data[CUSTOM_BACKDROP_KEY]);
    applyBackdropBlur(data[BACKDROP_BLUR_KEY] ?? 0);
    applyBackdropOverlay(data[BACKDROP_OVERLAY_KEY] ?? 0);
    isThemeInitialized = true;
  }

  if (extApi?.storage?.onChanged) {
    extApi.storage.onChanged.addListener((changes, area) => {
      if (area !== "sync" && area !== "local") return;
      if (changes[THEME_KEY]) {
        applyTheme(changes[THEME_KEY].newValue);
      }
      if (changes[ACCENT_KEY] || changes[CUSTOM_ACCENT_KEY]) {
        storageGet([ACCENT_KEY, CUSTOM_ACCENT_KEY]).then((data) => {
          applyAccent(data[ACCENT_KEY] || "teal", data[CUSTOM_ACCENT_KEY]);
        });
      }
      if (changes[TEXT_COLOR_KEY] || changes[CUSTOM_TEXT_COLOR_KEY]) {
        storageGet([TEXT_COLOR_KEY, CUSTOM_TEXT_COLOR_KEY]).then((data) => {
          applyTextColor(data[TEXT_COLOR_KEY] || "auto", data[CUSTOM_TEXT_COLOR_KEY]);
        });
      }
      if (changes[BACKDROP_KEY] || changes[CUSTOM_BACKDROP_KEY]) {
        storageGet([BACKDROP_KEY, CUSTOM_BACKDROP_KEY]).then((data) => {
          applyBackdrop(data[BACKDROP_KEY] || "gradient", data[CUSTOM_BACKDROP_KEY]);
        });
      }
      if (changes[BACKDROP_BLUR_KEY]) {
        applyBackdropBlur(changes[BACKDROP_BLUR_KEY].newValue);
      }
      if (changes[BACKDROP_OVERLAY_KEY]) {
        applyBackdropOverlay(changes[BACKDROP_OVERLAY_KEY].newValue);
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initThemeAndBackdrop().then(() => trackPrevious(switcher));
  });

  window.frostMarkTheme = {
    applyTheme,
    applyAccent,
    applyTextColor,
    applyBackdrop,
    applyBackdropBlur,
    applyBackdropOverlay,
    isValidBackdropDataUrl,
    initThemeAndBackdrop,
    THEME_KEY,
    ACCENT_KEY,
    CUSTOM_ACCENT_KEY,
    TEXT_COLOR_KEY,
    CUSTOM_TEXT_COLOR_KEY,
    BACKDROP_KEY,
    CUSTOM_BACKDROP_KEY,
    BACKDROP_BLUR_KEY,
    BACKDROP_OVERLAY_KEY,
  };
})();
