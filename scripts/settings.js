/* Frostmark — Settings Drawer, Sync, Backup & Restore */

(function () {
  const settingsPanel = document.getElementById("settingsPanel");
  const openSettingsBtn = document.getElementById("openSettingsBtn");
  const closeSettingsBtn = document.getElementById("closeSettingsBtn");
  const overlayCloseBtn = document.getElementById("overlayCloseBtn");
  const overlayOpenSidePanelBtn = document.getElementById("overlayOpenSidePanelBtn");
  const overlayTabPermissionDot = document.getElementById("overlayTabPermissionDot");

  // Toolbar Icon controls
  const iconStyleGroup = document.getElementById("iconStyleGroup");
  const iconColorRow = document.getElementById("iconColorRow");
  const iconColorSwatches = document.getElementById("iconColorSwatches");
  const customIconColorSwatch = document.getElementById("customIconColorSwatch");
  const iconColorPicker = document.getElementById("iconColorPicker");

  // Overlay controls
  const displayModeGroup = document.getElementById("displayModeGroup");
  const hybridIconActionRow = document.getElementById("hybridIconActionRow");
  const hybridIconActionGroup = document.getElementById("hybridIconActionGroup");
  const overlayPermissionRow = document.getElementById("overlayPermissionRow");
  const overlayGrantPermissionBtn = document.getElementById("overlayGrantPermissionBtn");
  const overlayOptionsCard = document.getElementById("overlayOptionsCardWrap");
  const overlayPositionGroup = document.getElementById("overlayPositionGroup");
  const overlayWidthRange = document.getElementById("overlayWidthRange");
  const overlayWidthValue = document.getElementById("overlayWidthValue");
  const overlayOpacityRange = document.getElementById("overlayOpacityRange");
  const overlayOpacityValue = document.getElementById("overlayOpacityValue");
  const overlayBlurRow = document.getElementById("overlayBlurRow");
  const overlayBlurRange = document.getElementById("overlayBlurRange");
  const overlayBlurValue = document.getElementById("overlayBlurValue");
  const overlayTriggerDropdown = document.getElementById("overlayTriggerDropdown");
  const overlayTriggerSelect = document.getElementById("overlayTriggerSelect");
  const overlayTriggerDesc = document.getElementById("overlayTriggerDesc");
  const overlayEdgeSettings = document.getElementById("overlayEdgeSettings");
  const overlayTriggerWidthRange = document.getElementById("overlayTriggerWidthRange");
  const overlayTriggerWidthValue = document.getElementById("overlayTriggerWidthValue");
  const overlayTriggerHeightRange = document.getElementById("overlayTriggerHeightRange");
  const overlayTriggerHeightValue = document.getElementById("overlayTriggerHeightValue");
  const overlayIndicatorStyleRow = document.getElementById("overlayIndicatorStyleRow");
  const overlayIndicatorStyleGroup = document.getElementById("overlayIndicatorStyleGroup");
  const overlayArrowOpacityRow = document.getElementById("overlayArrowOpacityRow");
  const overlayArrowOpacityRange = document.getElementById("overlayArrowOpacityRange");
  const overlayArrowOpacityValue = document.getElementById("overlayArrowOpacityValue");
  const overlayOpenDelayRange = document.getElementById("overlayOpenDelayRange");
  const overlayOpenDelayValue = document.getElementById("overlayOpenDelayValue");
  const overlayAutoHideCheckbox = document.getElementById("overlayAutoHideCheckbox");
  const overlayPreventScrollCheckbox = document.getElementById("overlayPreventScrollCheckbox");
  const overlayRememberStateCheckbox = document.getElementById("overlayRememberStateCheckbox");
  const overlayCloseTimeoutRange = document.getElementById("overlayCloseTimeoutRange");
  const overlayCloseTimeoutValue = document.getElementById("overlayCloseTimeoutValue");
  const overlaySiteRulesDropdown = document.getElementById("overlaySiteRulesDropdown");
  const overlaySiteRulesModeSelect = document.getElementById("overlaySiteRulesModeSelect");
  const overlaySiteRulesListWrap = document.getElementById("overlaySiteRulesListWrap");
  const overlaySiteRulesInput = document.getElementById("overlaySiteRulesInput");
  const overlaySiteRulesSaveBtn = document.getElementById("overlaySiteRulesSaveBtn");

  // Backdrop & Accent controls
  const uploadBackdropBtn = document.getElementById("uploadBackdropBtn");
  const clearBackdropBtn = document.getElementById("clearBackdropBtn");
  const backdropFileInput = document.getElementById("backdropFileInput");
  const backdropBlurRange = document.getElementById("backdropBlurRange");
  const backdropOverlayRange = document.getElementById("backdropOverlayRange");
  const accentSwatches = document.getElementById("accentSwatches");
  const textColorSwatches = document.getElementById("textColorSwatches");
  const textColorPicker = document.getElementById("textColorPicker");

  // Behavior & Bookmark toggles
  const openInNewTabCheckbox = document.getElementById("openInNewTabCheckbox");
  const settingsShowFavorites = document.getElementById("settingsShowFavorites");
  const settingsShowRecent = document.getElementById("settingsShowRecent");
  const settingsShowReadingList = document.getElementById("settingsShowReadingList");
  const settingsShowReadingListRow = document.getElementById("settingsShowReadingListRow");
  const settingsShowHistory = document.getElementById("settingsShowHistory");
  const settingsShowFolderCount = document.getElementById("settingsShowFolderCount");
  const gridItemWidthRange = document.getElementById("gridItemWidthRange");
  const gridItemWidthValue = document.getElementById("gridItemWidthValue");
  const gridItemWidthResetBtn = document.getElementById("gridItemWidthResetBtn");
  const settingsShowMostVisited = document.getElementById("settingsShowMostVisited");
  const shortcutSidebarRow = document.getElementById("shortcutSidebarRow");
  const shortcutSidebarDisplay = document.getElementById("shortcutSidebarDisplay");
  const shortcutSidebarDesc = document.getElementById("shortcutSidebarDesc");
  const shortcutSidebarCustomizeBtn = document.getElementById("shortcutSidebarCustomizeBtn");
  const shortcutOverlayRow = document.getElementById("shortcutOverlayRow");
  const shortcutOverlayDesc = document.getElementById("shortcutOverlayDesc");
  const shortcutOverlayDisplay = document.getElementById("shortcutOverlayDisplay");
  const shortcutOverlayCustomizeBtn = document.getElementById("shortcutOverlayCustomizeBtn");
  const shortcutOpenInTabRow = document.getElementById("shortcutOpenInTabRow");
  const shortcutOpenInTabDisplay = document.getElementById("shortcutOpenInTabDisplay");
  const shortcutOpenInTabCustomizeBtn = document.getElementById("shortcutOpenInTabCustomizeBtn");
  const shortcutSearchBtn = document.getElementById("shortcutSearchBtn");
  const shortcutSettingsBtn = document.getElementById("shortcutSettingsBtn");
  const shortcutAnalyseBtn = document.getElementById("shortcutAnalyseBtn");
  let recordingShortcutBtn = null;

  // Backup & Reset
  const backupBtn = document.getElementById("backupBtn");
  const restoreBtn = document.getElementById("restoreBtn");
  const restoreFileInput = document.getElementById("restoreFileInput");
  const exportBookmarksBtn = document.getElementById("exportBookmarksBtn");
  const importBookmarksBtn = document.getElementById("importBookmarksBtn");
  const importBookmarksInput = document.getElementById("importBookmarksInput");
  const readingListImportExportGroup = document.getElementById("readingListImportExportGroup");
  const exportReadingListBtn = document.getElementById("exportReadingListBtn");
  const importReadingListBtn = document.getElementById("importReadingListBtn");
  const importReadingListInput = document.getElementById("importReadingListInput");
  const resetSettingsBtn = document.getElementById("resetSettingsBtn");

  let sidebarShortcutPollTimer = 0;

  const commandsAPI = extApi?.commands || window.frostMarkCommandsProxy || null;

  function startSidebarShortcutWatch() {
    clearInterval(sidebarShortcutPollTimer);
    if (!commandsAPI?.getAll) return;
    sidebarShortcutPollTimer = setInterval(() => {
      if (!settingsPanel.classList.contains("open")) {
        clearInterval(sidebarShortcutPollTimer);
        sidebarShortcutPollTimer = 0;
        return;
      }
      syncSidebarShortcut();
    }, 1000);
  }

  function stopSidebarShortcutWatch() {
    clearInterval(sidebarShortcutPollTimer);
    sidebarShortcutPollTimer = 0;
  }

  function openSettings({ focusBack = true } = {}) {
    window.frostMarkBookmarks?.closeBookmarkMenus?.();
    const sidebarEl = document.getElementById("bookmarkSidebar");
    if (sidebarEl) sidebarEl.inert = true;
    syncSettingsUI();
    settingsPanel.inert = false;
    settingsPanel.classList.add("open");
    settingsPanel.setAttribute("aria-hidden", "false");
    startSidebarShortcutWatch();
    if (focusBack) {
      closeSettingsBtn.focus({ preventScroll: true });
    }
  }

  function stopShortcutRecording() {
    if (!recordingShortcutBtn) return;
    delete recordingShortcutBtn.dataset.recording;
    recordingShortcutBtn = null;
    syncShortcutButtons();
  }

  async function syncSidebarShortcut() {
    if (!shortcutSidebarRow || !shortcutSidebarDisplay) return;
    if (!commandsAPI?.getAll) {
      shortcutSidebarRow.hidden = true;
      if (shortcutOverlayRow) shortcutOverlayRow.hidden = true;
      if (shortcutOpenInTabRow) shortcutOpenInTabRow.hidden = true;
      return;
    }
    try {
      const commands = isFirefox
        ? await commandsAPI.getAll()
        : await new Promise((resolve) => commandsAPI.getAll((res) => resolve(res || [])));
      if (isOpera) {
        shortcutSidebarRow.hidden = true;
      } else {
        const cmd =
          (commands || []).find(
            (c) =>
              c.name === "_execute_action" ||
              c.name === "_execute_sidebar_action" ||
              c.name === "_execute_browser_action"
          ) || commands?.[0];
        if (!cmd) {
          shortcutSidebarRow.hidden = true;
        } else {
          shortcutSidebarRow.hidden = false;
          shortcutSidebarDisplay.textContent = cmd.shortcut ? formatShortcutLabel(cmd.shortcut) : t("shortcutNotSet");
        }
      }
      if (shortcutOverlayRow && shortcutOverlayDisplay) {
        const overlayCmd = (commands || []).find((c) => c.name === "toggle-overlay");
        if (overlayCmd) {
          shortcutOverlayRow.hidden = false;
          shortcutOverlayDisplay.textContent = overlayCmd.shortcut
            ? formatShortcutLabel(overlayCmd.shortcut)
            : t("shortcutNotSet");
        } else {
          shortcutOverlayRow.hidden = true;
        }
      }
      if (shortcutOpenInTabRow && shortcutOpenInTabDisplay) {
        const openTabCmd = (commands || []).find((c) => c.name === "open-in-tab");
        if (openTabCmd) {
          shortcutOpenInTabRow.hidden = false;
          shortcutOpenInTabDisplay.textContent = openTabCmd.shortcut
            ? formatShortcutLabel(openTabCmd.shortcut)
            : t("shortcutNotSet");
        } else {
          shortcutOpenInTabRow.hidden = true;
        }
      }
    } catch {
      shortcutSidebarRow.hidden = true;
      if (shortcutOverlayRow) shortcutOverlayRow.hidden = true;
      if (shortcutOpenInTabRow) shortcutOpenInTabRow.hidden = true;
    }
  }

  function setShortcutStateValue(keyName, value) {
    if (!window.frostMarkShortcuts) return;
    if (keyName === SHORTCUT_SEARCH_KEY) window.frostMarkShortcuts.search = value;
    else if (keyName === SHORTCUT_SETTINGS_KEY) window.frostMarkShortcuts.settings = value;
    else if (keyName === SHORTCUT_ANALYSE_KEY) window.frostMarkShortcuts.analyse = value;
  }

  async function saveShortcutIfUnique(keyName, nextCombo) {
    const shortcutsByKey = {
      [SHORTCUT_SEARCH_KEY]: window.frostMarkShortcuts?.search || DEFAULT_SHORTCUTS[SHORTCUT_SEARCH_KEY],
      [SHORTCUT_SETTINGS_KEY]: window.frostMarkShortcuts?.settings || DEFAULT_SHORTCUTS[SHORTCUT_SETTINGS_KEY],
      [SHORTCUT_ANALYSE_KEY]: window.frostMarkShortcuts?.analyse || DEFAULT_SHORTCUTS[SHORTCUT_ANALYSE_KEY],
    };
    const conflictKey = Object.keys(shortcutsByKey).find(
      (k) => k !== keyName && shortcutsByKey[k] === nextCombo
    );
    if (conflictKey) {
      const labelMap = {
        [SHORTCUT_SEARCH_KEY]: t("shortcutSearchTitle") || "Focus search",
        [SHORTCUT_SETTINGS_KEY]: t("shortcutSettingsTitle") || "Open settings",
        [SHORTCUT_ANALYSE_KEY]: t("shortcutAnalyseTitle") || "Analyser shortcut",
      };
      stopShortcutRecording();
      await alertPrompt(
        t("shortcutConflictMessage", [formatShortcutLabel(nextCombo), labelMap[conflictKey]])
      );
      return false;
    }
    setShortcutStateValue(keyName, nextCombo);
    stopShortcutRecording();
    syncShortcutButtons();
    await storageSet({ [keyName]: nextCombo });
    return true;
  }

  function syncShortcutButtons() {
    syncSidebarShortcut();
    const searchVal = window.frostMarkShortcuts?.search || DEFAULT_SHORTCUTS[SHORTCUT_SEARCH_KEY];
    const settingsVal = window.frostMarkShortcuts?.settings || DEFAULT_SHORTCUTS[SHORTCUT_SETTINGS_KEY];
    const analyseVal = window.frostMarkShortcuts?.analyse || DEFAULT_SHORTCUTS[SHORTCUT_ANALYSE_KEY];
    if (shortcutSearchBtn && shortcutSearchBtn !== recordingShortcutBtn) {
      shortcutSearchBtn.textContent = formatShortcutLabel(searchVal);
    }
    if (shortcutSettingsBtn && shortcutSettingsBtn !== recordingShortcutBtn) {
      shortcutSettingsBtn.textContent = formatShortcutLabel(settingsVal);
    }
    if (shortcutAnalyseBtn && shortcutAnalyseBtn !== recordingShortcutBtn) {
      shortcutAnalyseBtn.textContent = formatShortcutLabel(analyseVal);
    }
    const valuesByKey = {
      [SHORTCUT_SEARCH_KEY]: searchVal,
      [SHORTCUT_SETTINGS_KEY]: settingsVal,
      [SHORTCUT_ANALYSE_KEY]: analyseVal,
    };
    settingsPanel.querySelectorAll("[data-reset-shortcut]").forEach((btn) => {
      const keyName = btn.dataset.resetShortcut;
      const cur = valuesByKey[keyName];
      btn.disabled = cur === DEFAULT_SHORTCUTS[keyName];
    });
  }

  function closeSettings() {
    stopShortcutRecording();
    stopSidebarShortcutWatch();
    pendingSiteRulesMode = null;
    settingsPanel.classList.remove("open");
    settingsPanel.setAttribute("aria-hidden", "true");
    settingsPanel.inert = true;
    const sidebarEl = document.getElementById("bookmarkSidebar");
    if (sidebarEl) sidebarEl.inert = false;
    openSettingsBtn.focus({ preventScroll: true });
  }

  function syncSettingsUI() {
    const bm = window.frostMarkBookmarks;
    if (bm) {
      openInNewTabCheckbox.checked = bm.state.openInNewTab;
      settingsShowFavorites.checked = bm.state.showFavorites;
      settingsShowRecent.checked = bm.state.showRecent;
      settingsShowReadingList.checked = bm.state.showReadingList;
      if (settingsShowHistory) settingsShowHistory.checked = bm.state.showHistory;
      settingsShowFolderCount.checked = bm.state.showFolderCount;
      if (settingsShowMostVisited) settingsShowMostVisited.checked = bm.state.showMostVisited;
    }

    syncShortcutButtons();
    syncOverlaySettingsUI();
    syncIconSettingsUI();

    if (!isChromiumBased || isOpera) {
      if (settingsShowReadingListRow) settingsShowReadingListRow.style.display = "none";
      if (readingListImportExportGroup) readingListImportExportGroup.style.display = "none";
    }
  }

  shortcutSidebarCustomizeBtn?.addEventListener("click", async (event) => {
    event.stopPropagation();
    if (isFirefox) {
      if (typeof commandsAPI?.openShortcutSettings === "function") {
        try {
          await commandsAPI.openShortcutSettings();
          return;
        } catch { }
      }
      await alertPrompt(t("shortcutFirefoxHint"));
      return;
    }
    if (extApi?.tabs?.create) {
      extApi.tabs.create({ url: "chrome://extensions/shortcuts" });
    }
  });

  shortcutOverlayCustomizeBtn?.addEventListener("click", () => {
    shortcutSidebarCustomizeBtn?.click();
  });
  shortcutOpenInTabCustomizeBtn?.addEventListener("click", () => {
    shortcutSidebarCustomizeBtn?.click();
  });

  const refreshSidebarShortcutIfOpen = () => {
    if (settingsPanel.classList.contains("open")) {
      syncSidebarShortcut();
    }
  };

  window.addEventListener("focus", refreshSidebarShortcutIfOpen);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) refreshSidebarShortcutIfOpen();
  });
  extApi?.tabs?.onActivated?.addListener(refreshSidebarShortcutIfOpen);
  extApi?.commands?.onChanged?.addListener(refreshSidebarShortcutIfOpen);

  [shortcutSearchBtn, shortcutSettingsBtn, shortcutAnalyseBtn].forEach((btn) => {
    btn?.addEventListener("click", (event) => {
      event.stopPropagation();
      if (recordingShortcutBtn === btn) {
        stopShortcutRecording();
        return;
      }
      stopShortcutRecording();
      recordingShortcutBtn = btn;
      btn.dataset.recording = "true";
      btn.textContent = t("shortcutPressKeys");
    });
  });

  settingsPanel.querySelectorAll("[data-reset-shortcut]").forEach((btn) => {
    btn.addEventListener("click", async (event) => {
      event.stopPropagation();
      const keyName = btn.dataset.resetShortcut;
      const def = DEFAULT_SHORTCUTS[keyName];
      if (!def) return;
      await saveShortcutIfUnique(keyName, def);
    });
  });

  document.addEventListener("click", (event) => {
    if (recordingShortcutBtn && !recordingShortcutBtn.contains(event.target)) {
      stopShortcutRecording();
    }
  });

  if (window.isFrostMarkOverlay) {
    window.addEventListener("message", (event) => {
      if (event.source !== window.parent) return;
      if (event.data?.type === "frostmark:overlay:reset-view") {
        stopShortcutRecording();
        closeAllOverlayDropdowns();
        if (importBookmarksModalBackdrop?.classList.contains("open")) {
          closeImportBookmarksModal(null);
        }
        if (settingsPanel.classList.contains("open")) {
          closeSettings();
        }
      }
    });
  }

  openSettingsBtn.addEventListener("click", openSettings);
  closeSettingsBtn.addEventListener("click", closeSettings);
  if (window.isFrostMarkSettingsMode) {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", () => openSettings({ focusBack: false }), { once: true });
    } else {
      openSettings({ focusBack: false });
    }
  }
  overlayCloseBtn?.addEventListener("click", () => window.frostMarkOverlay?.close?.());
  if (overlayOpenSidePanelBtn) {
    if (isFirefox && isOverlayMode && !extApi?.sidebarAction?.open) {
      overlayOpenSidePanelBtn.hidden = true;
    } else {
      overlayOpenSidePanelBtn.addEventListener("click", () => window.frostMarkOverlay?.openInSidePanel?.());
    }
  }

  const systemDarkMedia = !isOverlayMode ? window.matchMedia?.("(prefers-color-scheme: dark)") : null;
  function syncIconAutoDarkFlag() {
    if (!systemDarkMedia) return;
    storageSet({ [ICON_AUTO_DARK_KEY]: Boolean(systemDarkMedia.matches) }).catch(() => { });
  }
  systemDarkMedia?.addEventListener?.("change", syncIconAutoDarkFlag);
  syncIconAutoDarkFlag();

  function setSmoothCollapse(el, isOpen) {
    if (!el) return;
    el.classList.toggle("is-open", Boolean(isOpen));
    el.inert = !isOpen;
  }

  function setSegmentedPillIndex(groupEl, buttons, activeIndex) {
    if (!groupEl) return;
    const count = Math.max(1, buttons.length);
    const idx = Math.max(0, Math.min(count - 1, activeIndex));
    groupEl.style.setProperty("--pill-count", String(count));
    groupEl.style.setProperty("--pill-index", String(idx));
  }

  async function syncIconSettingsUI() {
    if (!iconStyleGroup) return;
    const data = await storageGet([ICON_STYLE_KEY, ICON_COLOR_KEY]);
    const style = data[ICON_STYLE_KEY] === "solid" || data[ICON_STYLE_KEY] === "outline"
      ? data[ICON_STYLE_KEY]
      : "default";
    const color = typeof data[ICON_COLOR_KEY] === "string" ? data[ICON_COLOR_KEY] : "auto";

    const styleBtns = Array.from(iconStyleGroup.querySelectorAll(".segmented-pill-btn"));
    let styleIdx = 0;
    styleBtns.forEach((btn, i) => {
      const isActive = btn.dataset.iconStyle === style;
      if (isActive) styleIdx = i;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-checked", String(isActive));
    });
    setSegmentedPillIndex(iconStyleGroup, styleBtns, styleIdx);
    setSmoothCollapse(iconColorRow, style !== "default");

    const isHex = /^#[0-9a-f]{6}$/i.test(color);
    const mode = color === "accent" ? "accent" : isHex ? "custom" : "auto";
    iconColorSwatches?.querySelectorAll("[data-icon-color]").forEach((el) => {
      const val = el.dataset.iconColor;
      if (val === "custom") return;
      const isActive = val === mode;
      el.classList.toggle("active", isActive);
      el.setAttribute("aria-checked", String(isActive));
    });

    if (customIconColorSwatch) {
      const useCustom = mode === "custom";
      customIconColorSwatch.classList.toggle("active", useCustom);
      customIconColorSwatch.classList.toggle("has-custom", useCustom);
      customIconColorSwatch.setAttribute("aria-checked", String(useCustom));
      if (isHex) {
        customIconColorSwatch.style.setProperty("--swatch-color", color);
        if (iconColorPicker) iconColorPicker.value = color;
      } else if (iconColorPicker) {
        if (mode === "accent") {
          const accentHex = getComputedStyle(document.body).getPropertyValue("--c-action").trim();
          if (/^#[0-9a-f]{6}$/i.test(accentHex)) iconColorPicker.value = accentHex;
        } else {
          const isDark = window.matchMedia?.("(prefers-color-scheme: dark)")?.matches;
          iconColorPicker.value = isDark ? "#f1f5f9" : "#1f2937";
        }
      }
    }
  }

  iconStyleGroup?.addEventListener("click", async (event) => {
    const btn = event.target.closest("[data-icon-style]");
    if (!btn) return;
    const style = btn.dataset.iconStyle;
    const styleBtns = Array.from(iconStyleGroup.querySelectorAll(".segmented-pill-btn"));
    let styleIdx = 0;
    styleBtns.forEach((b, i) => {
      const isActive = b.dataset.iconStyle === style;
      if (isActive) styleIdx = i;
      b.classList.toggle("active", isActive);
      b.setAttribute("aria-checked", String(isActive));
    });
    setSegmentedPillIndex(iconStyleGroup, styleBtns, styleIdx);
    setSmoothCollapse(iconColorRow, style !== "default");
    await storageSet({ [ICON_STYLE_KEY]: style });
    await syncIconSettingsUI();
  });

  iconColorSwatches?.addEventListener("click", async (event) => {
    const btn = event.target.closest("[data-icon-color]");
    if (!btn || btn.dataset.iconColor === "custom") return;
    await storageSet({ [ICON_COLOR_KEY]: btn.dataset.iconColor });
    await syncIconSettingsUI();
  });

  iconColorPicker?.addEventListener("input", (event) => {
    const color = event.target.value;
    if (customIconColorSwatch) {
      customIconColorSwatch.style.setProperty("--swatch-color", color);
      customIconColorSwatch.classList.add("has-custom", "active");
    }
  });

  iconColorPicker?.addEventListener("change", async (event) => {
    await storageSet({ [ICON_COLOR_KEY]: event.target.value });
    await syncIconSettingsUI();
  });

  function getOverlayPermPayload() {
    return { permissions: ["scripting"], origins: ["<all_urls>"] };
  }

  async function hasOverlayPerm() {
    const permApi = extApi?.permissions || window.frostMarkPermissionsProxy || null;
    if (!permApi?.contains) return false;
    const payload = getOverlayPermPayload();
    if (isFirefox) {
      try {
        return Boolean(await permApi.contains(payload));
      } catch {
        return false;
      }
    }
    return new Promise((resolve) => {
      try {
        const maybePromise = permApi.contains(payload, (granted) => {
          void extApi.runtime?.lastError;
          resolve(Boolean(granted));
        });
        if (maybePromise && typeof maybePromise.then === "function") {
          maybePromise.then((granted) => resolve(Boolean(granted))).catch(() => resolve(false));
        }
      } catch {
        resolve(false);
      }
    });
  }

  function notifyBackgroundSyncMode() {
    try {
      extApi?.runtime?.sendMessage?.({ type: "frostmark:overlay:sync-mode" }, () => {
        void extApi.runtime?.lastError;
      });
    } catch { }
  }

  const overlayDropdownControllers = [];

  function closeAllOverlayDropdowns(except = null) {
    overlayDropdownControllers.forEach((ctrl) => {
      if (ctrl !== except) ctrl.close();
    });
  }

  function initOverlayDropdown(container, selectEl) {
    if (!container || !selectEl) return null;
    const btn = container.querySelector(".folder-dropdown-btn");
    const textEl = container.querySelector(".folder-dropdown-text");
    const menu = container.querySelector(".folder-dropdown-menu");
    const card = container.closest(".section-card");
    if (!btn || !textEl || !menu) return null;

    function sync() {
      const options = Array.from(selectEl.options);
      const selected = options.find((opt) => opt.value === selectEl.value) || options[0];
      if (selected) textEl.textContent = selected.textContent;
      menu.innerHTML = "";
      options.forEach((opt) => {
        const item = document.createElement("button");
        item.type = "button";
        item.setAttribute("role", "option");
        const isSelected = selected && opt.value === selected.value;
        item.className = "folder-dropdown-option" + (isSelected ? " selected" : "");
        item.setAttribute("aria-selected", String(Boolean(isSelected)));
        item.innerHTML =
          `<span class="folder-dropdown-option-name"></span>` +
          `<svg class="bm-icon folder-dropdown-check" viewBox="0 0 52 52" aria-hidden="true"><use href="#bmi-check"></use></svg>`;
        item.querySelector(".folder-dropdown-option-name").textContent = opt.textContent;
        item.addEventListener("click", () => {
          const changed = selectEl.value !== opt.value;
          selectEl.value = opt.value;
          sync();
          close();
          if (changed) {
            selectEl.dispatchEvent(new Event("change", { bubbles: true }));
          }
        });
        menu.appendChild(item);
      });
    }

    function open() {
      closeAllOverlayDropdowns(ctrl);
      sync();
      container.classList.add("open");
      card?.classList.add("has-open-dropdown");
      btn.setAttribute("aria-expanded", "true");
    }

    function close() {
      container.classList.remove("open");
      btn.setAttribute("aria-expanded", "false");
      if (card && !card.querySelector(".overlay-dropdown.open")) {
        card.classList.remove("has-open-dropdown");
      }
    }

    btn.addEventListener("click", (event) => {
      event.stopPropagation();
      if (container.classList.contains("open")) close();
      else open();
    });

    const ctrl = { container, sync, open, close };
    overlayDropdownControllers.push(ctrl);
    sync();
    return ctrl;
  }

  const triggerDropdownCtrl = initOverlayDropdown(overlayTriggerDropdown, overlayTriggerSelect);
  const siteRulesDropdownCtrl = initOverlayDropdown(overlaySiteRulesDropdown, overlaySiteRulesModeSelect);

  document.addEventListener("click", (event) => {
    overlayDropdownControllers.forEach((ctrl) => {
      if (ctrl.container.classList.contains("open") && !ctrl.container.contains(event.target)) {
        ctrl.close();
      }
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeAllOverlayDropdowns();
  });

  let hasCustomGridItemWidth = false;

  function getAutoGridItemWidth() {
    return Math.round(Math.min(96, Math.max(68, (window.innerWidth || 380) * 0.2)));
  }

  function applyGridItemWidth(px) {
    if (px == null || !Number.isFinite(Number(px))) {
      hasCustomGridItemWidth = false;
      document.body.style.removeProperty("--grid-item-min");
      const autoPx = getAutoGridItemWidth();
      if (gridItemWidthRange) gridItemWidthRange.value = String(autoPx);
      if (gridItemWidthValue) gridItemWidthValue.textContent = `${autoPx}px`;
      if (gridItemWidthResetBtn) gridItemWidthResetBtn.disabled = true;
      return;
    }
    hasCustomGridItemWidth = true;
    const clamped = Math.min(120, Math.max(56, Number(px) || getAutoGridItemWidth()));
    document.body.style.setProperty("--grid-item-min", `${clamped}px`);
    if (gridItemWidthRange) gridItemWidthRange.value = String(clamped);
    if (gridItemWidthValue) gridItemWidthValue.textContent = `${clamped}px`;
    if (gridItemWidthResetBtn) gridItemWidthResetBtn.disabled = false;
  }

  gridItemWidthResetBtn?.addEventListener("click", async () => {
    applyGridItemWidth(null);
    await storageRemove([GRID_ITEM_WIDTH_KEY]);
  });

  window.addEventListener("resize", () => {
    if (!hasCustomGridItemWidth) {
      applyGridItemWidth(null);
    }
  });

  storageGet([GRID_ITEM_WIDTH_KEY]).then((data) => {
    applyGridItemWidth(data[GRID_ITEM_WIDTH_KEY] ?? null);
  });

  gridItemWidthRange?.addEventListener("input", () => {
    applyGridItemWidth(gridItemWidthRange.value);
  });

  gridItemWidthRange?.addEventListener("change", async () => {
    const val = Math.min(120, Math.max(56, Number(gridItemWidthRange.value) || getAutoGridItemWidth()));
    applyGridItemWidth(val);
    await storageSet({ [GRID_ITEM_WIDTH_KEY]: val });
  });

  function applyOverlayBgOpacity(opacityPct) {
    const clamped = Math.min(100, Math.max(20, Number(opacityPct) || 100));
    document.body.style.setProperty("--overlay-bg-opacity", String(clamped / 100));
    document.body.classList.toggle("is-overlay-translucent", clamped < 100);
    setSmoothCollapse(overlayBlurRow, clamped < 100);
    window.frostMarkOverlay?.previewOpacity?.(clamped);
  }

  storageGet([OVERLAY_KEYS.OPACITY]).then((data) => {
    applyOverlayBgOpacity(data[OVERLAY_KEYS.OPACITY] ?? 100);
  });

  extApi?.storage?.onChanged?.addListener((changes, area) => {
    const expectedArea = extApi.storage?.sync ? "sync" : "local";
    if (area !== expectedArea) return;
    if (OVERLAY_KEYS.OPACITY in changes) {
      applyOverlayBgOpacity(changes[OVERLAY_KEYS.OPACITY].newValue ?? 100);
    }
    if (GRID_ITEM_WIDTH_KEY in changes) {
      applyGridItemWidth(changes[GRID_ITEM_WIDTH_KEY].newValue ?? null);
    }
    if (settingsPanel.classList.contains("open")) {
      if (OVERLAY_KEYS.SITE_RULES_MODE in changes) {
        pendingSiteRulesMode = null;
      }
      const overlayChanged = Object.values(OVERLAY_KEYS).some((k) => k in changes);
      if (overlayChanged) syncOverlaySettingsUI();
      if (ICON_STYLE_KEY in changes || ICON_COLOR_KEY in changes) syncIconSettingsUI();
    }
  });

  let syncOverlaySettingsSeq = 0;

  async function syncOverlaySettingsUI() {
    if (!displayModeGroup) return;
    const seq = ++syncOverlaySettingsSeq;
    const data = await storageGet(Object.values(OVERLAY_KEYS));
    const cfg = { ...OVERLAY_DEFAULTS, ...data };
    const granted = await hasOverlayPerm();
    if (seq !== syncOverlaySettingsSeq) return;
    const rawMode = cfg[OVERLAY_KEYS.DISPLAY_MODE];
    const wantsOverlay = rawMode === "overlay" || rawMode === "hybrid";
    if (wantsOverlay) cachedOverlayTargetMode = rawMode;
    const activeMode = wantsOverlay && granted ? rawMode : "sidepanel";
    if (shortcutOverlayDesc) shortcutOverlayDesc.hidden = activeMode !== "sidepanel";

    displayModeGroup.querySelectorAll(".mode-card").forEach((card) => {
      const isActive = card.dataset.displayMode === activeMode;
      card.classList.toggle("active", isActive);
      card.setAttribute("aria-checked", String(isActive));
    });

    setSmoothCollapse(hybridIconActionRow, activeMode === "hybrid");
    const iconAction = cfg[OVERLAY_KEYS.HYBRID_ICON_ACTION] === "overlay" ? "overlay" : "sidepanel";
    if (shortcutSidebarDesc) {
      const iconOpensOverlay = activeMode === "overlay" || (activeMode === "hybrid" && iconAction === "overlay");
      shortcutSidebarDesc.hidden = !iconOpensOverlay;
    }
    const actionBtns = hybridIconActionGroup
      ? Array.from(hybridIconActionGroup.querySelectorAll(".segmented-pill-btn"))
      : [];
    let actionIdx = 0;
    actionBtns.forEach((btn, i) => {
      const isActive = btn.dataset.iconAction === iconAction;
      if (isActive) actionIdx = i;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-checked", String(isActive));
    });
    setSegmentedPillIndex(hybridIconActionGroup, actionBtns, actionIdx);

    const deniedLocally = (() => {
      try {
        return localStorage.getItem("fm_overlay_perm_denied") === "1";
      } catch {
        return false;
      }
    })();
    if (granted && deniedLocally) {
      try {
        localStorage.removeItem("fm_overlay_perm_denied");
      } catch { }
    }
    setSmoothCollapse(overlayPermissionRow, wantsOverlay && !granted);
    if (overlayTabPermissionDot) {
      overlayTabPermissionDot.hidden = !(wantsOverlay && !granted && !deniedLocally);
    }
    setSmoothCollapse(overlayOptionsCard, activeMode !== "sidepanel");

    const pos = cfg[OVERLAY_KEYS.POSITION] === "left" ? "left" : "right";
    const posBtns = overlayPositionGroup
      ? Array.from(overlayPositionGroup.querySelectorAll(".segmented-pill-btn"))
      : [];
    let posIdx = 0;
    posBtns.forEach((btn, i) => {
      const isActive = btn.dataset.position === pos;
      if (isActive) posIdx = i;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-checked", String(isActive));
    });
    setSegmentedPillIndex(overlayPositionGroup, posBtns, posIdx);

    const width = Number(cfg[OVERLAY_KEYS.WIDTH]) || 380;
    if (overlayWidthRange) overlayWidthRange.value = String(width);
    if (overlayWidthValue) overlayWidthValue.textContent = `${width}px`;

    const opacityPct = Math.min(100, Math.max(20, Number(cfg[OVERLAY_KEYS.OPACITY]) || 100));
    if (overlayOpacityRange) overlayOpacityRange.value = String(opacityPct);
    if (overlayOpacityValue) overlayOpacityValue.textContent = `${opacityPct}%`;
    applyOverlayBgOpacity(opacityPct);

    const blurPx = Math.min(32, Math.max(0, Number(cfg[OVERLAY_KEYS.BLUR] ?? 16)));
    if (overlayBlurRange) overlayBlurRange.value = String(blurPx);
    if (overlayBlurValue) overlayBlurValue.textContent = `${blurPx}px`;
    window.frostMarkOverlay?.previewBlur?.(blurPx);

    const trigger = cfg[OVERLAY_KEYS.TRIGGER] || "icon";
    if (overlayTriggerSelect) overlayTriggerSelect.value = trigger;
    triggerDropdownCtrl?.sync();
    setSmoothCollapse(overlayEdgeSettings, trigger !== "icon" && trigger !== "arrow");

    const triggerWidth = Number(cfg[OVERLAY_KEYS.TRIGGER_WIDTH]) || 4;
    if (overlayTriggerWidthRange) overlayTriggerWidthRange.value = String(triggerWidth);
    if (overlayTriggerWidthValue) overlayTriggerWidthValue.textContent = `${triggerWidth}px`;

    const triggerHeight = Number(cfg[OVERLAY_KEYS.TRIGGER_HEIGHT]) || 100;
    if (overlayTriggerHeightRange) overlayTriggerHeightRange.value = String(triggerHeight);
    if (overlayTriggerHeightValue) overlayTriggerHeightValue.textContent = `${triggerHeight}%`;

    const openDelay = Math.min(1500, Math.max(0, Number(cfg[OVERLAY_KEYS.OPEN_DELAY]) || 0));
    if (overlayOpenDelayRange) overlayOpenDelayRange.value = String(openDelay);
    if (overlayOpenDelayValue) overlayOpenDelayValue.textContent = `${openDelay}ms`;
    const indicatorStyle = ["none", "bar", "arrow"].includes(cfg[OVERLAY_KEYS.INDICATOR_STYLE])
      ? cfg[OVERLAY_KEYS.INDICATOR_STYLE]
      : "bar";
    setIndicatorStylePill(indicatorStyle);
    setSmoothCollapse(overlayIndicatorStyleRow, trigger !== "arrow");
    const rawArrowOpacity = cfg[OVERLAY_KEYS.ARROW_OPACITY];
    const parsedArrowOpacity =
      rawArrowOpacity != null && rawArrowOpacity !== "" ? Number(rawArrowOpacity) : NaN;
    const arrowOpacity = Math.min(
      100,
      Math.max(10, Number.isFinite(parsedArrowOpacity) ? parsedArrowOpacity : 60)
    );
    if (overlayArrowOpacityRange) overlayArrowOpacityRange.value = String(arrowOpacity);
    if (overlayArrowOpacityValue) overlayArrowOpacityValue.textContent = `${arrowOpacity}%`;
    setSmoothCollapse(overlayArrowOpacityRow, trigger === "arrow" || indicatorStyle === "arrow");
    syncTriggerDesc(trigger);
    syncIndicatorBarAvailability();
    if (overlayAutoHideCheckbox) {
      overlayAutoHideCheckbox.checked = Boolean(cfg[OVERLAY_KEYS.AUTO_HIDE]);
    }
    if (overlayPreventScrollCheckbox) {
      overlayPreventScrollCheckbox.checked = Boolean(cfg[OVERLAY_KEYS.PREVENT_SCROLL]);
    }
    if (overlayRememberStateCheckbox) {
      overlayRememberStateCheckbox.checked = Boolean(cfg[OVERLAY_KEYS.REMEMBER_STATE]);
    }

    const closeTimeout = Number(cfg[OVERLAY_KEYS.CLOSE_TIMEOUT]) || 0;
    if (overlayCloseTimeoutRange) overlayCloseTimeoutRange.value = String(closeTimeout);
    if (overlayCloseTimeoutValue) {
      overlayCloseTimeoutValue.textContent = closeTimeout <= 0 ? "Off" : `${closeTimeout}s`;
    }

    let rulesMode = pendingSiteRulesMode || cfg[OVERLAY_KEYS.SITE_RULES_MODE] || "all";
    const activeRulesKey = getSiteRulesKey(rulesMode);
    const storedRulesVal = activeRulesKey
      ? typeof data[activeRulesKey] === "string"
        ? data[activeRulesKey]
        : data[OVERLAY_KEYS.SITE_RULES_MODE] === rulesMode
          ? String(cfg[OVERLAY_KEYS.SITE_RULES] || "")
          : ""
      : "";
    if (!pendingSiteRulesMode && activeRulesKey && !storedRulesVal.trim()) {
      rulesMode = "all";
    }
    if (overlaySiteRulesModeSelect) overlaySiteRulesModeSelect.value = rulesMode;
    siteRulesDropdownCtrl?.sync();
    setSmoothCollapse(overlaySiteRulesListWrap, rulesMode !== "all");
    if (activeRulesKey && rulesMode !== "all" && overlaySiteRulesInput) {
      siteRulesSavedValues[rulesMode] = storedRulesVal;
      if (siteRulesDrafts[rulesMode] !== null) {
        if (overlaySiteRulesInput.value !== siteRulesDrafts[rulesMode]) {
          overlaySiteRulesInput.value = siteRulesDrafts[rulesMode];
        }
      } else if (overlaySiteRulesInput.value !== storedRulesVal) {
        overlaySiteRulesInput.value = storedRulesVal;
      }
    }
    lastSiteRulesMode = rulesMode;
    syncSiteRulesSaveBtn();
  }

  async function enableOverlayMode(targetMode = "overlay") {
    const alreadyGranted = !extApi?.permissions?.request ? await hasOverlayPerm() : false;
    const granted = alreadyGranted
      ? true
      : await requestOptionalPermission(getOverlayPermPayload(), "overlayPermissionDenied");
    if (!granted) {
      try {
        localStorage.setItem("fm_overlay_perm_denied", "1");
      } catch { }
      await storageSet({ [OVERLAY_KEYS.DISPLAY_MODE]: targetMode });
      notifyBackgroundSyncMode();
      await syncOverlaySettingsUI();
      return;
    }
    try {
      localStorage.removeItem("fm_overlay_perm_denied");
    } catch { }
    await storageSet({ [OVERLAY_KEYS.DISPLAY_MODE]: targetMode });
    notifyBackgroundSyncMode();
    await syncOverlaySettingsUI();
  }

  displayModeGroup?.addEventListener("click", async (event) => {
    const card = event.target.closest(".mode-card");
    if (!card) return;
    const mode = card.dataset.displayMode;
    if (mode === "overlay" || mode === "hybrid") {
      await enableOverlayMode(mode);
    } else {
      try {
        localStorage.removeItem("fm_overlay_perm_denied");
      } catch { }
      await storageSet({ [OVERLAY_KEYS.DISPLAY_MODE]: "sidepanel" });
      notifyBackgroundSyncMode();
      await syncOverlaySettingsUI();
    }
  });

  let cachedOverlayTargetMode = "overlay";

  overlayGrantPermissionBtn?.addEventListener("click", () => {
    enableOverlayMode(cachedOverlayTargetMode === "hybrid" ? "hybrid" : "overlay");
  });

  hybridIconActionGroup?.addEventListener("click", async (event) => {
    const btn = event.target.closest(".segmented-pill-btn");
    if (!btn) return;
    const action = btn.dataset.iconAction === "overlay" ? "overlay" : "sidepanel";
    const actionBtns = Array.from(hybridIconActionGroup.querySelectorAll(".segmented-pill-btn"));
    let actionIdx = 0;
    actionBtns.forEach((b, i) => {
      const isActive = b.dataset.iconAction === action;
      if (isActive) actionIdx = i;
      b.classList.toggle("active", isActive);
      b.setAttribute("aria-checked", String(isActive));
    });
    setSegmentedPillIndex(hybridIconActionGroup, actionBtns, actionIdx);
    await storageSet({ [OVERLAY_KEYS.HYBRID_ICON_ACTION]: action });
    notifyBackgroundSyncMode();
  });

  overlayPositionGroup?.addEventListener("click", async (event) => {
    const btn = event.target.closest(".segmented-pill-btn");
    if (!btn) return;
    const pos = btn.dataset.position === "left" ? "left" : "right";
    const posBtns = Array.from(overlayPositionGroup.querySelectorAll(".segmented-pill-btn"));
    let posIdx = 0;
    posBtns.forEach((b, i) => {
      const isActive = b.dataset.position === pos;
      if (isActive) posIdx = i;
      b.classList.toggle("active", isActive);
      b.setAttribute("aria-checked", String(isActive));
    });
    setSegmentedPillIndex(overlayPositionGroup, posBtns, posIdx);
    await storageSet({ [OVERLAY_KEYS.POSITION]: pos });
  });

  overlayWidthRange?.addEventListener("input", () => {
    if (overlayWidthValue) overlayWidthValue.textContent = `${overlayWidthRange.value}px`;
  });
  overlayWidthRange?.addEventListener("change", async () => {
    await storageSet({ [OVERLAY_KEYS.WIDTH]: Number(overlayWidthRange.value) || 380 });
  });

  overlayOpacityRange?.addEventListener("input", () => {
    const val = Number(overlayOpacityRange.value) || 100;
    if (overlayOpacityValue) overlayOpacityValue.textContent = `${val}%`;
    applyOverlayBgOpacity(val);
  });
  overlayOpacityRange?.addEventListener("change", async () => {
    const val = Number(overlayOpacityRange.value) || 100;
    applyOverlayBgOpacity(val);
    await storageSet({ [OVERLAY_KEYS.OPACITY]: val });
  });

  overlayBlurRange?.addEventListener("input", () => {
    const val = Number(overlayBlurRange.value) || 0;
    if (overlayBlurValue) overlayBlurValue.textContent = `${val}px`;
    window.frostMarkOverlay?.previewBlur?.(val);
  });
  overlayBlurRange?.addEventListener("change", async () => {
    const val = Number(overlayBlurRange.value) || 0;
    window.frostMarkOverlay?.previewBlur?.(val);
    await storageSet({ [OVERLAY_KEYS.BLUR]: val });
  });

  function syncIndicatorBarAvailability() {
    const barBtn = overlayIndicatorStyleGroup?.querySelector('[data-indicator-style="bar"]');
    if (!barBtn) return;
    const trig = overlayTriggerSelect?.value || "icon";
    const delayVal = Number(overlayOpenDelayRange?.value) || 0;
    const disableBar = trig === "icon" || (trig === "hover" && delayVal === 0);
    barBtn.disabled = disableBar;
    barBtn.setAttribute("aria-disabled", String(disableBar));
  }

  function syncArrowOpacityVisibility(triggerVal, indicatorStyleVal) {
    const trig = triggerVal ?? (overlayTriggerSelect?.value || "icon");
    const activeIndBtn = overlayIndicatorStyleGroup?.querySelector(".segmented-pill-btn.active");
    const ind = indicatorStyleVal ?? (activeIndBtn?.dataset.indicatorStyle || "bar");
    setSmoothCollapse(overlayArrowOpacityRow, trig === "arrow" || ind === "arrow");
  }

  const TRIGGER_DESC_KEYS = {
    icon: "triggerIconDesc",
    hover: "triggerHoverDesc",
    leftClick: "triggerLeftClickDesc",
    rightClick: "triggerRightClickDesc",
    arrow: "triggerArrowDesc",
  };

  function syncTriggerDesc(triggerVal) {
    if (!overlayTriggerDesc) return;
    const key = TRIGGER_DESC_KEYS[triggerVal] || "triggerIconDesc";
    overlayTriggerDesc.textContent = t(key);
  }

  overlayTriggerSelect?.addEventListener("change", async () => {
    const val = overlayTriggerSelect.value;
    setSmoothCollapse(overlayEdgeSettings, val !== "icon" && val !== "arrow");
    setSmoothCollapse(overlayIndicatorStyleRow, val !== "arrow");
    syncTriggerDesc(val);
    syncArrowOpacityVisibility(val);
    syncIndicatorBarAvailability();
    await storageSet({ [OVERLAY_KEYS.TRIGGER]: val });
  });

  overlayTriggerWidthRange?.addEventListener("input", () => {
    if (overlayTriggerWidthValue) overlayTriggerWidthValue.textContent = `${overlayTriggerWidthRange.value}px`;
  });
  overlayTriggerWidthRange?.addEventListener("change", async () => {
    await storageSet({ [OVERLAY_KEYS.TRIGGER_WIDTH]: Number(overlayTriggerWidthRange.value) || 4 });
  });

  overlayTriggerHeightRange?.addEventListener("input", () => {
    if (overlayTriggerHeightValue) overlayTriggerHeightValue.textContent = `${overlayTriggerHeightRange.value}%`;
  });
  overlayTriggerHeightRange?.addEventListener("change", async () => {
    await storageSet({ [OVERLAY_KEYS.TRIGGER_HEIGHT]: Number(overlayTriggerHeightRange.value) || 100 });
  });

  function setIndicatorStylePill(style) {
    if (!overlayIndicatorStyleGroup) return;
    const indBtns = Array.from(overlayIndicatorStyleGroup.querySelectorAll(".segmented-pill-btn"));
    let indIdx = 1;
    indBtns.forEach((b, i) => {
      const isActive = b.dataset.indicatorStyle === style;
      if (isActive) indIdx = i;
      b.classList.toggle("active", isActive);
      b.setAttribute("aria-checked", String(isActive));
    });
    setSegmentedPillIndex(overlayIndicatorStyleGroup, indBtns, indIdx);
  }

  overlayIndicatorStyleGroup?.addEventListener("click", async (event) => {
    const btn = event.target.closest(".segmented-pill-btn");
    if (!btn || btn.disabled) return;
    const style = btn.dataset.indicatorStyle || "bar";
    setIndicatorStylePill(style);
    syncArrowOpacityVisibility(undefined, style);
    await storageSet({ [OVERLAY_KEYS.INDICATOR_STYLE]: style });
  });

  overlayArrowOpacityRange?.addEventListener("input", () => {
    if (overlayArrowOpacityValue) overlayArrowOpacityValue.textContent = `${overlayArrowOpacityRange.value}%`;
  });
  overlayArrowOpacityRange?.addEventListener("change", async () => {
    await storageSet({ [OVERLAY_KEYS.ARROW_OPACITY]: Number(overlayArrowOpacityRange.value) || 60 });
  });

  overlayOpenDelayRange?.addEventListener("input", () => {
    const delayVal = Number(overlayOpenDelayRange.value) || 0;
    if (overlayOpenDelayValue) overlayOpenDelayValue.textContent = `${delayVal}ms`;
    syncIndicatorBarAvailability();
  });
  overlayOpenDelayRange?.addEventListener("change", async () => {
    await storageSet({ [OVERLAY_KEYS.OPEN_DELAY]: Number(overlayOpenDelayRange.value) || 0 });
  });

  overlayAutoHideCheckbox?.addEventListener("change", async () => {
    await storageSet({ [OVERLAY_KEYS.AUTO_HIDE]: overlayAutoHideCheckbox.checked });
  });

  overlayPreventScrollCheckbox?.addEventListener("change", async () => {
    await storageSet({ [OVERLAY_KEYS.PREVENT_SCROLL]: overlayPreventScrollCheckbox.checked });
  });

  overlayRememberStateCheckbox?.addEventListener("change", async () => {
    await storageSet({ [OVERLAY_KEYS.REMEMBER_STATE]: overlayRememberStateCheckbox.checked });
  });

  overlayCloseTimeoutRange?.addEventListener("input", () => {
    const v = Number(overlayCloseTimeoutRange.value) || 0;
    if (overlayCloseTimeoutValue) overlayCloseTimeoutValue.textContent = v <= 0 ? "Off" : `${v}s`;
  });
  overlayCloseTimeoutRange?.addEventListener("change", async () => {
    await storageSet({ [OVERLAY_KEYS.CLOSE_TIMEOUT]: Number(overlayCloseTimeoutRange.value) || 0 });
  });

  let lastSiteRulesMode = "all";
  let pendingSiteRulesMode = null;
  const siteRulesSavedValues = { blacklist: "", whitelist: "" };
  const siteRulesDrafts = { blacklist: null, whitelist: null };
  let siteRulesModeLoading = false;
  let siteRulesModeSeq = 0;

  function getSiteRulesKey(mode) {
    if (mode === "whitelist") return OVERLAY_KEYS.SITE_RULES_WHITELIST;
    if (mode === "blacklist") return OVERLAY_KEYS.SITE_RULES_BLACKLIST;
    return null;
  }

  function syncSiteRulesSaveBtn() {
    if (!overlaySiteRulesSaveBtn) return;
    const mode = overlaySiteRulesModeSelect?.value || lastSiteRulesMode;
    const hasKey = Boolean(getSiteRulesKey(mode));
    const draft = hasKey ? siteRulesDrafts[mode] : null;
    overlaySiteRulesSaveBtn.disabled =
      siteRulesModeLoading || !hasKey || !overlaySiteRulesInput || draft === null || draft === siteRulesSavedValues[mode];
  }

  overlaySiteRulesModeSelect?.addEventListener("change", async () => {
    const seq = ++siteRulesModeSeq;
    const val = overlaySiteRulesModeSelect.value;
    lastSiteRulesMode = val;
    setSmoothCollapse(overlaySiteRulesListWrap, val !== "all");
    const nextKey = getSiteRulesKey(val);
    let loadedVal = "";
    if (nextKey && overlaySiteRulesInput) {
      siteRulesModeLoading = true;
      overlaySiteRulesInput.readOnly = true;
      syncSiteRulesSaveBtn();
      try {
        const stored = await storageGet([nextKey, OVERLAY_KEYS.SITE_RULES_MODE, OVERLAY_KEYS.SITE_RULES]);
        if (seq !== siteRulesModeSeq || overlaySiteRulesModeSelect.value !== val) return;
        loadedVal =
          typeof stored[nextKey] === "string"
            ? stored[nextKey]
            : stored[OVERLAY_KEYS.SITE_RULES_MODE] === val
              ? String(stored[OVERLAY_KEYS.SITE_RULES] || "")
              : "";
        siteRulesSavedValues[val] = loadedVal;
        overlaySiteRulesInput.value = siteRulesDrafts[val] !== null ? siteRulesDrafts[val] : loadedVal;
      } finally {
        if (seq === siteRulesModeSeq) {
          siteRulesModeLoading = false;
          overlaySiteRulesInput.readOnly = false;
          syncSiteRulesSaveBtn();
        }
      }
    } else {
      siteRulesModeLoading = false;
      if (overlaySiteRulesInput) overlaySiteRulesInput.readOnly = false;
      syncSiteRulesSaveBtn();
    }
    if (seq !== siteRulesModeSeq || overlaySiteRulesModeSelect.value !== val) return;
    if (nextKey && !loadedVal.trim()) {
      pendingSiteRulesMode = val;
      return;
    }
    pendingSiteRulesMode = null;
    await storageSet({ [OVERLAY_KEYS.SITE_RULES_MODE]: val });
  });

  overlaySiteRulesInput?.addEventListener("input", () => {
    if (siteRulesModeLoading) return;
    const mode = overlaySiteRulesModeSelect?.value || lastSiteRulesMode;
    if (getSiteRulesKey(mode)) {
      const value = overlaySiteRulesInput.value;
      siteRulesDrafts[mode] = value === siteRulesSavedValues[mode] ? null : value;
    }
    syncSiteRulesSaveBtn();
  });

  overlaySiteRulesSaveBtn?.addEventListener("click", async () => {
    const mode = overlaySiteRulesModeSelect?.value || lastSiteRulesMode;
    const key = getSiteRulesKey(mode);
    if (!key || !overlaySiteRulesInput || siteRulesModeLoading) return;
    const value = siteRulesDrafts[mode] !== null ? siteRulesDrafts[mode] : overlaySiteRulesInput.value;
    overlaySiteRulesSaveBtn.disabled = true;
    try {
      const payload = {
        [key]: value,
        [OVERLAY_KEYS.SITE_RULES_MODE]: value.trim() ? mode : "all",
      };
      await storageSet(payload);
      siteRulesSavedValues[mode] = value;
      if (siteRulesDrafts[mode] === value) {
        siteRulesDrafts[mode] = null;
      }
      pendingSiteRulesMode = null;
    } catch { } finally {
      syncSiteRulesSaveBtn();
    }
  });

  document.addEventListener("keydown", async (event) => {
    const promptModal = document.getElementById("prompt-modal-container");
    if (promptModal?.style.display === "flex") return;

    if (recordingShortcutBtn) {
      event.preventDefault();
      event.stopPropagation();
      if (event.key === "Escape") {
        stopShortcutRecording();
        return;
      }
      const keyName = recordingShortcutBtn.dataset.shortcutKey;
      if (!keyName) return;

      if (event.key === "Backspace" || event.key === "Delete") {
        const def = DEFAULT_SHORTCUTS[keyName];
        await saveShortcutIfUnique(keyName, def);
        return;
      }

      const combo = eventToShortcut(event);
      if (!combo) return;
      await saveShortcutIfUnique(keyName, combo);
      return;
    }

    const settingsShortcut =
      window.frostMarkShortcuts?.settings || DEFAULT_SHORTCUTS[SHORTCUT_SETTINGS_KEY];
    if (matchesShortcut(event, settingsShortcut)) {
      if (document.getElementById("editBookmarkModalBackdrop")?.classList.contains("open")) return;
      if (importBookmarksModalBackdrop?.classList.contains("open")) return;
      if (document.getElementById("deleteHistoryModalBackdrop")?.classList.contains("open")) return;
      if (document.getElementById("qrCodeModalBackdrop")?.classList.contains("open")) return;
      if (isAltOnlyShortcut(settingsShortcut)) {
        const target = event.target;
        if (
          target instanceof HTMLElement &&
          (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.tagName === "SELECT" || target.isContentEditable)
        ) {
          return;
        }
      }
      event.preventDefault();
      if (document.getElementById("analysePanel")?.classList.contains("open")) {
        window.frostMarkBookmarks?.closeAnalysePanel?.();
        openSettings();
        return;
      }
      if (settingsPanel.classList.contains("open")) {
        closeSettings();
      } else {
        openSettings();
      }
      return;
    }

    if (event.key !== "Escape" || event.defaultPrevented) return;
    if (importBookmarksModalBackdrop?.classList.contains("open")) {
      event.preventDefault();
      closeImportBookmarksModal(null);
      return;
    }
    if (settingsPanel.classList.contains("open")) {
      event.preventDefault();
      closeSettings();
      return;
    }
    if (window.isFrostMarkOverlay) {
      if (document.getElementById("editBookmarkModalBackdrop")?.classList.contains("open")) return;
      if (document.getElementById("deleteHistoryModalBackdrop")?.classList.contains("open")) return;
      if (document.getElementById("analysePanel")?.classList.contains("open")) return;
      if (document.getElementById("qrCodeModalBackdrop")?.classList.contains("open")) return;
      event.preventDefault();
      window.frostMarkOverlay?.close?.();
    }
  });

  function syncRadioGroupTabindex(groupEl) {
    const allRadios = Array.from(groupEl.querySelectorAll('[role="radio"]'));
    const enabledRadios = allRadios.filter((el) => !el.disabled);
    if (!enabledRadios.length) return;
    const active =
      enabledRadios.find((el) => el.getAttribute("aria-checked") === "true" || el.classList.contains("active")) ||
      enabledRadios[0];
    allRadios.forEach((el) => {
      el.tabIndex = el === active ? 0 : -1;
    });
  }

  function initRadioGroupKeyboard(groupEl) {
    if (!groupEl) return;
    syncRadioGroupTabindex(groupEl);
    groupEl.addEventListener("click", () => {
      requestAnimationFrame(() => syncRadioGroupTabindex(groupEl));
    });
    const observer = new MutationObserver(() => syncRadioGroupTabindex(groupEl));
    observer.observe(groupEl, {
      subtree: true,
      attributes: true,
      attributeFilter: ["aria-checked", "disabled", "class"],
    });
    groupEl.addEventListener("keydown", (event) => {
      const radios = Array.from(groupEl.querySelectorAll('[role="radio"]')).filter((el) => !el.disabled);
      if (!radios.length) return;
      const idx = radios.indexOf(document.activeElement);
      if (idx === -1) return;
      if (event.key === " " || event.key === "Enter") {
        if (radios[idx].tagName === "LABEL") {
          event.preventDefault();
          radios[idx].click();
        }
        return;
      }
      let nextIdx = -1;
      if (event.key === "ArrowRight" || event.key === "ArrowDown") {
        nextIdx = (idx + 1) % radios.length;
      } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
        nextIdx = (idx - 1 + radios.length) % radios.length;
      } else if (event.key === "Home") {
        nextIdx = 0;
      } else if (event.key === "End") {
        nextIdx = radios.length - 1;
      } else {
        return;
      }
      event.preventDefault();
      radios.forEach((el, i) => {
        el.tabIndex = i === nextIdx ? 0 : -1;
      });
      radios[nextIdx].focus({ preventScroll: true });
      radios[nextIdx].click();
    });
  }

  [
    iconStyleGroup,
    iconColorSwatches,
    textColorSwatches,
    displayModeGroup,
    hybridIconActionGroup,
    overlayPositionGroup,
    overlayIndicatorStyleGroup,
  ].forEach(initRadioGroupKeyboard);

  // Settings top tabs
  const settingsTabs = document.getElementById("settingsTabs");
  const settingsTabButtons = settingsTabs ? Array.from(settingsTabs.querySelectorAll(".settings-tab")) : [];
  const settingsTabPanels = Array.from(settingsPanel.querySelectorAll(".settings-tab-panel"));
  const SETTINGS_TAB_STORAGE_KEY = "frostmark_settings_active_tab";

  function activateSettingsTab(tabId, { focusTab = false, persist = true } = {}) {
    if (!tabId || !settingsTabButtons.length) return;
    const valid = settingsTabButtons.some((b) => b.dataset.tab === tabId);
    const targetId = valid ? tabId : settingsTabButtons[0].dataset.tab;
    settingsTabButtons.forEach((btn) => {
      const isActive = btn.dataset.tab === targetId;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-selected", String(isActive));
      btn.tabIndex = isActive ? 0 : -1;
      if (isActive && focusTab) btn.focus({ preventScroll: true });
    });
    settingsTabPanels.forEach((panel) => {
      const isActive = panel.dataset.tabPanel === targetId;
      panel.hidden = !isActive;
      panel.classList.toggle("active", isActive);
    });
    const bodyEl = settingsPanel.querySelector(".settings-body");
    if (bodyEl) bodyEl.scrollTop = 0;
    if (persist) {
      try {
        sessionStorage.setItem(SETTINGS_TAB_STORAGE_KEY, targetId);
      } catch { }
    }
  }

  settingsTabButtons.forEach((btn, idx) => {
    btn.addEventListener("click", () => {
      activateSettingsTab(btn.dataset.tab);
    });
    btn.addEventListener("keydown", (event) => {
      let nextIdx = -1;
      if (event.key === "ArrowRight") nextIdx = (idx + 1) % settingsTabButtons.length;
      else if (event.key === "ArrowLeft") nextIdx = (idx - 1 + settingsTabButtons.length) % settingsTabButtons.length;
      else if (event.key === "Home") nextIdx = 0;
      else if (event.key === "End") nextIdx = settingsTabButtons.length - 1;
      if (nextIdx >= 0) {
        event.preventDefault();
        activateSettingsTab(settingsTabButtons[nextIdx].dataset.tab, { focusTab: true });
      }
    });
  });

  try {
    const savedTab = sessionStorage.getItem(SETTINGS_TAB_STORAGE_KEY);
    if (savedTab) activateSettingsTab(savedTab, { persist: false });
  } catch { }

  // Collapsible sections
  settingsPanel.querySelectorAll(".section-header").forEach((header) => {
    const card = header.closest(".section-card");
    header.setAttribute("aria-expanded", String(Boolean(card?.classList.contains("expanded"))));
    const toggle = () => {
      if (!card) return;
      card.classList.toggle("expanded");
      header.setAttribute("aria-expanded", String(card.classList.contains("expanded")));
    };
    header.addEventListener("click", toggle);
    header.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggle();
      }
    });
  });

  textColorSwatches?.addEventListener("click", async (event) => {
    const btn = event.target.closest("[data-text-color]");
    if (!btn || btn.dataset.textColor === "custom") return;
    const mode = btn.dataset.textColor;
    window.frostMarkTheme.applyTextColor(mode);
    await storageSet({ [window.frostMarkTheme.TEXT_COLOR_KEY]: mode });
  });

  textColorPicker?.addEventListener("input", (event) => {
    window.frostMarkTheme.applyTextColor("custom", event.target.value);
  });

  textColorPicker?.addEventListener("change", async (event) => {
    const color = event.target.value;
    window.frostMarkTheme.applyTextColor("custom", color);
    await storageSet({
      [window.frostMarkTheme.TEXT_COLOR_KEY]: "custom",
      [window.frostMarkTheme.CUSTOM_TEXT_COLOR_KEY]: color,
    });
  });

  // Accent swatches & custom color picker
  const accentColorPicker = document.getElementById("accentColorPicker");

  accentSwatches?.addEventListener("click", async (event) => {
    const btn = event.target.closest(".accent-swatch");
    if (!btn || btn.dataset.accent === "custom") return;
    const accent = btn.dataset.accent;
    const { ACCENT_KEY, applyAccent } = window.frostMarkTheme;
    applyAccent(accent);
    await storageSet({ [ACCENT_KEY]: accent });
  });

  accentColorPicker?.addEventListener("input", (event) => {
    window.frostMarkTheme.applyAccent("custom", event.target.value);
  });

  accentColorPicker?.addEventListener("change", async (event) => {
    const color = event.target.value;
    const { ACCENT_KEY, CUSTOM_ACCENT_KEY, applyAccent } = window.frostMarkTheme;
    applyAccent("custom", color);
    await storageSet({ [ACCENT_KEY]: "custom", [CUSTOM_ACCENT_KEY]: color });
  });

  // Backdrop controls
  const MAX_BACKDROP_DATA_URL_LENGTH = 8 * 1024 * 1024;
  const TARGET_SHORT_SIDE = 1920;
  const MAX_LONG_SIDE = 4096;
  let isUploadingBackdrop = false;

  function readFileAsDataUrl(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || ""));
      reader.onerror = () => reject(reader.error || new Error("File read failed"));
      reader.readAsDataURL(file);
    });
  }

  function loadImageElement(src) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => {
        if (img.naturalWidth > 0 && img.naturalHeight > 0) resolve(img);
        else reject(new Error("Invalid image dimensions"));
      };
      img.onerror = () => reject(new Error("Image decode failed"));
      img.src = src;
    });
  }

  async function processBackdropFile(file) {
    const rawDataUrl = await readFileAsDataUrl(file);
    const img = await loadImageElement(rawDataUrl);

    if (file.type === "image/svg+xml" || file.type === "image/gif") {
      if (rawDataUrl.length > MAX_BACKDROP_DATA_URL_LENGTH) {
        const err = new Error("Backdrop exceeds size limit");
        err.code = "TOO_LARGE";
        err.sizeMb = (file.size / (1024 * 1024)).toFixed(1);
        throw err;
      }
      return rawDataUrl;
    }

    const w = img.naturalWidth;
    const h = img.naturalHeight;
    const minSide = Math.min(w, h);
    const maxSide = Math.max(w, h);

    if (rawDataUrl.length <= MAX_BACKDROP_DATA_URL_LENGTH && minSide <= 2160 && maxSide <= MAX_LONG_SIDE) {
      return rawDataUrl;
    }

    let scale = 1;
    if (minSide > TARGET_SHORT_SIDE) {
      scale = TARGET_SHORT_SIDE / minSide;
    }
    if (maxSide * scale > MAX_LONG_SIDE) {
      scale = MAX_LONG_SIDE / maxSide;
    }

    const targetW = Math.max(1, Math.round(w * scale));
    const targetH = Math.max(1, Math.round(h * scale));
    const canvas = document.createElement("canvas");
    canvas.width = targetW;
    canvas.height = targetH;
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      if (rawDataUrl.length <= MAX_BACKDROP_DATA_URL_LENGTH) return rawDataUrl;
      const err = new Error("Canvas unavailable");
      err.code = "TOO_LARGE";
      throw err;
    }
    ctx.drawImage(img, 0, 0, targetW, targetH);

    const mime = file.type === "image/png" ? "image/webp" : "image/jpeg";
    let lastEncodedLength = rawDataUrl.length;
    for (const quality of [0.88, 0.78, 0.65]) {
      let encoded = canvas.toDataURL(mime, quality);
      if (!encoded.startsWith("data:image/")) {
        encoded = canvas.toDataURL("image/jpeg", quality);
      }
      lastEncodedLength = encoded.length;
      if (encoded.length <= MAX_BACKDROP_DATA_URL_LENGTH) {
        return encoded;
      }
    }

    const err = new Error("Backdrop exceeds size limit after compression");
    err.code = "TOO_LARGE";
    err.sizeMb = ((lastEncodedLength * 0.75) / (1024 * 1024)).toFixed(1);
    throw err;
  }

  uploadBackdropBtn.addEventListener("click", () => {
    if (!isUploadingBackdrop) backdropFileInput.click();
  });

  backdropFileInput.addEventListener("change", async (event) => {
    const file = event.target.files?.[0];
    backdropFileInput.value = "";
    if (!file || !file.type.startsWith("image/") || isUploadingBackdrop) return;

    isUploadingBackdrop = true;
    uploadBackdropBtn.disabled = true;
    uploadBackdropBtn.setAttribute("aria-busy", "true");

    try {
      const dataUrl = await processBackdropFile(file);
      const probe = document.createElement("div");
      probe.style.setProperty("--custom-bg-image", `url("${dataUrl}")`);
      if (!probe.style.getPropertyValue("--custom-bg-image")) {
        const err = new Error("Backdrop exceeds browser CSS size limit");
        err.code = "TOO_LARGE";
        err.sizeMb = (file.size / (1024 * 1024)).toFixed(1);
        throw err;
      }
      const { BACKDROP_KEY, CUSTOM_BACKDROP_KEY, applyBackdrop } = window.frostMarkTheme;
      await storageSet({ [CUSTOM_BACKDROP_KEY]: dataUrl });
      await storageSet({ [BACKDROP_KEY]: "custom" });
      applyBackdrop("custom", dataUrl);
    } catch (err) {
      console.warn("Unable to save backdrop image:", err);
      if (err?.code === "TOO_LARGE") {
        await alertPrompt(t("wallpaperTooLarge", [err.sizeMb || "5+"]));
      } else {
        await alertPrompt(t("wallpaperLoadError"));
      }
    } finally {
      isUploadingBackdrop = false;
      uploadBackdropBtn.disabled = false;
      uploadBackdropBtn.removeAttribute("aria-busy");
    }
  });

  clearBackdropBtn.addEventListener("click", async () => {
    if (!(await confirmPrompt(t("clearWallpaperConfirm")))) return;
    const { BACKDROP_KEY, CUSTOM_BACKDROP_KEY, applyBackdrop } = window.frostMarkTheme;
    await storageRemove([CUSTOM_BACKDROP_KEY]);
    await storageSet({ [BACKDROP_KEY]: "gradient" });
    applyBackdrop("gradient", null);
  });

  backdropBlurRange?.addEventListener("input", () => {
    window.frostMarkTheme.applyBackdropBlur(backdropBlurRange.value);
  });

  backdropBlurRange?.addEventListener("change", async () => {
    const val = Number(backdropBlurRange.value) || 0;
    await storageSet({ [window.frostMarkTheme.BACKDROP_BLUR_KEY]: val });
  });

  backdropOverlayRange?.addEventListener("input", () => {
    window.frostMarkTheme.applyBackdropOverlay(backdropOverlayRange.value);
  });

  backdropOverlayRange?.addEventListener("change", async () => {
    const val = Number(backdropOverlayRange.value) || 0;
    await storageSet({ [window.frostMarkTheme.BACKDROP_OVERLAY_KEY]: val });
  });

  // Bookmark & Behavior toggles
  openInNewTabCheckbox.addEventListener("change", async () => {
    const bm = window.frostMarkBookmarks;
    bm.state.openInNewTab = openInNewTabCheckbox.checked;
    await storageSet({ [bm.KEYS.OPEN_IN_NEW_TAB]: bm.state.openInNewTab });
  });

  settingsShowFavorites.addEventListener("change", async () => {
    const bm = window.frostMarkBookmarks;
    bm.state.showFavorites = settingsShowFavorites.checked;
    await storageSet({ [bm.KEYS.SHOW_FAVORITES]: bm.state.showFavorites });
    bm.syncMenuControlsFromState();
    bm.loadBookmarks();
  });

  settingsShowRecent.addEventListener("change", async () => {
    const bm = window.frostMarkBookmarks;
    bm.state.showRecent = settingsShowRecent.checked;
    await storageSet({ [bm.KEYS.SHOW_RECENT]: bm.state.showRecent });
    bm.syncMenuControlsFromState();
    bm.loadBookmarks();
  });

  settingsShowReadingList.addEventListener("change", async () => {
    const bm = window.frostMarkBookmarks;
    if (settingsShowReadingList.checked) {
      const allowed = await bm.ensureReadingListPermission();
      if (!allowed) {
        settingsShowReadingList.checked = false;
        bm.state.showReadingList = false;
        await storageSet({ [bm.KEYS.SHOW_READING_LIST]: false });
        return;
      }
    }
    bm.state.showReadingList = settingsShowReadingList.checked;
    await storageSet({ [bm.KEYS.SHOW_READING_LIST]: bm.state.showReadingList });
    bm.syncMenuControlsFromState();
    bm.loadBookmarks();
  });

  settingsShowHistory?.addEventListener("change", async () => {
    const bm = window.frostMarkBookmarks;
    if (settingsShowHistory.checked) {
      const allowed = await bm.ensureHistoryPermission();
      if (!allowed) {
        settingsShowHistory.checked = false;
        bm.state.showHistory = false;
        await storageSet({ [bm.KEYS.SHOW_HISTORY]: false });
        bm.syncMenuControlsFromState();
        return;
      }
    }
    bm.state.showHistory = settingsShowHistory.checked;
    await storageSet({ [bm.KEYS.SHOW_HISTORY]: bm.state.showHistory });
    bm.syncMenuControlsFromState();
    bm.loadBookmarks();
  });

  settingsShowFolderCount.addEventListener("change", async () => {
    const bm = window.frostMarkBookmarks;
    bm.state.showFolderCount = settingsShowFolderCount.checked;
    await storageSet({ [bm.KEYS.SHOW_FOLDER_COUNT]: bm.state.showFolderCount });
    bm.syncMenuControlsFromState();
    bm.loadBookmarks();
  });

  settingsShowMostVisited?.addEventListener("change", async () => {
    const bm = window.frostMarkBookmarks;
    if (settingsShowMostVisited.checked) {
      const allowed = await bm.ensureTopSitesPermission();
      if (!allowed) {
        settingsShowMostVisited.checked = false;
        bm.state.showMostVisited = false;
        await storageSet({ [bm.KEYS.SHOW_MOST_VISITED]: false });
        bm.syncMenuControlsFromState();
        return;
      }
    }
    bm.state.showMostVisited = settingsShowMostVisited.checked;
    await storageSet({ [bm.KEYS.SHOW_MOST_VISITED]: bm.state.showMostVisited });
    bm.syncMenuControlsFromState();
    bm.loadBookmarks();
  });

  // Backup & Restore
  backupBtn.addEventListener("click", async () => {
    try {
      const allData = await storageGet(null, { throwOnError: true });
      const payload = {
        app: "Frostmark",
        version: 1,
        exportedAt: new Date().toISOString(),
        data: allData,
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `frostmark-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch (err) {
      console.error("Backup failed:", err);
      await alertPrompt(t("backupError"));
    }
  });

  restoreBtn.addEventListener("click", () => restoreFileInput.click());

  restoreFileInput.addEventListener("change", (event) => {
    const file = event.target.files?.[0];
    restoreFileInput.value = "";
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const parsed = JSON.parse(reader.result);
        const rawData = parsed?.app === "Frostmark" && parsed.data && typeof parsed.data === "object" && !Array.isArray(parsed.data)
          ? parsed.data
          : null;
        if (!rawData) {
          await alertPrompt(t("restoreInvalid"));
          return;
        }
        const themeApi = window.frostMarkTheme;
        const {
          THEME_KEY,
          ACCENT_KEY,
          CUSTOM_ACCENT_KEY,
          TEXT_COLOR_KEY,
          CUSTOM_TEXT_COLOR_KEY,
          BACKDROP_KEY,
          CUSTOM_BACKDROP_KEY,
          BACKDROP_BLUR_KEY,
          BACKDROP_OVERLAY_KEY,
          isValidBackdropDataUrl,
        } = themeApi;
        const allowedKeys = new Set([
          ...Object.values(window.frostMarkBookmarks?.KEYS || {}),
          THEME_KEY,
          ACCENT_KEY,
          CUSTOM_ACCENT_KEY,
          TEXT_COLOR_KEY,
          CUSTOM_TEXT_COLOR_KEY,
          BACKDROP_KEY,
          CUSTOM_BACKDROP_KEY,
          BACKDROP_BLUR_KEY,
          BACKDROP_OVERLAY_KEY,
          SHORTCUT_SEARCH_KEY,
          SHORTCUT_SETTINGS_KEY,
          SHORTCUT_ANALYSE_KEY,
          ...Object.values(OVERLAY_KEYS),
          ICON_STYLE_KEY,
          ICON_COLOR_KEY,
          ICON_AUTO_DARK_KEY,
          GRID_ITEM_WIDTH_KEY,
        ]);
        const data = {};
        for (const [k, v] of Object.entries(rawData)) {
          if (allowedKeys.has(k)) data[k] = v;
        }
        if (CUSTOM_BACKDROP_KEY in data) {
          if (!isValidBackdropDataUrl(data[CUSTOM_BACKDROP_KEY])) {
            delete data[CUSTOM_BACKDROP_KEY];
            if (data[BACKDROP_KEY] === "custom") {
              data[BACKDROP_KEY] = "gradient";
            }
          }
        }
        const folderIconsKey = window.frostMarkBookmarks?.KEYS?.FOLDER_ICONS;
        if (folderIconsKey && folderIconsKey in data) {
          const rawIcons = data[folderIconsKey];
          if (!rawIcons || typeof rawIcons !== "object" || Array.isArray(rawIcons)) {
            delete data[folderIconsKey];
          } else {
            const cleanIcons = {};
            for (const [id, url] of Object.entries(rawIcons)) {
              if (isValidBackdropDataUrl(url)) cleanIcons[id] = url;
            }
            data[folderIconsKey] = cleanIcons;
          }
        }
        await storageClear();
        await storageSet(data);
        await window.frostMarkTheme.initThemeAndBackdrop();
        await window.frostMarkBookmarks.initBookmarks();
        await initShortcuts();
        applyGridItemWidth(data[GRID_ITEM_WIDTH_KEY] ?? null);
        applyOverlayBgOpacity(data[OVERLAY_KEYS.OPACITY] ?? 100);
        syncSettingsUI();
        await alertPrompt(t("restoreSuccess"));
      } catch {
        await alertPrompt(t("restoreInvalid"));
      }
    };
    reader.readAsText(file);
  });

  // Independent Reading List Export & Import (JSON)
  exportReadingListBtn?.addEventListener("click", async () => {
    try {
      const json = await window.frostMarkBookmarks.exportReadingListJson();
      if (!json) return;
      const blob = new Blob([json], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `frostmark-reading-list-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch (err) {
      console.error("Export reading list failed:", err);
      await alertPrompt(t("exportReadingListError"));
    }
  });

  importReadingListBtn?.addEventListener("click", () => importReadingListInput?.click());

  importReadingListInput?.addEventListener("change", (event) => {
    const file = event.target.files?.[0];
    importReadingListInput.value = "";
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const result = await window.frostMarkBookmarks.importReadingListJson(String(reader.result || ""));
        if (result === -1) return;
        if (result === null) {
          await alertPrompt(t("importReadingListInvalid"));
        } else if (result.skipped > 0) {
          await alertPrompt(
            tPlural("importReadingListSuccessWithSkipped", result.added, [
              String(result.added),
              String(result.skipped),
            ])
          );
        } else {
          await alertPrompt(tPlural("importReadingListSuccess", result.added, [String(result.added)]));
        }
      } catch (err) {
        console.error("Import reading list failed:", err);
        await alertPrompt(t("importReadingListInvalid"));
      }
    };
    reader.readAsText(file);
  });

  resetSettingsBtn.addEventListener("click", async () => {
    if (!(await confirmPrompt(t("resetConfirm")))) return;
    await storageClear();
    await window.frostMarkTheme.initThemeAndBackdrop();
    await window.frostMarkBookmarks.initBookmarks();
    await initShortcuts();
    applyGridItemWidth(null);
    applyOverlayBgOpacity(100);
    syncSettingsUI();
  });

  // Export & Import Bookmarks (HTML)
  exportBookmarksBtn?.addEventListener("click", async () => {
    try {
      const html = await window.frostMarkBookmarks.exportBookmarksHtml();
      const blob = new Blob([html], { type: "text/html;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `frostmark-bookmarks-${new Date().toISOString().slice(0, 10)}.html`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch (err) {
      console.error("Export bookmarks failed:", err);
      await alertPrompt(t("exportBookmarksError"));
    }
  });

  const importBookmarksModalBackdrop = document.getElementById("importBookmarksModalBackdrop");
  const importRootFolderGroup = document.getElementById("importRootFolderGroup");
  const cancelImportBookmarks = document.getElementById("cancelImportBookmarks");
  const confirmImportBookmarks = document.getElementById("confirmImportBookmarks");
  let resolveImportModal = null;

  function closeImportBookmarksModal(result) {
    if (!importBookmarksModalBackdrop) return;
    importBookmarksModalBackdrop.classList.remove("open");
    importBookmarksModalBackdrop.setAttribute("aria-hidden", "true");
    importBookmarksModalBackdrop.inert = true;
    if (settingsPanel.classList.contains("open")) settingsPanel.inert = false;
    const resolver = resolveImportModal;
    resolveImportModal = null;
    if (resolver) resolver(result);
  }

  function openImportBookmarksModal(hasRootFolders) {
    if (!importBookmarksModalBackdrop) {
      return Promise.resolve({
        rootMode: hasRootFolders ? "merge" : "wrap",
        duplicateMode: "folder",
      });
    }
    if (importRootFolderGroup) {
      importRootFolderGroup.hidden = !hasRootFolders;
    }
    const defaultRoot = importBookmarksModalBackdrop.querySelector(
      `input[name="importRootMode"][value="${hasRootFolders ? "merge" : "wrap"}"]`
    );
    if (defaultRoot) defaultRoot.checked = true;
    const defaultDup = importBookmarksModalBackdrop.querySelector(
      'input[name="importDuplicateMode"][value="folder"]'
    );
    if (defaultDup) defaultDup.checked = true;

    settingsPanel.inert = true;
    importBookmarksModalBackdrop.inert = false;
    importBookmarksModalBackdrop.classList.add("open");
    importBookmarksModalBackdrop.setAttribute("aria-hidden", "false");
    confirmImportBookmarks?.focus({ preventScroll: true });

    return new Promise((resolve) => {
      resolveImportModal = resolve;
    });
  }

  cancelImportBookmarks?.addEventListener("click", () => closeImportBookmarksModal(null));
  importBookmarksModalBackdrop?.addEventListener("click", (event) => {
    if (event.target === importBookmarksModalBackdrop) {
      closeImportBookmarksModal(null);
    }
  });
  confirmImportBookmarks?.addEventListener("click", () => {
    const rootMode =
      importBookmarksModalBackdrop.querySelector('input[name="importRootMode"]:checked')?.value ||
      "wrap";
    const duplicateMode =
      importBookmarksModalBackdrop.querySelector('input[name="importDuplicateMode"]:checked')?.value ||
      "folder";
    closeImportBookmarksModal({ rootMode, duplicateMode });
  });

  importBookmarksBtn?.addEventListener("click", () => importBookmarksInput?.click());

  importBookmarksInput?.addEventListener("change", (event) => {
    const file = event.target.files?.[0];
    importBookmarksInput.value = "";
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const { parsed, hasRootFolders } = window.frostMarkBookmarks.inspectBookmarksHtml(
          String(reader.result || "")
        );
        if (!parsed.length) {
          await alertPrompt(t("importBookmarksInvalid"));
          return;
        }

        const options = await openImportBookmarksModal(hasRootFolders);
        if (!options) return;

        const result = await window.frostMarkBookmarks.importBookmarksHtml(parsed, {
          rootMode: hasRootFolders ? options.rootMode : "wrap",
          duplicateMode: options.duplicateMode,
        });
        if (result.bookmarks === 0 && result.folders === 0 && result.skipped === 0) {
          await alertPrompt(t("importBookmarksInvalid"));
        } else if (result.skipped > 0) {
          await alertPrompt(
            t("importBookmarksSuccessWithSkipped", [
              String(result.bookmarks),
              String(result.folders),
              String(result.skipped),
            ])
          );
        } else {
          await alertPrompt(
            t("importBookmarksSuccess", [String(result.bookmarks), String(result.folders)])
          );
        }
      } catch (err) {
        console.error("Import bookmarks failed:", err);
        await alertPrompt(t("importBookmarksInvalid"));
      }
    };
    reader.readAsText(file);
  });

  document.addEventListener("DOMContentLoaded", async () => {
    await Promise.all([
      typeof ensureShortcutsReady === "function" ? ensureShortcutsReady() : Promise.resolve(),
      window.frostMarkBookmarks?.ready || Promise.resolve(),
    ]);
    syncSettingsUI();
  });
})();
