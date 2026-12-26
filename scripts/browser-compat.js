/* Frostmark — Cross-browser API, Storage & i18n Layer */

const extApi =
  typeof browser !== "undefined"
    ? browser
    : typeof chrome !== "undefined"
      ? chrome
      : null;
const isFirefox = navigator.userAgent.toLowerCase().includes("firefox");
const isOpera = navigator.userAgent.includes("OPR/");
const isChromiumBased = !isFirefox && typeof chrome !== "undefined";

const urlMode = new URLSearchParams(window.location.search).get("mode");
const isOverlayMode = urlMode === "overlay";
const isSettingsMode = urlMode === "settings";
window.isFrostMarkOverlay = isOverlayMode;
window.isFrostMarkSettingsMode = isSettingsMode;
window.isFrostMarkTabMode = false;
window.frostMarkOverlay = {
  isOverlay: isOverlayMode,
  close() {
    if (!isOverlayMode || window.parent === window || window.__frostMarkOverlayBlocked) return;
    window.parent.postMessage({ type: "frostmark:overlay:close" }, "*");
  },
  async openInSidePanel() {
    if (!isOverlayMode || window.parent === window || window.__frostMarkOverlayBlocked) return;
    if (isFirefox && extApi?.sidebarAction?.open) {
      try {
        await extApi.sidebarAction.open();
        window.parent.postMessage({ type: "frostmark:overlay:close" }, "*");
        return;
      } catch { }
    }
    window.parent.postMessage({ type: "frostmark:overlay:open-sidepanel" }, "*");
  },
  notifyBookmarkClicked() {
    if (!isOverlayMode || window.parent === window || window.__frostMarkOverlayBlocked) return;
    window.parent.postMessage({ type: "frostmark:overlay:bookmark-clicked" }, "*");
  },
  previewOpacity(pct) {
    if (!isOverlayMode || window.parent === window || window.__frostMarkOverlayBlocked) return;
    const send = () => {
      if (!window.__frostMarkOverlayBlocked) {
        window.parent.postMessage({ type: "frostmark:overlay:preview-opacity", opacity: pct }, "*");
      }
    };
    if (window.frostMarkOverlayVerified) {
      window.frostMarkOverlayVerified.then((ok) => {
        if (ok) send();
      });
      return;
    }
    send();
  },
  previewBlur(px) {
    if (!isOverlayMode || window.parent === window || window.__frostMarkOverlayBlocked) return;
    const send = () => {
      if (!window.__frostMarkOverlayBlocked) {
        window.parent.postMessage({ type: "frostmark:overlay:preview-blur", blur: px }, "*");
      }
    };
    if (window.frostMarkOverlayVerified) {
      window.frostMarkOverlayVerified.then((ok) => {
        if (ok) send();
      });
      return;
    }
    send();
  },
};

const blockUntrustedFrame = () => {
  window.__frostMarkOverlayBlocked = true;
  window.__frostMarkOverlayVerifiedResolve?.(false);
  document.documentElement.style.setProperty("display", "none", "important");
  document.documentElement.style.setProperty("visibility", "hidden", "important");
  document.documentElement.style.setProperty("pointer-events", "none", "important");
};

