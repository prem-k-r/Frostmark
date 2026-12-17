/* Frostmark — Settings Drawer, Sync, Backup & Restore */

(function () {
  const settingsPanel = document.getElementById("settingsPanel");
  const openSettingsBtn = document.getElementById("openSettingsBtn");
  const closeSettingsBtn = document.getElementById("closeSettingsBtn");

  // Backdrop & Accent controls
  const uploadBackdropBtn = document.getElementById("uploadBackdropBtn");
  const clearBackdropBtn = document.getElementById("clearBackdropBtn");
  const backdropFileInput = document.getElementById("backdropFileInput");
  const backdropBlurRange = document.getElementById("backdropBlurRange");
  const backdropOverlayRange = document.getElementById("backdropOverlayRange");
  const accentSwatches = document.getElementById("accentSwatches");

  // Behavior & Bookmark toggles
  const openInNewTabCheckbox = document.getElementById("openInNewTabCheckbox");
  const settingsShowFavorites = document.getElementById("settingsShowFavorites");
  const settingsShowRecent = document.getElementById("settingsShowRecent");
  const settingsShowReadingList = document.getElementById("settingsShowReadingList");
  const settingsShowReadingListRow = document.getElementById("settingsShowReadingListRow");
  const settingsShowHistory = document.getElementById("settingsShowHistory");
  const settingsShowFolderCount = document.getElementById("settingsShowFolderCount");
  const settingsShowMostVisited = document.getElementById("settingsShowMostVisited");
  const shortcutSidebarRow = document.getElementById("shortcutSidebarRow");
  const shortcutSidebarDisplay = document.getElementById("shortcutSidebarDisplay");
  const shortcutSidebarCustomizeBtn = document.getElementById("shortcutSidebarCustomizeBtn");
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

  function startSidebarShortcutWatch() {
    clearInterval(sidebarShortcutPollTimer);
    if (!extApi?.commands?.getAll) return;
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

  function openSettings() {
    window.frostMarkBookmarks?.closeBookmarkMenus?.();
    const sidebarEl = document.getElementById("bookmarkSidebar");
    if (sidebarEl) sidebarEl.inert = true;
    syncSettingsUI();
    settingsPanel.inert = false;
    settingsPanel.classList.add("open");
    settingsPanel.setAttribute("aria-hidden", "false");
    startSidebarShortcutWatch();
    closeSettingsBtn.focus({ preventScroll: true });
  }

  function stopShortcutRecording() {
    if (!recordingShortcutBtn) return;
    delete recordingShortcutBtn.dataset.recording;
    recordingShortcutBtn = null;
    syncShortcutButtons();
  }

  async function syncSidebarShortcut() {
    if (!shortcutSidebarRow || !shortcutSidebarDisplay) return;
    if (isOpera || !extApi?.commands?.getAll) {
      shortcutSidebarRow.hidden = true;
      return;
    }
    try {
      const commands = isFirefox
        ? await extApi.commands.getAll()
        : await new Promise((resolve) => extApi.commands.getAll((res) => resolve(res || [])));
      const cmd =
        (commands || []).find(
          (c) =>
            c.name === "_execute_action" ||
            c.name === "_execute_sidebar_action" ||
            c.name === "_execute_browser_action"
        ) || commands?.[0];
      if (!cmd) {
        shortcutSidebarRow.hidden = true;
        return;
      }
      shortcutSidebarRow.hidden = false;
      shortcutSidebarDisplay.textContent = cmd.shortcut ? formatShortcutLabel(cmd.shortcut) : t("shortcutNotSet");
    } catch {
      shortcutSidebarRow.hidden = true;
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

    if (!isChromiumBased || isOpera) {
      if (settingsShowReadingListRow) settingsShowReadingListRow.style.display = "none";
      if (readingListImportExportGroup) readingListImportExportGroup.style.display = "none";
    }
  }

  shortcutSidebarCustomizeBtn?.addEventListener("click", async (event) => {
    event.stopPropagation();
    if (isFirefox) {
      if (typeof extApi?.commands?.openShortcutSettings === "function") {
        try {
          await extApi.commands.openShortcutSettings();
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

  openSettingsBtn.addEventListener("click", openSettings);
  closeSettingsBtn.addEventListener("click", closeSettings);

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
      if (document.getElementById("analysePanel")?.classList.contains("open")) return;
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
      if (settingsPanel.classList.contains("open")) {
        closeSettings();
      } else {
        openSettings();
      }
      return;
    }

    if (event.key !== "Escape") return;
    if (importBookmarksModalBackdrop?.classList.contains("open")) {
      event.preventDefault();
      closeImportBookmarksModal(null);
      return;
    }
    if (settingsPanel.classList.contains("open")) {
      event.preventDefault();
      closeSettings();
    }
  });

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
          BACKDROP_KEY,
          CUSTOM_BACKDROP_KEY,
          BACKDROP_BLUR_KEY,
          BACKDROP_OVERLAY_KEY,
          SHORTCUT_SEARCH_KEY,
          SHORTCUT_SETTINGS_KEY,
          SHORTCUT_ANALYSE_KEY,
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
