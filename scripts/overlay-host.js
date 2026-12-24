/* Frostmark — Isolated Overlay Mode Content Script Host */

(function () {
  if (document.documentElement?.namespaceURI !== "http://www.w3.org/1999/xhtml") return;
  const extApi = typeof browser !== "undefined" ? browser : typeof chrome !== "undefined" ? chrome : null;
  if (!extApi?.runtime?.getURL) return;

  if (typeof window.__frostMarkOverlayAlive === "function") {
    try {
      if (window.__frostMarkOverlayAlive()) return;
    } catch { }
  }
  window.__frostMarkOverlayAlive = () => {
    try {
      return Boolean(extApi.runtime?.id);
    } catch {
      return false;
    }
  };
  document.getElementById("frostmark-overlay-root")?.remove();

  const EXTENSION_ORIGIN = new URL(extApi.runtime.getURL("")).origin;
  const OVERLAY_KEYS = {
    DISPLAY_MODE: "glassDisplayMode",
    POSITION: "overlayPosition",
    WIDTH: "overlayWidth",
    OPACITY: "overlayOpacity",
    BLUR: "overlayBlur",
    TRIGGER: "overlayTrigger",
    TRIGGER_WIDTH: "overlayTriggerWidth",
    TRIGGER_HEIGHT: "overlayTriggerHeight",
    INDICATOR_STYLE: "overlayIndicatorStyle",
    ARROW_TOP: "overlayArrowTop",
    ARROW_OPACITY: "overlayArrowOpacity",
    OPEN_DELAY: "overlayOpenDelay",
    AUTO_HIDE: "overlayAutoHide",
    CLOSE_TIMEOUT: "overlayCloseTimeout",
    PREVENT_SCROLL: "overlayPreventScroll",
    SITE_RULES_MODE: "overlaySiteRulesMode",
    SITE_RULES: "overlaySiteRules",
    SITE_RULES_BLACKLIST: "overlaySiteRulesBlacklist",
    SITE_RULES_WHITELIST: "overlaySiteRulesWhitelist",
    ACCENT: "glassAccent",
    CUSTOM_ACCENT: "glassCustomAccent",
  };

  const ACCENT_COLORS = {
    blue: "#2563eb",
    rose: "#f43f5e",
    amber: "#f59e0b",
    violet: "#8b5cf6",
    teal: "#14b8a6",
  };

  const DEFAULTS = {
    [OVERLAY_KEYS.DISPLAY_MODE]: "sidepanel",
    [OVERLAY_KEYS.POSITION]: "right",
    [OVERLAY_KEYS.WIDTH]: 380,
    [OVERLAY_KEYS.OPACITY]: 100,
    [OVERLAY_KEYS.BLUR]: 16,
    [OVERLAY_KEYS.TRIGGER]: "hover",
    [OVERLAY_KEYS.TRIGGER_WIDTH]: 4,
    [OVERLAY_KEYS.TRIGGER_HEIGHT]: 100,
    [OVERLAY_KEYS.INDICATOR_STYLE]: "arrow",
    [OVERLAY_KEYS.ARROW_TOP]: 50,
    [OVERLAY_KEYS.ARROW_OPACITY]: 60,
    [OVERLAY_KEYS.OPEN_DELAY]: 0,
    [OVERLAY_KEYS.AUTO_HIDE]: true,
    [OVERLAY_KEYS.CLOSE_TIMEOUT]: 0,
    [OVERLAY_KEYS.PREVENT_SCROLL]: false,
    [OVERLAY_KEYS.SITE_RULES_MODE]: "all",
    [OVERLAY_KEYS.SITE_RULES]: "",
    [OVERLAY_KEYS.ACCENT]: "teal",
    [OVERLAY_KEYS.CUSTOM_ACCENT]: "",
  };

  let config = { ...DEFAULTS };
  let configLoaded = false;
  let isOpen = false;
  let overlayOpenSeq = 0;
  let forceOpen = false;
  let closeTimer = 0;
  let openDelayTimer = 0;
  let lastFocusedEl = null;
  let savedHtmlOverflow = null;
  let hostEl = null;
  let shadowRoot = null;
  let triggerEl = null;
  let arrowBtnEl = null;
  let backdropEl = null;
  let frameWrapEl = null;
  let iframeEl = null;
  let iframeLoaded = false;

  function sendRuntimeMessage(message) {
    return new Promise((resolve) => {
      if (!extApi?.runtime?.sendMessage) {
        resolve(null);
        return;
      }
      try {
        if (typeof browser !== "undefined" && browser.runtime?.sendMessage) {
          Promise.resolve(browser.runtime.sendMessage(message))
            .then((res) => resolve(res ?? null))
            .catch(() => resolve(null));
          return;
        }
        const maybePromise = extApi.runtime.sendMessage(message, (res) => {
          void extApi.runtime?.lastError;
          resolve(res ?? null);
        });
        if (maybePromise && typeof maybePromise.then === "function") {
          maybePromise.then((res) => resolve(res ?? null)).catch(() => resolve(null));
        }
      } catch {
        resolve(null);
      }
    });
  }

  function storageGetSync(keys) {
    return new Promise((resolve) => {
      try {
        const store = extApi.storage?.sync || extApi.storage?.local;
        if (!store?.get) {
          resolve({});
          return;
        }
        const maybePromise = store.get(keys, (res) => {
          void extApi.runtime?.lastError;
          resolve(res || {});
        });
        if (maybePromise && typeof maybePromise.then === "function") {
          maybePromise.then((res) => resolve(res || {})).catch(() => resolve({}));
        }
      } catch {
        resolve({});
      }
    });
  }

  function matchWildcard(text, pattern) {
    let t = 0;
    let p = 0;
    let starIdx = -1;
    let matchIdx = 0;
    while (t < text.length) {
      if (p < pattern.length && pattern[p] === text[t]) {
        t++;
        p++;
      } else if (p < pattern.length && pattern[p] === "*") {
        starIdx = p++;
        matchIdx = t;
      } else if (starIdx !== -1) {
        p = starIdx + 1;
        t = ++matchIdx;
      } else {
        return false;
      }
    }
    while (p < pattern.length && pattern[p] === "*") p++;
    return p === pattern.length;
  }

  function matchesRule(rawPattern, href, hostname) {
    const pattern = rawPattern.trim().toLowerCase();
    if (!pattern) return false;
    const lowerHost = hostname.toLowerCase();
    const lowerHref = href.toLowerCase();

    if (pattern.startsWith("*.") && !pattern.slice(2).includes("*")) {
      const domain = pattern.slice(2);
      return lowerHost === domain || lowerHost.endsWith("." + domain);
    }
    if (pattern.includes("*")) {
      const normalized = pattern.replace(/\*+/g, "*");
      return matchWildcard(lowerHref, normalized) || matchWildcard(lowerHost, normalized);
    }
    if (pattern.includes("://")) {
      try {
        const ruleUrl = new URL(pattern);
        const pageUrl = new URL(href);
        if (pageUrl.protocol !== ruleUrl.protocol) return false;
        if (pageUrl.origin === "null" || ruleUrl.origin === "null") {
          if (pageUrl.host.toLowerCase() !== ruleUrl.host.toLowerCase()) return false;
        } else if (pageUrl.origin !== ruleUrl.origin) {
          return false;
        }
        const ruleTail = (ruleUrl.pathname + ruleUrl.search + ruleUrl.hash).toLowerCase();
        if (ruleTail === "/" && !pattern.replace(/^[a-z][a-z0-9+.-]*:\/\//i, "").includes("/")) {
          return true;
        }
        const pageTail = (pageUrl.pathname + pageUrl.search + pageUrl.hash).toLowerCase();
        return pageTail.startsWith(ruleTail);
      } catch {
        return false;
      }
    }
    if (pattern.includes("/")) {
      const slashIdx = pattern.indexOf("/");
      const ruleHost = pattern.slice(0, slashIdx);
      const rulePath = pattern.slice(slashIdx);
      try {
        const parsed = new URL(href);
        let normalizedRuleHost = ruleHost;
        let targetHost = lowerHost;
        if (ruleHost.includes(":")) {
          normalizedRuleHost = new URL(`${parsed.protocol}//${ruleHost}`).host.toLowerCase();
          targetHost = parsed.host.toLowerCase();
        }
        if (targetHost !== normalizedRuleHost && !targetHost.endsWith("." + normalizedRuleHost)) return false;
        return (parsed.pathname + parsed.search + parsed.hash).toLowerCase().startsWith(rulePath);
      } catch {
        return false;
      }
    }
    return lowerHost === pattern || lowerHost.endsWith("." + pattern);
  }

  function isPageAllowed() {
    const mode = config[OVERLAY_KEYS.SITE_RULES_MODE] || "all";
    if (mode === "all") return true;
    const rawRules =
      mode === "whitelist"
        ? config[OVERLAY_KEYS.SITE_RULES_WHITELIST] ?? config[OVERLAY_KEYS.SITE_RULES]
        : config[OVERLAY_KEYS.SITE_RULES_BLACKLIST] ?? config[OVERLAY_KEYS.SITE_RULES];
    const rules = String(rawRules || "")
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean);
    // Intentional: empty list allows all sites so blank allowlist never hides the overlay
    if (!rules.length) return true;
    const matched = rules.some((rule) => matchesRule(rule, location.href, location.hostname));
    return mode === "blacklist" ? !matched : matched;
  }

  const HOST_STYLE_TEXT =
    "all: initial; position: fixed !important; display: block !important; visibility: visible !important; opacity: 1 !important; filter: none !important; clip-path: none !important; z-index: 2147483647 !important; pointer-events: none !important;";

  function ensureShadowHost() {
    if (hostEl && document.documentElement.contains(hostEl)) return;
    hostEl = document.createElement("div");
    hostEl.id = "frostmark-overlay-root";
    hostEl.style.cssText = HOST_STYLE_TEXT;
    const hostStyleObserver = new MutationObserver(() => {
      if (hostEl && hostEl.style.cssText !== HOST_STYLE_TEXT) {
        hostEl.style.cssText = HOST_STYLE_TEXT;
      }
    });
    hostStyleObserver.observe(hostEl, { attributes: true, attributeFilter: ["style"] });
    shadowRoot = hostEl.attachShadow({ mode: "closed" });

    const styleEl = document.createElement("style");
    styleEl.textContent = /* css */ `
      :host { all: initial; }
      .fm-trigger {
        position: fixed;
        top: 50%;
        transform: translateY(-50%);
        width: var(--fm-trigger-width, 4px);
        height: var(--fm-trigger-height, 100vh);
        z-index: 2147483646;
        pointer-events: auto;
        background: transparent;
        border: none;
        padding: 0;
        margin: 0;
        cursor: pointer;
        transition: background-color 180ms ease, width 180ms ease, opacity 180ms ease;
      }
      .fm-trigger.pos-right { right: 0; border-radius: 8px 0 0 8px; }
      .fm-trigger.pos-left { left: 0; border-radius: 0 8px 8px 0; }
      .fm-trigger.show-indicator::after {
        content: "";
        position: absolute;
        top: 50%;
        transform: translateY(-50%);
        width: 4px;
        height: 44px;
        border-radius: 99px;
        background: var(--fm-indicator-color, #14b8a6);
        box-shadow: 0 1px 4px rgba(0, 0, 0, 0.18);
        opacity: 0;
        transition: opacity 180ms ease, transform 180ms ease;
        pointer-events: none;
      }
      .fm-trigger.pos-right.show-indicator::after { right: 2px; }
      .fm-trigger.pos-left.show-indicator::after { left: 2px; }
      .fm-trigger.show-indicator:hover::after {
        opacity: 1;
        transform: translateY(-50%) scaleY(1.15);
      }
      .fm-arrow-btn {
        position: fixed;
        top: var(--fm-arrow-top, 50%);
        transform: translateY(-50%);
        width: 24px;
        height: 48px;
        padding: 0;
        border: 1px solid rgba(255, 255, 255, 0.35);
        background: rgba(24, 28, 36, 0.52);
        color: #f8fafc;
        backdrop-filter: blur(10px) saturate(140%);
        -webkit-backdrop-filter: blur(10px) saturate(140%);
        box-shadow: 0 4px 14px rgba(0, 0, 0, 0.22);
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        pointer-events: auto;
        z-index: 2147483647;
        opacity: var(--fm-arrow-opacity, 0.6);
        touch-action: none;
        user-select: none;
        transition: opacity 180ms ease, width 180ms cubic-bezier(0.22, 1, 0.36, 1), background-color 180ms ease, border-color 180ms ease;
      }
      .fm-arrow-btn.pos-right {
        right: 0;
        border-right: none;
        border-radius: 16px 0 0 16px;
        padding-left: 2px;
      }
      .fm-arrow-btn.pos-left {
        left: 0;
        border-left: none;
        border-radius: 0 16px 16px 0;
        padding-right: 2px;
      }
      .fm-arrow-btn:hover,
      .fm-trigger:hover + .fm-arrow-btn {
        width: 29px;
        opacity: 0.96;
        background: var(--fm-indicator-color, #14b8a6);
        border-color: rgba(255, 255, 255, 0.6);
      }
      .fm-arrow-btn svg {
        width: 17px;
        height: 17px;
        fill: none;
        stroke: currentColor;
        stroke-width: 2.6;
        stroke-linecap: round;
        stroke-linejoin: round;
        pointer-events: none;
        transition: transform 180ms ease;
      }
      .fm-arrow-btn.pos-left svg {
        transform: rotate(180deg);
      }
      .fm-arrow-btn.is-dragging {
        opacity: 0.95;
        cursor: grabbing;
        transition: none;
      }
      .fm-backdrop {
        position: fixed;
        inset: 0;
        background: rgba(0, 0, 0, 0.16);
        opacity: 0;
        pointer-events: none;
        z-index: 2147483645;
        transition: opacity 200ms ease;
      }
      .fm-backdrop.open {
        opacity: 1;
        pointer-events: auto;
      }
      .fm-frame-wrap {
        position: fixed;
        top: 0;
        bottom: 0;
        width: var(--fm-overlay-width, 380px);
        z-index: 2147483647;
        pointer-events: none;
        box-shadow: 0 12px 40px rgba(0, 0, 0, 0.28);
        transition: transform 240ms cubic-bezier(0.22, 1, 0.36, 1);
      }
      .fm-frame-wrap.pos-right {
        right: 0;
        transform: translateX(102%);
      }
      .fm-frame-wrap.pos-left {
        left: 0;
        transform: translateX(-102%);
      }
      .fm-frame-wrap.open {
        transform: none;
        pointer-events: auto;
      }
      .fm-frame-wrap.is-translucent {
        backdrop-filter: blur(var(--fm-overlay-blur, 16px)) saturate(140%);
        -webkit-backdrop-filter: blur(var(--fm-overlay-blur, 16px)) saturate(140%);
      }
      .fm-iframe {
        width: 100%;
        height: 100%;
        border: none;
        display: block;
        background: transparent;
      }
      .fm-hidden {
        display: none !important;
      }
    `;

    triggerEl = document.createElement("div");
    triggerEl.className = "fm-trigger";
    triggerEl.setAttribute("aria-hidden", "true");

    backdropEl = document.createElement("div");
    backdropEl.className = "fm-backdrop";
    backdropEl.addEventListener("click", () => closeOverlay());

    frameWrapEl = document.createElement("div");
    frameWrapEl.className = "fm-frame-wrap";

    triggerEl.addEventListener("mouseenter", () => {
      if (config[OVERLAY_KEYS.TRIGGER] === "hover") {
        clearCloseTimer();
        clearOpenDelayTimer();
        const delayMs = Math.min(1500, Math.max(0, Number(config[OVERLAY_KEYS.OPEN_DELAY]) || 0));
        if (delayMs > 0) {
          openDelayTimer = setTimeout(() => {
            openDelayTimer = 0;
            openOverlay();
          }, delayMs);
        } else {
          openOverlay();
        }
      }
    });
    triggerEl.addEventListener("mouseleave", () => {
      clearOpenDelayTimer();
    });
    triggerEl.addEventListener("click", (event) => {
      if (config[OVERLAY_KEYS.TRIGGER] === "leftClick") {
        event.preventDefault();
        event.stopPropagation();
        toggleOverlay();
      }
    });
    triggerEl.addEventListener("contextmenu", (event) => {
      if (config[OVERLAY_KEYS.TRIGGER] === "rightClick") {
        event.preventDefault();
        event.stopPropagation();
        toggleOverlay();
      }
    });

    frameWrapEl.addEventListener("mouseenter", () => clearCloseTimer());
    frameWrapEl.addEventListener("mouseleave", () => scheduleCloseIfConfigured());

    arrowBtnEl = document.createElement("button");
    arrowBtnEl.type = "button";
    arrowBtnEl.className = "fm-arrow-btn fm-hidden";
    arrowBtnEl.setAttribute("aria-label", "Open Frostmark");
    arrowBtnEl.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><polyline points="15 18 9 12 15 6"></polyline></svg>`;

    let dragStartY = 0;
    let dragStartPct = 50;
    let didDrag = false;
    let dragging = false;

    arrowBtnEl.addEventListener("pointerdown", (event) => {
      if (event.button !== 0) return;
      dragging = true;
      didDrag = false;
      dragStartY = event.clientY;
      dragStartPct = Math.min(90, Math.max(10, Number(config[OVERLAY_KEYS.ARROW_TOP]) || 50));
      arrowBtnEl.setPointerCapture?.(event.pointerId);
    });

    arrowBtnEl.addEventListener("pointermove", (event) => {
      if (!dragging) return;
      const dy = event.clientY - dragStartY;
      if (!didDrag && Math.abs(dy) > 5) {
        didDrag = true;
        arrowBtnEl.classList.add("is-dragging");
      }
      if (!didDrag) return;
      const vh = Math.max(1, window.innerHeight || 1);
      const nextPct = Math.min(90, Math.max(10, dragStartPct + (dy / vh) * 100));
      config[OVERLAY_KEYS.ARROW_TOP] = Math.round(nextPct * 10) / 10;
      arrowBtnEl.style.setProperty("--fm-arrow-top", `${config[OVERLAY_KEYS.ARROW_TOP]}%`);
    });

    const endDrag = () => {
      if (!dragging) return;
      dragging = false;
      arrowBtnEl.classList.remove("is-dragging");
      if (didDrag) {
        try {
          const store = extApi.storage?.sync || extApi.storage?.local;
          const maybe = store?.set?.({ [OVERLAY_KEYS.ARROW_TOP]: config[OVERLAY_KEYS.ARROW_TOP] });
          if (maybe && typeof maybe.catch === "function") maybe.catch(() => { });
        } catch { }
      }
    };
    arrowBtnEl.addEventListener("pointerup", endDrag);
    arrowBtnEl.addEventListener("pointercancel", endDrag);
    arrowBtnEl.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      if (didDrag) {
        didDrag = false;
        return;
      }
      openOverlay();
    });

    shadowRoot.append(styleEl, backdropEl, triggerEl, arrowBtnEl, frameWrapEl);
    (document.documentElement || document.body).appendChild(hostEl);
  }

  function syncIframeColorScheme() {
    if (!iframeEl) return;
    const raw = getComputedStyle(document.documentElement).colorScheme || "normal";
    const scheme = raw.includes("dark") && raw.includes("light")
      ? "light dark"
      : raw.includes("dark")
        ? "dark"
        : raw.includes("light")
          ? "light"
          : "normal";
    iframeEl.style.colorScheme = scheme;
    if (!iframeLoaded) return;
    try {
      iframeEl.contentWindow?.postMessage(
        { type: "frostmark:overlay:host-color-scheme", colorScheme: scheme },
        EXTENSION_ORIGIN
      );
    } catch { }
  }

  function generateOverlayToken() {
    const bytes = new Uint8Array(16);
    crypto.getRandomValues(bytes);
    return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
  }

  function ensureIframe() {
    if (iframeEl) return;
    iframeLoaded = false;
    iframeEl = document.createElement("iframe");
    iframeEl.className = "fm-iframe";
    const token = generateOverlayToken();
    const targetSrc = extApi.runtime.getURL(`sidebar.html?mode=overlay#fm-token=${token}`);
    const discardFailedIframe = () => {
      iframeEl?.remove();
      iframeEl = null;
      iframeLoaded = false;
    };
    const nextIframe = iframeEl;
    nextIframe.setAttribute("title", "Frostmark");
    if (!/firefox/i.test(navigator.userAgent)) {
      nextIframe.setAttribute("allow", "clipboard-write");
    }
    nextIframe.setAttribute("allowtransparency", "true");
    nextIframe.style.background = "transparent";
    nextIframe.addEventListener("load", () => {
      if (!nextIframe.getAttribute("src")) return;
      iframeLoaded = true;
      syncIframeColorScheme();
    });
    frameWrapEl.appendChild(nextIframe);
    syncIframeColorScheme();
    sendRuntimeMessage({ type: "frostmark:overlay:register-token", token }).then((res) => {
      if (res?.ok && iframeEl === nextIframe) {
        nextIframe.src = targetSrc;
      } else if (iframeEl === nextIframe) {
        discardFailedIframe();
      }
    });
  }

  function applyConfig() {
    const activeMode =
      config[OVERLAY_KEYS.DISPLAY_MODE] === "overlay" ||
      config[OVERLAY_KEYS.DISPLAY_MODE] === "hybrid";
    const allowed = activeMode && isPageAllowed();
    const trigger = config[OVERLAY_KEYS.TRIGGER];
    const delayMs = Math.min(1500, Math.max(0, Number(config[OVERLAY_KEYS.OPEN_DELAY]) || 0));
    const indicatorStyle = config[OVERLAY_KEYS.INDICATOR_STYLE] || "bar";
    const showTrigger = allowed && !isOpen && (trigger === "hover" || trigger === "leftClick" || trigger === "rightClick");
    const showArrow = allowed && !isOpen && trigger !== "icon" && (trigger === "arrow" || indicatorStyle === "arrow");
    const showBar = showTrigger && !showArrow && indicatorStyle === "bar" && !(trigger === "hover" && delayMs === 0);

    if (!hostEl && !showTrigger && !showArrow && !isOpen) {
      return;
    }

    ensureShadowHost();
    const pos = config[OVERLAY_KEYS.POSITION] === "left" ? "left" : "right";
    const rawWidth = Math.min(520, Math.max(240, Number(config[OVERLAY_KEYS.WIDTH]) || 380));
    const width = Math.floor(Math.min(rawWidth, (window.innerWidth || rawWidth) * 0.92));
    const opacityPct = Math.min(100, Math.max(20, Number(config[OVERLAY_KEYS.OPACITY]) || 100));
    const blurPx = Math.min(32, Math.max(0, Number(config[OVERLAY_KEYS.BLUR] ?? 16)));
    const triggerWidth = Math.min(24, Math.max(2, Number(config[OVERLAY_KEYS.TRIGGER_WIDTH]) || 4));
    const triggerHeight = Math.min(100, Math.max(20, Number(config[OVERLAY_KEYS.TRIGGER_HEIGHT]) || 100));

    frameWrapEl.style.setProperty("--fm-overlay-width", `${width}px`);
    frameWrapEl.style.setProperty("--fm-overlay-blur", `${blurPx}px`);
    frameWrapEl.classList.toggle("pos-left", pos === "left");
    frameWrapEl.classList.toggle("pos-right", pos === "right");
    frameWrapEl.classList.toggle("is-translucent", opacityPct < 100 && blurPx > 0);

    const accentKey = config[OVERLAY_KEYS.ACCENT] || "teal";
    const customAccent = config[OVERLAY_KEYS.CUSTOM_ACCENT];
    const indicatorColor =
      accentKey === "custom" && /^#[0-9a-f]{6}$/i.test(customAccent || "")
        ? customAccent
        : ACCENT_COLORS[accentKey] || ACCENT_COLORS.teal;

    triggerEl.style.setProperty("--fm-trigger-width", `${triggerWidth}px`);
    triggerEl.style.setProperty("--fm-trigger-height", `${triggerHeight}vh`);
    triggerEl.style.setProperty("--fm-indicator-color", indicatorColor);
    triggerEl.classList.toggle("pos-left", pos === "left");
    triggerEl.classList.toggle("pos-right", pos === "right");
    triggerEl.classList.toggle("show-indicator", showBar);
    triggerEl.classList.toggle("fm-hidden", !showTrigger);

    if (arrowBtnEl) {
      const arrowTop = Math.min(90, Math.max(10, Number(config[OVERLAY_KEYS.ARROW_TOP]) || 50));
      const rawArrowOpacity = config[OVERLAY_KEYS.ARROW_OPACITY];
      const parsedArrowOpacity =
        rawArrowOpacity != null && rawArrowOpacity !== "" ? Number(rawArrowOpacity) : NaN;
      const arrowOpacityPct = Math.min(
        100,
        Math.max(10, Number.isFinite(parsedArrowOpacity) ? parsedArrowOpacity : 60)
      );
      arrowBtnEl.style.setProperty("--fm-arrow-top", `${arrowTop}%`);
      arrowBtnEl.style.setProperty("--fm-arrow-opacity", String(arrowOpacityPct / 100));
      arrowBtnEl.style.setProperty("--fm-indicator-color", indicatorColor);
      arrowBtnEl.classList.toggle("pos-left", pos === "left");
      arrowBtnEl.classList.toggle("pos-right", pos === "right");
      arrowBtnEl.classList.toggle("fm-hidden", !showArrow);
    }

    syncScrollLock();

    if (configLoaded && !allowed && isOpen && !forceOpen) {
      closeOverlay();
    }
  }

  function clearOpenDelayTimer() {
    if (openDelayTimer) {
      clearTimeout(openDelayTimer);
      openDelayTimer = 0;
    }
  }

  function syncScrollLock() {
    const shouldLock = isOpen && Boolean(config[OVERLAY_KEYS.PREVENT_SCROLL]);
    const root = document.documentElement;
    if (!root) return;
    if (shouldLock && savedHtmlOverflow === null) {
      savedHtmlOverflow = root.style.overflow;
      root.style.overflow = "hidden";
    } else if (!shouldLock && savedHtmlOverflow !== null) {
      root.style.overflow = savedHtmlOverflow;
      savedHtmlOverflow = null;
    }
  }

  function clearCloseTimer() {
    if (closeTimer) {
      clearTimeout(closeTimer);
      closeTimer = 0;
    }
  }

  function scheduleCloseIfConfigured() {
    clearCloseTimer();
    const timeoutSec = Number(config[OVERLAY_KEYS.CLOSE_TIMEOUT]) || 0;
    if (!isOpen || timeoutSec <= 0) return;
    closeTimer = setTimeout(() => {
      closeOverlay();
    }, timeoutSec * 1000);
  }

  function openOverlay({ force = false } = {}) {
    if (!force && !isPageAllowed()) return false;
    if (!isOpen) {
      overlayOpenSeq++;
      lastFocusedEl = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    }
    ensureShadowHost();
    ensureIframe();
    syncIframeColorScheme();
    clearCloseTimer();
    clearOpenDelayTimer();
    forceOpen = Boolean(force);
    isOpen = true;
    applyConfig();
    storageGetSync(Object.values(OVERLAY_KEYS)).then((data) => {
      config = { ...DEFAULTS, ...data };
      applyConfig();
    });
    requestAnimationFrame(() => {
      if (!isOpen) return;
      frameWrapEl.classList.add("open");
      backdropEl.classList.add("open");
    });
    return true;
  }

  function closeOverlay() {
    clearCloseTimer();
    clearOpenDelayTimer();
    if (!hostEl) return false;
    const wasOpen = isOpen;
    isOpen = false;
    forceOpen = false;
    frameWrapEl?.classList.remove("open");
    backdropEl?.classList.remove("open");
    applyConfig();
    if (wasOpen && lastFocusedEl && document.contains(lastFocusedEl)) {
      try {
        lastFocusedEl.focus({ preventScroll: true });
      } catch { }
    }
    lastFocusedEl = null;
    if (wasOpen && iframeLoaded && iframeEl?.contentWindow) {
      setTimeout(() => {
        if (isOpen || !iframeLoaded) return;
        try {
          iframeEl.contentWindow.postMessage({ type: "frostmark:overlay:reset-view" }, EXTENSION_ORIGIN);
        } catch { }
      }, 260);
    }
    return true;
  }

  function toggleOverlay({ force = false } = {}) {
    if (isOpen) {
      closeOverlay();
      return { ok: true, open: false };
    }
    if (!force && !isPageAllowed()) {
      return { ok: false, reason: "excluded" };
    }
    const opened = openOverlay({ force });
    return { ok: opened, open: isOpen };
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && isOpen) {
      event.preventDefault();
      closeOverlay();
    }
  });

  window.addEventListener("message", (event) => {
    if (event.origin !== EXTENSION_ORIGIN) return;
    if (!iframeEl || event.source !== iframeEl.contentWindow) return;
    const msg = event.data;
    if (!msg || typeof msg !== "object") return;
    if (msg.type === "frostmark:overlay:close") {
      closeOverlay();
    } else if (msg.type === "frostmark:overlay:preview-opacity") {
      const pct = Math.min(100, Math.max(20, Number(msg.opacity) || 100));
      const blurPx = Math.min(32, Math.max(0, Number(config[OVERLAY_KEYS.BLUR] ?? 16)));
      frameWrapEl?.classList.toggle("is-translucent", pct < 100 && blurPx > 0);
    } else if (msg.type === "frostmark:overlay:preview-blur") {
      const blurPx = Math.min(32, Math.max(0, Number(msg.blur) || 0));
      const pct = Math.min(100, Math.max(20, Number(config[OVERLAY_KEYS.OPACITY]) || 100));
      frameWrapEl?.style.setProperty("--fm-overlay-blur", `${blurPx}px`);
      frameWrapEl?.classList.toggle("is-translucent", pct < 100 && blurPx > 0);
    } else if (msg.type === "frostmark:overlay:open-sidepanel") {
      const seq = overlayOpenSeq;
      sendRuntimeMessage({ type: "frostmark:overlay:open-sidepanel" }).then((res) => {
        if (res?.ok && seq === overlayOpenSeq) closeOverlay();
      });
    } else if (msg.type === "frostmark:overlay:bookmark-clicked") {
      if (config[OVERLAY_KEYS.AUTO_HIDE]) {
        closeOverlay();
      }
    }
  });

  window.addEventListener("resize", () => {
    if (!frameWrapEl) return;
    const rawWidth = Math.min(520, Math.max(240, Number(config[OVERLAY_KEYS.WIDTH]) || 380));
    const width = Math.floor(Math.min(rawWidth, (window.innerWidth || rawWidth) * 0.92));
    frameWrapEl.style.setProperty("--fm-overlay-width", `${width}px`);
  });

  const configReadyPromise = storageGetSync(Object.values(OVERLAY_KEYS)).then((data) => {
    config = { ...DEFAULTS, ...data };
    configLoaded = true;
    applyConfig();
  });

  extApi.runtime?.onMessage?.addListener((message, _sender, sendResponse) => {
    if (!message || typeof message !== "object") return false;
    if (message.type === "frostmark:overlay:toggle") {
      configReadyPromise.then(() => {
        sendResponse(toggleOverlay({ force: Boolean(message.force) }));
      });
      return true;
    }
    if (message.type === "frostmark:overlay:open") {
      configReadyPromise.then(() => {
        const ok = openOverlay({ force: Boolean(message.force) });
        sendResponse({ ok, open: isOpen, reason: ok ? undefined : "excluded" });
      });
      return true;
    }
    if (message.type === "frostmark:overlay:close") {
      closeOverlay();
      sendResponse({ ok: true, open: false });
      return true;
    }
    if (message.type === "frostmark:overlay:ping") {
      configReadyPromise.then(() => {
        sendResponse({ ok: true, allowed: isPageAllowed(), open: isOpen });
      });
      return true;
    }
    return false;
  });

  extApi.storage?.onChanged?.addListener((changes, area) => {
    const expectedArea = extApi.storage?.sync ? "sync" : "local";
    if (area !== expectedArea) return;
    let changed = false;
    for (const key of Object.values(OVERLAY_KEYS)) {
      if (key in changes) {
        config[key] = changes[key].newValue !== undefined ? changes[key].newValue : DEFAULTS[key];
        changed = true;
      }
    }
    if (changed) applyConfig();
  });
})();