if (isOverlayMode) {
  const hashMatch = (window.location.hash || "").match(/fm-token=([a-f0-9]{32})/);
  const overlayToken = hashMatch ? hashMatch[1] : "";
  if (overlayToken) {
    try {
      history.replaceState(null, "", window.location.pathname + window.location.search);
    } catch { }
  }
  document.documentElement.style.setProperty("visibility", "hidden", "important");
  document.documentElement.style.setProperty("pointer-events", "none", "important");
  let overlayVerifiedResolve = null;
  window.frostMarkOverlayVerified = new Promise((resolve) => {
    overlayVerifiedResolve = resolve;
    window.__frostMarkOverlayVerifiedResolve = resolve;
  });
  const allowTrustedFrame = () => {
    document.documentElement.style.removeProperty("display");
    document.documentElement.style.removeProperty("visibility");
    document.documentElement.style.removeProperty("pointer-events");
    overlayVerifiedResolve?.(true);
  };
  if (isFirefox && extApi?.runtime?.sendMessage) {
    const callProxy = (ns, method, ...args) =>
      window.frostMarkOverlayVerified.then((ok) => {
        if (!ok) return Promise.reject(new Error("Overlay frame not verified"));
        return Promise.resolve(
          browser.runtime.sendMessage({ type: "frostmark:api-proxy", ns, method, args })
        ).then((res) => {
          if (res?.ok) return res.result;
          throw new Error(res?.error || `${ns}.${method} proxy failed`);
        });
      });
    if (!extApi?.bookmarks) {
      window.frostMarkBookmarksProxy = {
        getTree: (...args) => callProxy("bookmarks", "getTree", ...args),
        getSubTree: (...args) => callProxy("bookmarks", "getSubTree", ...args),
        get: (...args) => callProxy("bookmarks", "get", ...args),
        getRecent: (...args) => callProxy("bookmarks", "getRecent", ...args),
        create: (...args) => callProxy("bookmarks", "create", ...args),
        update: (...args) => callProxy("bookmarks", "update", ...args),
        move: (...args) => callProxy("bookmarks", "move", ...args),
        remove: (...args) => callProxy("bookmarks", "remove", ...args),
        removeTree: (...args) => callProxy("bookmarks", "removeTree", ...args),
      };
    }
    if (!extApi?.topSites) {
      window.frostMarkTopSitesProxy = {
        get: (...args) => callProxy("topSites", "get", ...args),
      };
    }
    if (!extApi?.history) {
      window.frostMarkHistoryProxy = {
        search: (...args) => callProxy("history", "search", ...args),
        deleteUrl: (...args) => callProxy("history", "deleteUrl", ...args),
        deleteRange: (...args) => callProxy("history", "deleteRange", ...args),
        deleteAll: (...args) => callProxy("history", "deleteAll", ...args),
      };
    }
    if (!extApi?.tabs) {
      window.frostMarkTabsProxy = {
        query: (...args) => callProxy("tabs", "query", ...args),
        update: (...args) => callProxy("tabs", "update", ...args),
        create: (...args) => callProxy("tabs", "create", ...args),
      };
    }
    if (!extApi?.windows) {
      window.frostMarkWindowsProxy = {
        create: (...args) => callProxy("windows", "create", ...args),
      };
    }
    if (!extApi?.extension?.isAllowedIncognitoAccess) {
      window.frostMarkExtensionProxy = {
        isAllowedIncognitoAccess: (...args) => callProxy("extension", "isAllowedIncognitoAccess", ...args),
      };
    }
    if (!extApi?.commands) {
      window.frostMarkCommandsProxy = {
        getAll: (...args) => callProxy("commands", "getAll", ...args),
      };
    }
    if (!extApi?.permissions) {
      window.frostMarkPermissionsProxy = {
        contains: (...args) => callProxy("permissions", "contains", ...args),
      };
    }
  }
  if (!overlayToken || !extApi?.runtime?.sendMessage) {
    blockUntrustedFrame();
  } else {
    let verifyPromise;
    if (typeof browser !== "undefined" && browser.runtime?.sendMessage) {
      try {
        verifyPromise = Promise.resolve(
          browser.runtime.sendMessage({ type: "frostmark:overlay:verify-token", token: overlayToken })
        );
      } catch {
        verifyPromise = Promise.resolve(null);
      }
    } else {
      verifyPromise = new Promise((resolve) => {
        try {
          const maybe = extApi.runtime.sendMessage(
            { type: "frostmark:overlay:verify-token", token: overlayToken },
            (res) => {
              void extApi.runtime?.lastError;
              resolve(res ?? null);
            }
          );
          if (maybe && typeof maybe.then === "function") {
            maybe.then((res) => resolve(res ?? null)).catch(() => resolve(null));
          }
        } catch {
          resolve(null);
        }
      });
    }
    verifyPromise
      .then((res) => {
        if (res?.ok) allowTrustedFrame();
        else blockUntrustedFrame();
      })
      .catch(() => blockUntrustedFrame());
  }

  const ALLOWED_COLOR_SCHEMES = new Set(["light dark", "dark", "light", "normal"]);
  window.addEventListener("message", (event) => {
    if (event.source !== window.parent) return;
    const msg = event.data;
    if (msg && msg.type === "frostmark:overlay:host-color-scheme" && ALLOWED_COLOR_SCHEMES.has(msg.colorScheme)) {
      document.documentElement.style.colorScheme = msg.colorScheme;
    }
  });
} else if (window.parent !== window) {
  blockUntrustedFrame();
}

