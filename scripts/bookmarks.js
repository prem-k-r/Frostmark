/* Frostmark — Sidebar Bookmarks Manager */

(function () {
  const bookmarkSidebar = document.getElementById("bookmarkSidebar");
  const bookmarkList = document.getElementById("bookmarkList");
  const bookmarkSearch = document.getElementById("bookmarkSearch");
  const bookmarkSearchClearButton = document.getElementById("clearSearchButton");
  const bookmarkViewGrid = document.getElementById("bookmarkViewGrid");
  const bookmarkViewList = document.getElementById("bookmarkViewList");
  const bookmarkGridCheckbox = document.getElementById("bookmarkGridCheckbox");
  const headerAddBookmarkBtn = document.getElementById("headerAddBookmarkBtn");

  // Modal elements
  const editBookmarkModalBackdrop = document.getElementById("editBookmarkModalBackdrop");
  const editBookmarkModal = document.getElementById("editBookmarkModal");
  const editBookmarkName = document.getElementById("editBookmarkName");
  const editBookmarkURL = document.getElementById("editBookmarkURL");
  const editBookmarkFavicon = document.getElementById("editBookmarkFavicon");
  const saveBookmarkChanges = document.getElementById("saveBookmarkChanges");
  const cancelBookmarkEdit = document.getElementById("cancelBookmarkEdit");
  const editBookmarkFolder = document.getElementById("editBookmarkFolder");
  const folderDropdown = document.getElementById("folderDropdown");
  const folderDropdownBtn = document.getElementById("folderDropdownBtn");
  const folderDropdownText = document.getElementById("folderDropdownText");
  const folderDropdownMenu = document.getElementById("folderDropdownMenu");
  const newBookmarkFolderButton = document.getElementById("newBookmarkFolderButton");
  const newBookmarkFolderRow = document.getElementById("newBookmarkFolderRow");
  const newBookmarkFolderName = document.getElementById("newBookmarkFolderName");
  const createBookmarkFolderButton = document.getElementById("createBookmarkFolder");
  const cancelBookmarkFolderButton = document.getElementById("cancelBookmarkFolder");
  const newBookmarkFolderHint = document.getElementById("newBookmarkFolderHint");

  // Menus & controls
  const bookmarkMenuButton = document.getElementById("bookmarkMenuButton");
  const bookmarkMenu = document.getElementById("bookmarkMenu");
  const bookmarkMenuAddBookmark = document.getElementById("bookmarkMenuAddBookmark");
  const bookmarkMenuAddFolder = document.getElementById("bookmarkMenuAddFolder");
  const bookmarkMenuAddReadingList = document.getElementById("bookmarkMenuAddReadingList");
  const bookmarkMenuAddSelectedReadingList = document.getElementById("bookmarkMenuAddSelectedReadingList");
  const bookmarkMenuSelectDelete = document.getElementById("bookmarkMenuSelectDelete");
  const deleteHistoryModalBackdrop = document.getElementById("deleteHistoryModalBackdrop");
  const cancelDeleteHistory = document.getElementById("cancelDeleteHistory");
  const confirmDeleteHistory = document.getElementById("confirmDeleteHistory");
  const bookmarkSelectionBar = document.getElementById("bookmarkSelectionBar");
  const bookmarkSelectionCount = document.getElementById("bookmarkSelectionCount");
  const bookmarkSelectionClear = document.getElementById("bookmarkSelectionClear");
  const bookmarkSelectionCancel = document.getElementById("bookmarkSelectionCancel");
  const bookmarkSelectionDelete = document.getElementById("bookmarkSelectionDelete");
  const bookmarkToast = document.getElementById("bookmarkToast");
  const bookmarkToastText = document.getElementById("bookmarkToastText");
  let bookmarkToastTimer = null;
  const bookmarkMostVisitedCountRow = document.getElementById("bookmarkMostVisitedCountRow");
  const bookmarkMostVisitedCountEls = document.querySelectorAll(".bm-most-visited-count");
  const bookmarkMostVisitedMinusEls = document.querySelectorAll(".bm-most-visited-minus");
  const bookmarkMostVisitedPlusEls = document.querySelectorAll(".bm-most-visited-plus");
  const bookmarkRecentCountRow = document.getElementById("bookmarkRecentCountRow");
  const bookmarkRecentCountEls = document.querySelectorAll(".bm-recent-count");
  const bookmarkRecentMinusEls = document.querySelectorAll(".bm-recent-minus");
  const bookmarkRecentPlusEls = document.querySelectorAll(".bm-recent-plus");
  const bookmarkItemMenu = document.getElementById("bookmarkItemMenu");
  const bookmarkRecentMenu = document.getElementById("bookmarkRecentMenu");
  const bookmarkMostVisitedMenu = document.getElementById("bookmarkMostVisitedMenu");
  const bookmarkHistoryMenu = document.getElementById("bookmarkHistoryMenu");
  const bookmarkHistoryCountRow = document.getElementById("bookmarkHistoryCountRow");
  const bookmarkHistoryCountEls = document.querySelectorAll(".bm-history-count");
  const bookmarkHistoryMinusEls = document.querySelectorAll(".bm-history-minus");
  const bookmarkHistoryPlusEls = document.querySelectorAll(".bm-history-plus");
  const bookmarkHistorySearchCountRow = document.getElementById("bookmarkHistorySearchCountRow");
  const bookmarkHistorySearchCountEls = document.querySelectorAll(".bm-history-search-count");
  const bookmarkHistorySearchMinusEls = document.querySelectorAll(".bm-history-search-minus");
  const bookmarkHistorySearchPlusEls = document.querySelectorAll(".bm-history-search-plus");
  const bookmarkFavoritesMenu = document.getElementById("bookmarkFavoritesMenu");
  const bookmarkReadingListMenu = document.getElementById("bookmarkReadingListMenu");
  const bookmarkFoldersMenu = document.getElementById("bookmarkFoldersMenu");
  const bookmarkMenuOpenInNewTab = document.getElementById("bookmarkMenuOpenInNewTab");
  const foldersMenuShowFolderCount = document.getElementById("foldersMenuShowFolderCount");
  const bookmarkFavoriteActionLabel = document.getElementById("bookmarkFavoriteActionLabel");
  const bookmarkReadingActionLabel = document.getElementById("bookmarkReadingActionLabel");
  const bookmarkReadingActionIcon = document.getElementById("bookmarkReadingActionIcon");
  const bookmarkSortButtons = Array.from(document.querySelectorAll(".bookmark-sort-button"));

  // Storage keys
  const KEYS = {
    SORT_METHOD: "bookmarkSortMethod",
    GRID_VIEW: "bookmarkGridView",
    FAVORITES: "bookmarkFavorites",
    SHOW_RECENT: "bookmarkShowRecent",
    SHOW_FAVORITES: "bookmarkShowFavorites",
    SHOW_READING_LIST: "bookmarkShowReadingList",
    SHOW_HISTORY: "bookmarkShowHistory",
    SHOW_FOLDER_COUNT: "bookmarkShowFolderCount",
    SHOW_MOST_VISITED: "bookmarkShowMostVisited",
    RECENT_COUNT: "bookmarkRecentCount",
    MOST_VISITED_COUNT: "bookmarkMostVisitedCount",
    HISTORY_COUNT: "bookmarkHistoryCount",
    HISTORY_SEARCH_COUNT: "bookmarkHistorySearchCount",
    OPEN_IN_NEW_TAB: "openInNewTab",
  };

  const BOOKMARK_SORT_METHODS = ["default", "title", "title-desc", "date", "date-desc"];
  const RECENT_COUNT_DEFAULT = 8;
  const RECENT_COUNT_MIN = 1;
  const RECENT_COUNT_MAX = 20;
  const MOST_VISITED_DEFAULT = 5;
  const MOST_VISITED_MIN = 1;
  const MOST_VISITED_MAX = 10;
  const HISTORY_COUNT_DEFAULT = 12;
  const HISTORY_COUNT_MIN = 0;
  const HISTORY_COUNT_MAX = 100;
  const HISTORY_SEARCH_COUNT_DEFAULT = 30;
  const HISTORY_SEARCH_COUNT_MIN = 1;
  const HISTORY_SEARCH_COUNT_MAX = 100;
  const HISTORY_SEARCH_COUNT_ALL = 10000;
  const OPEN_ALL_CONFIRM_THRESHOLD = 15;

  // State
  const state = {
    sortMethod: "default",
    gridView: false,
    favoriteIds: [],
    showRecent: true,
    showFavorites: true,
    showReadingList: false,
    showHistory: false,
    showFolderCount: false,
    showMostVisited: false,
    recentCount: RECENT_COUNT_DEFAULT,
    mostVisitedCount: MOST_VISITED_DEFAULT,
    historyCount: HISTORY_COUNT_DEFAULT,
    historySearchCount: HISTORY_SEARCH_COUNT_DEFAULT,
    openInNewTab: false,
  };

  let currentBookmarkId = null;
  let editBookmarkOriginalParentId = null;
  let bookmarkFolderLoadToken = 0;
  let bookmarkItemMenuNode = null;
  let bookmarkItemMenuAnchor = null;
  let bookmarkRootId = null;
  let bookmarkModalMode = "edit";
  let bookmarkLoadToken = 0;
  let historySearchToken = 0;
  let defaultHistoryItems = [];
  let bookmarkMenuIgnoreScrollUntil = 0;
  let bookmarkVisibleFavoriteIds = [];
  let bookmarkSyncTimer = 0;
  let historySyncTimer = 0;
  let bookmarkSearchTimer = 0;
  let modalFaviconTimer = 0;
  let listenersAttached = false;
  let readingListListenersAttached = false;
  let historyListenersAttached = false;
  let tabListenersAttached = false;

  const bookmarkCollapsedFolders = new Set(["readingList/rl-read"]);
  const bookmarkCollapsedSections = new Set();
  const bookmarkNodeMap = new Map();

  const bookmarksAPI = extApi?.bookmarks;

  const BOOKMARK_UNKNOWN_ICON = (() => {
    const sym = document.getElementById("bmi-offline");
    const inner = sym ? sym.innerHTML.trim() : "";
    return (
      "data:image/svg+xml," +
      encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">${inner}</svg>`
      )
    );
  })();
  if (editBookmarkFavicon) editBookmarkFavicon.src = BOOKMARK_UNKNOWN_ICON;

  // ---- API Helpers ----
  function bookmarksCall(method, ...args) {
    if (!bookmarksAPI?.[method]) return Promise.reject(new Error("Bookmarks API unavailable"));
    if (isFirefox) return bookmarksAPI[method](...args);
    return new Promise((resolve, reject) => {
      bookmarksAPI[method](...args, (result) => {
        if (chrome.runtime.lastError) reject(chrome.runtime.lastError);
        else resolve(result);
      });
    });
  }

  function bmIcon(name, extraClass = "") {
    return `<svg class="bm-icon ${extraClass}" viewBox="0 0 52 52" aria-hidden="true"><use href="#bmi-${name}"></use></svg>`;
  }

  function bmPrettyUrl(url) {
    return url.replace(/^https?:\/\//i, "").replace(/\/$/, "");
  }

  function bmHost(url) {
    try {
      return new URL(url).hostname.replace(/^www\./i, "") || url;
    } catch {
      return url;
    }
  }

  function normalizeBookmarkUrl(raw) {
    const hasScheme =
      /^[a-z][a-z0-9+.-]*:\/\//i.test(raw) ||
      /^(about|mailto|data|javascript|view-source|file):/i.test(raw);
    return hasScheme ? raw : "https://" + raw;
  }

  function toBookmarkHref(url) {
    try {
      return new URL(url).href;
    } catch {
      return null;
    }
  }

  // ---- Favorites ----
  function saveFavoriteIds(ids) {
    state.favoriteIds = [...new Set(ids.map(String))];
    return storageSet({ [KEYS.FAVORITES]: state.favoriteIds });
  }

  function isFavorite(id) {
    return state.favoriteIds.includes(String(id));
  }

  async function toggleFavorite(id) {
    const strId = String(id);
    const next = isFavorite(strId)
      ? state.favoriteIds.filter((x) => x !== strId)
      : [...state.favoriteIds, strId];
    await saveFavoriteIds(next);
  }

  function collectFavoriteNodes(rootNodes) {
    if (!state.favoriteIds.length) return [];
    const wanted = new Set(state.favoriteIds);
    const found = new Map();
    const walk = (nodes) =>
      nodes.forEach((n) => {
        if (wanted.has(String(n.id)) && (n.url || n.children)) found.set(String(n.id), n);
        if (n.children) walk(n.children);
      });
    walk(rootNodes);

    if (found.size !== state.favoriteIds.length) {
      saveFavoriteIds(state.favoriteIds.filter((id) => found.has(id)));
    }
    return state.favoriteIds.filter((id) => found.has(id)).map((id) => found.get(id));
  }

  async function moveFavorite(id, delta) {
    const visible = [...bookmarkVisibleFavoriteIds];
    const from = visible.indexOf(String(id));
    const to = from + delta;
    if (from < 0 || to < 0 || to >= visible.length) return;
    [visible[from], visible[to]] = [visible[to], visible[from]];

    const slots = new Set(bookmarkVisibleFavoriteIds);
    let next = 0;
    await saveFavoriteIds(state.favoriteIds.map((x) => (slots.has(x) ? visible[next++] : x)));
  }

  // ---- Listeners ----
  let selectionMode = false;
  let selectionScope = "folders";
  let selectionEnteredByLongPress = false;
  const selectedBookmarkIds = new Set();
  let isBatchDeleting = false;
  let isBatchImporting = false;
  let bookmarkSyncSkippedDuringBatch = false;
  let suppressNextSelectionClick = false;

  function scheduleBookmarkSync() {
    if (isBatchDeleting || isBatchImporting) {
      bookmarkSyncSkippedDuringBatch = true;
      return;
    }
    clearTimeout(bookmarkSyncTimer);
    bookmarkSyncTimer = setTimeout(() => loadBookmarks(), 150);
  }

  function scheduleReadingListSync() {
    if (bookmarkMenu?.classList.contains("open")) {
      syncHeaderReadingListButtons();
    }
    if (!state.showReadingList) return;
    scheduleBookmarkSync();
  }

  function scheduleHistorySync() {
    if (!state.showHistory || !extApi?.history?.search) return;
    clearTimeout(historySyncTimer);
    historySyncTimer = setTimeout(async () => {
      const term = bookmarkSearch?.value.trim().toLowerCase() || "";
      if (term) {
        await searchFullHistory(term);
        return;
      }
      if (state.historyCount <= 0) {
        defaultHistoryItems = [];
        if (!bookmarkSearch?.value.trim()) {
          renderHistorySectionItems([], { isSearch: false });
          updateDraggableState();
        }
        return;
      }
      try {
        const items = await fetchHistoryItems("", state.historyCount);
        defaultHistoryItems = items;
        if (!bookmarkSearch?.value.trim()) {
          renderHistorySectionItems(items, { isSearch: false });
          updateDraggableState();
        }
      } catch (err) {
        console.warn("Unable to refresh history:", err);
      }
    }, 150);
  }

  function attachBookmarkListeners() {
    if (listenersAttached || !bookmarksAPI) return;
    ["onCreated", "onRemoved", "onChanged", "onMoved"].forEach((eventName) => {
      bookmarksAPI[eventName]?.addListener(scheduleBookmarkSync);
    });
    extApi?.storage?.onChanged?.addListener((changes) => {
      if (!changes[KEYS.FAVORITES]) return;
      const next = Array.isArray(changes[KEYS.FAVORITES].newValue)
        ? changes[KEYS.FAVORITES].newValue.map(String)
        : [];
      if (
        next.length === state.favoriteIds.length &&
        next.every((id, index) => id === state.favoriteIds[index])
      ) {
        return;
      }
      state.favoriteIds = next;
      scheduleBookmarkSync();
    });
    listenersAttached = true;
  }

  function attachReadingListListeners() {
    if (readingListListenersAttached || !isChromiumBased || isOpera || !chrome?.readingList) return;
    ["onEntryAdded", "onEntryUpdated", "onEntryRemoved"].forEach((eventName) => {
      chrome.readingList[eventName]?.addListener(scheduleReadingListSync);
    });
    readingListListenersAttached = true;
  }

  function attachHistoryListeners() {
    if (historyListenersAttached || !extApi?.history) return;
    ["onVisited", "onVisitRemoved"].forEach((eventName) => {
      extApi.history[eventName]?.addListener(scheduleHistorySync);
    });
    historyListenersAttached = true;
  }

  function attachTabListeners() {
    if (tabListenersAttached || !extApi?.tabs) return;
    const syncIfMenuOpen = () => {
      if (bookmarkMenu?.classList.contains("open") && !selectionMode) {
        syncHeaderReadingListButtons();
      }
    };
    extApi.tabs.onActivated?.addListener(syncIfMenuOpen);
    extApi.tabs.onUpdated?.addListener((_tabId, changeInfo, tab) => {
      if (tab?.active && (changeInfo.url || changeInfo.status === "complete")) {
        syncIfMenuOpen();
      }
    });
    extApi.windows?.onFocusChanged?.addListener(syncIfMenuOpen);
    tabListenersAttached = true;
  }
  attachTabListeners();

  function showToast(message, duration = 2200) {
    if (!bookmarkToast || !bookmarkToastText || !message) return;
    clearTimeout(bookmarkToastTimer);
    bookmarkToastText.textContent = message;
    bookmarkToast.classList.add("visible");
    bookmarkToastTimer = setTimeout(() => {
      bookmarkToast.classList.remove("visible");
    }, duration);
  }

  // ---- Menu Helpers ----
  function closeBookmarkMenu() {
    bookmarkMenu.classList.remove("open");
    bookmarkMenuButton.setAttribute("aria-expanded", "false");
  }

  function closeBookmarkItemMenu() {
    bookmarkItemMenu.classList.remove("open");
    bookmarkRecentMenu.classList.remove("open");
    bookmarkMostVisitedMenu.classList.remove("open");
    bookmarkHistoryMenu.classList.remove("open");
    bookmarkFavoritesMenu.classList.remove("open");
    bookmarkReadingListMenu.classList.remove("open");
    bookmarkFoldersMenu?.classList.remove("open");
    bookmarkItemMenuAnchor?.classList.remove("active");
    bookmarkItemMenuAnchor = null;
    bookmarkItemMenuNode = null;
  }

  function closeBookmarkMenus() {
    closeBookmarkMenu();
    closeBookmarkItemMenu();
  }

  const bookmarkAllMenus = [
    bookmarkMenu,
    bookmarkItemMenu,
    bookmarkRecentMenu,
    bookmarkMostVisitedMenu,
    bookmarkHistoryMenu,
    bookmarkFavoritesMenu,
    bookmarkReadingListMenu,
    bookmarkFoldersMenu,
  ];

  function getBookmarkMenuItems(menu) {
    return Array.from(menu.querySelectorAll('button, input[type="checkbox"]')).filter(
      (el) => !el.disabled && !el.hidden && el.offsetParent !== null
    );
  }

  function focusBookmarkMenuItem(menu) {
    getBookmarkMenuItems(menu)[0]?.focus({ preventScroll: true });
  }

  function closeBookmarkMenusAndRestoreFocus() {
    const target = bookmarkMenu.classList.contains("open") ? bookmarkMenuButton : bookmarkItemMenuAnchor;
    closeBookmarkMenus();
    if (target?.isConnected) target.focus({ preventScroll: true });
  }

  bookmarkAllMenus.forEach((menu) =>
    menu.addEventListener("keydown", function (event) {
      if (
        event.target instanceof HTMLElement &&
        event.target.matches('input[type="number"], input[type="text"]') &&
        ["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)
      ) {
        return;
      }
      const items = getBookmarkMenuItems(menu);
      const index = items.indexOf(document.activeElement);
      let next;
      switch (event.key) {
        case "ArrowDown":
          next = items[(index + 1) % items.length];
          break;
        case "ArrowUp":
          next = items[(index - 1 + items.length) % items.length];
          break;
        case "Home":
          next = items[0];
          break;
        case "End":
          next = items[items.length - 1];
          break;
        case "Escape":
        case "Tab":
          event.preventDefault();
          event.stopPropagation();
          closeBookmarkMenusAndRestoreFocus();
          return;
        default:
          return;
      }
      event.preventDefault();
      event.stopPropagation();
      next?.focus({ preventScroll: true });
    })
  );

  function updateRecentCountUI() {
    const count = state.recentCount;
    bookmarkRecentCountEls.forEach((el) => {
      el.textContent = String(count);
    });
    const recentShown = state.showRecent;
    bookmarkRecentMinusEls.forEach((button) => {
      button.disabled = !recentShown || count <= RECENT_COUNT_MIN;
    });
    bookmarkRecentPlusEls.forEach((button) => {
      button.disabled = !recentShown || count >= RECENT_COUNT_MAX;
    });
    bookmarkRecentCountRow?.classList.toggle("disabled", !recentShown);
  }

  function updateMostVisitedCountUI() {
    const count = state.mostVisitedCount;
    bookmarkMostVisitedCountEls.forEach((el) => {
      el.textContent = String(count);
    });
    const mvShown = state.showMostVisited;
    bookmarkMostVisitedMinusEls.forEach((button) => {
      button.disabled = !mvShown || count <= MOST_VISITED_MIN;
    });
    bookmarkMostVisitedPlusEls.forEach((button) => {
      button.disabled = !mvShown || count >= MOST_VISITED_MAX;
    });
    bookmarkMostVisitedCountRow?.classList.toggle("disabled", !mvShown);
  }

  function updateHistoryCountUI() {
    const count = state.historyCount;
    const histShown = state.showHistory;
    bookmarkHistoryCountEls.forEach((el) => {
      if (el.tagName === "INPUT") {
        el.value = String(count);
        el.disabled = !histShown;
      } else {
        el.textContent = String(count);
      }
    });
    bookmarkHistoryMinusEls.forEach((button) => {
      button.disabled = !histShown || count <= HISTORY_COUNT_MIN;
    });
    bookmarkHistoryPlusEls.forEach((button) => {
      button.disabled = !histShown || count >= HISTORY_COUNT_MAX;
    });
    bookmarkHistoryCountRow?.classList.toggle("disabled", !histShown);
  }

  function updateHistorySearchCountUI() {
    const count = state.historySearchCount;
    const isAll = count >= HISTORY_SEARCH_COUNT_ALL;
    const displayValue = isAll ? "∞" : String(count);
    const histShown = state.showHistory;
    bookmarkHistorySearchCountEls.forEach((el) => {
      if (el.tagName === "INPUT") {
        el.value = displayValue;
        el.disabled = !histShown;
      } else {
        el.textContent = displayValue;
      }
    });
    bookmarkHistorySearchMinusEls.forEach((button) => {
      button.disabled = !histShown || count <= HISTORY_SEARCH_COUNT_MIN;
    });
    bookmarkHistorySearchPlusEls.forEach((button) => {
      button.disabled = !histShown || isAll;
    });
    bookmarkHistorySearchCountRow?.classList.toggle("disabled", !histShown);
  }

  function syncMenuControlsFromState() {
    bookmarkGridCheckbox.checked = state.gridView;
    if (bookmarkMenuOpenInNewTab) bookmarkMenuOpenInNewTab.checked = state.openInNewTab;
    updateRecentCountUI();
    updateMostVisitedCountUI();
    updateHistoryCountUI();
    updateHistorySearchCountUI();
    updateSortButtons();
    updateViewButtons();
  }

  bookmarkMenuButton.addEventListener("click", function (event) {
    event.stopPropagation();
    closeBookmarkItemMenu();
    const isOpen = bookmarkMenu.classList.toggle("open");
    bookmarkMenuButton.setAttribute("aria-expanded", String(isOpen));
    if (isOpen) {
      if (bookmarkMenuOpenInNewTab) bookmarkMenuOpenInNewTab.checked = state.openInNewTab;
      const canReadingList = isChromiumBased && !isOpera;
      bookmarkMenu.classList.toggle("can-reading-list", canReadingList);
      bookmarkMenu.classList.toggle("is-selection-menu", selectionMode);
      bookmarkMenu.classList.toggle("is-rl-selection-menu", selectionMode && selectionScope === "readingList");
      if (selectionMode) {
        syncOpenAllMenuButtons(bookmarkMenu, getSelectedBookmarkUrls(), null, true);
        if (selectionScope === "readingList") {
          syncReadingListSelectionMenu(bookmarkMenu);
        }
      }
      if (canReadingList && selectionScope !== "readingList") {
        syncHeaderReadingListButtons();
      }
      if (!selectionMode) {
        syncHeaderSectionToggleButtons();
      }
      focusBookmarkMenuItem(bookmarkMenu);
    }
  });

  bookmarkMenu?.addEventListener("click", async function (event) {
    const rlActionBtn = event.target.closest("[data-rl-action]");
    if (rlActionBtn && !rlActionBtn.disabled) {
      event.stopPropagation();
      closeBookmarkMenu();
      await handleReadingListSelectionAction(rlActionBtn.dataset.rlAction);
      return;
    }
    const sectionToggleBtn = event.target.closest(".bm-action-non-selection[data-action]");
    if (sectionToggleBtn) {
      const action = sectionToggleBtn.dataset.action;
      if (action === "expandAllSections" || action === "collapseAllSections") {
        event.stopPropagation();
        closeBookmarkMenu();
        setAllSectionsExpanded(action === "expandAllSections");
        return;
      }
    }
    const actionBtn = event.target.closest(".bm-action-open-selected[data-action]");
    if (!actionBtn || actionBtn.disabled) return;
    const spec = OPEN_ALL_SECTION_ACTIONS.find((item) => item.action === actionBtn.dataset.action);
    if (!spec) return;
    event.stopPropagation();
    closeBookmarkMenu();
    await openUrlsInMode(getSelectedBookmarkUrls(), spec.mode);
  });

  bookmarkMenuAddBookmark?.addEventListener("click", function () {
    closeBookmarkMenu();
    openBookmarkModal("add", null, null, bookmarkMenuButton);
  });

  bookmarkMenuAddFolder?.addEventListener("click", function () {
    closeBookmarkMenu();
    openBookmarkModal("addFolder", null, null, bookmarkMenuButton);
  });

  let headerReadingListSyncToken = 0;

  async function syncHeaderReadingListButtons() {
    if (!(isChromiumBased && !isOpera)) return;
    const token = ++headerReadingListSyncToken;
    if (selectionMode) {
      if (!bookmarkMenuAddSelectedReadingList) return;
      const items = getSelectedReadingListItems();
      const span = bookmarkMenuAddSelectedReadingList.querySelector("span");
      if (span) {
        span.textContent =
          t("addSelectedToReadingListCount", [String(items.length)]) || `Add selected (${items.length}) to reading list`;
      }
      bookmarkMenuAddSelectedReadingList.disabled = items.length === 0;
      if (items.length > 0 && chrome?.readingList?.query) {
        try {
          const entries = await chrome.readingList.query({});
          if (token !== headerReadingListSyncToken || !bookmarkMenu?.classList.contains("open") || !selectionMode) return;
          const existingUrls = new Set((entries || []).map((e) => e.url));
          const hasAddable = items.some((item) => !existingUrls.has(item.url));
          bookmarkMenuAddSelectedReadingList.disabled = !hasAddable;
        } catch { }
      }
      return;
    }
    if (!bookmarkMenuAddReadingList) return;
    bookmarkMenuAddReadingList.disabled = false;
    if (!extApi?.tabs?.query) return;
    const tab = await getActiveTabInfo();
    if (token !== headerReadingListSyncToken || !bookmarkMenu?.classList.contains("open") || selectionMode) return;
    if (typeof tab?.url !== "string") return;
    if (!/^https?:\/\//i.test(tab.url)) {
      bookmarkMenuAddReadingList.disabled = true;
      return;
    }
    if (chrome?.readingList?.query) {
      try {
        const matches = await chrome.readingList.query({ url: tab.url });
        if (token !== headerReadingListSyncToken || !bookmarkMenu?.classList.contains("open") || selectionMode) return;
        bookmarkMenuAddReadingList.disabled = Boolean(matches?.length);
      } catch { }
    }
  }

  bookmarkMenuAddReadingList?.addEventListener("click", async function () {
    if (bookmarkMenuAddReadingList.disabled) return;
    closeBookmarkMenu();
    const hasReadingList = await ensureReadingListPermission();
    if (!hasReadingList) return;
    const hasTabs = await requestOptionalPermission({ permissions: ["tabs"] });
    if (!hasTabs) return;
    const tab = await getActiveTabInfo();
    if (!tab?.url || !/^https?:\/\//i.test(tab.url)) return;
    try {
      const existing = await chrome.readingList.query({ url: tab.url });
      if (existing?.length) return;
      await chrome.readingList.addEntry({
        title: tab.title || bmHost(tab.url) || tab.url,
        url: tab.url,
        hasBeenRead: false,
      });
      loadBookmarks();
      showToast(t("toastAddedToReadingList") || "Added to reading list");
    } catch (err) {
      console.warn("Unable to add current tab to reading list:", err);
    }
  });

  bookmarkMenuAddSelectedReadingList?.addEventListener("click", async function () {
    if (bookmarkMenuAddSelectedReadingList.disabled) return;
    const items = getSelectedReadingListItems();
    if (!items.length) return;
    closeBookmarkMenu();
    const hasReadingList = await ensureReadingListPermission();
    if (!hasReadingList) return;
    try {
      const entries = await chrome.readingList.query({});
      const existingUrls = new Set((entries || []).map((e) => e.url));
      const toAdd = items.filter((item) => !existingUrls.has(item.url));
      if (!toAdd.length) return;
      const results = await Promise.allSettled(
        toAdd.map((item) =>
          chrome.readingList.addEntry({
            title: item.title,
            url: item.url,
            hasBeenRead: false,
          })
        )
      );
      const addedCount = results.filter((r) => r.status === "fulfilled").length;
      if (addedCount > 0) {
        loadBookmarks();
        showToast(tPlural("toastAddedToReadingListCount", addedCount, [String(addedCount)]));
      }
    } catch (err) {
      console.warn("Unable to add selected bookmarks to reading list:", err);
    }
  });

  function getSelectedUniqueReadingListItems() {
    const seen = new Set();
    const items = [];
    getSelectedBookmarkNodes().forEach((node) => {
      if (!node.isReadingList || !node.url || seen.has(node.url)) return;
      seen.add(node.url);
      items.push(node);
    });
    return items;
  }

  function syncReadingListSelectionMenu(menuEl = bookmarkMenu) {
    if (!menuEl || !selectionMode || selectionScope !== "readingList") return;
    const items = getSelectedUniqueReadingListItems();
    const unreadCount = items.filter((item) => !item.hasBeenRead).length;
    const readCount = items.filter((item) => item.hasBeenRead).length;
    const specs = [
      {
        action: "markRead",
        count: unreadCount,
        label: t("markSelectedReadCount", [String(unreadCount)]) || `Mark selected (${unreadCount}) as read`,
      },
      {
        action: "markUnread",
        count: readCount,
        label: t("markSelectedUnreadCount", [String(readCount)]) || `Mark selected (${readCount}) as unread`,
      },
      {
        action: "addBookmarks",
        count: items.length,
        label: t("addSelectedToBookmarksCount", [String(items.length)]) || `Add selected (${items.length}) to bookmarks`,
      },
    ];
    specs.forEach(({ action, count, label }) => {
      const btn = menuEl.querySelector(`[data-rl-action="${action}"]`);
      if (!btn) return;
      btn.disabled = count === 0;
      const span = btn.querySelector("span");
      if (span) span.textContent = label;
    });
  }

  async function handleReadingListSelectionAction(action) {
    if (action === "markRead" || action === "markUnread") {
      if (!chrome?.readingList?.updateEntry) return;
      const markRead = action === "markRead";
      const targets = getSelectedUniqueReadingListItems().filter((item) => Boolean(item.hasBeenRead) !== markRead);
      if (!targets.length) return;
      const results = await Promise.allSettled(
        targets.map((item) => chrome.readingList.updateEntry({ url: item.url, hasBeenRead: markRead }))
      );
      const updatedCount = results.filter((r) => r.status === "fulfilled").length;
      if (updatedCount > 0) {
        loadBookmarks();
        showToast(t(markRead ? "toastMarkedAsRead" : "toastMarkedAsUnread") || (markRead ? "Marked as read" : "Marked as unread"));
      }
      return;
    }

    if (action === "addBookmarks") {
      if (!bookmarksAPI?.create) return;
      const items = getSelectedUniqueReadingListItems();
      if (!items.length) return;
      try {
        const tree = await bookmarksCall("getTree");
        const parentId = findDefaultBookmarkFolder(tree[0]?.children || [])?.id;
        const results = await Promise.allSettled(
          items.map((item) => {
            const details = { title: item.title || bmHost(item.url) || item.url, url: item.url };
            if (parentId) details.parentId = parentId;
            return bookmarksCall("create", details);
          })
        );
        const addedCount = results.filter((r) => r.status === "fulfilled").length;
        if (addedCount > 0) {
          loadBookmarks();
          showToast(tPlural("toastAddedToBookmarksCount", addedCount, [String(addedCount)]));
        }
      } catch (err) {
        console.warn("Unable to add selected reading list items to bookmarks:", err);
      }
    }
  }

  bookmarkMenuSelectDelete?.addEventListener("click", function () {
    closeBookmarkMenu();
    enterSelectionMode();
  });

  bookmarkSelectionClear?.addEventListener("click", function () {
    selectedBookmarkIds.clear();
    syncSelectionUI();
  });

  bookmarkSelectionCancel?.addEventListener("click", function () {
    exitSelectionMode();
  });

  bookmarkSelectionDelete?.addEventListener("click", function () {
    deleteSelectedBookmarks();
  });

  async function getActiveTabInfo() {
    if (!extApi?.tabs?.query) return null;
    try {
      const tabs = isFirefox
        ? await extApi.tabs.query({ active: true, lastFocusedWindow: true })
        : await new Promise((resolve) => extApi.tabs.query({ active: true, lastFocusedWindow: true }, resolve));
      return tabs?.[0] || null;
    } catch {
      return null;
    }
  }

  headerAddBookmarkBtn?.addEventListener("click", async function () {
    const granted = await requestOptionalPermission({ permissions: ["tabs"] });
    closeBookmarkMenus();
    const tab = granted ? await getActiveTabInfo() : null;
    openBookmarkModal(
      "add",
      tab?.url ? { title: tab.title || "", url: tab.url, favIconUrl: tab.favIconUrl || "" } : null
    );
  });

  async function ensureReadingListPermission() {
    if (!isChromiumBased || isOpera) {
      await alertPrompt(t("readingListUnsupported"));
      return false;
    }
    const granted = await requestOptionalPermission({ permissions: ["readingList"] }, "readingListUnsupported");
    if (!granted) return false;
    if (chrome.readingList?.query) {
      attachReadingListListeners();
      return true;
    }
    await alertPrompt(t("readingListUnsupported"));
    return false;
  }

  async function ensureTopSitesPermission() {
    if (extApi?.topSites?.get) return true;
    const granted = await requestOptionalPermission({ permissions: ["topSites"] }, "mostVisitedUnsupported");
    if (!granted) return false;
    if (extApi?.topSites?.get) return true;
    await alertPrompt(t("mostVisitedUnsupported"));
    return false;
  }

  async function ensureHistoryPermission() {
    if (extApi?.history?.search) {
      attachHistoryListeners();
      return true;
    }
    const granted = await requestOptionalPermission({ permissions: ["history"] }, "historyUnsupported");
    if (!granted) return false;
    if (extApi?.history?.search) {
      attachHistoryListeners();
      return true;
    }
    await alertPrompt(t("historyUnsupported"));
    return false;
  }

  async function setHistoryCount(count) {
    if (!state.showHistory) return;
    state.historyCount = Math.min(HISTORY_COUNT_MAX, Math.max(HISTORY_COUNT_MIN, count));
    await storageSet({ [KEYS.HISTORY_COUNT]: state.historyCount });
    updateHistoryCountUI();
    loadBookmarks();
  }

  function bindCountInput(els, getCount, setCount, { format = String, parse = (val) => parseInt(val, 10) } = {}) {
    els.forEach((el) => {
      if (el.tagName !== "INPUT") return;
      el.addEventListener("focus", () => el.select());
      el.addEventListener("change", () => {
        const parsed = parse(el.value.trim());
        if (Number.isFinite(parsed)) setCount(parsed);
        else el.value = format(getCount());
      });
      el.addEventListener("keydown", (event) => {
        if (event.key === "Enter") {
          event.preventDefault();
          el.blur();
        }
      });
    });
  }

  function normalizeHistorySearchCount(count) {
    if (count > HISTORY_SEARCH_COUNT_MAX) return HISTORY_SEARCH_COUNT_ALL;
    return Math.max(HISTORY_SEARCH_COUNT_MIN, count);
  }

  async function setHistorySearchCount(count) {
    if (!state.showHistory) return;
    state.historySearchCount = normalizeHistorySearchCount(count);
    await storageSet({ [KEYS.HISTORY_SEARCH_COUNT]: state.historySearchCount });
    updateHistorySearchCountUI();
    const term = bookmarkSearch.value.trim().toLowerCase();
    if (term) searchFullHistory(term);
  }

  bookmarkHistoryMinusEls.forEach((b) =>
    b.addEventListener("click", () => setHistoryCount(state.historyCount - 1))
  );
  bookmarkHistoryPlusEls.forEach((b) =>
    b.addEventListener("click", () => setHistoryCount(state.historyCount + 1))
  );
  bindCountInput(bookmarkHistoryCountEls, () => state.historyCount, setHistoryCount);

  bookmarkHistorySearchMinusEls.forEach((b) =>
    b.addEventListener("click", () => {
      const next =
        state.historySearchCount >= HISTORY_SEARCH_COUNT_ALL
          ? HISTORY_SEARCH_COUNT_MAX
          : state.historySearchCount - 1;
      setHistorySearchCount(next);
    })
  );
  bookmarkHistorySearchPlusEls.forEach((b) =>
    b.addEventListener("click", () => setHistorySearchCount(state.historySearchCount + 1))
  );
  bindCountInput(bookmarkHistorySearchCountEls, () => state.historySearchCount, setHistorySearchCount, {
    format: (count) => (count >= HISTORY_SEARCH_COUNT_ALL ? "∞" : String(count)),
    parse: (val) => (val === "∞" ? HISTORY_SEARCH_COUNT_ALL : parseInt(val, 10)),
  });

  async function setMostVisitedCount(count) {
    if (!state.showMostVisited) return;
    state.mostVisitedCount = Math.min(MOST_VISITED_MAX, Math.max(MOST_VISITED_MIN, count));
    await storageSet({ [KEYS.MOST_VISITED_COUNT]: state.mostVisitedCount });
    updateMostVisitedCountUI();
    loadBookmarks();
  }

  bookmarkMostVisitedMinusEls.forEach((b) =>
    b.addEventListener("click", () => setMostVisitedCount(state.mostVisitedCount - 1))
  );
  bookmarkMostVisitedPlusEls.forEach((b) =>
    b.addEventListener("click", () => setMostVisitedCount(state.mostVisitedCount + 1))
  );

  async function setRecentCount(count) {
    if (!state.showRecent) return;
    state.recentCount = Math.min(RECENT_COUNT_MAX, Math.max(RECENT_COUNT_MIN, count));
    await storageSet({ [KEYS.RECENT_COUNT]: state.recentCount });
    updateRecentCountUI();
    loadBookmarks();
  }

  bookmarkRecentMinusEls.forEach((b) => b.addEventListener("click", () => setRecentCount(state.recentCount - 1)));
  bookmarkRecentPlusEls.forEach((b) => b.addEventListener("click", () => setRecentCount(state.recentCount + 1)));

  document.addEventListener(
    "click",
    function (event) {
      if (!bookmarkMenu.contains(event.target) && !bookmarkMenuButton.contains(event.target)) {
        closeBookmarkMenu();
      }
      const insideItemMenus =
        bookmarkItemMenu.contains(event.target) ||
        bookmarkRecentMenu.contains(event.target) ||
        bookmarkMostVisitedMenu.contains(event.target) ||
        bookmarkHistoryMenu.contains(event.target) ||
        bookmarkFavoritesMenu.contains(event.target) ||
        bookmarkReadingListMenu.contains(event.target) ||
        bookmarkFoldersMenu?.contains(event.target);
      if (!insideItemMenus && !event.target.closest(".bookmark-more-button")) {
        closeBookmarkItemMenu();
      }
    },
    true
  );

  let stickyFoldersRaf = 0;

  function updateStickyFolders() {
    if (!bookmarkList) return;
    const listTop = bookmarkList.getBoundingClientRect().top;
    const firstRow = bookmarkList.querySelector(".folder.open:not(.bm-hidden) > .folder-row");
    const rowH = firstRow ? firstRow.offsetHeight || 42 : 42;
    const openFolders = Array.from(bookmarkList.querySelectorAll("li.folder.open:not(.bm-hidden)"));
    let deepest = null;
    for (let i = openFolders.length - 1; i >= 0; i--) {
      const li = openFolders[i];
      let depth = 0;
      let p = li.parentElement?.closest("li.folder");
      while (p) {
        depth++;
        p = p.parentElement?.closest("li.folder");
      }
      const slotThreshold = listTop + Math.min(depth, 2) * rowH + rowH * 0.5;
      const rect = li.getBoundingClientRect();
      if (rect.top <= slotThreshold && rect.bottom > listTop + rowH) {
        deepest = li;
        break;
      }
    }

    const chain = [];
    let cur = deepest;
    while (cur) {
      if (cur.classList.contains("open") && !cur.classList.contains("bm-hidden")) {
        chain.unshift(cur);
      }
      cur = cur.parentElement?.closest("li.folder") || null;
    }

    const slotted = chain.slice(-3);
    const slotMap = new Map();
    slotted.forEach((li, index) => slotMap.set(li, String(index)));

    bookmarkList.querySelectorAll("li.folder[data-sticky-slot]").forEach((li) => {
      if (!slotMap.has(li)) li.removeAttribute("data-sticky-slot");
    });
    slotMap.forEach((slot, li) => {
      if (li.dataset.stickySlot !== slot) li.dataset.stickySlot = slot;
    });
  }

  function scheduleStickyFoldersUpdate() {
    if (stickyFoldersRaf) return;
    stickyFoldersRaf = requestAnimationFrame(() => {
      stickyFoldersRaf = 0;
      updateStickyFolders();
    });
  }

  bookmarkList.addEventListener(
    "scroll",
    function () {
      scheduleStickyFoldersUpdate();
      if (performance.now() < bookmarkMenuIgnoreScrollUntil) return;
      closeBookmarkItemMenu();
    },
    { passive: true }
  );

  function positionBookmarkMenu(menu, button) {
    const sidebarRect = bookmarkSidebar.getBoundingClientRect();
    const buttonRect = button.getBoundingClientRect();
    const menuWidth = menu.offsetWidth;
    const menuHeight = menu.offsetHeight;

    let left = buttonRect.right - sidebarRect.left - menuWidth;
    left = Math.max(8, Math.min(left, sidebarRect.width - menuWidth - 8));

    const spaceBelow = sidebarRect.height - (buttonRect.bottom - sidebarRect.top) - 12;
    const spaceAbove = buttonRect.top - sidebarRect.top - 12;
    const above = menuHeight > spaceBelow && spaceAbove > spaceBelow;
    let top = above
      ? buttonRect.top - sidebarRect.top - menuHeight - 4
      : buttonRect.bottom - sidebarRect.top + 4;
    menu.classList.toggle("above", above);

    menu.style.left = left + "px";
    menu.style.top = Math.max(8, Math.min(top, sidebarRect.height - menuHeight - 8)) + "px";
  }

  function openInCurrentTab(url) {
    if (extApi?.tabs?.update) {
      if (isFirefox) return extApi.tabs.update({ url });
      return new Promise((resolve) => extApi.tabs.update({ url }, () => resolve()));
    }
    window.location.href = url;
    return Promise.resolve();
  }

  function createTab(url, active = true) {
    if (!extApi?.tabs?.create) {
      window.open(url, "_blank");
      return Promise.resolve(null);
    }
    if (isFirefox) return extApi.tabs.create({ url, active });
    return new Promise((resolve) => {
      extApi.tabs.create({ url, active }, (tab) => resolve(tab || null));
    });
  }

  function createWindow(url, incognito = false) {
    if (!extApi?.windows?.create) return Promise.resolve(null);
    if (isFirefox) return extApi.windows.create({ url, incognito });
    return new Promise((resolve, reject) => {
      extApi.windows.create({ url, incognito }, (win) => {
        if (chrome.runtime?.lastError) reject(chrome.runtime.lastError);
        else resolve(win || null);
      });
    });
  }

  async function checkIncognitoAllowed() {
    if (!extApi?.extension?.isAllowedIncognitoAccess || !extApi?.windows?.create) return false;
    try {
      const allowed = isFirefox
        ? await extApi.extension.isAllowedIncognitoAccess()
        : await new Promise((resolve) => extApi.extension.isAllowedIncognitoAccess(resolve));
      return Boolean(allowed);
    } catch {
      return false;
    }
  }

  function isWindowableUrl(url) {
    return !/^javascript:/i.test(String(url || "").trim());
  }

  async function openUrlsInMode(urls, mode, groupTitle = "") {
    const isWindowMode = mode === "window" || mode === "incognito";
    const targetUrls = isWindowMode ? urls.filter(isWindowableUrl) : urls;
    if (!targetUrls.length) return;
    if (targetUrls.length > OPEN_ALL_CONFIRM_THRESHOLD) {
      const msg = t("openAllConfirm", [String(targetUrls.length)]) || `Open ${targetUrls.length} bookmarks?`;
      if (!(await confirmPrompt(msg))) return;
    }
    try {
      if (mode === "window") {
        await createWindow(targetUrls, false);
        return;
      }
      if (mode === "incognito") {
        await createWindow(targetUrls, true);
        return;
      }
      const tabs = await Promise.all(targetUrls.map((url, index) => createTab(url, index === 0)));
      if (mode === "tabGroup" && typeof extApi?.tabs?.group === "function") {
        const tabIds = tabs.map((tab) => tab?.id).filter((id) => typeof id === "number");
        if (!tabIds.length) return;
        const groupId = isFirefox
          ? await extApi.tabs.group({ tabIds })
          : await new Promise((resolve, reject) =>
            extApi.tabs.group({ tabIds }, (id) =>
              chrome.runtime?.lastError ? reject(chrome.runtime.lastError) : resolve(id)
            )
          );
        if (typeof groupId === "number" && groupTitle) {
          const tabGroupsApi = extApi?.tabGroups || chrome?.tabGroups;
          if (typeof tabGroupsApi?.update === "function") {
            if (isFirefox) await tabGroupsApi.update(groupId, { title: groupTitle }).catch(() => { });
            else tabGroupsApi.update(groupId, { title: groupTitle }, () => { });
          }
        }
      }
    } catch (err) {
      console.warn("Unable to open bookmarks:", err);
    }
  }

  function openFolderBookmarks(node, mode) {
    const urls = collectBookmarkDescendants(node)
      .filter((n) => n.url)
      .map((n) => n.url);
    return openUrlsInMode(urls, mode, node.title || "");
  }

  function syncIncognitoMenuOption(menuEl, anchorNode = null) {
    menuEl.classList.remove("can-incognito");
    checkIncognitoAllowed().then((allowed) => {
      const stillMatches = anchorNode ? bookmarkItemMenuNode === anchorNode : true;
      if (!stillMatches || !menuEl.classList.contains("open")) return;
      menuEl.classList.toggle("can-incognito", allowed);
      if (allowed && menuEl !== bookmarkMenu && bookmarkItemMenuAnchor) {
        positionBookmarkMenu(menuEl, bookmarkItemMenuAnchor);
      }
    });
  }

  function syncOpenAllMenuButtons(menuEl, urls, anchorNode = null, isSelection = false) {
    const totalCount = urls.length;
    const windowCount = urls.filter(isWindowableUrl).length;
    const totalStr = String(totalCount);
    const windowStr = String(windowCount);
    const buttonSpecs = isSelection
      ? [
          {
            action: "openAll",
            count: totalCount,
            label: t("openSelectedCount", [totalStr]) || `Open selected (${totalStr})`,
          },
          {
            action: "openAllWindow",
            count: windowCount,
            label: t("openSelectedWindowCount", [windowStr]) || `Open selected (${windowStr}) in new window`,
          },
          {
            action: "openAllIncognito",
            count: windowCount,
            label: t("openSelectedIncognitoCount", [windowStr]) || `Open selected (${windowStr}) in incognito`,
          },
          {
            action: "openAllTabGroup",
            count: totalCount,
            label: t("openSelectedTabGroupCount", [totalStr]) || `Open selected (${totalStr}) in new tab group`,
          },
        ]
      : [
          {
            action: "openAll",
            count: totalCount,
            label: t("openAllCount", [totalStr]) || `Open all (${totalStr})`,
          },
          {
            action: "openAllWindow",
            count: windowCount,
            label: t("openAllWindowCount", [windowStr]) || `Open all (${windowStr}) in new window`,
          },
          {
            action: "openAllIncognito",
            count: windowCount,
            label: t("openAllIncognitoCount", [windowStr]) || `Open all (${windowStr}) in incognito`,
          },
          {
            action: "openAllTabGroup",
            count: totalCount,
            label: t("openAllTabGroupCount", [totalStr]) || `Open all (${totalStr}) in new tab group`,
          },
        ];
    buttonSpecs.forEach(({ action, count, label }) => {
      const btn = menuEl.querySelector(`[data-action="${action}"]`);
      if (!btn) return;
      btn.disabled = count === 0;
      const span = btn.querySelector("span");
      if (span) span.textContent = label;
    });
    menuEl.classList.toggle("can-tab-group", typeof extApi?.tabs?.group === "function");
    syncIncognitoMenuOption(menuEl, anchorNode);
  }

  function syncBookmarkItemMenuState(node, context = {}) {
    const isReadingList = Boolean(node.isReadingList);
    const isVirtualFolder = Boolean(node.isVirtualFolder);
    const isMostVisited = Boolean(node.isMostVisited);
    const isHistory = Boolean(node.isHistory);
    const isFolder = !isReadingList && !isVirtualFolder && !node.url;
    const favorite = !isReadingList && !isVirtualFolder && !isMostVisited && !isHistory && isFavorite(node.id);
    const canAddReading =
      !isReadingList &&
      !isVirtualFolder &&
      Boolean(node.url) &&
      state.showReadingList &&
      Boolean(chrome?.readingList?.addEntry);
    const canAddBookmark = isReadingList || isMostVisited || isHistory;

    bookmarkItemMenu.classList.toggle("is-favorite", favorite);
    bookmarkItemMenu.classList.toggle("is-folder", isFolder);
    bookmarkItemMenu.classList.toggle("is-reading-list", isReadingList);
    bookmarkItemMenu.classList.toggle("is-most-visited", isMostVisited);
    bookmarkItemMenu.classList.toggle("is-history", isHistory);
    bookmarkItemMenu.classList.toggle("is-virtual-folder", isVirtualFolder);
    bookmarkItemMenu.classList.toggle("is-rl-unread", isVirtualFolder && node.id === "rl-unread");
    bookmarkItemMenu.classList.toggle("is-rl-read", isVirtualFolder && node.id === "rl-read");
    bookmarkItemMenu.classList.toggle("can-add-reading", canAddReading);
    bookmarkItemMenu.classList.toggle("can-add-bookmark", canAddBookmark);
    bookmarkItemMenu.classList.toggle("in-favorites", Boolean(context.inFavorites));
    const openTabActionLabel = document.getElementById("openTabActionLabel");
    const openTabActionIcon = document.getElementById("openTabActionIcon");
    if (openTabActionLabel) {
      openTabActionLabel.textContent = t(state.openInNewTab ? "openInCurrentTabMenu" : "openInNewTabMenu");
    }
    if (openTabActionIcon) {
      openTabActionIcon.setAttribute("href", state.openInNewTab ? "#bmi-current-tab" : "#bmi-new-tab");
    }
    bookmarkFavoriteActionLabel.textContent = t(favorite ? "removeFromFavorite" : "addToFavorite");
    if (isReadingList) {
      bookmarkReadingActionLabel.textContent = t(node.hasBeenRead ? "markAsUnread" : "markAsRead");
      if (bookmarkReadingActionIcon) {
        const iconSvg = bookmarkReadingActionIcon.closest("svg");
        iconSvg?.setAttribute("viewBox", node.hasBeenRead ? "0 0 24 24" : "0 0 52 52");
        bookmarkReadingActionIcon.setAttribute("href", node.hasBeenRead ? "#bmi-unread" : "#bmi-check");
      }
    }

    if (isFolder || isVirtualFolder) {
      const urls = collectBookmarkDescendants(node)
        .filter((n) => n.url)
        .map((n) => n.url);
      syncOpenAllMenuButtons(bookmarkItemMenu, urls, node);
    } else {
      const canWindow = Boolean(node.url) && isWindowableUrl(node.url);
      const openWinBtn = bookmarkItemMenu.querySelector('[data-action="openNewWindow"]');
      const openIncBtn = bookmarkItemMenu.querySelector('[data-action="openIncognito"]');
      if (openWinBtn) openWinBtn.disabled = !canWindow;
      if (openIncBtn) openIncBtn.disabled = !canWindow;
      bookmarkItemMenu.classList.toggle("can-tab-group", typeof extApi?.tabs?.group === "function");
      syncIncognitoMenuOption(bookmarkItemMenu, node);
    }

    bookmarkItemMenu.querySelector('[data-action="moveUp"]').disabled = !context.inFavorites || context.index <= 0;
    bookmarkItemMenu.querySelector('[data-action="moveDown"]').disabled =
      !context.inFavorites || context.index >= context.total - 1;

    const isHttpUrl = /^https?:\/\//i.test(node.url || "");
    const addReadingBtn = bookmarkItemMenu.querySelector('[data-action="addReading"]');
    addReadingBtn.disabled = !isHttpUrl;
    if (canAddReading && isHttpUrl && chrome?.readingList?.query) {
      chrome.readingList
        .query({ url: node.url })
        .then((matches) => {
          if (bookmarkItemMenuNode === node && bookmarkItemMenu.classList.contains("open") && matches?.length) {
            addReadingBtn.disabled = true;
          }
        })
        .catch(() => { });
    }

    bookmarkItemMenu.querySelector('[data-action="addHere"]').disabled = Boolean(node.unmodifiable);
    bookmarkItemMenu.querySelector('[data-action="addFolderHere"]').disabled = Boolean(node.unmodifiable);
    bookmarkItemMenu.querySelector('[data-action="renameFolder"]').disabled =
      !node.url && !canDeleteBookmarkFolder(node);
    bookmarkItemMenu.querySelector('[data-action="dissolveFolder"]').disabled =
      !node.url && (!canDeleteBookmarkFolder(node) || !node.children?.length);
    bookmarkItemMenu.querySelector('[data-action="deleteFolder"]').disabled =
      !node.url && !canDeleteBookmarkFolder(node);
  }

  function openBookmarkItemMenu(button, node, context = {}) {
    if (bookmarkItemMenuAnchor === button) {
      closeBookmarkItemMenu();
      return;
    }
    closeBookmarkMenu();
    closeBookmarkItemMenu();

    bookmarkItemMenuNode = node;
    bookmarkItemMenuAnchor = button;
    button.classList.add("active");

    syncBookmarkItemMenuState(node, context);

    bookmarkItemMenu.classList.add("open");
    positionBookmarkMenu(bookmarkItemMenu, button);
    focusBookmarkMenuItem(bookmarkItemMenu);
  }

  bookmarkItemMenu.addEventListener("click", async function (event) {
    const actionButton = event.target.closest("[data-action]");
    if (!actionButton || actionButton.disabled) return;
    event.stopPropagation();

    const node = bookmarkItemMenuNode;
    const trigger = bookmarkItemMenuAnchor;
    closeBookmarkItemMenu();
    if (!node) return;

    switch (actionButton.dataset.action) {
      case "openNewTab":
        if (node.url) {
          if (state.openInNewTab) await openInCurrentTab(node.url);
          else await createTab(node.url, true);
        }
        break;
      case "openBackgroundTab":
        if (node.url) await createTab(node.url, false);
        break;
      case "openNewWindow":
        if (node.url) await createWindow(node.url, false);
        break;
      case "openIncognito":
        if (node.url) await createWindow(node.url, true);
        break;
      case "openNewTabGroup":
        if (node.url) await openUrlsInMode([node.url], "tabGroup", node.title || bmHost(node.url));
        break;
      case "openAll":
        await openFolderBookmarks(node, "tabs");
        break;
      case "openAllWindow":
        await openFolderBookmarks(node, "window");
        break;
      case "openAllIncognito":
        await openFolderBookmarks(node, "incognito");
        break;
      case "openAllTabGroup":
        await openFolderBookmarks(node, "tabGroup");
        break;
      case "favorite":
        await toggleFavorite(node.id);
        loadBookmarks();
        break;
      case "moveUp":
        await moveFavorite(node.id, -1);
        loadBookmarks();
        break;
      case "moveDown":
        await moveFavorite(node.id, 1);
        loadBookmarks();
        break;
      case "addReading":
        if (chrome?.readingList?.addEntry) {
          try {
            await chrome.readingList.addEntry({
              title: node.title || bmHost(node.url),
              url: node.url,
              hasBeenRead: false,
            });
            loadBookmarks();
            showToast(t("toastAddedToReadingList") || "Added to reading list");
          } catch (err) {
            console.warn("Unable to add to reading list:", err);
          }
        }
        break;
      case "edit":
        openBookmarkModal("edit", node, null, trigger);
        break;
      case "delete":
        await deleteBookmarkNode(node);
        break;
      case "addHere":
        openBookmarkModal("add", null, node.id, trigger);
        break;
      case "addFolderHere":
        openBookmarkModal("addFolder", null, node.id, trigger);
        break;
      case "renameFolder":
        openBookmarkModal("renameFolder", node, null, trigger);
        break;
      case "dissolveFolder":
        await dissolveBookmarkFolder(node);
        break;
      case "deleteFolder":
        await deleteBookmarkFolder(node);
        break;
      case "addBookmarkFromReading":
        openBookmarkModal("add", node, null, trigger);
        break;
      case "toggleRead":
        if (chrome?.readingList?.updateEntry) {
          try {
            await chrome.readingList.updateEntry({ url: node.url, hasBeenRead: !node.hasBeenRead });
            loadBookmarks();
          } catch (err) {
            console.warn("Unable to update reading list item:", err);
          }
        }
        break;
      case "removeReading":
        if (chrome?.readingList?.removeEntry) {
          const msg = t("removeReadingListConfirm", [node.title || node.url]);
          if (!(await confirmPrompt(msg))) break;
          try {
            await chrome.readingList.removeEntry({ url: node.url });
            loadBookmarks();
            showToast(t("toastRemovedFromReadingList") || "Removed from reading list");
          } catch (err) {
            console.warn("Unable to remove reading list item:", err);
          }
        }
        break;
      case "removeHistory":
        if (extApi?.history?.deleteUrl && node.url) {
          try {
            if (isFirefox) {
              await extApi.history.deleteUrl({ url: node.url });
            } else {
              await new Promise((resolve) => extApi.history.deleteUrl({ url: node.url }, resolve));
            }
            defaultHistoryItems = defaultHistoryItems.filter((item) => item.url !== node.url);
            if (bookmarkSearch?.value.trim() && state.showHistory && extApi?.history?.search) {
              fetchHistoryItems("", state.historyCount)
                .then((items) => {
                  defaultHistoryItems = items;
                })
                .catch(() => {});
            }
            scheduleHistorySync();
            showToast(t("toastRemovedFromHistory") || "Removed from history");
          } catch (err) {
            console.warn("Unable to remove history item:", err);
          }
        }
        break;
      case "markAllRead":
        if (chrome?.readingList?.updateEntry && node.children?.length) {
          await Promise.allSettled(
            node.children.map((item) => chrome.readingList.updateEntry({ url: item.url, hasBeenRead: true }))
          );
          loadBookmarks();
        }
        break;
      case "clearAllRead":
        if (chrome?.readingList?.removeEntry && node.children?.length) {
          const msg = tPlural("clearAllReadConfirm", node.children.length, [String(node.children.length)]);
          if (!(await confirmPrompt(msg))) break;
          const results = await Promise.allSettled(
            node.children.map((item) => chrome.readingList.removeEntry({ url: item.url }))
          );
          const removedCount = results.filter((r) => r.status === "fulfilled").length;
          const failedCount = results.length - removedCount;
          if (failedCount > 0) {
            console.warn(`Unable to remove ${failedCount} reading list item(s).`);
          }
          loadBookmarks();
          if (removedCount > 0) {
            showToast(t("toastRemovedFromReadingList") || "Removed from reading list");
          }
        }
        break;
    }
  });

  function getSectionUrls(sectionName) {
    return Array.from(
      bookmarkList.querySelectorAll(`.bm-section[data-section="${sectionName}"] li[data-url]:not(.bm-hidden)`)
    )
      .map((li) => li.dataset.url)
      .filter(Boolean);
  }

  const OPEN_ALL_SECTION_ACTIONS = [
    { action: "openAll", icon: "new-tab", mode: "tabs" },
    { action: "openAllWindow", icon: "new-window", mode: "window", extraClass: "" },
    { action: "openAllIncognito", icon: "incognito", mode: "incognito", extraClass: "bm-action-incognito" },
    { action: "openAllTabGroup", icon: "tab-group", mode: "tabGroup", extraClass: "bm-action-tab-group" },
  ];

  function setupSectionOpenAllMenu(menuEl, sectionName, titleKey) {
    if (!menuEl || menuEl.dataset.openAllInit) return;
    menuEl.dataset.openAllInit = "1";
    const firstItem = menuEl.firstElementChild;
    OPEN_ALL_SECTION_ACTIONS.forEach(({ action, icon, extraClass = "" }) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "bookmark-menu-item";
      if (extraClass) btn.classList.add(extraClass);
      btn.setAttribute("role", "menuitem");
      btn.dataset.action = action;
      btn.innerHTML = `<svg class="bm-icon" viewBox="0 0 24 24" aria-hidden="true"><use href="#bmi-${icon}"></use></svg><span></span>`;
      menuEl.insertBefore(btn, firstItem);
    });
    menuEl.addEventListener("click", async function (event) {
      const actionBtn = event.target.closest("[data-action]");
      if (!actionBtn || actionBtn.disabled) return;
      const spec = OPEN_ALL_SECTION_ACTIONS.find((item) => item.action === actionBtn.dataset.action);
      if (!spec) return;
      event.stopPropagation();
      closeBookmarkItemMenu();
      const isRlSelecting = sectionName === "readingList" && selectionMode && selectionScope === "readingList";
      const urls = isRlSelecting ? getSelectedBookmarkUrls() : getSectionUrls(sectionName);
      await openUrlsInMode(urls, spec.mode, isRlSelecting ? "" : t(titleKey) || "");
    });
  }

  setupSectionOpenAllMenu(bookmarkFavoritesMenu, "favorites", "favoriteBookmarks");
  setupSectionOpenAllMenu(bookmarkReadingListMenu, "readingList", "readingListSection");
  setupSectionOpenAllMenu(bookmarkRecentMenu, "recent", "recentlyAddedBookmarks");
  setupSectionOpenAllMenu(bookmarkMostVisitedMenu, "mostVisited", "mostVisitedSection");
  setupSectionOpenAllMenu(bookmarkHistoryMenu, "history", "historySection");

  function openRecentMenu(button) {
    if (bookmarkItemMenuAnchor === button) {
      closeBookmarkItemMenu();
      return;
    }
    closeBookmarkMenu();
    closeBookmarkItemMenu();

    bookmarkItemMenuAnchor = button;
    button.classList.add("active");
    updateRecentCountUI();
    bookmarkRecentMenu.classList.add("open");
    syncOpenAllMenuButtons(bookmarkRecentMenu, getSectionUrls("recent"));
    positionBookmarkMenu(bookmarkRecentMenu, button);
    focusBookmarkMenuItem(bookmarkRecentMenu);
  }

  bookmarkRecentMenu.addEventListener("click", async function (event) {
    const actionButton = event.target.closest("[data-action]");
    if (!actionButton) return;
    event.stopPropagation();

    if (actionButton.dataset.action === "hideRecent") {
      closeBookmarkItemMenu();
      state.showRecent = false;
      await storageSet({ [KEYS.SHOW_RECENT]: false });
      updateRecentCountUI();
      loadBookmarks();
    }
  });

  function openMostVisitedMenu(button) {
    if (bookmarkItemMenuAnchor === button) {
      closeBookmarkItemMenu();
      return;
    }
    closeBookmarkMenu();
    closeBookmarkItemMenu();

    bookmarkItemMenuAnchor = button;
    button.classList.add("active");
    updateMostVisitedCountUI();
    bookmarkMostVisitedMenu.classList.add("open");
    syncOpenAllMenuButtons(bookmarkMostVisitedMenu, getSectionUrls("mostVisited"));
    positionBookmarkMenu(bookmarkMostVisitedMenu, button);
    focusBookmarkMenuItem(bookmarkMostVisitedMenu);
  }

  bookmarkMostVisitedMenu.addEventListener("click", async function (event) {
    const actionButton = event.target.closest("[data-action]");
    if (!actionButton) return;
    event.stopPropagation();

    if (actionButton.dataset.action === "hideMostVisited") {
      closeBookmarkItemMenu();
      state.showMostVisited = false;
      await storageSet({ [KEYS.SHOW_MOST_VISITED]: false });
      updateMostVisitedCountUI();
      loadBookmarks();
    }
  });

  function openHistoryMenu(button) {
    if (bookmarkItemMenuAnchor === button) {
      closeBookmarkItemMenu();
      return;
    }
    closeBookmarkMenu();
    closeBookmarkItemMenu();

    bookmarkItemMenuAnchor = button;
    button.classList.add("active");
    updateHistoryCountUI();
    updateHistorySearchCountUI();
    bookmarkHistoryMenu.classList.add("open");
    syncOpenAllMenuButtons(bookmarkHistoryMenu, getSectionUrls("history"));
    positionBookmarkMenu(bookmarkHistoryMenu, button);
    focusBookmarkMenuItem(bookmarkHistoryMenu);
  }

  const HISTORY_DELETE_RANGES = {
    "15m": 15 * 60 * 1000,
    "1h": 60 * 60 * 1000,
    "24h": 24 * 60 * 60 * 1000,
    "7d": 7 * 24 * 60 * 60 * 1000,
    "4w": 28 * 24 * 60 * 60 * 1000,
  };

  let deleteHistoryPreviousFocus = null;

  function openDeleteHistoryModal(triggerEl = null) {
    if (!deleteHistoryModalBackdrop) return;
    deleteHistoryPreviousFocus =
      triggerEl instanceof HTMLElement
        ? triggerEl
        : document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null;
    const defaultRadio = deleteHistoryModalBackdrop.querySelector('input[name="deleteHistoryRange"][value="1h"]');
    if (defaultRadio) defaultRadio.checked = true;
    deleteHistoryModalBackdrop.classList.add("open");
    deleteHistoryModalBackdrop.setAttribute("aria-hidden", "false");
    confirmDeleteHistory?.focus();
  }

  function closeDeleteHistoryModal() {
    if (!deleteHistoryModalBackdrop) return;
    deleteHistoryModalBackdrop.classList.remove("open");
    deleteHistoryModalBackdrop.setAttribute("aria-hidden", "true");
    if (deleteHistoryPreviousFocus?.isConnected) {
      deleteHistoryPreviousFocus.focus({ preventScroll: true });
    }
    deleteHistoryPreviousFocus = null;
  }

  cancelDeleteHistory?.addEventListener("click", closeDeleteHistoryModal);
  deleteHistoryModalBackdrop?.addEventListener("click", (event) => {
    if (event.target === deleteHistoryModalBackdrop) closeDeleteHistoryModal();
  });
  deleteHistoryModalBackdrop?.addEventListener("keydown", (event) => {
    if (!deleteHistoryModalBackdrop.classList.contains("open")) return;
    if (event.key === "Enter" && document.activeElement?.matches?.('input[name="deleteHistoryRange"]')) {
      event.preventDefault();
      document.activeElement.checked = true;
      return;
    }
    if (event.key !== "Tab") return;
    const radios = Array.from(deleteHistoryModalBackdrop.querySelectorAll('input[name="deleteHistoryRange"]'));
    const focusables = [...radios, cancelDeleteHistory, confirmDeleteHistory].filter((el) => el && !el.disabled);
    if (!focusables.length) return;
    event.preventDefault();
    const currentIndex = focusables.indexOf(document.activeElement);
    const nextIndex =
      currentIndex === -1
        ? event.shiftKey
          ? focusables.length - 1
          : 0
        : (currentIndex + (event.shiftKey ? -1 : 1) + focusables.length) % focusables.length;
    focusables[nextIndex].focus();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && deleteHistoryModalBackdrop?.classList.contains("open")) {
      closeDeleteHistoryModal();
    }
  });

  confirmDeleteHistory?.addEventListener("click", async () => {
    if (!extApi?.history) {
      closeDeleteHistoryModal();
      return;
    }
    const selected =
      deleteHistoryModalBackdrop?.querySelector('input[name="deleteHistoryRange"]:checked')?.value || "1h";
    closeDeleteHistoryModal();
    try {
      if (selected === "all") {
        if (isFirefox) {
          await extApi.history.deleteAll();
        } else {
          await new Promise((resolve) => extApi.history.deleteAll(resolve));
        }
      } else {
        const ms = HISTORY_DELETE_RANGES[selected] || HISTORY_DELETE_RANGES["1h"];
        const endTime = Date.now();
        const startTime = endTime - ms;
        if (isFirefox) {
          await extApi.history.deleteRange({ startTime, endTime });
        } else {
          await new Promise((resolve) => extApi.history.deleteRange({ startTime, endTime }, resolve));
        }
      }
      defaultHistoryItems = [];
      scheduleHistorySync();
      showToast(t("toastHistoryCleared") || "History cleared");
    } catch (err) {
      console.warn("Unable to delete history:", err);
    }
  });

  bookmarkHistoryMenu.addEventListener("click", async function (event) {
    const actionButton = event.target.closest("[data-action]");
    if (!actionButton) return;
    event.stopPropagation();

    if (actionButton.dataset.action === "hideHistory") {
      closeBookmarkItemMenu();
      state.showHistory = false;
      await storageSet({ [KEYS.SHOW_HISTORY]: false });
      updateHistoryCountUI();
      updateHistorySearchCountUI();
      loadBookmarks();
    } else if (actionButton.dataset.action === "deleteHistoryRange") {
      const trigger = bookmarkItemMenuAnchor;
      closeBookmarkItemMenu();
      openDeleteHistoryModal(trigger);
    }
  });

  function openFavoritesMenu(button) {
    if (bookmarkItemMenuAnchor === button) {
      closeBookmarkItemMenu();
      return;
    }
    closeBookmarkMenu();
    closeBookmarkItemMenu();

    bookmarkItemMenuAnchor = button;
    button.classList.add("active");
    bookmarkFavoritesMenu.classList.add("open");
    syncOpenAllMenuButtons(bookmarkFavoritesMenu, getSectionUrls("favorites"));
    positionBookmarkMenu(bookmarkFavoritesMenu, button);
    focusBookmarkMenuItem(bookmarkFavoritesMenu);
  }

  bookmarkFavoritesMenu.addEventListener("click", async function (event) {
    const actionButton = event.target.closest("[data-action]");
    if (!actionButton) return;
    event.stopPropagation();

    if (actionButton.dataset.action === "hideFavorites") {
      closeBookmarkItemMenu();
      state.showFavorites = false;
      await storageSet({ [KEYS.SHOW_FAVORITES]: false });
      loadBookmarks();
    }
  });

  function openReadingListMenu(button) {
    if (bookmarkItemMenuAnchor === button) {
      closeBookmarkItemMenu();
      return;
    }
    closeBookmarkMenu();
    closeBookmarkItemMenu();

    bookmarkItemMenuAnchor = button;
    button.classList.add("active");
    const isRlSelecting = selectionMode && selectionScope === "readingList";
    bookmarkReadingListMenu.classList.toggle("is-selection-menu", isRlSelecting);
    bookmarkReadingListMenu.classList.toggle("is-rl-selection-menu", isRlSelecting);
    bookmarkReadingListMenu.classList.add("open");
    if (isRlSelecting) {
      syncOpenAllMenuButtons(bookmarkReadingListMenu, getSelectedBookmarkUrls(), null, true);
      syncReadingListSelectionMenu(bookmarkReadingListMenu);
    } else {
      syncOpenAllMenuButtons(bookmarkReadingListMenu, getSectionUrls("readingList"));
    }
    positionBookmarkMenu(bookmarkReadingListMenu, button);
    focusBookmarkMenuItem(bookmarkReadingListMenu);
  }

  bookmarkReadingListMenu.addEventListener("click", async function (event) {
    const rlActionBtn = event.target.closest("[data-rl-action]");
    if (rlActionBtn && !rlActionBtn.disabled) {
      event.stopPropagation();
      closeBookmarkItemMenu();
      await handleReadingListSelectionAction(rlActionBtn.dataset.rlAction);
      return;
    }
    const actionButton = event.target.closest("[data-action]");
    if (!actionButton) return;
    event.stopPropagation();

    if (actionButton.dataset.action === "hideReadingList") {
      closeBookmarkItemMenu();
      state.showReadingList = false;
      await storageSet({ [KEYS.SHOW_READING_LIST]: false });
      loadBookmarks();
    } else if (actionButton.dataset.action === "selectReadingList") {
      closeBookmarkItemMenu();
      enterSelectionMode(null, "readingList");
    }
  });

  function syncHeaderSectionToggleButtons() {
    if (!bookmarkMenu) return;
    const expandBtn = bookmarkMenu.querySelector('[data-action="expandAllSections"]');
    const collapseBtn = bookmarkMenu.querySelector('[data-action="collapseAllSections"]');
    if (!expandBtn && !collapseBtn) return;

    let hasCollapsed = false;
    let hasExpanded = false;
    bookmarkList.querySelectorAll(".bm-section[data-section]:not(.bm-hidden)").forEach((section) => {
      if (section.dataset.section === "folders") {
        section.querySelectorAll("li.folder:not(.bm-hidden)").forEach((li) => {
          if (li.classList.contains("open")) hasExpanded = true;
          else hasCollapsed = true;
        });
      } else {
        if (section.classList.contains("collapsed")) hasCollapsed = true;
        else hasExpanded = true;
      }
    });

    if (expandBtn) expandBtn.disabled = !hasCollapsed;
    if (collapseBtn) collapseBtn.disabled = !hasExpanded;
  }

  function syncFoldersMenuToggleButtons() {
    if (!bookmarkFoldersMenu) return;
    const expandBtn = bookmarkFoldersMenu.querySelector('[data-action="expandAllFolders"]');
    const collapseBtn = bookmarkFoldersMenu.querySelector('[data-action="collapseAllFolders"]');
    if (!expandBtn && !collapseBtn) return;

    let hasCollapsed = false;
    let hasExpanded = false;
    bookmarkList.querySelectorAll('.bm-section[data-section="folders"] li.folder:not(.bm-hidden)').forEach((li) => {
      if (li.classList.contains("open")) hasExpanded = true;
      else hasCollapsed = true;
    });

    if (expandBtn) expandBtn.disabled = !hasCollapsed;
    if (collapseBtn) collapseBtn.disabled = !hasExpanded;
  }

  function openFoldersMenu(button) {
    if (!bookmarkFoldersMenu) return;
    if (bookmarkItemMenuAnchor === button) {
      closeBookmarkItemMenu();
      return;
    }
    closeBookmarkMenu();
    closeBookmarkItemMenu();

    bookmarkItemMenuAnchor = button;
    button.classList.add("active");
    if (foldersMenuShowFolderCount) foldersMenuShowFolderCount.checked = state.showFolderCount;
    syncFoldersMenuToggleButtons();
    bookmarkFoldersMenu.classList.add("open");
    positionBookmarkMenu(bookmarkFoldersMenu, button);
    focusBookmarkMenuItem(bookmarkFoldersMenu);
  }

  bookmarkMenuOpenInNewTab?.addEventListener("change", async function () {
    state.openInNewTab = bookmarkMenuOpenInNewTab.checked;
    await storageSet({ [KEYS.OPEN_IN_NEW_TAB]: state.openInNewTab });
  });

  foldersMenuShowFolderCount?.addEventListener("change", async function () {
    state.showFolderCount = foldersMenuShowFolderCount.checked;
    await storageSet({ [KEYS.SHOW_FOLDER_COUNT]: state.showFolderCount });
    loadBookmarks();
  });

  function setAllFoldersExpanded(open) {
    bookmarkList.querySelectorAll('.bm-section[data-section="folders"] li.folder').forEach((li) => {
      li.querySelector(":scope > ul")?._folderAnimation?.cancel();
      li.classList.remove("closing");
      if (open) bookmarkCollapsedFolders.delete(li.dataset.key);
      else bookmarkCollapsedFolders.add(li.dataset.key);
      setFolderOpen(li, open);
    });
    updateFoldersChevron();
    scheduleStickyFoldersUpdate();
  }

  function setAllSectionsExpanded(open) {
    bookmarkList.querySelectorAll(".bm-section[data-section]").forEach((section) => {
      const key = section.dataset.section;
      if (key === "folders") {
        setAllFoldersExpanded(open);
        return;
      }
      section.querySelector(":scope > ul")?._folderAnimation?.cancel();
      section.classList.remove("closing");
      setSectionOpen(section, open);
      if (open) bookmarkCollapsedSections.delete(key);
      else bookmarkCollapsedSections.add(key);
    });
    scheduleStickyFoldersUpdate();
  }

  bookmarkFoldersMenu?.addEventListener("click", function (event) {
    const actionButton = event.target.closest("[data-action]");
    if (!actionButton) return;
    event.stopPropagation();
    const action = actionButton.dataset.action;
    if (action !== "expandAllFolders" && action !== "collapseAllFolders") return;
    closeBookmarkItemMenu();
    setAllFoldersExpanded(action === "expandAllFolders");
  });

  // ---- Delete Bookmark / Folder ----
  async function deleteBookmarkNode(node) {
    const confirmMessage = t("deleteBookmark", [node.title || node.url]);
    if (!(await confirmPrompt(confirmMessage))) return;

    try {
      await bookmarksCall("remove", node.id);
      await saveFavoriteIds(state.favoriteIds.filter((id) => id !== String(node.id)));
      loadBookmarks();
      showToast(t("toastBookmarkDeleted") || "Bookmark deleted");
    } catch (err) {
      console.error("Error removing bookmark:", err);
    }
  }

  function canDeleteBookmarkFolder(node) {
    if (node.url || node.unmodifiable || node.parentId == null) return false;
    return bookmarkRootId === null || String(node.parentId) !== bookmarkRootId;
  }

  function collectBookmarkDescendants(folder) {
    const nodes = [];
    const walk = (children) =>
      (children || []).forEach((child) => {
        nodes.push(child);
        if (child.children) walk(child.children);
      });
    walk(folder.children);
    return nodes;
  }

  async function dissolveBookmarkFolder(folder) {
    if (!canDeleteBookmarkFolder(folder) || !folder.children?.length) return;

    const childCount = folder.children.length;
    const message = tPlural("dissolveFolderConfirm", childCount, [
      folder.title || t("untitledFolder"),
      String(childCount),
    ]);
    if (!(await confirmPrompt(message))) return;

    try {
      const baseIndex = typeof folder.index === "number" ? folder.index : 0;
      for (let i = 0; i < folder.children.length; i++) {
        await bookmarksCall("move", folder.children[i].id, {
          parentId: folder.parentId,
          index: baseIndex + i,
        });
      }
      await bookmarksCall("remove", folder.id);
      if (isFavorite(folder.id)) {
        await saveFavoriteIds(state.favoriteIds.filter((id) => id !== String(folder.id)));
      }
      loadBookmarks();
      showToast(t("toastFolderDissolved") || "Folder dissolved");
    } catch (err) {
      console.error("Error dissolving folder:", err);
    }
  }

  async function deleteBookmarkFolder(folder) {
    if (!canDeleteBookmarkFolder(folder)) return;

    const descendants = collectBookmarkDescendants(folder);
    const count = descendants.filter((node) => node.url).length;
    const message = tPlural("deleteBookmarkFolder", count, [folder.title || t("untitledFolder"), String(count)]);
    if (!(await confirmPrompt(message))) return;

    try {
      await bookmarksCall("removeTree", folder.id);
      const removedIds = new Set([folder, ...descendants].map((node) => String(node.id)));
      await saveFavoriteIds(state.favoriteIds.filter((id) => !removedIds.has(id)));
      loadBookmarks();
      showToast(t("toastFolderDeleted") || "Folder deleted");
    } catch (err) {
      console.error("Error removing folder:", err);
    }
  }

  // ---- Bulk Selection & Mass Delete ----
  function isNodeSelectable(id) {
    const node = bookmarkNodeMap.get(String(id));
    if (!node || node.unmodifiable) return false;
    if (selectionScope === "readingList") {
      return Boolean(node.isReadingList || (node.isVirtualFolder && (node.id === "rl-unread" || node.id === "rl-read")));
    }
    if (node.isVirtualFolder || node.isReadingList) return false;
    return node.url ? true : canDeleteBookmarkFolder(node);
  }

  function createSelectionCheckbox(label = "") {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "bm-select-check";
    btn.setAttribute("role", "checkbox");
    btn.setAttribute("aria-checked", "false");
    btn.setAttribute("aria-label", label ? `Select ${label}` : "Select");
    btn.innerHTML = bmIcon("select-check");
    return btn;
  }

  function setNodeCheckedCascadeDown(node, checked) {
    if (!node) return;
    const id = String(node.id);
    if (isNodeSelectable(id)) {
      if (checked) selectedBookmarkIds.add(id);
      else selectedBookmarkIds.delete(id);
    }
    if (Array.isArray(node.children)) {
      node.children.forEach((child) => setNodeCheckedCascadeDown(child, checked));
    }
  }

  function updateAncestorsAfterToggle(node, checked) {
    let parentId = node?.parentId != null ? String(node.parentId) : null;
    while (parentId) {
      const parent = bookmarkNodeMap.get(parentId);
      if (!parent || !isNodeSelectable(parentId)) break;
      if (!checked) {
        selectedBookmarkIds.delete(parentId);
      } else {
        const selectableChildren = (parent.children || []).filter((c) => isNodeSelectable(c.id));
        if (selectableChildren.length > 0 && selectableChildren.every((c) => selectedBookmarkIds.has(String(c.id)))) {
          selectedBookmarkIds.add(parentId);
        } else {
          break;
        }
      }
      parentId = parent.parentId != null ? String(parent.parentId) : null;
    }
  }

  function toggleNodeSelection(id, forceChecked = null) {
    const key = String(id);
    if (!isNodeSelectable(key)) return;
    const node = bookmarkNodeMap.get(key);
    const nextChecked = forceChecked !== null ? Boolean(forceChecked) : !selectedBookmarkIds.has(key);
    setNodeCheckedCascadeDown(node, nextChecked);
    updateAncestorsAfterToggle(node, nextChecked);
  }

  function hasSelectedDescendant(node) {
    if (!node?.children?.length) return false;
    for (const child of node.children) {
      if (selectedBookmarkIds.has(String(child.id)) || hasSelectedDescendant(child)) return true;
    }
    return false;
  }

  function syncSelectionUI() {
    for (const id of Array.from(selectedBookmarkIds)) {
      if (!isNodeSelectable(id)) selectedBookmarkIds.delete(id);
    }
    for (const id of Array.from(selectedBookmarkIds)) {
      const node = bookmarkNodeMap.get(id);
      if (!node || node.url || !Array.isArray(node.children)) continue;
      const hasUnselectedDescendant = collectBookmarkDescendants(node).some(
        (d) => isNodeSelectable(d.id) && !selectedBookmarkIds.has(String(d.id))
      );
      if (hasUnselectedDescendant) selectedBookmarkIds.delete(id);
    }

    const activeSection = bookmarkList.querySelector(`.bm-section[data-section="${selectionScope}"]`);
    if (activeSection) {
      activeSection.querySelectorAll('li[data-selectable="true"]').forEach((li) => {
        const id = li.dataset.id;
        const isSelected = selectedBookmarkIds.has(id);
        li.classList.toggle("bm-selected", isSelected);
        let isPartial = false;
        if (li.classList.contains("folder")) {
          const node = bookmarkNodeMap.get(id);
          isPartial = !isSelected && hasSelectedDescendant(node);
          li.classList.toggle("bm-selected-partial", isPartial);
        }
        const checkBtn = li.querySelector(":scope > .bm-select-check, :scope > .folder-row > .bm-select-check");
        checkBtn?.setAttribute("aria-checked", isSelected ? "true" : isPartial ? "mixed" : "false");
      });
    }

    const count =
      selectionScope === "readingList" ? getSelectedUniqueReadingListItems().length : selectedBookmarkIds.size;
    if (bookmarkSelectionCount) {
      bookmarkSelectionCount.textContent = t("selectedCountLabel", [String(count)]) || `${count} selected`;
    }
    if (bookmarkSelectionClear) {
      bookmarkSelectionClear.disabled = count === 0;
    }
    if (bookmarkSelectionDelete) {
      bookmarkSelectionDelete.disabled = count === 0;
    }
    if (selectionMode) {
      updateDraggableState();
      if (bookmarkMenu?.classList.contains("open")) {
        syncOpenAllMenuButtons(bookmarkMenu, getSelectedBookmarkUrls(), null, true);
        if (selectionScope === "readingList") {
          syncReadingListSelectionMenu(bookmarkMenu);
        } else {
          syncHeaderReadingListButtons();
        }
      }
      if (bookmarkReadingListMenu?.classList.contains("open") && selectionScope === "readingList") {
        syncOpenAllMenuButtons(bookmarkReadingListMenu, getSelectedBookmarkUrls(), null, true);
        syncReadingListSelectionMenu(bookmarkReadingListMenu);
      }
    }
  }

  function preserveScrollAnchor(anchorEl, mutate) {
    if (!bookmarkList || !anchorEl) {
      mutate();
      return;
    }
    const prevTop = anchorEl.getBoundingClientRect().top;
    mutate();
    const nextTop = anchorEl.getBoundingClientRect().top;
    const delta = nextTop - prevTop;
    if (delta) bookmarkList.scrollTo({ top: bookmarkList.scrollTop + delta, behavior: "instant" });
    scheduleStickyFoldersUpdate();
  }

  function enterSelectionMode(initialId = null, scope = "folders") {
    closeBookmarkMenus();
    selectionScope = scope === "readingList" ? "readingList" : "folders";
    const sectionSelector = `.bm-section[data-section="${selectionScope}"]`;
    if (selectionScope === "readingList") {
      bookmarkList?.querySelectorAll(`${sectionSelector} li.folder`).forEach((li) => {
        if (!bookmarkCollapsedFolders.has(li.dataset.key)) {
          setFolderOpen(li, true);
        }
      });
    }
    const anchorEl =
      (initialId != null &&
        bookmarkList?.querySelector(`${sectionSelector} li[data-id="${CSS.escape(String(initialId))}"]`)) ||
      bookmarkList?.querySelector(sectionSelector);

    preserveScrollAnchor(anchorEl, () => {
      selectionMode = true;
      selectionEnteredByLongPress = initialId != null;
      bookmarkSidebar?.setAttribute("data-select-scope", selectionScope);
      bookmarkSidebar?.classList.add("is-selecting");
      if (bookmarkSelectionBar) bookmarkSelectionBar.hidden = false;
      if (initialId != null && isNodeSelectable(initialId)) {
        toggleNodeSelection(initialId, true);
      }
      syncSelectionUI();
    });
  }

  function exitSelectionMode() {
    const anchorEl = bookmarkList?.querySelector(`.bm-section[data-section="${selectionScope}"]`);
    preserveScrollAnchor(anchorEl, () => {
      selectionMode = false;
      selectionScope = "folders";
      selectionEnteredByLongPress = false;
      selectedBookmarkIds.clear();
      bookmarkSidebar?.removeAttribute("data-select-scope");
      bookmarkSidebar?.classList.remove("is-selecting");
      if (bookmarkSelectionBar) bookmarkSelectionBar.hidden = true;
      updateDraggableState();
      syncSelectionUI();
    });
  }

  function getSelectedRootIds() {
    const ids = [];
    for (const id of selectedBookmarkIds) {
      const node = bookmarkNodeMap.get(id);
      if (!node || !isNodeSelectable(id)) continue;
      const parentId = node.parentId != null ? String(node.parentId) : null;
      if (!parentId || !selectedBookmarkIds.has(parentId)) {
        ids.push(id);
      }
    }
    return ids;
  }

  function getSelectedBookmarkNodes() {
    const nodes = [];
    getSelectedRootIds().forEach((id) => {
      const node = bookmarkNodeMap.get(id);
      if (!node) return;
      if (node.url) {
        nodes.push(node);
      } else {
        collectBookmarkDescendants(node).forEach((d) => {
          if (d.url) nodes.push(d);
        });
      }
    });
    return nodes;
  }

  function getSelectedBookmarkUrls() {
    return getSelectedBookmarkNodes().map((node) => node.url);
  }

  function getSelectedReadingListItems() {
    const seen = new Set();
    const items = [];
    getSelectedBookmarkNodes().forEach((node) => {
      if (!/^https?:\/\//i.test(node.url || "") || seen.has(node.url)) return;
      seen.add(node.url);
      items.push({ title: node.title || bmHost(node.url) || node.url, url: node.url });
    });
    return items;
  }

  async function deleteSelectedBookmarks() {
    if (!selectedBookmarkIds.size) return;

    if (selectionScope === "readingList") {
      if (!chrome?.readingList?.removeEntry) return;
      const items = getSelectedUniqueReadingListItems();
      if (!items.length) return;
      const msg = tPlural("removeReadingListBatchConfirm", items.length, [String(items.length)]);
      if (!(await confirmPrompt(msg))) return;
      const results = await Promise.allSettled(
        items.map((item) => chrome.readingList.removeEntry({ url: item.url }))
      );
      const removedCount = results.filter((r) => r.status === "fulfilled").length;
      exitSelectionMode();
      await loadBookmarks();
      if (removedCount > 0) {
        showToast(t("toastRemovedFromReadingList") || "Removed from reading list");
      }
      return;
    }

    const initialRootIds = getSelectedRootIds();
    if (!initialRootIds.length) return;

    let bookmarkCount = 0;
    let folderCount = 0;

    initialRootIds.forEach((id) => {
      const node = bookmarkNodeMap.get(id);
      if (!node) return;
      if (node.url) {
        bookmarkCount++;
      } else {
        folderCount++;
        collectBookmarkDescendants(node).forEach((d) => {
          if (d.url) bookmarkCount++;
          else folderCount++;
        });
      }
    });

    const parts = [];
    if (bookmarkCount > 0) parts.push(`${bookmarkCount} ${bookmarkCount === 1 ? "bookmark" : "bookmarks"}`);
    if (folderCount > 0) parts.push(`${folderCount} ${folderCount === 1 ? "folder" : "folders"}`);
    const summary = parts.join(" and ") || `${initialRootIds.length} items`;
    const message = t("massDeleteConfirm", [summary]) || `Delete ${summary}? This cannot be undone.`;
    if (!(await confirmPrompt(message))) return;

    syncSelectionUI();
    const rootIds = getSelectedRootIds();
    if (!rootIds.length) return;

    isBatchDeleting = true;
    const actuallyRemovedIds = new Set();
    try {
      for (const id of rootIds) {
        const node = bookmarkNodeMap.get(id);
        if (!node) continue;
        try {
          if (node.url) {
            await bookmarksCall("remove", id);
            actuallyRemovedIds.add(id);
          } else {
            await bookmarksCall("removeTree", id);
            actuallyRemovedIds.add(id);
            collectBookmarkDescendants(node).forEach((d) => actuallyRemovedIds.add(String(d.id)));
          }
        } catch (itemErr) {
          console.warn("Error removing bookmark item:", id, itemErr);
        }
      }
      if (actuallyRemovedIds.size > 0) {
        try {
          await saveFavoriteIds(state.favoriteIds.filter((id) => !actuallyRemovedIds.has(id)));
        } catch (favErr) {
          console.warn("Error updating favorites after mass delete:", favErr);
        }
      }
      exitSelectionMode();
      await loadBookmarks();
      if (actuallyRemovedIds.size > 0) {
        showToast(t("toastSelectedDeleted") || "Selected items deleted");
      }
    } catch (err) {
      console.error("Error mass deleting bookmarks:", err);
    } finally {
      isBatchDeleting = false;
      if (bookmarkSyncSkippedDuringBatch) {
        bookmarkSyncSkippedDuringBatch = false;
        scheduleBookmarkSync();
      }
    }
  }

  function findDefaultBookmarkFolder(rootChildren) {
    const folders = rootChildren.filter((node) => node.children);
    return (
      folders.find((node) => node.folderType === "bookmarks-bar") ||
      folders.find((node) => node.id === "toolbar_____") ||
      folders.find((node) => node.id === "1") ||
      folders.find((node) => !node.unmodifiable)
    );
  }

  // ---- Add / Edit Modal ----
  function closeFolderDropdown() {
    if (!folderDropdown) return;
    folderDropdown.classList.remove("open");
    folderDropdownBtn?.setAttribute("aria-expanded", "false");
  }

  function syncFolderDropdownDisplay() {
    if (!folderDropdownText || !folderDropdownMenu) return;
    const selected = editBookmarkFolder.selectedOptions[0];
    folderDropdownText.textContent = selected ? selected.title || selected.textContent.trim() : "";
    const currentVal = editBookmarkFolder.value;
    folderDropdownMenu.querySelectorAll(".folder-dropdown-option").forEach((opt) => {
      const isSelected = opt.dataset.value === currentVal;
      opt.classList.toggle("selected", isSelected);
      opt.setAttribute("aria-selected", String(isSelected));
    });
  }

  let editBookmarkPreviousFocus = null;

  function closeBookmarkModal() {
    closeFolderDropdown();
    editBookmarkModalBackdrop.classList.remove("open");
    editBookmarkModalBackdrop.setAttribute("aria-hidden", "true");
    editBookmarkModal.classList.remove("is-rename-folder", "is-add-folder");
    if (editBookmarkPreviousFocus?.isConnected) {
      editBookmarkPreviousFocus.focus({ preventScroll: true });
    }
    editBookmarkPreviousFocus = null;
  }

  editBookmarkModalBackdrop?.addEventListener("keydown", (event) => {
    if (!editBookmarkModalBackdrop.classList.contains("open")) return;
    if (event.key === "Escape") {
      if (folderDropdownMenu?.classList.contains("open")) return;
      event.preventDefault();
      event.stopPropagation();
      closeBookmarkModal();
      return;
    }
    if (event.key !== "Tab") return;
    const focusables = Array.from(
      editBookmarkModal.querySelectorAll(
        'button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled])'
      )
    ).filter((el) => el.offsetParent !== null);
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (event.shiftKey) {
      if (document.activeElement === first || !editBookmarkModal.contains(document.activeElement)) {
        event.preventDefault();
        last.focus();
      }
    } else if (document.activeElement === last || !editBookmarkModal.contains(document.activeElement)) {
      event.preventDefault();
      first.focus();
    }
  });

  function openBookmarkModal(mode, node, folderId = null, triggerEl = null) {
    editBookmarkPreviousFocus =
      triggerEl instanceof HTMLElement
        ? triggerEl
        : document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null;
    bookmarkModalMode = mode;
    const heading = document.getElementById("editBookmarkHeading");
    const nameLabel = document.querySelector('label[for="editBookmarkName"]');
    const isRename = mode === "renameFolder";
    const isAddFolder = mode === "addFolder";

    editBookmarkModal.classList.toggle("is-rename-folder", isRename);
    editBookmarkModal.classList.toggle("is-add-folder", isAddFolder);
    if (nameLabel) {
      nameLabel.textContent = t(isRename || isAddFolder ? "folderNameLabel" : "editBookmarkNameLabel");
    }

    if (isRename) {
      heading.textContent = t("editFolderHeading") || t("renameFolderHeading");
      currentBookmarkId = node.id;
      editBookmarkName.value = node.title || "";
      saveBookmarkChanges.disabled = !editBookmarkName.value.trim();
      editBookmarkOriginalParentId = node.parentId ? String(node.parentId) : null;
      const folderToken = ++bookmarkFolderLoadToken;
      hideNewBookmarkFolderRow();
      populateBookmarkFolderSelect(
        editBookmarkOriginalParentId,
        editBookmarkOriginalParentId,
        folderToken,
        node.id
      );
      editBookmarkModalBackdrop.classList.add("open");
      editBookmarkModalBackdrop.setAttribute("aria-hidden", "false");
      editBookmarkName.focus();
      editBookmarkName.select();
      return;
    }

    if (isAddFolder) {
      heading.textContent = t("addNewFolder");
      currentBookmarkId = null;
      editBookmarkName.value = "";
      saveBookmarkChanges.disabled = true;
      const folderToken = ++bookmarkFolderLoadToken;
      hideNewBookmarkFolderRow();
      populateBookmarkFolderSelect(folderId, null, folderToken);
      editBookmarkModalBackdrop.classList.add("open");
      editBookmarkModalBackdrop.setAttribute("aria-hidden", "false");
      editBookmarkName.focus();
      return;
    }

    heading.textContent = t(mode === "add" ? "addBookmarkHeading" : "editBookmarkHeading");

    if (mode === "add") {
      currentBookmarkId = null;
      editBookmarkName.value = node?.title || "";
      editBookmarkURL.value = node?.url || "";
      if (node?.url) {
        if (node.favIconUrl) {
          editBookmarkFavicon.onerror = () => {
            editBookmarkFavicon.onerror = null;
            updateModalFavicon();
          };
          editBookmarkFavicon.src = node.favIconUrl;
        } else {
          updateModalFavicon();
        }
        saveBookmarkChanges.disabled = false;
      } else {
        showUnknownModalIcon();
        saveBookmarkChanges.disabled = true;
      }
    } else {
      currentBookmarkId = node.id;
      editBookmarkName.value = node.title || "";
      editBookmarkURL.value = node.url || "";
      updateModalFavicon();
      saveBookmarkChanges.disabled = false;
    }

    const folderToken = ++bookmarkFolderLoadToken;
    hideNewBookmarkFolderRow();
    editBookmarkOriginalParentId = mode === "edit" && node.parentId ? String(node.parentId) : null;
    if (mode === "add") {
      populateBookmarkFolderSelect(folderId, null, folderToken);
    } else {
      loadEditBookmarkFolder(node, folderToken);
    }

    editBookmarkModalBackdrop.classList.add("open");
    editBookmarkModalBackdrop.setAttribute("aria-hidden", "false");
    editBookmarkName.focus();
  }

  function collectBookmarkFolderOptions(rootChildren, keepId, excludeId = null) {
    const options = [];
    const walk = (nodes, depth, blocked) =>
      nodes.forEach((node) => {
        if (!node.children) return;
        if (excludeId != null && String(node.id) === String(excludeId)) return;
        const readOnly = blocked || Boolean(node.unmodifiable);
        const isKept = keepId != null && String(node.id) === String(keepId);
        if (!readOnly || isKept) options.push({ id: String(node.id), title: node.title, depth, readOnly });
        walk(node.children, depth + 1, readOnly);
      });
    walk(rootChildren, 0, false);
    return options;
  }

  async function populateBookmarkFolderSelect(
    selectedId,
    keepId,
    token = ++bookmarkFolderLoadToken,
    excludeId = null
  ) {
    editBookmarkFolder.disabled = true;
    if (folderDropdownBtn) folderDropdownBtn.disabled = true;
    let hasFolderOptions = false;
    try {
      const tree = await bookmarksCall("getTree");
      if (token !== bookmarkFolderLoadToken) return;

      const rootChildren = tree[0]?.children || [];
      const options = collectBookmarkFolderOptions(rootChildren, keepId, excludeId);
      hasFolderOptions = options.length > 0;

      editBookmarkFolder.replaceChildren(
        ...options.map((option) => {
          const element = document.createElement("option");
          element.value = option.id;
          const name = option.title || t("untitledFolder");
          element.textContent = "\u2003".repeat(option.depth) + name + (option.readOnly ? " 🔒" : "");
          element.title = name;
          return element;
        })
      );

      if (folderDropdownMenu) {
        folderDropdownMenu.replaceChildren(
          ...options.map((option) => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "folder-dropdown-option";
            btn.setAttribute("role", "option");
            btn.dataset.value = option.id;
            btn.style.setProperty("--depth", String(option.depth));
            const name = (option.title || t("untitledFolder")) + (option.readOnly ? " 🔒" : "");
            btn.innerHTML = `${bmIcon("folder")}<span class="folder-dropdown-option-name"></span>${bmIcon("check", "folder-dropdown-check")}`;
            btn.querySelector(".folder-dropdown-option-name").textContent = name;
            return btn;
          })
        );
      }

      const defaultId = findDefaultBookmarkFolder(rootChildren)?.id;
      const candidates = [selectedId, defaultId, options[0]?.id].map((id) => (id == null ? null : String(id)));
      const chosen = candidates.find((id) => id !== null && options.some((option) => option.id === id));
      if (chosen) editBookmarkFolder.value = chosen;
      if (folderDropdownBtn) folderDropdownBtn.disabled = !hasFolderOptions;
      if (!hasFolderOptions) closeFolderDropdown();
      syncFolderDropdownDisplay();
    } catch (err) {
      console.warn("Unable to load bookmark folders:", err);
    } finally {
      if (token === bookmarkFolderLoadToken) {
        editBookmarkFolder.disabled = false;
        if (folderDropdownBtn) folderDropdownBtn.disabled = !hasFolderOptions;
      }
    }
  }

  async function loadEditBookmarkFolder(node, token) {
    let parentId = node.parentId;
    if (!parentId) {
      try {
        const [fullNode] = await bookmarksCall("get", node.id);
        parentId = fullNode?.parentId;
      } catch (err) {
        console.warn("Unable to read the bookmark's folder:", err);
      }
    }
    if (token !== bookmarkFolderLoadToken) return;
    editBookmarkOriginalParentId = parentId ? String(parentId) : null;
    await populateBookmarkFolderSelect(editBookmarkOriginalParentId, editBookmarkOriginalParentId, token);
  }

  function updateNewBookmarkFolderHint() {
    const selected = editBookmarkFolder.selectedOptions[0];
    const parentName = selected ? selected.title : "";
    newBookmarkFolderHint.textContent = `${t("newFolderIn")}: ${parentName}`;
  }

  function showNewBookmarkFolderRow() {
    newBookmarkFolderRow.classList.add("open");
    newBookmarkFolderButton.setAttribute("aria-expanded", "true");
    newBookmarkFolderName.value = "";
    updateNewBookmarkFolderHint();
    newBookmarkFolderName.focus({ preventScroll: true });
  }

  function hideNewBookmarkFolderRow() {
    newBookmarkFolderRow.classList.remove("open");
    newBookmarkFolderButton.setAttribute("aria-expanded", "false");
    newBookmarkFolderName.value = "";
  }

  async function createBookmarkFolderFromModal() {
    const title = newBookmarkFolderName.value.trim();
    if (!title) {
      newBookmarkFolderName.focus();
      return;
    }
    const details = { title };
    if (editBookmarkFolder.value) details.parentId = editBookmarkFolder.value;

    try {
      const folder = await bookmarksCall("create", details);
      hideNewBookmarkFolderRow();
      await populateBookmarkFolderSelect(folder.id, editBookmarkOriginalParentId);
      folderDropdownBtn?.focus();
    } catch (err) {
      console.error("Error creating folder:", err);
      await alertPrompt(t("createFolderError"));
    }
  }

  newBookmarkFolderButton.addEventListener("click", showNewBookmarkFolderRow);
  createBookmarkFolderButton.addEventListener("click", createBookmarkFolderFromModal);
  cancelBookmarkFolderButton.addEventListener("click", function () {
    hideNewBookmarkFolderRow();
    newBookmarkFolderButton.focus();
  });
  editBookmarkFolder.addEventListener("change", () => {
    syncFolderDropdownDisplay();
    updateNewBookmarkFolderHint();
  });

  folderDropdownBtn?.addEventListener("click", (event) => {
    event.stopPropagation();
    if (!folderDropdownMenu?.children.length) {
      closeFolderDropdown();
      return;
    }
    const isOpen = folderDropdown.classList.toggle("open");
    folderDropdownBtn.setAttribute("aria-expanded", String(isOpen));
    if (isOpen) {
      const active = folderDropdownMenu.querySelector(".folder-dropdown-option.selected") ||
        folderDropdownMenu.querySelector(".folder-dropdown-option");
      active?.scrollIntoView({ block: "nearest" });
      active?.focus({ preventScroll: true });
    }
  });

  folderDropdownMenu?.addEventListener("click", (event) => {
    const option = event.target.closest(".folder-dropdown-option");
    if (!option) return;
    editBookmarkFolder.value = option.dataset.value;
    editBookmarkFolder.dispatchEvent(new Event("change"));
    closeFolderDropdown();
    folderDropdownBtn?.focus({ preventScroll: true });
  });

  folderDropdownMenu?.addEventListener("keydown", (event) => {
    const opts = Array.from(folderDropdownMenu.querySelectorAll(".folder-dropdown-option"));
    const idx = opts.indexOf(document.activeElement);
    if (event.key === "ArrowDown") {
      event.preventDefault();
      opts[(idx + 1) % opts.length]?.focus({ preventScroll: true });
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      opts[(idx - 1 + opts.length) % opts.length]?.focus({ preventScroll: true });
    } else if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      closeFolderDropdown();
      folderDropdownBtn?.focus({ preventScroll: true });
    }
  });

  editBookmarkModal.addEventListener("click", (event) => {
    if (!event.target.closest("#folderDropdown")) closeFolderDropdown();
  });

  newBookmarkFolderName.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
      event.preventDefault();
      createBookmarkFolderFromModal();
    } else if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      hideNewBookmarkFolderRow();
      newBookmarkFolderButton.focus();
    }
  });

  function showUnknownModalIcon() {
    editBookmarkFavicon.onerror = null;
    editBookmarkFavicon.src = BOOKMARK_UNKNOWN_ICON;
  }

  function updateModalFavicon() {
    const raw = editBookmarkURL.value.trim();
    if (!raw) {
      showUnknownModalIcon();
      return;
    }
    try {
      const url = normalizeBookmarkUrl(raw);
      new URL(url);
      setBookmarkFavicon(editBookmarkFavicon, url);
    } catch {
      showUnknownModalIcon();
    }
  }

  editBookmarkURL.addEventListener("input", function () {
    editBookmarkURL.setCustomValidity("");
    saveBookmarkChanges.disabled = editBookmarkURL.value.trim() === "";
    clearTimeout(modalFaviconTimer);
    if (!editBookmarkURL.value.trim()) showUnknownModalIcon();
    else modalFaviconTimer = setTimeout(updateModalFavicon, 450);
  });

  editBookmarkURL.addEventListener("change", function () {
    clearTimeout(modalFaviconTimer);
    updateModalFavicon();
  });

  editBookmarkName.addEventListener("input", () => {
    if (bookmarkModalMode === "renameFolder" || bookmarkModalMode === "addFolder") {
      saveBookmarkChanges.disabled = editBookmarkName.value.trim() === "";
    }
  });

  saveBookmarkChanges.addEventListener("click", async function () {
    const title = editBookmarkName.value.trim();
    if (bookmarkModalMode === "renameFolder") {
      if (!currentBookmarkId || !title) return;
      try {
        await bookmarksCall("update", currentBookmarkId, { title });
        const newParentId = editBookmarkFolder.value;
        if (newParentId && newParentId !== editBookmarkOriginalParentId) {
          await bookmarksCall("move", currentBookmarkId, { parentId: newParentId });
        }
        closeBookmarkModal();
        loadBookmarks();
        showToast(t("toastFolderUpdated") || "Folder updated");
      } catch (err) {
        console.error("Error updating folder:", err);
        await alertPrompt(t(!bookmarksAPI ? "bookmarksUnavailable" : "saveFolderError"));
      }
      return;
    }

    if (bookmarkModalMode === "addFolder") {
      if (!title) return;
      try {
        let parentId = editBookmarkFolder.value;
        if (!parentId) {
          const tree = await bookmarksCall("getTree");
          parentId = findDefaultBookmarkFolder(tree[0]?.children || [])?.id;
        }
        const details = { title };
        if (parentId) details.parentId = parentId;
        await bookmarksCall("create", details);
        closeBookmarkModal();
        loadBookmarks();
        showToast(t("toastFolderCreated") || "Folder created");
      } catch (err) {
        console.error("Error creating folder:", err);
        await alertPrompt(t(!bookmarksAPI ? "bookmarksUnavailable" : "createFolderError"));
      }
      return;
    }

    const rawUrl = normalizeBookmarkUrl(editBookmarkURL.value.trim());
    if (!editBookmarkURL.value.trim()) return;

    const href = toBookmarkHref(rawUrl);
    if (!href) {
      editBookmarkURL.setCustomValidity(t("invalidBookmarkUrl"));
      editBookmarkURL.reportValidity();
      return;
    }

    try {
      if (bookmarkModalMode === "add") {
        const details = { title: title || rawUrl, url: href };
        let parentId = editBookmarkFolder.value;
        if (!parentId) {
          const tree = await bookmarksCall("getTree");
          parentId = findDefaultBookmarkFolder(tree[0]?.children || [])?.id;
        }
        if (parentId) details.parentId = parentId;
        await bookmarksCall("create", details);
      } else {
        if (!currentBookmarkId) return;
        await bookmarksCall("update", currentBookmarkId, { title, url: href });
        const newParentId = editBookmarkFolder.value;
        if (newParentId && editBookmarkOriginalParentId && newParentId !== editBookmarkOriginalParentId) {
          await bookmarksCall("move", currentBookmarkId, { parentId: newParentId });
        }
      }

      closeBookmarkModal();
      loadBookmarks();
      showToast(
        t(bookmarkModalMode === "add" ? "toastBookmarkAdded" : "toastBookmarkUpdated") ||
          (bookmarkModalMode === "add" ? "Bookmark added" : "Bookmark updated")
      );
    } catch (err) {
      console.error("Error saving bookmark:", err);
      await alertPrompt(t(!bookmarksAPI ? "bookmarksUnavailable" : "saveBookmarkError"));
    }
  });

  cancelBookmarkEdit.addEventListener("click", closeBookmarkModal);
  editBookmarkModalBackdrop.addEventListener("click", (e) => {
    if (e.target === editBookmarkModalBackdrop) closeBookmarkModal();
  });

  editBookmarkName.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      if (bookmarkModalMode === "renameFolder" || bookmarkModalMode === "addFolder") {
        if (!saveBookmarkChanges.disabled) saveBookmarkChanges.click();
      } else {
        editBookmarkURL.focus();
      }
    } else if (event.key === "Escape") {
      closeBookmarkModal();
    }
  });

  editBookmarkURL.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      if (!saveBookmarkChanges.disabled) saveBookmarkChanges.click();
    } else if (event.key === "Escape") {
      closeBookmarkModal();
    }
  });

  // ---- Folder / Section Toggle & Animation ----
  function setFolderOpen(folder, open) {
    folder.classList.toggle("open", open);
    folder.querySelector(":scope > .folder-row > .folder-toggle")?.setAttribute("aria-expanded", String(open));
    folder.querySelector(":scope > .folder-row > .bm-chevron-btn")?.setAttribute("aria-expanded", String(open));
  }

  function scrollIntoPlace(element) {
    const row = element.querySelector(":scope > .folder-row");
    const pinnedTop = row ? Number.parseFloat(getComputedStyle(row).top) || 0 : 0;
    const offset = element.getBoundingClientRect().top - bookmarkList.getBoundingClientRect().top - pinnedTop;
    if (offset < -0.5) bookmarkList.scrollTo({ top: bookmarkList.scrollTop + offset, behavior: "instant" });
  }

  function measureList(list) {
    const style = getComputedStyle(list);
    return { height: style.height, paddingTop: style.paddingTop, paddingBottom: style.paddingBottom };
  }

  function animateList(owner, open, full) {
    const list = owner.querySelector(":scope > ul");
    if (!list) return;
    list._folderAnimation?.cancel();
    full ??= measureList(list);
    const none = { height: "0px", paddingTop: "0px", paddingBottom: "0px" };
    list.style.overflow = "clip";
    const animation = list.animate(open ? [none, full] : [full, none], {
      duration: 260,
      easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    });
    list._folderAnimation = animation;
    const finish = () => {
      if (list._folderAnimation !== animation) return;
      list._folderAnimation = null;
      list.style.overflow = "";
      owner.classList.remove("closing");
    };
    animation.addEventListener("finish", finish);
    animation.addEventListener("cancel", finish);
  }

  function toggleFolder(folder) {
    const open = !folder.classList.contains("open");
    const animate = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!open) {
      if (animate) folder.classList.add("closing");
      scrollIntoPlace(folder);
    }
    setFolderOpen(folder, open);
    if (open) bookmarkCollapsedFolders.delete(folder.dataset.key);
    else bookmarkCollapsedFolders.add(folder.dataset.key);
    updateFoldersChevron();
    if (animate) animateList(folder, open);
    scheduleStickyFoldersUpdate();
  }

  function setSectionOpen(section, open) {
    section.classList.toggle("folded", !open);
    if (section.dataset.section !== "folders") section.classList.toggle("collapsed", !open);
    const expanded = String(open);
    section.querySelector(":scope > .bm-section-header .bm-chevron-btn")?.setAttribute("aria-expanded", expanded);
    section.querySelector(":scope > .bm-section-header .bm-section-toggle")?.setAttribute("aria-expanded", expanded);
  }

  function toggleSection(section) {
    const key = section.dataset.section;
    if (key === "folders") {
      toggleAllFolders(section);
      return;
    }
    const open = section.classList.contains("collapsed");
    const animate = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!open) {
      if (animate) section.classList.add("closing");
      scrollIntoPlace(section);
    }
    setSectionOpen(section, open);
    if (open) bookmarkCollapsedSections.delete(key);
    else bookmarkCollapsedSections.add(key);
    if (animate) animateList(section, open);
  }

  function hasOpenMainFolder(section) {
    return section.querySelector(":scope > ul > li.folder.open") !== null;
  }

  function updateFoldersChevron() {
    const section = bookmarkList.querySelector('.bm-section[data-section="folders"]');
    if (section) setSectionOpen(section, hasOpenMainFolder(section));
  }

  function toggleAllFolders(section) {
    const expand = !hasOpenMainFolder(section);
    const animate = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const changed = Array.from(section.querySelectorAll(":scope > ul > li.folder")).filter(
      (folder) => folder.classList.contains("open") !== expand
    );
    const sizes = expand ? [] : changed.map((folder) => measureList(folder.querySelector(":scope > ul")));
    if (!expand) {
      changed.forEach((folder) => {
        if (animate) folder.classList.add("closing");
        scrollIntoPlace(folder);
      });
    }
    section.querySelectorAll("li.folder").forEach((folder) => {
      setFolderOpen(folder, expand);
      if (expand) bookmarkCollapsedFolders.delete(folder.dataset.key);
      else bookmarkCollapsedFolders.add(folder.dataset.key);
    });
    updateFoldersChevron();
    if (animate) changed.forEach((folder, index) => animateList(folder, expand, sizes[index]));
  }

  async function fetchHistoryItems(searchText, limit) {
    if (!state.showHistory || !extApi?.history?.search || limit <= 0) return [];
    const maxResults = limit >= HISTORY_SEARCH_COUNT_ALL ? HISTORY_SEARCH_COUNT_ALL : limit * 2;
    const query = { text: searchText, maxResults, startTime: 0 };
    const entries = isFirefox
      ? await extApi.history.search(query)
      : await new Promise((resolve) =>
        extApi.history.search(query, (res) => {
          if (chrome.runtime?.lastError) resolve([]);
          else resolve(res || []);
        })
      );
    return (entries || [])
      .filter((entry) => /^https?:\/\//i.test(entry.url || ""))
      .slice(0, limit)
      .map((entry, idx) => ({
        id: `hist:${idx}:${entry.url}`,
        title: entry.title || bmHost(entry.url),
        url: entry.url,
        dateAdded: entry.lastVisitTime,
        isHistory: true,
      }));
  }

  function renderHistorySectionItems(items, { isSearch = false } = {}) {
    let section = bookmarkList.querySelector('.bm-section[data-section="history"]');
    if (items.length === 0) {
      if (section) {
        if (isSearch) {
          section.dataset.searchActive = "1";
          section.classList.add("bm-hidden");
          section.querySelector(".bm-badge").textContent = "0";
        } else if (defaultHistoryItems.length === 0) {
          section.remove();
        }
      }
      if (isSearch) updateSearchEmptyState();
      return;
    }

    if (!section) {
      const newList = displayBookmarks(items, { sort: false, section: "history" });
      section = createBookmarkSection("history", t("historySection"), items.length, newList, { hasMenu: true });
      bookmarkList.appendChild(section);
    } else {
      const oldList = section.querySelector(":scope > ul");
      if (!oldList) {
        section.appendChild(displayBookmarks(items, { sort: false, section: "history" }));
      } else {
        const existingByUrl = new Map();
        Array.from(oldList.children).forEach((li) => {
          if (li.dataset?.url && !existingByUrl.has(li.dataset.url)) {
            existingByUrl.set(li.dataset.url, li);
          }
        });
        const nextNodes = items.map((node) => {
          const reused = existingByUrl.get(node.url);
          if (reused) {
            existingByUrl.delete(node.url);
            reused.dataset.id = node.id;
            reused.dataset.title = node.title || "";
            reused.dataset.search = `${node.title || ""}\n${node.url}`.toLowerCase();
            const titleEl = reused.querySelector(".bm-title");
            const nextTitle = node.title || bmHost(node.url);
            if (titleEl && titleEl.textContent !== nextTitle) titleEl.textContent = nextTitle;
            const linkEl = reused.querySelector("a");
            const nextLinkTitle = node.title ? `${node.title}\n${node.url}` : node.url;
            if (linkEl && linkEl.title !== nextLinkTitle) linkEl.title = nextLinkTitle;
            bookmarkNodeMap.set(String(node.id), node);
            return reused;
          }
          return createBookmarkItem(node);
        });
        existingByUrl.forEach((staleLi) => staleLi.remove());
        nextNodes.forEach((li, index) => {
          const currentAtIndex = oldList.children[index];
          if (currentAtIndex !== li) oldList.insertBefore(li, currentAtIndex || null);
        });
      }
      section.querySelector(".bm-badge").textContent = String(items.length);
    }

    if (isSearch) {
      section.dataset.searchActive = "1";
      section.classList.remove("bm-hidden");
      setSectionOpen(section, true);
      updateSearchEmptyState();
    } else {
      delete section.dataset.searchActive;
      section.dataset.count = String(items.length);
      section.classList.remove("bm-hidden");
      setSectionOpen(section, !bookmarkCollapsedSections.has("history"));
    }
  }

  async function searchFullHistory(term) {
    if (!state.showHistory || !extApi?.history?.search) return;
    const token = ++historySearchToken;
    try {
      const matches = await fetchHistoryItems(term, state.historySearchCount);
      if (token !== historySearchToken || bookmarkSearch.value.trim().toLowerCase() !== term) return;
      renderHistorySectionItems(matches, { isSearch: true });
    } catch (err) {
      console.warn("Unable to search history:", err);
    }
  }

  // ---- Search ----
  function updateSearchEmptyState(term = bookmarkSearch.value.trim().toLowerCase()) {
    const existing = bookmarkList.querySelector(":scope > .bm-search-empty");
    const sections = Array.from(bookmarkList.querySelectorAll(":scope > .bm-section"));
    const shouldShow =
      Boolean(term) && sections.length > 0 && sections.every((section) => section.classList.contains("bm-hidden"));

    if (shouldShow) {
      if (!existing) {
        const empty = document.createElement("li");
        empty.className = "bm-empty-state bm-search-empty";
        empty.textContent = t("emptySearchResults");
        bookmarkList.appendChild(empty);
      }
    } else if (existing) {
      existing.remove();
    }
  }

  function applyBookmarkSearch() {
    clearTimeout(bookmarkSearchTimer);
    const term = bookmarkSearch.value.trim().toLowerCase();
    const items = bookmarkList.querySelectorAll("li[data-url]");
    const folders = Array.from(bookmarkList.querySelectorAll("li.folder")).reverse();
    const isHidden = (row) => row.classList.contains("bm-hidden");

    if (!term) {
      historySearchToken++;
      const historySection = bookmarkList.querySelector('.bm-section[data-section="history"]');
      if (historySection?.dataset.searchActive) {
        renderHistorySectionItems(defaultHistoryItems, { isSearch: false });
      }
      items.forEach((li) => li.classList.remove("bm-hidden"));
      folders.forEach((li) => {
        li.classList.remove("bm-hidden");
        setFolderOpen(li, !bookmarkCollapsedFolders.has(li.dataset.key));
        const badge = li.querySelector(":scope > .folder-row .bm-badge");
        if (badge && li.dataset.count != null) badge.textContent = String(li.dataset.count);
      });
      bookmarkList.querySelectorAll(".bm-section").forEach((section) => {
        section.classList.remove("bm-hidden");
        if (section.dataset.section !== "folders") {
          setSectionOpen(section, !bookmarkCollapsedSections.has(section.dataset.section));
        }
        section.querySelector(".bm-badge").textContent = String(section.dataset.count);
      });
    } else {
      items.forEach((li) => li.classList.toggle("bm-hidden", !li.dataset.search.includes(term)));

      folders.forEach((li) => {
        const selfMatches = li.dataset.search.includes(term);
        if (selfMatches) {
          li.querySelectorAll("li").forEach((child) => child.classList.remove("bm-hidden"));
          li.querySelectorAll("li.folder").forEach((sub) => setFolderOpen(sub, true));
        }
        const hasVisibleChild = Array.from(li.querySelectorAll(":scope > ul > li")).some((child) => !isHidden(child));
        li.classList.toggle("bm-hidden", !selfMatches && !hasVisibleChild);
        if (hasVisibleChild) setFolderOpen(li, true);
      });

      folders.forEach((li) => {
        const badge = li.querySelector(":scope > .folder-row .bm-badge");
        if (badge) {
          const visibleEntries = Array.from(li.querySelectorAll("li[data-url]")).filter(
            (item) => !isHidden(item)
          ).length;
          badge.textContent = String(visibleEntries);
        }
      });

      bookmarkList.querySelectorAll(".bm-section").forEach((section) => {
        const visibleRows = Array.from(section.querySelectorAll(":scope > ul > li")).filter((row) => !isHidden(row));
        section.classList.toggle("bm-hidden", visibleRows.length === 0);
        if (visibleRows.length && section.dataset.section !== "folders") setSectionOpen(section, true);
        const isEntryCountSection =
          section.dataset.section === "readingList" || section.dataset.section === "folders";
        const badgeCount = isEntryCountSection
          ? Array.from(section.querySelectorAll("li[data-url]")).filter((item) => !isHidden(item)).length
          : visibleRows.length;
        section.querySelector(".bm-badge").textContent = String(badgeCount);
      });

      searchFullHistory(term);
    }

    updateSearchEmptyState(term);
    updateFoldersChevron();
    updateDraggableState();
    scheduleStickyFoldersUpdate();
    bookmarkSearchClearButton.style.display = term ? "inline-flex" : "none";
  }

  bookmarkSearch.addEventListener("input", function () {
    clearTimeout(bookmarkSearchTimer);
    const hasText = bookmarkSearch.value.trim() !== "";
    bookmarkSearchClearButton.style.display = hasText ? "inline-flex" : "none";
    if (hasText) bookmarkSearchTimer = setTimeout(applyBookmarkSearch, 150);
    else applyBookmarkSearch();
  });

  bookmarkSearchClearButton.addEventListener("click", function () {
    bookmarkSearch.value = "";
    bookmarkSearch.dispatchEvent(new Event("input"));
    bookmarkSearch.focus();
  });

  function getNavigableBookmarkItems() {
    if (!bookmarkList) return [];
    return Array.from(
      bookmarkList.querySelectorAll(".bm-section-toggle, .folder-toggle, li[data-url] > a")
    ).filter((el) => el.getClientRects().length > 0);
  }

  bookmarkList?.addEventListener("focusin", function (event) {
    const target = event.target instanceof Element ? event.target : null;
    if (!target) return;
    const focusEl = target.closest(".folder-toggle, li[data-url] > a");
    if (!focusEl) return;

    const ownFolder = focusEl.classList.contains("folder-toggle") ? focusEl.closest("li.folder") : null;
    let ancestor = ownFolder ? ownFolder.parentElement?.closest("li.folder") : focusEl.closest("li.folder");
    let stickyBottom = bookmarkList.getBoundingClientRect().top;

    while (ancestor) {
      if (ancestor.hasAttribute("data-sticky-slot")) {
        const row = ancestor.querySelector(":scope > .folder-row");
        if (row) {
          stickyBottom = Math.max(stickyBottom, row.getBoundingClientRect().bottom);
        }
      }
      ancestor = ancestor.parentElement?.closest("li.folder");
    }

    const rect = focusEl.getBoundingClientRect();
    const minTop = stickyBottom + 4;
    if (rect.top < minTop) {
      bookmarkList.scrollTo({ top: bookmarkList.scrollTop + (rect.top - minTop), behavior: "instant" });
      scheduleStickyFoldersUpdate();
    }
  });

  bookmarkSearch.addEventListener("keydown", function (event) {
    if (event.key === "ArrowDown") {
      const first = getNavigableBookmarkItems()[0];
      if (first) {
        event.preventDefault();
        first.focus();
      }
      return;
    }
    if (event.key !== "Escape") return;
    event.preventDefault();
    if (bookmarkSearch.value !== "") {
      bookmarkSearch.value = "";
      bookmarkSearch.dispatchEvent(new Event("input"));
    } else {
      bookmarkSearch.blur();
    }
  });

  bookmarkList?.addEventListener("keydown", function (event) {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    const current = event.target.closest(".bm-section-toggle, .folder-toggle, li[data-url] > a");
    if (!current) return;

    const isRtl = document.documentElement.dir === "rtl" || getComputedStyle(bookmarkList).direction === "rtl";
    const expandKey = isRtl ? "ArrowLeft" : "ArrowRight";
    const collapseKey = isRtl ? "ArrowRight" : "ArrowLeft";

    if (event.key === "ArrowDown" || event.key === "ArrowUp" || event.key === "Home" || event.key === "End") {
      const items = getNavigableBookmarkItems();
      const idx = items.indexOf(current);
      if (idx === -1) return;
      event.preventDefault();

      if (event.key === "ArrowDown") {
        items[Math.min(idx + 1, items.length - 1)]?.focus();
      } else if (event.key === "ArrowUp") {
        if (idx === 0) bookmarkSearch?.focus();
        else items[idx - 1]?.focus();
      } else if (event.key === "Home") {
        items[0]?.focus();
      } else {
        items[items.length - 1]?.focus();
      }
      return;
    }

    if (event.key === expandKey) {
      if (current.classList.contains("folder-toggle")) {
        const folder = current.closest(".folder");
        if (!folder) return;
        event.preventDefault();
        if (!folder.classList.contains("open")) {
          if (selectionMode) toggleFolder(folder);
          else current.click();
        } else {
          const items = getNavigableBookmarkItems();
          const next = items[items.indexOf(current) + 1];
          if (next && folder.contains(next)) next.focus();
        }
      } else if (current.classList.contains("bm-section-toggle")) {
        const section = current.closest(".bm-section");
        if (!section) return;
        event.preventDefault();
        if (current.getAttribute("aria-expanded") === "false") {
          current.click();
        } else {
          const items = getNavigableBookmarkItems();
          const next = items[items.indexOf(current) + 1];
          if (next && section.contains(next)) next.focus();
        }
      }
      return;
    }

    if (event.key === collapseKey) {
      if (current.classList.contains("folder-toggle")) {
        const folder = current.closest(".folder");
        if (!folder) return;
        event.preventDefault();
        if (folder.classList.contains("open")) {
          if (selectionMode) toggleFolder(folder);
          else current.click();
        } else {
          const parentToggle =
            folder.parentElement?.closest(".folder")?.querySelector(":scope > .folder-row > .folder-toggle") ||
            folder.closest(".bm-section")?.querySelector(":scope > .bm-section-header .bm-section-toggle");
          parentToggle?.focus();
        }
      } else if (current.classList.contains("bm-section-toggle")) {
        if (current.getAttribute("aria-expanded") === "true") {
          event.preventDefault();
          current.click();
        }
      } else if (current.matches("li[data-url] > a")) {
        event.preventDefault();
        const parentToggle =
          current.closest(".folder")?.querySelector(":scope > .folder-row > .folder-toggle") ||
          current.closest(".bm-section")?.querySelector(":scope > .bm-section-header .bm-section-toggle");
        parentToggle?.focus();
      }
    }
  });

  document.addEventListener("keydown", function (event) {
    const promptModal = document.getElementById("prompt-modal-container");
    if (promptModal?.style.display === "flex") return;
    if (editBookmarkModalBackdrop?.classList.contains("open")) return;
    if (document.getElementById("importBookmarksModalBackdrop")?.classList.contains("open")) return;
    if (deleteHistoryModalBackdrop?.classList.contains("open")) return;
    if (document.getElementById("settingsPanel")?.classList.contains("open")) return;

    if (selectionMode && event.key === "Escape") {
      event.preventDefault();
      exitSelectionMode();
      return;
    }

    const searchShortcut = window.frostMarkShortcuts?.search || DEFAULT_SHORTCUTS[SHORTCUT_SEARCH_KEY];
    const isSlash = event.key === "/" && !event.ctrlKey && !event.metaKey && !event.altKey;
    const isSearchShortcut = matchesShortcut(event, searchShortcut);
    const isArrowNav =
      (event.key === "ArrowDown" || event.key === "ArrowUp") &&
      !event.ctrlKey &&
      !event.metaKey &&
      !event.altKey;

    if (isArrowNav) {
      const target = event.target;
      const inList = target instanceof HTMLElement && bookmarkList?.contains(target);
      const inInput =
        target instanceof HTMLElement &&
        (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.tagName === "SELECT" || target.isContentEditable);
      if (!inList && !inInput && !target?.closest?.(".bookmark-menu.open, #bookmarkMenu.open")) {
        const items = getNavigableBookmarkItems();
        if (items.length) {
          event.preventDefault();
          (event.key === "ArrowUp" ? items[items.length - 1] : items[0]).focus();
        }
      }
      return;
    }

    if (!isSlash && !isSearchShortcut) return;

    if (isSlash || isAltOnlyShortcut(searchShortcut)) {
      const target = event.target;
      if (
        target instanceof HTMLElement &&
        (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.tagName === "SELECT" || target.isContentEditable)
      ) {
        return;
      }
    }

    event.preventDefault();
    bookmarkSearch.focus({ preventScroll: true });
    bookmarkSearch.select();
  });

  // ---- Sort & View Controls ----
  function updateSortButtons() {
    const activeIndex = Math.max(
      0,
      bookmarkSortButtons.findIndex((button) => button.dataset.sort === state.sortMethod)
    );
    bookmarkSortButtons.forEach((button, index) => {
      button.classList.toggle("active", index === activeIndex);
      button.setAttribute("aria-pressed", String(index === activeIndex));
    });
    bookmarkSortButtons[0]?.parentElement.style.setProperty("--i", activeIndex);
  }

  function updateViewButtons() {
    const isGrid = state.gridView;
    bookmarkViewGrid.classList.toggle("active", isGrid);
    bookmarkViewList.classList.toggle("active", !isGrid);
    bookmarkViewGrid.setAttribute("aria-pressed", String(isGrid));
    bookmarkViewList.setAttribute("aria-pressed", String(!isGrid));
    bookmarkViewGrid.parentElement.style.setProperty("--i", isGrid ? 0 : 1);

    bookmarkList.classList.add("view-switching");
    bookmarkList.classList.toggle("grid-view", isGrid);
    void bookmarkList.offsetWidth;
    bookmarkList.classList.remove("view-switching");
  }

  bookmarkSortButtons.forEach((button) => {
    button.addEventListener("click", async function () {
      const method = button.dataset.sort;
      if (method === state.sortMethod) return;
      state.sortMethod = method;
      await storageSet({ [KEYS.SORT_METHOD]: method });
      updateSortButtons();
      loadBookmarks();
    });
  });

  bookmarkViewGrid.addEventListener("click", () => {
    if (!bookmarkGridCheckbox.checked) bookmarkGridCheckbox.click();
  });

  bookmarkViewList.addEventListener("click", () => {
    if (bookmarkGridCheckbox.checked) bookmarkGridCheckbox.click();
  });

  bookmarkGridCheckbox.addEventListener("change", async function () {
    state.gridView = bookmarkGridCheckbox.checked;
    await storageSet({ [KEYS.GRID_VIEW]: state.gridView });
    updateViewButtons();
  });

  function sortBookmarkNodes(nodes) {
    if (state.sortMethod === "default") return nodes;
    const direction = state.sortMethod.endsWith("-desc") ? -1 : 1;
    const byName = state.sortMethod.startsWith("title");
    const nameOf = (node) => node.title || (node.url ? bmHost(node.url) : "");
    return [...nodes].sort(
      (a, b) =>
        direction * (byName ? nameOf(a).localeCompare(nameOf(b)) : (a.dateAdded || 0) - (b.dateAdded || 0))
    );
  }

  // ---- Favicon & Rendering ----
  function setBookmarkFavicon(faviconElement, pageUrl) {
    const offlineFallback = () => {
      faviconElement.onerror = null;
      faviconElement.src = BOOKMARK_UNKNOWN_ICON;
    };

    const googleFallback = () => {
      try {
        faviconElement.src = `https://www.google.com/s2/favicons?domain=${new URL(pageUrl).hostname}&sz=32`;
        faviconElement.onerror = offlineFallback;
      } catch {
        offlineFallback();
      }
    };

    if (!isFirefox && !isOpera && extApi?.runtime?.id) {
      faviconElement.src = `chrome-extension://${extApi.runtime.id}/_favicon/?pageUrl=${encodeURIComponent(pageUrl)}&size=32`;
      faviconElement.onerror = googleFallback;
    } else {
      googleFallback();
    }
  }

  let bookmarkMoreButtonTemplate = null;
  let bookmarkChevronButtonTemplate = null;

  function createMoreButton(labelKey = "bookmarkOptionsAria") {
    if (!bookmarkMoreButtonTemplate) {
      const button = document.createElement("button");
      button.type = "button";
      button.classList.add("bookmark-more-button");
      button.setAttribute("aria-haspopup", "true");
      button.innerHTML = bmIcon("dots");
      bookmarkMoreButtonTemplate = button;
    }
    const clone = bookmarkMoreButtonTemplate.cloneNode(true);
    const label = t(labelKey);
    clone.setAttribute("aria-label", label);
    clone.title = label;
    return clone;
  }

  function createChevronButton(isOpen) {
    if (!bookmarkChevronButtonTemplate) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "bm-chevron-btn";
      button.setAttribute("aria-label", t("expandCollapseAria"));
      button.innerHTML = bmIcon("chevrondown", "bm-chevron");
      bookmarkChevronButtonTemplate = button;
    }
    const button = bookmarkChevronButtonTemplate.cloneNode(true);
    button.setAttribute("aria-expanded", String(isOpen));
    return button;
  }

  function createBookmarkSection(key, title, count, list, { hasMenu = false } = {}) {
    const section = document.createElement("li");
    section.className = "bm-section";
    section.dataset.section = key;
    section.dataset.count = count;

    const header = document.createElement("div");
    header.className = "bm-section-header";

    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className = "bm-section-toggle";
    toggle.innerHTML = '<span class="bm-section-title"></span><span class="bm-badge"></span>';
    toggle.querySelector(".bm-section-title").textContent = title;
    toggle.querySelector(".bm-badge").textContent = String(count);
    header.appendChild(toggle);

    if (hasMenu) {
      const more = createMoreButton("moreOptions");
      more.classList.add("bm-section-more");
      more.setAttribute("aria-label", t("sectionOptionsAria"));
      header.appendChild(more);
    }
    header.appendChild(createChevronButton(true));

    section.append(header, list);
    setSectionOpen(section, key === "folders" || !bookmarkCollapsedSections.has(key));
    return section;
  }

  function displayBookmarks(bookmarkNodes, { sort = true, section = "" } = {}) {
    const list = document.createElement("ul");
    let nodes = bookmarkNodes.filter((node) => node.url || Array.isArray(node.children));

    if (sort && state.sortMethod !== "default") {
      const bookmarks = sortBookmarkNodes(nodes.filter((node) => node.url));
      const folders = sortBookmarkNodes(nodes.filter((node) => !node.url));
      nodes = [...bookmarks, ...folders];
    }

    nodes.forEach((node) => {
      list.appendChild(node.url ? createBookmarkItem(node, section) : createFolderItem(node, section));
    });

    return list;
  }

  function createFolderItem(node, section) {
    bookmarkNodeMap.set(String(node.id), node);
    const key = `${section}/${node.id}`;
    const isOpen = !bookmarkCollapsedFolders.has(key);

    const item = document.createElement("li");
    item.classList.add("folder");
    item.classList.toggle("open", isOpen);
    item.dataset.id = node.id;
    item.dataset.key = key;
    item.dataset.title = node.title || "";
    item.dataset.search = (node.title || "").toLowerCase();
    if (node.parentId != null) item.dataset.parentId = String(node.parentId);

    const row = document.createElement("div");
    row.className = "folder-row";

    if ((section === "folders" && canDeleteBookmarkFolder(node)) || (section === "readingList" && node.isVirtualFolder)) {
      item.dataset.selectable = "true";
      row.appendChild(createSelectionCheckbox(node.title || t("untitledFolder")));
    }

    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className = "folder-toggle";
    toggle.setAttribute("aria-expanded", String(isOpen));
    toggle.innerHTML = `<span class="bm-folder-tile">${bmIcon("folder")}</span><span class="bm-text"><span class="bm-title"></span></span>`;
    toggle.querySelector(".bm-title").textContent = node.title;

    if (state.showFolderCount) {
      const folderCount = node.isVirtualFolder
        ? node.children?.length || 0
        : collectBookmarkDescendants(node).filter((n) => n.url).length;
      item.dataset.count = folderCount;
      const badge = document.createElement("span");
      badge.className = "bm-badge";
      badge.textContent = String(folderCount);
      toggle.appendChild(badge);
    }

    row.append(toggle, createMoreButton(), createChevronButton(isOpen));
    item.append(row, displayBookmarks(node.children, { section }));
    return item;
  }

  function createBookmarkItem(node, section = "") {
    bookmarkNodeMap.set(String(node.id), node);

    const item = document.createElement("li");
    item.dataset.id = node.id;
    item.dataset.url = node.url;
    item.dataset.title = node.title || "";
    item.dataset.search = `${node.title || ""}\n${node.url}`.toLowerCase();
    if (node.parentId) item.dataset.parentId = node.parentId;
    if (node.isReadingList) {
      item.classList.add("bm-reading-item");
      item.classList.toggle("bm-reading-read", Boolean(node.hasBeenRead));
    }
    if ((section === "folders" && !node.unmodifiable) || (section === "readingList" && node.isReadingList)) {
      item.dataset.selectable = "true";
      item.appendChild(createSelectionCheckbox(node.title || bmHost(node.url)));
    }

    const link = document.createElement("a");
    link.href = node.url;
    link.draggable = false;
    link.title = node.title ? `${node.title}\n${node.url}` : node.url;

    const favicon = document.createElement("img");
    favicon.loading = "lazy";
    favicon.decoding = "async";
    favicon.draggable = false;
    setBookmarkFavicon(favicon, node.url);
    favicon.classList.add("favicon");
    favicon.alt = "";

    const text = document.createElement("span");
    text.className = "bm-text";
    const title = document.createElement("span");
    title.className = "bm-title";
    title.textContent = node.title || bmHost(node.url);
    const address = document.createElement("span");
    address.className = "bm-url";
    address.textContent = bmPrettyUrl(node.url);
    text.append(title, address);

    link.append(favicon, text);
    item.appendChild(link);
    item.appendChild(createMoreButton());
    return item;
  }

  function openBookmarkLink(event, url) {
    event.preventDefault();
    if (event.shiftKey && extApi?.windows?.create && isWindowableUrl(url)) {
      createWindow(url, false);
      return;
    }
    const openNewTab = state.openInNewTab || event.ctrlKey || event.metaKey || event.button === 1;
    if (openNewTab) {
      const active = !event.ctrlKey && !event.metaKey && event.button !== 1;
      if (isFirefox) extApi.tabs.create({ url, active });
      else if (isChromiumBased) extApi.tabs.create({ url, active });
      else window.open(url, "_blank");
    } else if (extApi?.tabs?.update) {
      if (isFirefox) {
        extApi.tabs.update({ url });
      } else {
        extApi.tabs.update({ url }, () => { });
      }
    } else {
      window.location.href = url;
    }
  }

  function getBookmarkRowContext(row) {
    const list = row.parentElement;
    const section = list?.parentElement;
    if (!section?.classList.contains("bm-section") || section.dataset.section !== "favorites") return {};
    const rows = Array.from(list.children);
    return { inFavorites: true, index: rows.indexOf(row), total: rows.length };
  }

  bookmarkList.addEventListener("click", function (event) {
    if (suppressNextSelectionClick) {
      suppressNextSelectionClick = false;
      event.preventDefault();
      event.stopPropagation();
      return;
    }

    const target = event.target;

    if (selectionMode) {
      const sectionMore = target.closest(".bookmark-more-button.bm-section-more");
      if (sectionMore) {
        event.preventDefault();
        event.stopPropagation();
        const sectionName = sectionMore.closest(".bm-section")?.dataset.section;
        if (sectionName === "folders") openFoldersMenu(sectionMore);
        else if (sectionName === "readingList") openReadingListMenu(sectionMore);
        return;
      }

      const sectionControl = target.closest(".bm-section-toggle, .bm-section-header > .bm-chevron-btn");
      if (sectionControl) {
        toggleSection(sectionControl.closest(".bm-section"));
        return;
      }

      const folderChevron = target.closest(".folder-row > .bm-chevron-btn");
      if (folderChevron) {
        toggleFolder(folderChevron.closest("li.folder"));
        return;
      }

      const selectableLi = target.closest(`.bm-section[data-section="${selectionScope}"] li[data-selectable="true"]`);
      if (selectableLi) {
        event.preventDefault();
        event.stopPropagation();
        toggleNodeSelection(selectableLi.dataset.id);
        syncSelectionUI();
        return;
      }

      if (target.closest("li[data-url] > a")) {
        event.preventDefault();
      }
      return;
    }

    const moreButton = target.closest(".bookmark-more-button");
    if (moreButton) {
      event.preventDefault();
      event.stopPropagation();
      if (moreButton.classList.contains("bm-section-more")) {
        const sectionName = moreButton.closest(".bm-section").dataset.section;
        if (sectionName === "favorites") openFavoritesMenu(moreButton);
        else if (sectionName === "readingList") openReadingListMenu(moreButton);
        else if (sectionName === "folders") openFoldersMenu(moreButton);
        else if (sectionName === "mostVisited") openMostVisitedMenu(moreButton);
        else if (sectionName === "history") openHistoryMenu(moreButton);
        else openRecentMenu(moreButton);
        return;
      }
      const row = moreButton.closest("li");
      const node = row && bookmarkNodeMap.get(row.dataset.id);
      if (node) openBookmarkItemMenu(moreButton, node, getBookmarkRowContext(row));
      return;
    }

    const folderControl = target.closest(".folder-toggle, .folder-row > .bm-chevron-btn");
    if (folderControl) {
      toggleFolder(folderControl.closest("li.folder"));
      return;
    }

    const sectionControl = target.closest(".bm-section-toggle, .bm-section-header > .bm-chevron-btn");
    if (sectionControl) {
      toggleSection(sectionControl.closest(".bm-section"));
      return;
    }

    const link = target.closest("li[data-url] > a");
    if (link) openBookmarkLink(event, link.parentElement.dataset.url);
  });

  bookmarkList.addEventListener("contextmenu", function (event) {
    event.preventDefault();
    if (selectionMode) return;
    const bookmarkItem = event.target.closest("li[data-url]");
    if (!bookmarkItem || bookmarkItem.classList.contains("bm-reading-item")) return;
    const node = bookmarkNodeMap.get(bookmarkItem.dataset.id);
    if (!node || node.isReadingList || node.isMostVisited || node.isHistory) return;

    closeBookmarkItemMenu();
    openBookmarkModal("edit", {
      id: bookmarkItem.dataset.id,
      title: bookmarkItem.dataset.title,
      url: bookmarkItem.dataset.url,
      parentId: bookmarkItem.dataset.parentId,
    });
  });

  // ---- Drag & Drop Reordering (Browser Order) ----
  let dragState = null;
  let activeDropIndicator = null;

  function isSectionReorderEnabled(section) {
    if (bookmarkSearch?.value.trim()) return false;
    if (section === "favorites") return true;
    if (section === "folders") return state.sortMethod === "default";
    return false;
  }

  // Long-press on a bookmark/folder row in the Folders tree enters selection mode
  let longPressTimer = 0;
  let longPressStartX = 0;
  let longPressStartY = 0;
  let longPressPointerId = null;

  function cancelLongPress() {
    if (longPressTimer) {
      clearTimeout(longPressTimer);
      longPressTimer = 0;
    }
  }

  bookmarkList.addEventListener("pointerdown", function (event) {
    if (selectionMode || event.button !== 0) return;
    const rawTarget = event.target instanceof Element ? event.target : null;
    if (rawTarget?.closest(".bookmark-more-button, .bm-chevron-btn")) return;
    const li = rawTarget?.closest(
      '.bm-section[data-section="folders"] li[data-selectable="true"], .bm-section[data-section="readingList"] li[data-selectable="true"]'
    );
    if (!li) return;
    const scope = li.closest('.bm-section[data-section="readingList"]') ? "readingList" : "folders";

    cancelLongPress();
    longPressPointerId = event.pointerId;
    longPressStartX = event.clientX;
    longPressStartY = event.clientY;
    longPressTimer = setTimeout(() => {
      longPressTimer = 0;
      suppressNextSelectionClick = true;
      enterSelectionMode(li.dataset.id, scope);
    }, 750);
  });

  bookmarkList.addEventListener("pointermove", function (event) {
    if (!longPressTimer || event.pointerId !== longPressPointerId) return;
    if (Math.hypot(event.clientX - longPressStartX, event.clientY - longPressStartY) > 4) {
      cancelLongPress();
      longPressPointerId = null;
    }
  });

  function handleLongPressPointerEnd(event) {
    if (longPressPointerId != null && event.pointerId !== longPressPointerId) return;
    longPressPointerId = null;
    cancelLongPress();
    if (suppressNextSelectionClick) {
      setTimeout(() => {
        suppressNextSelectionClick = false;
      }, 0);
    }
  }

  document.addEventListener("pointerup", handleLongPressPointerEnd);
  document.addEventListener("pointercancel", handleLongPressPointerEnd);

  function isDraggableItem(li) {
    if (!li) return false;
    if (selectionMode && !(selectionEnteredByLongPress && selectedBookmarkIds.size <= 1)) return false;
    const section = li.closest(".bm-section")?.dataset.section;
    if (!isSectionReorderEnabled(section)) return false;
    if (section === "favorites") {
      return Boolean(li.parentElement?.parentElement?.classList.contains("bm-section"));
    }
    if (section === "folders") {
      return Boolean(li.parentElement?.closest("li.folder"));
    }
    return false;
  }

  function updateDraggableState() {
    if (!bookmarkList) return;
    bookmarkList.querySelectorAll("li[data-id]").forEach((li) => {
      li.draggable = isDraggableItem(li);
    });
  }

  function clearDropIndicator() {
    if (!activeDropIndicator) return;
    activeDropIndicator.el.classList.remove("bm-drop-before", "bm-drop-after", "bm-drop-into");
    activeDropIndicator = null;
  }

  function clearDragState() {
    clearDropIndicator();
    if (dragState?.li) dragState.li.classList.remove("bm-dragging");
    dragState = null;
  }

  function applyDropIndicator(target) {
    const nextEl =
      target.type === "move-into"
        ? target.targetFolderLi.querySelector(":scope > .folder-row")
        : target.targetLi.classList.contains("folder")
          ? target.targetLi.querySelector(":scope > .folder-row")
          : target.targetLi;
    const nextClass = target.type === "move-into" ? "bm-drop-into" : target.position === "before" ? "bm-drop-before" : "bm-drop-after";
    if (!nextEl) return;
    if (activeDropIndicator?.el === nextEl && activeDropIndicator?.cls === nextClass) return;
    clearDropIndicator();
    nextEl.classList.add(nextClass);
    activeDropIndicator = { el: nextEl, cls: nextClass };
  }

  function getHorizontalPosition(clientX, rect) {
    const isRtl = getComputedStyle(bookmarkList).direction === "rtl";
    const before = isRtl ? clientX > rect.left + rect.width / 2 : clientX < rect.left + rect.width / 2;
    return before ? "before" : "after";
  }

  function resolveDropTarget(event) {
    if (!dragState || !isSectionReorderEnabled(dragState.section)) return null;
    const rawTarget = event.target instanceof Element ? event.target : null;
    if (!rawTarget) return null;

    if (dragState.section === "favorites") {
      const targetLi = rawTarget.closest('.bm-section[data-section="favorites"] > ul > li[data-id]');
      if (!targetLi || targetLi === dragState.li) return null;
      const rect = targetLi.getBoundingClientRect();
      const useHorizontal = state.gridView && !targetLi.classList.contains("folder");
      const position = useHorizontal
        ? getHorizontalPosition(event.clientX, rect)
        : event.clientY < rect.top + rect.height / 2
          ? "before"
          : "after";
      return { type: "reorder-favorite", targetLi, position };
    }

    if (dragState.section === "folders") {
      const folderRow = rawTarget.closest('.bm-section[data-section="folders"] .folder-row');
      const folderLi = folderRow?.closest("li.folder");
      if (folderLi) {
        if (folderLi === dragState.li || dragState.li.contains(folderLi)) return null;
        const isRootFolder = !folderLi.parentElement?.closest("li.folder");
        if (isRootFolder) return { type: "move-into", targetFolderLi: folderLi };
        const rect = folderRow.getBoundingClientRect();
        const relY = event.clientY - rect.top;
        if (relY < rect.height * 0.25) return { type: "reorder-folder", targetLi: folderLi, position: "before" };
        if (relY > rect.height * 0.75) return { type: "reorder-folder", targetLi: folderLi, position: "after" };
        return { type: "move-into", targetFolderLi: folderLi };
      }

      const targetLi = rawTarget.closest('.bm-section[data-section="folders"] li[data-url]');
      if (!targetLi || targetLi === dragState.li || dragState.li.contains(targetLi)) return null;
      const rect = targetLi.getBoundingClientRect();
      const position = state.gridView
        ? getHorizontalPosition(event.clientX, rect)
        : event.clientY < rect.top + rect.height / 2
          ? "before"
          : "after";
      return { type: "reorder-folder", targetLi, position };
    }

    return null;
  }

  bookmarkList.addEventListener("dragstart", function (event) {
    cancelLongPress();
    const rawTarget = event.target instanceof Element ? event.target : null;
    if (rawTarget?.closest(".bookmark-more-button, .bm-chevron-btn")) {
      event.preventDefault();
      return;
    }
    const li = rawTarget?.closest("li[data-id]");
    if (!li || !isDraggableItem(li)) {
      event.preventDefault();
      return;
    }
    if (selectionMode && selectionEnteredByLongPress && selectedBookmarkIds.size <= 1) {
      exitSelectionMode();
    }
    const section = li.closest(".bm-section")?.dataset.section;
    dragState = {
      li,
      id: String(li.dataset.id),
      section,
      parentId: li.dataset.parentId ? String(li.dataset.parentId) : null,
    };
    li.classList.add("bm-dragging");
    if (event.dataTransfer) {
      event.dataTransfer.effectAllowed = "move";
      event.dataTransfer.setData("text/plain", dragState.id);
    }
  });

  bookmarkList.addEventListener("dragover", function (event) {
    if (!dragState) return;
    const target = resolveDropTarget(event);
    if (!target) {
      clearDropIndicator();
      return;
    }
    event.preventDefault();
    if (event.dataTransfer) event.dataTransfer.dropEffect = "move";
    applyDropIndicator(target);
  });

  bookmarkList.addEventListener("dragleave", function (event) {
    if (!dragState) return;
    const related = event.relatedTarget instanceof Node ? event.relatedTarget : null;
    if (!related || !bookmarkList.contains(related)) clearDropIndicator();
  });

  bookmarkList.addEventListener("drop", async function (event) {
    if (!dragState) return;
    const target = resolveDropTarget(event);
    const currentDrag = dragState;
    clearDragState();
    if (!target) return;
    event.preventDefault();

    try {
      if (target.type === "reorder-favorite") {
        const visible = [...bookmarkVisibleFavoriteIds];
        const from = visible.indexOf(currentDrag.id);
        const targetId = String(target.targetLi.dataset.id);
        if (from < 0 || !visible.includes(targetId)) return;
        visible.splice(from, 1);
        const targetIdx = visible.indexOf(targetId);
        const insertAt = targetIdx + (target.position === "after" ? 1 : 0);
        visible.splice(insertAt, 0, currentDrag.id);
        if (visible.every((id, index) => id === bookmarkVisibleFavoriteIds[index])) return;

        const slots = new Set(bookmarkVisibleFavoriteIds);
        let next = 0;
        await saveFavoriteIds(state.favoriteIds.map((x) => (slots.has(x) ? visible[next++] : x)));
        loadBookmarks();
        return;
      }

      if (target.type === "move-into") {
        const targetFolderId = String(target.targetFolderLi.dataset.id);
        if (!targetFolderId || targetFolderId === currentDrag.id || currentDrag.li.contains(target.targetFolderLi)) return;
        await bookmarksCall("move", currentDrag.id, { parentId: targetFolderId });
        loadBookmarks();
        return;
      }

      if (target.type === "reorder-folder") {
        const targetFolderLi = target.targetLi.parentElement?.closest("li.folder");
        const targetParentId = targetFolderLi ? String(targetFolderLi.dataset.id) : null;
        if (!targetParentId) return;

        const siblings = Array.from(target.targetLi.parentElement.children);
        const targetId = String(target.targetLi.dataset.id);
        const targetNode = bookmarkNodeMap.get(targetId);
        const targetIdx = typeof targetNode?.index === "number" ? targetNode.index : siblings.indexOf(target.targetLi);
        const rawIndex = targetIdx + (target.position === "after" ? 1 : 0);

        if (currentDrag.parentId === targetParentId) {
          const sourceNode = bookmarkNodeMap.get(currentDrag.id);
          const sourceIdx = typeof sourceNode?.index === "number" ? sourceNode.index : siblings.indexOf(currentDrag.li);
          if (rawIndex === sourceIdx || rawIndex === sourceIdx + 1) return;
          const moveIndex = isFirefox && rawIndex > sourceIdx ? rawIndex - 1 : rawIndex;
          await bookmarksCall("move", currentDrag.id, { parentId: targetParentId, index: moveIndex });
        } else {
          await bookmarksCall("move", currentDrag.id, { parentId: targetParentId, index: rawIndex });
        }
        loadBookmarks();
      }
    } catch (err) {
      console.warn("Unable to reorder bookmark:", err);
    }
  });

  bookmarkList.addEventListener("dragend", clearDragState);

  // ---- Main Load ----
  async function loadBookmarks(prefetchedTree = null) {
    if (!bookmarksAPI?.getTree) {
      console.info("Bookmarks API is unavailable.");
      return;
    }

    const token = ++bookmarkLoadToken;

    try {
      const recentPromise =
        state.showRecent && bookmarksAPI.getRecent
          ? bookmarksCall("getRecent", state.recentCount).catch((err) => {
            console.warn("Unable to load recent bookmarks:", err);
            return [];
          })
          : Promise.resolve([]);

      const mostVisitedPromise =
        state.showMostVisited && extApi?.topSites?.get
          ? (isFirefox
            ? extApi.topSites.get()
            : new Promise((resolve) =>
              extApi.topSites.get((res) => {
                if (chrome.runtime?.lastError) resolve([]);
                else resolve(res || []);
              })
            )
          )
            .then((sites) =>
              (sites || [])
                .filter((site) => /^https?:\/\//i.test(site.url || ""))
                .slice(0, state.mostVisitedCount)
                .map((site, idx) => ({
                  id: `mv:${idx}:${site.url}`,
                  title: site.title || bmHost(site.url),
                  url: site.url,
                  isMostVisited: true,
                }))
            )
            .catch((err) => {
              console.warn("Unable to load most visited sites:", err);
              return [];
            })
          : Promise.resolve([]);

      const readingListPromise =
        state.showReadingList && isChromiumBased && !isOpera && chrome?.readingList?.query
          ? chrome.readingList
            .query({})
            .then((entries) =>
              entries
                .slice()
                .sort((a, b) => b.creationTime - a.creationTime)
                .map((entry) => ({
                  id: `rl:${entry.url}`,
                  parentId: entry.hasBeenRead ? "rl-read" : "rl-unread",
                  title: entry.title,
                  url: entry.url,
                  dateAdded: entry.creationTime,
                  hasBeenRead: Boolean(entry.hasBeenRead),
                  isReadingList: true,
                }))
            )
            .catch((err) => {
              console.warn("Unable to load reading list:", err);
              return [];
            })
          : Promise.resolve([]);

      const historyPromise =
        state.showHistory && state.historyCount > 0 && extApi?.history?.search
          ? fetchHistoryItems("", state.historyCount).catch((err) => {
            console.warn("Unable to load history:", err);
            return [];
          })
          : Promise.resolve([]);

      const [bookmarkTreeNodes, recentBookmarks, mostVisitedItems, readingListEntries, historyItems] =
        await Promise.all([
          prefetchedTree ? Promise.resolve(prefetchedTree) : bookmarksCall("getTree"),
          recentPromise,
          mostVisitedPromise,
          readingListPromise,
          historyPromise,
        ]);
      defaultHistoryItems = historyItems;

      if (token !== bookmarkLoadToken) return;

      const openSectionMenus = [
        { menu: bookmarkFavoritesMenu, section: "favorites" },
        { menu: bookmarkReadingListMenu, section: "readingList" },
        { menu: bookmarkRecentMenu, section: "recent" },
        { menu: bookmarkMostVisitedMenu, section: "mostVisited" },
        { menu: bookmarkHistoryMenu, section: "history" },
        { menu: bookmarkFoldersMenu, section: "folders" },
      ].filter(({ menu }) => menu?.classList.contains("open"));
      const reopenItemMenu = bookmarkItemMenu.classList.contains("open");
      const reopenItemId = reopenItemMenu && bookmarkItemMenuNode ? String(bookmarkItemMenuNode.id) : null;
      const reopenItemSection = reopenItemMenu
        ? bookmarkItemMenuAnchor?.closest(".bm-section")?.dataset.section
        : null;
      const previousScroll = bookmarkList.scrollTop;
      bookmarkMenuIgnoreScrollUntil = performance.now() + 250;
      bookmarkList.innerHTML = "";
      bookmarkNodeMap.clear();
      bookmarkRootId = bookmarkTreeNodes[0]?.id != null ? String(bookmarkTreeNodes[0].id) : null;

      // 1. Favorites
      const favoriteNodes = collectFavoriteNodes(bookmarkTreeNodes).filter(
        (node) => node.url || node.children?.length > 0
      );
      bookmarkVisibleFavoriteIds = state.showFavorites ? favoriteNodes.map((node) => String(node.id)) : [];
      if (state.showFavorites && favoriteNodes.length > 0) {
        bookmarkList.appendChild(
          createBookmarkSection(
            "favorites",
            t("favoriteBookmarks"),
            favoriteNodes.length,
            displayBookmarks(favoriteNodes, { sort: false, section: "favorites" }),
            { hasMenu: true }
          )
        );
      }

      // 1.5 Most Visited
      if (mostVisitedItems.length > 0) {
        bookmarkList.appendChild(
          createBookmarkSection(
            "mostVisited",
            t("mostVisitedSection"),
            mostVisitedItems.length,
            displayBookmarks(mostVisitedItems, { sort: false, section: "mostVisited" }),
            { hasMenu: true }
          )
        );
      }

      // 2. Recent
      if (recentBookmarks.length > 0) {
        bookmarkList.appendChild(
          createBookmarkSection(
            "recent",
            t("recentlyAddedBookmarks"),
            recentBookmarks.length,
            displayBookmarks(recentBookmarks, { sort: false, section: "recent" }),
            { hasMenu: true }
          )
        );
      }

      // 3. Folders
      const rootChildren = bookmarkTreeNodes[0]?.children || [];
      const rootFolders = rootChildren.filter((node) => node.children && node.children.length > 0);
      const defaultFolder = findDefaultBookmarkFolder(rootChildren);
      const defaultIndex = rootFolders.indexOf(defaultFolder);
      if (defaultIndex > 0) rootFolders.unshift(rootFolders.splice(defaultIndex, 1)[0]);

      if (rootFolders.length > 0) {
        const totalFolderBookmarks = rootFolders.reduce(
          (sum, folder) => sum + collectBookmarkDescendants(folder).filter((node) => node.url).length,
          0
        );
        bookmarkList.appendChild(
          createBookmarkSection(
            "folders",
            t("foldersSection"),
            totalFolderBookmarks,
            displayBookmarks(rootFolders, { sort: false, section: "folders" }),
            { hasMenu: true }
          )
        );
      }

      // 4. Reading List
      if (readingListEntries.length > 0) {
        const unreadItems = readingListEntries.filter((entry) => !entry.hasBeenRead);
        const readItems = readingListEntries.filter((entry) => entry.hasBeenRead);
        const readingListFolders = [
          { id: "rl-unread", title: t("readingListUnread"), isVirtualFolder: true, children: unreadItems },
          { id: "rl-read", title: t("readingListRead"), isVirtualFolder: true, children: readItems },
        ].filter((folder) => folder.children.length > 0);

        bookmarkList.appendChild(
          createBookmarkSection(
            "readingList",
            t("readingListSection"),
            readingListEntries.length,
            displayBookmarks(readingListFolders, { sort: false, section: "readingList" }),
            { hasMenu: true }
          )
        );
      }

      // 5. History
      if (historyItems.length > 0) {
        bookmarkList.appendChild(
          createBookmarkSection(
            "history",
            t("historySection"),
            historyItems.length,
            displayBookmarks(historyItems, { sort: false, section: "history" }),
            { hasMenu: true }
          )
        );
      }

      if (!bookmarkList.children.length) {
        const empty = document.createElement("li");
        empty.className = "bm-empty-state";
        empty.textContent = t("emptyBookmarks");
        bookmarkList.appendChild(empty);
      }

      bookmarkList.scrollTo({ top: previousScroll, behavior: "instant" });

      openSectionMenus.forEach(({ menu, section }) => {
        const sectionButton = bookmarkList.querySelector(
          `.bm-section[data-section="${section}"] .bm-section-more`
        );
        if (!sectionButton) {
          closeBookmarkItemMenu();
          return;
        }
        bookmarkItemMenuAnchor = sectionButton;
        sectionButton.classList.add("active");
        if (section === "folders") {
          syncFoldersMenuToggleButtons();
        } else if (section === "readingList" && selectionMode && selectionScope === "readingList") {
          syncOpenAllMenuButtons(menu, getSelectedBookmarkUrls(), null, true);
          syncReadingListSelectionMenu(menu);
        } else {
          syncOpenAllMenuButtons(menu, getSectionUrls(section));
        }
        positionBookmarkMenu(menu, sectionButton);
      });

      if (reopenItemMenu) {
        const escapedId = reopenItemId ? CSS.escape(reopenItemId) : null;
        const selector = escapedId
          ? `li[data-id="${escapedId}"] > .bookmark-more-button, li[data-id="${escapedId}"] > .folder-row > .bookmark-more-button`
          : null;
        const newButton = selector
          ? (reopenItemSection &&
            bookmarkList
              .querySelector(`.bm-section[data-section="${CSS.escape(reopenItemSection)}"]`)
              ?.querySelector(selector)) ||
          bookmarkList.querySelector(selector)
          : null;
        if (newButton) {
          const updatedNode = bookmarkNodeMap.get(reopenItemId) || bookmarkItemMenuNode;
          const updatedContext = getBookmarkRowContext(newButton.closest("li"));
          bookmarkItemMenuAnchor = newButton;
          bookmarkItemMenuNode = updatedNode;
          newButton.classList.add("active");
          syncBookmarkItemMenuState(updatedNode, updatedContext);
          positionBookmarkMenu(bookmarkItemMenu, newButton);
        } else {
          closeBookmarkItemMenu();
        }
      }

      updateFoldersChevron();
      updateDraggableState();
      updateStickyFolders();
      if (bookmarkSearch.value) applyBookmarkSearch();
      if (selectionMode) syncSelectionUI();
    } catch (err) {
      console.warn("Unable to load bookmarks:", err);
    }
  }

  let bookmarksReadyResolve = null;
  const bookmarksReadyPromise = new Promise((resolve) => {
    bookmarksReadyResolve = resolve;
  });

  async function initBookmarks() {
    const [data, prefetchedTree] = await Promise.all([
      storageGet(Object.values(KEYS)),
      bookmarksAPI?.getTree ? bookmarksCall("getTree").catch(() => null) : Promise.resolve(null),
    ]);

    state.sortMethod = BOOKMARK_SORT_METHODS.includes(data[KEYS.SORT_METHOD])
      ? data[KEYS.SORT_METHOD]
      : "default";
    state.gridView = typeof data[KEYS.GRID_VIEW] === "boolean" ? data[KEYS.GRID_VIEW] : false;
    state.favoriteIds = Array.isArray(data[KEYS.FAVORITES]) ? data[KEYS.FAVORITES].map(String) : [];
    state.showRecent = typeof data[KEYS.SHOW_RECENT] === "boolean" ? data[KEYS.SHOW_RECENT] : true;
    state.showFavorites = typeof data[KEYS.SHOW_FAVORITES] === "boolean" ? data[KEYS.SHOW_FAVORITES] : true;
    state.showReadingList = typeof data[KEYS.SHOW_READING_LIST] === "boolean" ? data[KEYS.SHOW_READING_LIST] : false;
    state.showHistory = typeof data[KEYS.SHOW_HISTORY] === "boolean" ? data[KEYS.SHOW_HISTORY] : false;
    state.showFolderCount = typeof data[KEYS.SHOW_FOLDER_COUNT] === "boolean" ? data[KEYS.SHOW_FOLDER_COUNT] : false;
    state.showMostVisited = typeof data[KEYS.SHOW_MOST_VISITED] === "boolean" ? data[KEYS.SHOW_MOST_VISITED] : false;
    const rc = parseInt(data[KEYS.RECENT_COUNT], 10);
    state.recentCount = Number.isFinite(rc)
      ? Math.min(RECENT_COUNT_MAX, Math.max(RECENT_COUNT_MIN, rc))
      : RECENT_COUNT_DEFAULT;
    const mvc = parseInt(data[KEYS.MOST_VISITED_COUNT], 10);
    state.mostVisitedCount = Number.isFinite(mvc)
      ? Math.min(MOST_VISITED_MAX, Math.max(MOST_VISITED_MIN, mvc))
      : MOST_VISITED_DEFAULT;
    const hc = parseInt(data[KEYS.HISTORY_COUNT], 10);
    state.historyCount = Number.isFinite(hc)
      ? Math.min(HISTORY_COUNT_MAX, Math.max(HISTORY_COUNT_MIN, hc))
      : HISTORY_COUNT_DEFAULT;
    const hsc = parseInt(data[KEYS.HISTORY_SEARCH_COUNT], 10);
    state.historySearchCount = Number.isFinite(hsc)
      ? normalizeHistorySearchCount(hsc)
      : HISTORY_SEARCH_COUNT_DEFAULT;
    state.openInNewTab = typeof data[KEYS.OPEN_IN_NEW_TAB] === "boolean" ? data[KEYS.OPEN_IN_NEW_TAB] : false;

    const resetUnpermitted = {};
    if (state.showReadingList && (!isChromiumBased || isOpera || !chrome?.readingList?.query)) {
      state.showReadingList = false;
      resetUnpermitted[KEYS.SHOW_READING_LIST] = false;
    }
    if (state.showMostVisited && !extApi?.topSites?.get) {
      state.showMostVisited = false;
      resetUnpermitted[KEYS.SHOW_MOST_VISITED] = false;
    }
    if (state.showHistory && !extApi?.history?.search) {
      state.showHistory = false;
      resetUnpermitted[KEYS.SHOW_HISTORY] = false;
    }
    if (Object.keys(resetUnpermitted).length > 0) {
      storageSet(resetUnpermitted).catch(() => { });
    }

    syncMenuControlsFromState();
    attachBookmarkListeners();
    attachReadingListListeners();
    attachHistoryListeners();
    await loadBookmarks(prefetchedTree);
    bookmarksReadyResolve?.();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initBookmarks);
  } else {
    initBookmarks();
  }

  // ---- Import / Export Bookmarks (Netscape HTML) ----
  function escapeHtmlAttr(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  async function exportBookmarksHtml() {
    const tree = await bookmarksCall("getTree");
    const rootChildren = tree[0]?.children || [];
    const favOrderMap = new Map(state.favoriteIds.map((id, idx) => [String(id), idx]));
    const lines = [
      "<!DOCTYPE NETSCAPE-Bookmark-file-1>",
      "<!-- This is an automatically generated file. -->",
      '<META HTTP-EQUIV="Content-Type" CONTENT="text/html; charset=UTF-8">',
      "<TITLE>Bookmarks</TITLE>",
      "<H1>Bookmarks</H1>",
      "<DL><p>",
    ];

    function favAttrs(id) {
      const idx = favOrderMap.get(String(id));
      return idx !== undefined ? ` FROSTMARK_FAV="1" FROSTMARK_FAV_ORDER="${idx}"` : "";
    }

    function renderNodes(nodes, indent) {
      const pad = "    ".repeat(indent);
      for (const node of nodes) {
        if (node.url) {
          const addDate = node.dateAdded ? Math.floor(node.dateAdded / 1000) : "";
          lines.push(
            `${pad}<DT><A HREF="${escapeHtmlAttr(node.url)}"${addDate ? ` ADD_DATE="${addDate}"` : ""}${favAttrs(node.id)}>${escapeHtmlAttr(node.title || node.url)}</A>`
          );
        } else if (node.children) {
          const addDate = node.dateAdded ? Math.floor(node.dateAdded / 1000) : "";
          lines.push(
            `${pad}<DT><H3${addDate ? ` ADD_DATE="${addDate}"` : ""}${favAttrs(node.id)}>${escapeHtmlAttr(node.title || t("untitledFolder"))}</H3>`
          );
          lines.push(`${pad}<DL><p>`);
          renderNodes(node.children, indent + 1);
          lines.push(`${pad}</DL><p>`);
        }
      }
    }

    renderNodes(rootChildren, 1);
    lines.push("</DL><p>");
    return lines.join("\n");
  }

  function parseBookmarksHtml(htmlText) {
    const doc = new DOMParser().parseFromString(htmlText, "text/html");
    const rootDl = doc.querySelector("dl");
    if (!rootDl) return [];

    function walkDl(dl) {
      const items = [];
      const children = Array.from(dl.children);
      for (let i = 0; i < children.length; i++) {
        const el = children[i];
        if (el.tagName !== "DT") continue;
        const h3 = el.querySelector(":scope > h3");
        const anchor = el.querySelector(":scope > a");
        if (h3) {
          let subDl = el.querySelector(":scope > dl");
          if (!subDl && children[i + 1]?.tagName === "DL") {
            subDl = children[++i];
          }
          const isFav = h3.getAttribute("frostmark_fav") === "1";
          const favOrder = parseInt(h3.getAttribute("frostmark_fav_order"), 10);
          items.push({
            title: h3.textContent.trim() || t("untitledFolder"),
            isFav,
            favOrder: Number.isFinite(favOrder) ? favOrder : Number.MAX_SAFE_INTEGER,
            personalToolbarFolder: h3.hasAttribute("personal_toolbar_folder"),
            children: subDl ? walkDl(subDl) : [],
          });
        } else if (anchor) {
          const href = anchor.getAttribute("href") || "";
          if (/^(https?|file|ftp):/i.test(href)) {
            const isFav = anchor.getAttribute("frostmark_fav") === "1";
            const favOrder = parseInt(anchor.getAttribute("frostmark_fav_order"), 10);
            items.push({
              title: anchor.textContent.trim() || bmHost(href),
              url: href,
              isFav,
              favOrder: Number.isFinite(favOrder) ? favOrder : Number.MAX_SAFE_INTEGER,
            });
          }
        }
      }
      return items;
    }

    return walkDl(rootDl);
  }

  function classifyRootFolderType(node) {
    if (!node || node.url || !node.children) return null;
    if (node.personalToolbarFolder) return "bookmarks-bar";
    const name = (node.title || "").trim().toLowerCase();
    if (
      name === "bookmarks bar" ||
      name === "bookmarks toolbar" ||
      name === "favourites bar" ||
      name === "favorites bar"
    ) {
      return "bookmarks-bar";
    }
    if (
      name === "other bookmarks" ||
      name === "other favourites" ||
      name === "other favorites" ||
      name === "unfiled bookmarks"
    ) {
      return "other";
    }
    if (name === "mobile bookmarks") return "mobile";
    if (name === "bookmarks menu") return "menu";
    return null;
  }

  function inspectBookmarksHtml(htmlText) {
    const parsed = parseBookmarksHtml(htmlText);
    const hasRootFolders = parsed.some((node) => classifyRootFolderType(node) !== null);
    return { parsed, hasRootFolders };
  }

  function resolveBrowserRootId(rootType, rootChildren, fallbackId) {
    const folders = rootChildren.filter((node) => node.children);
    if (rootType === "bookmarks-bar") {
      return findDefaultBookmarkFolder(rootChildren)?.id || fallbackId;
    }
    if (rootType === "other") {
      return (
        folders.find((n) => n.folderType === "other" || n.id === "2" || n.id === "unfiled_____")?.id ||
        fallbackId
      );
    }
    if (rootType === "mobile") {
      return (
        folders.find((n) => n.folderType === "mobile" || n.id === "3" || n.id === "mobile_____")?.id ||
        fallbackId
      );
    }
    if (rootType === "menu") {
      return folders.find((n) => n.id === "menu________")?.id || fallbackId;
    }
    return fallbackId;
  }

  async function importBookmarksHtml(htmlTextOrParsed, options = {}) {
    const parsed = Array.isArray(htmlTextOrParsed)
      ? htmlTextOrParsed
      : parseBookmarksHtml(htmlTextOrParsed);
    if (!parsed.length) return { bookmarks: 0, folders: 0, skipped: 0 };

    const { rootMode = "wrap", duplicateMode = "keep" } = options;

    const tree = await bookmarksCall("getTree");
    const rootChildren = tree[0]?.children || [];
    const targetParent = findDefaultBookmarkFolder(rootChildren);
    const defaultParentId = targetParent?.id;

    const globalUrls = new Set();
    const folderUrlMap = new Map();

    function indexExistingTree(nodes, parentId) {
      if (parentId != null && !folderUrlMap.has(String(parentId))) {
        folderUrlMap.set(String(parentId), new Set());
      }
      for (const node of nodes) {
        if (node.url) {
          const key = node.url.trim();
          globalUrls.add(key);
          if (parentId != null) {
            folderUrlMap.get(String(parentId)).add(key);
          }
        } else if (node.children) {
          indexExistingTree(node.children, node.id);
        }
      }
    }

    if (duplicateMode !== "keep") {
      indexExistingTree(rootChildren, tree[0]?.id);
    }

    let bookmarksCount = 0;
    let foldersCount = 0;
    let skippedCount = 0;
    const importedFavs = [];

    function isDuplicateUrl(urlKey, parentId) {
      if (duplicateMode === "global") return globalUrls.has(urlKey);
      if (duplicateMode === "folder") {
        return folderUrlMap.get(String(parentId))?.has(urlKey) || false;
      }
      return false;
    }

    function recordUrl(urlKey, parentId) {
      if (duplicateMode === "keep") return;
      globalUrls.add(urlKey);
      const pid = String(parentId);
      if (!folderUrlMap.has(pid)) folderUrlMap.set(pid, new Set());
      folderUrlMap.get(pid).add(urlKey);
    }

    async function createNodes(nodes, currentParentId) {
      for (const node of nodes) {
        if (node.url) {
          const urlKey = node.url.trim();
          if (isDuplicateUrl(urlKey, currentParentId)) {
            skippedCount++;
            continue;
          }
          const created = await bookmarksCall("create", {
            parentId: currentParentId,
            title: node.title,
            url: node.url,
          });
          recordUrl(urlKey, currentParentId);
          bookmarksCount++;
          if (node.isFav && created?.id != null) {
            importedFavs.push({ id: String(created.id), order: node.favOrder });
          }
        } else if (node.children) {
          const folder = await bookmarksCall("create", {
            parentId: currentParentId,
            title: node.title,
          });
          foldersCount++;
          if (folder?.id != null && duplicateMode !== "keep" && !folderUrlMap.has(String(folder.id))) {
            folderUrlMap.set(String(folder.id), new Set());
          }
          if (node.isFav && folder?.id != null) {
            importedFavs.push({ id: String(folder.id), order: node.favOrder });
          }
          await createNodes(node.children, folder.id);
        }
      }
    }

    isBatchImporting = true;
    bookmarkSyncSkippedDuringBatch = false;
    try {
      if (rootMode === "merge") {
        for (const node of parsed) {
          const rootType = classifyRootFolderType(node);
          if (rootType) {
            const targetId = resolveBrowserRootId(rootType, rootChildren, defaultParentId);
            await createNodes(node.children, targetId);
          } else {
            await createNodes([node], defaultParentId);
          }
        }
      } else {
        const importRoot = await bookmarksCall("create", {
          parentId: defaultParentId,
          title: "Frostmark Import",
        });
        foldersCount = 1;
        await createNodes(parsed, importRoot.id);
      }

      if (importedFavs.length > 0) {
        importedFavs.sort((a, b) => a.order - b.order);
        await saveFavoriteIds([...state.favoriteIds, ...importedFavs.map((f) => f.id)]);
      }
    } finally {
      isBatchImporting = false;
      const needsSync = bookmarkSyncSkippedDuringBatch;
      bookmarkSyncSkippedDuringBatch = false;
      if (needsSync || bookmarksCount > 0 || foldersCount > 0) {
        await loadBookmarks();
      }
    }
    return { bookmarks: bookmarksCount, folders: foldersCount, skipped: skippedCount };
  }

  // ---- Independent Reading List Import / Export (JSON) ----
  async function exportReadingListJson() {
    const allowed = await ensureReadingListPermission();
    if (!allowed) return null;
    const entries = await chrome.readingList.query({});
    return JSON.stringify(
      {
        app: "Frostmark-ReadingList",
        version: 1,
        exportedAt: new Date().toISOString(),
        entries: (entries || []).map((e) => ({
          title: e.title || "",
          url: e.url,
          hasBeenRead: Boolean(e.hasBeenRead),
        })),
      },
      null,
      2
    );
  }

  async function importReadingListJson(jsonText) {
    const allowed = await ensureReadingListPermission();
    if (!allowed) return -1;
    const parsed = JSON.parse(jsonText);
    const entries = Array.isArray(parsed)
      ? parsed
      : parsed?.app === "Frostmark-ReadingList" && Array.isArray(parsed.entries)
        ? parsed.entries
        : null;
    if (!entries) return null;

    let added = 0;
    let skipped = 0;
    for (const item of entries) {
      if (!item?.url || !/^https?:\/\//i.test(item.url)) {
        skipped++;
        continue;
      }
      try {
        await chrome.readingList.addEntry({
          title: item.title || bmHost(item.url),
          url: item.url,
          hasBeenRead: Boolean(item.hasBeenRead),
        });
        added++;
      } catch (err) {
        skipped++;
        console.warn("Skipping reading list entry:", err);
      }
    }
    await loadBookmarks();
    return { added, skipped };
  }

  window.frostMarkBookmarks = {
    state,
    KEYS,
    ready: bookmarksReadyPromise,
    loadBookmarks,
    initBookmarks,
    syncMenuControlsFromState,
    ensureReadingListPermission,
    ensureTopSitesPermission,
    ensureHistoryPermission,
    exportBookmarksHtml,
    inspectBookmarksHtml,
    importBookmarksHtml,
    exportReadingListJson,
    importReadingListJson,
  };
})();