const GRID_ITEM_WIDTH_KEY = "glassGridItemWidth";
const ICON_STYLE_KEY = "glassIconStyle";
const ICON_COLOR_KEY = "glassIconColor";
const ICON_AUTO_DARK_KEY = "glassIconAutoDark";
const ICON_DEFAULTS = {
  [ICON_STYLE_KEY]: "default",
  [ICON_COLOR_KEY]: "auto",
};

const OVERLAY_KEYS = {
  DISPLAY_MODE: "glassDisplayMode",
  HYBRID_ICON_ACTION: "hybridIconAction",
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
  REMEMBER_STATE: "overlayRememberState",
  SITE_RULES_MODE: "overlaySiteRulesMode",
  SITE_RULES: "overlaySiteRules",
  SITE_RULES_BLACKLIST: "overlaySiteRulesBlacklist",
  SITE_RULES_WHITELIST: "overlaySiteRulesWhitelist",
};
const OVERLAY_DEFAULTS = {
  [OVERLAY_KEYS.DISPLAY_MODE]: "sidepanel",
  [OVERLAY_KEYS.HYBRID_ICON_ACTION]: "sidepanel",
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
  [OVERLAY_KEYS.REMEMBER_STATE]: false,
  [OVERLAY_KEYS.SITE_RULES_MODE]: "all",
  [OVERLAY_KEYS.SITE_RULES]: "",
  [OVERLAY_KEYS.SITE_RULES_BLACKLIST]: "",
  [OVERLAY_KEYS.SITE_RULES_WHITELIST]: "",
};

const I18N_FALLBACKS = {
  addBookmarkHeading: "Add Bookmark",
  addNewFolder: "Add new folder",
  addSelectedToBookmarksCount: "Add selected ($1) to bookmarks",
  addSelectedToReadingListCount: "Add selected ($1) to reading list",
  addToFavorite: "Add to favorites",
  analyseBookmarksModalTitle: "Bookmark Analyser",
  analyseCleanBtn: "Clean",
  analyseCleanSelectedCount: "Clean ($1)",
  analyseDissolveBtn: "Dissolve",
  analyseDissolveSelectedCount: "Dissolve ($1)",
  analyseDomainSearchPlaceholder: "Search domains...",
  analyseDomainsHeading: "Domain distribution",
  analyseDuplicateGroupsSub: "$1 duplicate URLs",
  analyseDuplicatesHeading: "Duplicate bookmarks",
  analyseEmptyFoldersHeading: "Empty folders",
  analyseEmptyFoldersSub: "$1 folders with no bookmarks",
  analyseNoDomains: "No web bookmarks found",
  analyseNoDuplicates: "No duplicate bookmarks found",
  analyseNoEmptyFolders: "No empty folders found",
  analyseNoSingleFolders: "No single-bookmark folders found",
  analyseNoSpecial: "No special or non-web links found",
  analyseNoTracking: "No tracking parameters found",
  analyseSingleFoldersHeading: "Single-bookmark folders",
  analyseSingleFoldersSub: "$1 folders with only 1 bookmark",
  analyseSortAlphaAsc: "A–Z",
  analyseSortAlphaDesc: "Z–A",
  analyseSortCountAsc: "Fewest bookmarks",
  analyseSortCountDesc: "Most bookmarks",
  analyseSortLabel: "Sort by",
  analyseSpecialHeading: "Special & non-web links",
  analyseSpecialSub: "$1 non-HTTP links",
  analyseStatBookmarks: "$1 bookmarks",
  analyseStatDomains: "$1 unique domains",
  analyseStatFolders: "$1 folders",
  analyseTrackingHeading: "Tracking URLs",
  analyseTrackingSub: "$1 links with tracking parameters",
  backupError: "Could not create backup.",
  bookmarksUnavailable: "Bookmarks aren't supported in this browser or preview mode.",
  cleanUrlNew: "New",
  cleanUrlPrevious: "Previous",
  cleanUrlsBatchConfirm: "Remove tracking parameters from $1 bookmarks?",
  cleanUrlTitle: "Remove tracking parameters?",
  clearAllReadConfirm: "Remove $1 read items from your reading list?",
  clearAllReadConfirmOne: "Remove $1 read item from your reading list?",
  clearSearch: "Clear search",
  clearWallpaperConfirm: "Remove your custom background image?",
  collapseAllFolders: "Collapse all folders",
  collapseAllSections: "Collapse all sections",
  createFolderError: "Could not create folder.",
  deleteBookmark: 'Delete "$1"?',
  deleteBookmarkFolder: 'Delete folder "$1" and its $2 bookmarks?',
  deleteBookmarkFolderEmpty: 'Delete empty folder "$1"?',
  deleteBookmarkFolderLabel: "Delete folder and bookmarks",
  deleteBookmarkFolderOne: 'Delete folder "$1" and its $2 bookmark?',
  deleteFolderOnlyLabel: "Delete folder",
  deleteSelected: "Delete",
  deleteSelectedCount: "Delete ($1)",
  dissolveFolderConfirm: 'Move $2 items up and delete folder "$1"?',
  dissolveFolderConfirmOne: 'Move $2 item up and delete folder "$1"?',
  editBookmarkHeading: "Edit Bookmark",
  editBookmarkNameLabel: "Bookmark Name",
  editFolderHeading: "Edit Folder",
  emptyBookmarks: "No bookmarks found.",
  emptySearchResults: "No results found.",
  errorLoadingBookmarks: "Unable to load bookmarks.",
  expandAllFolders: "Expand all folders",
  expandAllSections: "Expand all sections",
  expandCollapseAria: "Expand or collapse",
  exportBookmarksError: "Could not export bookmarks.",
  exportReadingListError: "Could not export reading list.",
  favoriteBookmarks: "Favorites",
  folderIconInvalid: "Unsupported image format.",
  folderIconTooLarge: "Icon image is too large ($1 KB). Please choose an image under 512 KB.",
  folderNameLabel: "Folder Name",
  foldersSection: "Folders",
  historySection: "History",
  historyUnsupported: "History permission was denied or is unsupported in this browser.",
  importBookmarksInvalid: "No valid bookmarks found in this HTML file.",
  importBookmarksSuccess: "Imported $1 bookmark(s) and $2 folder(s).",
  importBookmarksSuccessWithSkipped: "Imported $1 bookmark(s) and $2 folder(s) ($3 duplicate(s) skipped).",
  importReadingListInvalid: "Invalid reading list file.",
  importReadingListSuccess: "Imported $1 reading list items.",
  importReadingListSuccessOne: "Imported $1 reading list item.",
  importReadingListSuccessWithSkipped: "Imported $1 reading list items ($2 skipped).",
  importReadingListSuccessWithSkippedOne: "Imported $1 reading list item ($2 skipped).",
  invalidBookmarkUrl: "Please enter a valid URL.",
  markAsRead: "Mark as read",
  markAsUnread: "Mark as unread",
  markSelectedReadCount: "Mark selected ($1) as read",
  markSelectedUnreadCount: "Mark selected ($1) as unread",
  massDeleteConfirm: "Delete $1? This cannot be undone.",
  mostVisitedSection: "Most Visited",
  mostVisitedUnsupported: "Most Visited permission was denied or is unsupported in this browser.",
  newFolderIn: "New folder in",
  noText: "No",
  okText: "OK",
  openAllConfirm: "Open $1 bookmarks?",
  openAllCount: "Open all ($1)",
  openAllIncognitoCount: "Open all ($1) in incognito",
  openAllTabGroupCount: "Open all ($1) in new tab group",
  openAllWindowCount: "Open all ($1) in new window",
  openInCurrentTabMenu: "Open in current tab",
  openInNewTabMenu: "Open in new tab",
  openSelectedCount: "Open selected ($1)",
  openSelectedIncognitoCount: "Open selected ($1) in incognito",
  openSelectedTabGroupCount: "Open selected ($1) in new tab group",
  openSelectedWindowCount: "Open selected ($1) in new window",
  overlayPermissionDenied: "Overlay mode requires optional site-access permission. Staying in Side Panel mode.",
  qrCodeTooLong: "URL is too long or unsupported for a QR code.",
  readingListRead: "Read",
  readingListSection: "Reading List",
  readingListUnread: "Unread",
  readingListUnsupported: "Reading List is not supported or permission was denied in this browser.",
  recentlyAddedBookmarks: "Recently Added",
  removeFromFavorite: "Remove from favorites",
  removeReadingListBatchConfirm: "Remove $1 pages from your reading list?",
  removeReadingListBatchConfirmOne: "Remove 1 page from your reading list?",
  removeReadingListConfirm: 'Remove "$1" from your reading list?',
  renameFolderHeading: "Edit Folder",
  resetConfirm: "Reset all Frostmark settings to defaults?",
  restoreInvalid: "Invalid backup file.",
  restoreSuccess: "Settings restored successfully.",
  retryButton: "Retry",
  saveBookmarkError: "Could not save bookmark.",
  saveFolderError: "Could not save folder.",
  sectionOptionsAria: "Section options",
  selectAllLabel: "Select all",
  selectDuplicatesLabel: "Select duplicates",
  selectedCountLabel: "$1 selected",
  selectExpandedLabel: "Select expanded",
  shortcutAnalyseTitle: "Analyser shortcut",
  shortcutConflictMessage: '$1 is already used by "$2".',
  shortcutFirefoxHint: "To customize this shortcut in Firefox, open about:addons and choose Manage Extension Shortcuts.",
  shortcutNotSet: "Not set",
  shortcutPressKeys: "Press keys...",
  shortcutSearchTitle: "Focus search shortcut",
  shortcutSettingsTitle: "Toggle settings shortcut",
  toastAddedToBookmarksCount: "Added $1 bookmarks",
  toastAddedToBookmarksCountOne: "Added 1 bookmark",
  toastAddedToReadingList: "Added to reading list",
  toastAddedToReadingListCount: "Added $1 items to reading list",
  toastAddedToReadingListCountOne: "Added 1 item to reading list",
  toastBookmarkAdded: "Bookmark added",
  toastBookmarkDeleted: "Bookmark deleted",
  toastBookmarkUpdated: "Bookmark updated",
  toastFolderCreated: "Folder created",
  toastFolderDeleted: "Folder deleted",
  toastFolderDissolved: "Folder dissolved",
  toastFolderUpdated: "Folder updated",
  toastHistoryCleared: "History cleared",
  toastLinkCopied: "Link copied",
  toastMarkedAsRead: "Marked as read",
  toastMarkedAsUnread: "Marked as unread",
  toastRemovedFromHistory: "Removed from history",
  toastRemovedFromReadingList: "Removed from reading list",
  toastSelectedDeleted: "Selected items deleted",
  toastUrlCleaned: "Tracking parameters removed",
  toastUrlsCleanedCount: "Cleaned $1 URLs",
  triggerArrowDesc: "Click the edge arrow to open",
  triggerHoverDesc: "Hover the screen edge to open",
  triggerIconDesc: "No edge trigger; use the shortcut or toolbar icon",
  triggerLeftClickDesc: "Left-click the screen edge strip to open",
  triggerRightClickDesc: "Right-click the screen edge strip to open",
  untitledFolder: "Untitled folder",
  wallpaperLoadError: "Could not load or save this image. Please try another file.",
  wallpaperTooLarge: "Image is too large ($1 MB). Please choose a smaller file.",
  yesText: "Yes",
};

/**
 * Translate a message key using chrome.i18n / browser.i18n.
 */
function t(key, substitutions) {
  try {
    const msg = extApi.i18n?.getMessage(key, substitutions);
    if (msg) return msg;
  } catch {
    // Fallback if i18n is unavailable
  }
  const fallback = I18N_FALLBACKS[key];
  if (!fallback) return key;
  const subs = Array.isArray(substitutions)
    ? substitutions
    : substitutions != null
      ? [substitutions]
      : [];
  return fallback.replace(/\$(\d+)/g, (_, idx) => subs[Number(idx) - 1] ?? "");
}

function tPlural(key, count, substitutions) {
  if (count === 0) {
    const emptyKey = `${key}Empty`;
    const emptyMsg = t(emptyKey, substitutions);
    if (emptyMsg !== emptyKey) return emptyMsg;
  }
  if (count === 1) {
    const oneKey = `${key}One`;
    const oneMsg = t(oneKey, substitutions);
    if (oneMsg !== oneKey) return oneMsg;
  }
  return t(key, substitutions);
}

/**
 * Apply chrome.i18n translations to DOM elements with data-i18n* attributes.
 */
function applyTranslations(root = document) {
  root.querySelectorAll("[data-i18n]").forEach((el) => {
    const msg = t(el.dataset.i18n);
    if (msg && msg !== el.dataset.i18n) {
      el.textContent = msg;
    }
  });
  root.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const msg = t(el.dataset.i18nPlaceholder);
    if (msg && msg !== el.dataset.i18nPlaceholder) el.placeholder = msg;
  });
  root.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    const msg = t(el.dataset.i18nAria);
    if (msg && msg !== el.dataset.i18nAria) el.setAttribute("aria-label", msg);
  });
  root.querySelectorAll("[data-i18n-title]").forEach((el) => {
    const msg = t(el.dataset.i18nTitle);
    if (msg && msg !== el.dataset.i18nTitle) el.title = msg;
  });
}

const LOCAL_ONLY_KEYS = new Set(["glassCustomBackdrop", "bookmarkFolderIcons"]);

function areaCallInternal(area, method, throwOnGetError, ...args) {
  const store = extApi?.storage?.[area] || extApi?.storage?.local;
  if (!store?.[method]) {
    if (method === "get" && throwOnGetError) {
      return Promise.reject(new Error("Storage API unavailable"));
    }
    return Promise.resolve(method === "get" ? {} : undefined);
  }
  return new Promise((resolve, reject) => {
    try {
      if (isFirefox) {
        Promise.resolve(store[method](...args))
          .then((result) => resolve(result ?? (method === "get" ? {} : undefined)))
          .catch((err) => {
            if (method === "get" && !throwOnGetError) resolve({});
            else reject(err);
          });
        return;
      }
      const maybePromise = store[method](...args, (result) => {
        if (extApi.runtime?.lastError) {
          if (method === "get" && !throwOnGetError) resolve({});
          else reject(extApi.runtime.lastError);
        } else {
          resolve(result ?? (method === "get" ? {} : undefined));
        }
      });
      if (maybePromise && typeof maybePromise.then === "function") {
        maybePromise
          .then((result) => resolve(result ?? (method === "get" ? {} : undefined)))
          .catch((err) => {
            if (method === "get" && !throwOnGetError) resolve({});
            else reject(err);
          });
      }
    } catch (err) {
      if (method === "get" && !throwOnGetError) resolve({});
      else reject(err);
    }
  });
}

function areaCall(area, method, ...args) {
  return areaCallInternal(area, method, false, ...args);
}

/**
 * Reads keys from chrome.storage.sync (or chrome.storage.local for large wallpaper data).
 */
async function storageGet(keys, { throwOnError = false } = {}) {
  if (keys == null) {
    const [syncData, localData] = await Promise.all([
      areaCallInternal("sync", "get", throwOnError, null),
      areaCallInternal("local", "get", throwOnError, null),
    ]);
    return { ...syncData, ...localData };
  }

  const keyList = Array.isArray(keys) ? keys : [keys];
  const localKeys = keyList.filter((k) => LOCAL_ONLY_KEYS.has(k));
  const syncKeys = keyList.filter((k) => !LOCAL_ONLY_KEYS.has(k));

  const [syncData, localData] = await Promise.all([
    syncKeys.length ? areaCallInternal("sync", "get", throwOnError, syncKeys) : Promise.resolve({}),
    localKeys.length ? areaCallInternal("local", "get", throwOnError, localKeys) : Promise.resolve({}),
  ]);
  return { ...syncData, ...localData };
}

/**
 * Writes items to chrome.storage.sync (or chrome.storage.local for large wallpaper data).
 */
async function storageSet(items) {
  const syncItems = {};
  const localItems = {};
  for (const [k, v] of Object.entries(items || {})) {
    if (LOCAL_ONLY_KEYS.has(k)) localItems[k] = v;
    else syncItems[k] = v;
  }

  const ops = [];
  if (Object.keys(syncItems).length) ops.push(areaCall("sync", "set", syncItems));
  if (Object.keys(localItems).length) ops.push(areaCall("local", "set", localItems));
  await Promise.all(ops);
}

/**
 * Removes keys from chrome.storage.sync / chrome.storage.local.
 */
async function storageRemove(keys) {
  const keyList = Array.isArray(keys) ? keys : [keys];
  const localKeys = keyList.filter((k) => LOCAL_ONLY_KEYS.has(k));
  const syncKeys = keyList.filter((k) => !LOCAL_ONLY_KEYS.has(k));
  const ops = [];
  if (syncKeys.length) ops.push(areaCall("sync", "remove", syncKeys));
  if (localKeys.length) ops.push(areaCall("local", "remove", localKeys));
  await Promise.all(ops);
}

/**
 * Clears both chrome.storage.sync and chrome.storage.local.
 */
async function storageClear() {
  await Promise.all([areaCall("sync", "clear"), areaCall("local", "clear")]);
}

/**
 * Request an optional browser permission if supported.
 */
async function requestOptionalPermission(permissionObj, unsupportedKey) {
  const permApi = extApi.permissions;
  if (!permApi?.request) {
    if (unsupportedKey && typeof alertPrompt === "function") {
      await alertPrompt(t(unsupportedKey));
    }
    return false;
  }
  try {
    // Call permissions.request() synchronously before any await so Firefox preserves the user gesture
    const requestPromise = isFirefox
      ? permApi.request(permissionObj).then((res) => Boolean(res)).catch((err) => {
        console.warn("permissions.request error:", err);
        return false;
      })
      : new Promise((resolve) => {
        permApi.request(permissionObj, (res) => {
          if (extApi?.runtime?.lastError) {
            console.warn("permissions.request error:", extApi.runtime.lastError.message);
            resolve(false);
          } else {
            resolve(Boolean(res));
          }
        });
      });

    const granted = await requestPromise;
    if (!granted && unsupportedKey && typeof alertPrompt === "function") {
      await alertPrompt(t(unsupportedKey));
    }
    return granted;
  } catch (err) {
    console.warn("Permission request failed:", err);
    if (unsupportedKey && typeof alertPrompt === "function") {
      await alertPrompt(t(unsupportedKey));
    }
    return false;
  }
}

const SHORTCUT_SEARCH_KEY = "glassShortcutSearch";
const SHORTCUT_SETTINGS_KEY = "glassShortcutSettings";
const SHORTCUT_ANALYSE_KEY = "glassShortcutAnalyse";
const DEFAULT_SHORTCUTS = {
  [SHORTCUT_SEARCH_KEY]: "Mod+K",
  [SHORTCUT_SETTINGS_KEY]: "Mod+,",
  [SHORTCUT_ANALYSE_KEY]: "Alt+A",
};
const isMacPlatform = /Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent || "");

const frostMarkShortcuts = {
  search: DEFAULT_SHORTCUTS[SHORTCUT_SEARCH_KEY],
  settings: DEFAULT_SHORTCUTS[SHORTCUT_SETTINGS_KEY],
  analyse: DEFAULT_SHORTCUTS[SHORTCUT_ANALYSE_KEY],
};
window.frostMarkShortcuts = frostMarkShortcuts;

function normalizeShortcutKey(key) {
  if (!key) return "";
  if (key === " ") return "Space";
  return key.length === 1 ? key.toUpperCase() : key;
}

const CODE_TO_KEY = {
  Comma: ",",
  Period: ".",
  Slash: "/",
  Semicolon: ";",
  Quote: "'",
  BracketLeft: "[",
  BracketRight: "]",
  Backslash: "\\",
  Minus: "-",
  Equal: "=",
  Backquote: "`",
  Space: "Space",
};

function getShortcutKeyFromEvent(event, isAltGr) {
  const isMacAlt = isMacPlatform && event.altKey;
  if ((isAltGr || isMacAlt) && event.code) {
    if (/^Key[A-Z]$/.test(event.code)) return event.code.slice(3);
    if (/^Digit\d$/.test(event.code)) return event.code.slice(5);
    if (CODE_TO_KEY[event.code]) return CODE_TO_KEY[event.code];
  }
  return normalizeShortcutKey(event.key);
}

function isAltOnlyShortcut(combo) {
  if (!combo || typeof combo !== "string") return false;
  const parts = combo.split("+");
  return parts.includes("Alt") && !parts.includes("Mod");
}

function eventToShortcut(event) {
  const key = event.key;
  if (
    !key ||
    key === "Control" ||
    key === "Meta" ||
    key === "Shift" ||
    key === "Alt" ||
    key === "AltGraph"
  ) {
    return null;
  }
  const isAltGr = Boolean(event.getModifierState?.("AltGraph"));
  const hasMod = (event.ctrlKey && !isAltGr) || event.metaKey;
  const hasAlt = event.altKey || isAltGr;
  const isFnKey = /^F\d{1,2}$/i.test(key);
  if (!hasMod && !hasAlt && !isFnKey) return null;

  const parts = [];
  if (hasMod) parts.push("Mod");
  if (hasAlt) parts.push("Alt");
  if (event.shiftKey) parts.push("Shift");
  parts.push(getShortcutKeyFromEvent(event, isAltGr));
  return parts.join("+");
}

function parseShortcutCombo(combo) {
  if (!combo || typeof combo !== "string") return { modifiers: [], key: "" };
  if (combo === "+") return { modifiers: [], key: "+" };
  if (combo.endsWith("++")) {
    const mods = combo.slice(0, -2).split("+").filter(Boolean);
    return { modifiers: mods, key: "+" };
  }
  const parts = combo.split("+");
  return { modifiers: parts.slice(0, -1), key: parts[parts.length - 1] };
}

function matchesShortcut(event, combo) {
  const { modifiers, key: wantKey } = parseShortcutCombo(combo);
  if (!wantKey) return false;
  const wantMod = modifiers.includes("Mod");
  const wantAlt = modifiers.includes("Alt");
  const wantShift = modifiers.includes("Shift");
  const isAltGr = Boolean(event.getModifierState?.("AltGraph"));
  const hasMod = (event.ctrlKey && !isAltGr) || event.metaKey;
  const hasAlt = event.altKey || isAltGr;
  return (
    hasMod === wantMod &&
    hasAlt === wantAlt &&
    event.shiftKey === wantShift &&
    getShortcutKeyFromEvent(event, isAltGr) === wantKey
  );
}

function formatShortcutLabel(combo) {
  const { modifiers, key } = parseShortcutCombo(combo);
  if (!key) return "";
  return [...modifiers.map((p) => (p === "Mod" ? (isMacPlatform ? "⌘" : "Ctrl") : p)), key].join("+");
}

async function initShortcuts() {
  const data = await storageGet([SHORTCUT_SEARCH_KEY, SHORTCUT_SETTINGS_KEY, SHORTCUT_ANALYSE_KEY]);
  frostMarkShortcuts.search = data[SHORTCUT_SEARCH_KEY] || DEFAULT_SHORTCUTS[SHORTCUT_SEARCH_KEY];
  frostMarkShortcuts.settings = data[SHORTCUT_SETTINGS_KEY] || DEFAULT_SHORTCUTS[SHORTCUT_SETTINGS_KEY];
  frostMarkShortcuts.analyse = data[SHORTCUT_ANALYSE_KEY] || DEFAULT_SHORTCUTS[SHORTCUT_ANALYSE_KEY];
}

if (extApi?.storage?.onChanged) {
  extApi.storage.onChanged.addListener((changes, area) => {
    if (area !== "sync" && area !== "local") return;
    if (changes[SHORTCUT_SEARCH_KEY]) {
      frostMarkShortcuts.search = changes[SHORTCUT_SEARCH_KEY].newValue || DEFAULT_SHORTCUTS[SHORTCUT_SEARCH_KEY];
    }
    if (changes[SHORTCUT_SETTINGS_KEY]) {
      frostMarkShortcuts.settings = changes[SHORTCUT_SETTINGS_KEY].newValue || DEFAULT_SHORTCUTS[SHORTCUT_SETTINGS_KEY];
    }
    if (changes[SHORTCUT_ANALYSE_KEY]) {
      frostMarkShortcuts.analyse = changes[SHORTCUT_ANALYSE_KEY].newValue || DEFAULT_SHORTCUTS[SHORTCUT_ANALYSE_KEY];
    }
  });
}

let shortcutsInitPromise = null;
function ensureShortcutsReady() {
  if (!shortcutsInitPromise) shortcutsInitPromise = initShortcuts();
  return shortcutsInitPromise;
}

document.addEventListener("DOMContentLoaded", () => {
  if (isOverlayMode) {
    document.body.dataset.mode = "overlay";
  } else if (!isSettingsMode && extApi?.tabs?.getCurrent) {
    const applyTabMode = (tab) => {
      if (tab?.id != null) {
        window.isFrostMarkTabMode = true;
        document.body.dataset.mode = "tab";
      }
    };
    try {
      if (isFirefox) {
        Promise.resolve(extApi.tabs.getCurrent()).then(applyTabMode).catch(() => { });
      } else {
        const maybePromise = extApi.tabs.getCurrent((tab) => {
          void extApi.runtime?.lastError;
          applyTabMode(tab);
        });
        if (maybePromise && typeof maybePromise.then === "function") {
          maybePromise.then(applyTabMode).catch(() => { });
        }
      }
    } catch { }
  }
  applyTranslations(document);
  ensureShortcutsReady();
});
