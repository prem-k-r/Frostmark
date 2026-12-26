const extApi = typeof browser !== "undefined" ? browser : chrome;
const isFirefoxBg = typeof browser !== "undefined" && Boolean(browser.sidebarAction) && typeof chrome?.sidePanel === "undefined";
const DISPLAY_MODE_KEY = "glassDisplayMode";
const HYBRID_ICON_ACTION_KEY = "hybridIconAction";
const ICON_STYLE_KEY = "glassIconStyle";
const ICON_COLOR_KEY = "glassIconColor";
const ICON_AUTO_DARK_KEY = "glassIconAutoDark";
const ACCENT_KEY = "glassAccent";
const CUSTOM_ACCENT_KEY = "glassCustomAccent";
const ICON_ACCENT_HEX = {
  blue: "#2563eb",
  rose: "#f43f5e",
  amber: "#f59e0b",
  violet: "#8b5cf6",
  teal: "#14b8a6",
};
const DEFAULT_ICON_PATHS = {
  16: "icons/icon16.png",
  32: "icons/icon32.png",
  48: "icons/icon48.png",
  128: "icons/icon128.png",
};
const OVERLAY_SCRIPT_ID = "frostmark-overlay-host";
const OVERLAY_MATCHES = ["http://*/*", "https://*/*", "file://*/*"];
let firefoxContentScriptHandle = null;
let cachedOverlayActive = false;
let cachedIconOpensOverlay = false;
let syncInitialized = false;
let syncInitPromise = null;

function storageGetSyncBg(keys) {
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

function getOverlayPermissionPayload() {
  return { permissions: ["scripting"], origins: ["<all_urls>"] };
}

async function hasOverlayPermission() {
  if (!extApi.permissions?.contains) return false;
  const payload = getOverlayPermissionPayload();
  return new Promise((resolve) => {
    try {
      const maybePromise = extApi.permissions.contains(payload, (granted) => {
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

function isInjectableUrl(rawUrl) {
  if (!rawUrl || typeof rawUrl !== "string") return false;
  if (!/^https?:|^file:/i.test(rawUrl)) return false;
  if (/^https?:\/\/(chromewebstore\.google\.com|chrome\.google\.com\/webstore|microsoftedge\.microsoft\.com\/addons|addons\.mozilla\.org|addons\.opera\.com)(\/|$)/i.test(rawUrl)) {
    return false;
  }
  return true;
}

async function openFallbackSidePanel(tab, { preferToggle = false } = {}) {
  if (preferToggle && isFirefoxBg && extApi.sidebarAction?.toggle) {
    try {
      await extApi.sidebarAction.toggle();
      return true;
    } catch { }
  }
  if (extApi.sidePanel?.open) {
    if (tab?.id != null) {
      try {
        await extApi.sidePanel.open({ tabId: tab.id });
        return true;
      } catch { }
    }
    if (tab?.windowId != null) {
      try {
        await extApi.sidePanel.open({ windowId: tab.windowId });
        return true;
      } catch { }
    }
  }
  if (typeof browser !== "undefined" && browser.sidebarAction?.open) {
    try {
      await browser.sidebarAction.open();
      return true;
    } catch { }
  }
  if (extApi.sidebarAction?.toggle) {
    try {
      await extApi.sidebarAction.toggle();
      return true;
    } catch { }
  }
  return false;
}

async function registerOverlayContentScript() {
  if (extApi.scripting?.registerContentScripts) {
    try {
      const existing = await extApi.scripting.getRegisteredContentScripts({ ids: [OVERLAY_SCRIPT_ID] });
      if (existing?.length) {
        await extApi.scripting.updateContentScripts([
          {
            id: OVERLAY_SCRIPT_ID,
            matches: OVERLAY_MATCHES,
            js: ["scripts/overlay-host.js"],
            runAt: "document_idle",
          },
        ]);
      } else {
        await extApi.scripting.registerContentScripts([
          {
            id: OVERLAY_SCRIPT_ID,
            matches: OVERLAY_MATCHES,
            js: ["scripts/overlay-host.js"],
            runAt: "document_idle",
            persistAcrossSessions: true,
          },
        ]);
      }
    } catch (err) {
      console.warn("Failed to register overlay content script:", err);
    }
    return;
  }

  if (extApi.contentScripts?.register) {
    try {
      if (firefoxContentScriptHandle) {
        await firefoxContentScriptHandle.unregister();
        firefoxContentScriptHandle = null;
      }
      firefoxContentScriptHandle = await extApi.contentScripts.register({
        matches: OVERLAY_MATCHES,
        js: [{ file: "scripts/overlay-host.js" }],
        runAt: "document_idle",
      });
    } catch (err) {
      console.warn("Failed to register Firefox overlay content script:", err);
    }
  }
}

async function unregisterOverlayContentScript() {
  if (extApi.scripting?.unregisterContentScripts) {
    try {
      const existing = await extApi.scripting.getRegisteredContentScripts({ ids: [OVERLAY_SCRIPT_ID] });
      if (existing?.length) {
        await extApi.scripting.unregisterContentScripts({ ids: [OVERLAY_SCRIPT_ID] });
      }
    } catch { }
  }
  if (firefoxContentScriptHandle) {
    try {
      await firefoxContentScriptHandle.unregister();
    } catch { }
    firefoxContentScriptHandle = null;
  }
}

async function injectOverlayIntoExistingTabs() {
  if (!extApi.tabs?.query) return;
  try {
    const tabs = await new Promise((resolve) => {
      try {
        const maybePromise = extApi.tabs.query({ url: OVERLAY_MATCHES }, (list) => {
          void extApi.runtime?.lastError;
          resolve(Array.isArray(list) ? list : []);
        });
        if (maybePromise && typeof maybePromise.then === "function") {
          maybePromise.then((list) => resolve(Array.isArray(list) ? list : [])).catch(() => resolve([]));
        }
      } catch {
        resolve([]);
      }
    });
    for (const tab of tabs) {
      if (tab?.id != null && isInjectableUrl(tab.url)) {
        await injectOverlayIntoTab(tab.id);
      }
    }
  } catch { }
}

async function syncDisplayMode() {
  const wasOverlayActive = cachedOverlayActive;
  const data = await storageGetSyncBg([DISPLAY_MODE_KEY, HYBRID_ICON_ACTION_KEY]);
  const rawMode = data[DISPLAY_MODE_KEY];
  const wantsOverlay = rawMode === "overlay" || rawMode === "hybrid";
  const permitted = wantsOverlay ? await hasOverlayPermission() : false;
  const overlayActive = wantsOverlay && permitted;
  const iconOpensOverlay =
    overlayActive && (rawMode === "overlay" || data[HYBRID_ICON_ACTION_KEY] === "overlay");

  cachedOverlayActive = overlayActive;
  cachedIconOpensOverlay = iconOpensOverlay;
  syncInitialized = true;

  if (extApi.sidePanel?.setPanelBehavior) {
    try {
      await extApi.sidePanel.setPanelBehavior({ openPanelOnActionClick: !iconOpensOverlay });
    } catch { }
  }

  if (overlayActive) {
    await registerOverlayContentScript();
    if (!wasOverlayActive) {
      injectOverlayIntoExistingTabs();
    }
  } else {
    await unregisterOverlayContentScript();
  }

  return {
    mode: overlayActive ? rawMode : "sidepanel",
    permitted,
    iconOpensOverlay,
  };
}

function sendMessageToTab(tabId, message) {
  return new Promise((resolve) => {
    try {
      const maybePromise = extApi.tabs.sendMessage(tabId, message, (res) => {
        if (extApi.runtime?.lastError) resolve(null);
        else resolve(res ?? null);
      });
      if (maybePromise && typeof maybePromise.then === "function") {
        maybePromise.then((res) => resolve(res ?? null)).catch(() => resolve(null));
      }
    } catch {
      resolve(null);
    }
  });
}

async function injectOverlayIntoTab(tabId) {
  if (extApi.scripting?.executeScript) {
    try {
      await extApi.scripting.executeScript({
        target: { tabId },
        files: ["scripts/overlay-host.js"],
      });
      return true;
    } catch {
      return false;
    }
  }
  if (extApi.tabs?.executeScript) {
    try {
      await extApi.tabs.executeScript(tabId, { file: "scripts/overlay-host.js" });
      return true;
    } catch {
      return false;
    }
  }
  return false;
}

async function openFallbackOrTab(tab) {
  const opened = await openFallbackSidePanel(tab);
  if (!opened && extApi.tabs?.create) {
    extApi.tabs.create({ url: extApi.runtime.getURL("sidebar.html") });
  }
}

async function toggleOverlayOnTab(tab) {
  if (!tab?.id || !isInjectableUrl(tab.url)) {
    await openFallbackOrTab(tab);
    return;
  }

  let res = await sendMessageToTab(tab.id, { type: "frostmark:overlay:toggle" });
  if (!res) {
    const injected = await injectOverlayIntoTab(tab.id);
    if (!injected) {
      await openFallbackOrTab(tab);
      return;
    }
    res = await sendMessageToTab(tab.id, { type: "frostmark:overlay:toggle" });
  }

  if (!res || res.ok === false) {
    const opened = await openFallbackSidePanel(tab);
    if (!opened) {
      const forced = await sendMessageToTab(tab.id, { type: "frostmark:overlay:toggle", force: true });
      if ((!forced || forced.ok === false) && extApi.tabs?.create) {
        extApi.tabs.create({ url: extApi.runtime.getURL("sidebar.html") });
      }
    }
  }
}

function getActiveTab() {
  return new Promise((resolve) => {
    try {
      const maybePromise = extApi.tabs?.query?.({ active: true, currentWindow: true }, (tabs) => {
        void extApi.runtime?.lastError;
        resolve(tabs?.[0] || null);
      });
      if (maybePromise && typeof maybePromise.then === "function") {
        maybePromise.then((tabs) => resolve(tabs?.[0] || null)).catch(() => resolve(null));
      }
    } catch {
      resolve(null);
    }
  });
}

const actionApi = extApi.action || extApi.browserAction;
actionApi?.onClicked?.addListener(async (tab) => {
  if (!isInjectableUrl(tab?.url)) {
    const opened = await openFallbackSidePanel(tab, { preferToggle: true });
    if (!opened && extApi.tabs?.create) {
      extApi.tabs.create({ url: extApi.runtime.getURL("sidebar.html") });
    }
    return;
  }
  if (!syncInitialized && syncInitPromise) {
    await syncInitPromise;
  }
  if (!cachedIconOpensOverlay) {
    await openFallbackSidePanel(tab, { preferToggle: true });
    return;
  }
  await toggleOverlayOnTab(tab);
});

extApi.commands?.onCommand?.addListener(async (command, cmdTab) => {
  if (command === "open-sidebar") {
    if (cmdTab?.id != null || cmdTab?.windowId != null) {
      await openFallbackSidePanel(cmdTab, { preferToggle: true });
      return;
    }
    const tab = isFirefoxBg ? null : await getActiveTab();
    await openFallbackSidePanel(tab, { preferToggle: true });
    return;
  }
  if (command === "open-in-tab") {
    if (extApi.tabs?.create) {
      extApi.tabs.create({ url: extApi.runtime.getURL("sidebar.html") });
    }
    return;
  }
  if (command !== "toggle-overlay") return;
  if (isFirefoxBg && !cachedOverlayActive && extApi.sidebarAction?.open) {
    try {
      await extApi.sidebarAction.open();
      return;
    } catch { }
  }
  if (!syncInitialized && syncInitPromise) {
    await syncInitPromise;
  }
  if (!cachedOverlayActive) {
    const tab = isFirefoxBg ? null : await getActiveTab();
    await openFallbackSidePanel(tab);
    return;
  }
  const tab = await getActiveTab();
  await toggleOverlayOnTab(tab);
});

const overlayTokensByTab = new Map();
const MAX_TOKENS_PER_TAB = 5;
const ALLOWED_PROXY_METHODS = {
  bookmarks: new Set([
    "getTree",
    "getSubTree",
    "get",
    "getRecent",
    "create",
    "update",
    "move",
    "remove",
    "removeTree",
  ]),
  topSites: new Set(["get"]),
  history: new Set(["search", "deleteUrl", "deleteRange", "deleteAll"]),
  tabs: new Set(["query", "update", "create"]),
  windows: new Set(["create"]),
  extension: new Set(["isAllowedIncognitoAccess"]),
  commands: new Set(["getAll"]),
  permissions: new Set(["contains"]),
};

const isPlainObj = (v) => v !== null && typeof v === "object" && !Array.isArray(v);
const isNonEmptyStr = (v) => typeof v === "string" && v.length > 0;
const isIdArg = (v) => isNonEmptyStr(v);

const PROXY_ARG_VALIDATORS = {
  "bookmarks.getTree": (a) => a.length === 0,
  "bookmarks.getSubTree": (a) => a.length === 1 && isIdArg(a[0]),
  "bookmarks.get": (a) => a.length === 1 && (isIdArg(a[0]) || Array.isArray(a[0])),
  "bookmarks.getRecent": (a) => a.length === 1 && Number.isInteger(a[0]) && a[0] > 0,
  "bookmarks.create": (a) => a.length === 1 && isPlainObj(a[0]),
  "bookmarks.update": (a) => a.length === 2 && isIdArg(a[0]) && isPlainObj(a[1]),
  "bookmarks.move": (a) => a.length === 2 && isIdArg(a[0]) && isPlainObj(a[1]),
  "bookmarks.remove": (a) => a.length === 1 && isIdArg(a[0]),
  "bookmarks.removeTree": (a) => a.length === 1 && isIdArg(a[0]),
  "topSites.get": (a) => a.length === 0,
  "history.search": (a) => a.length === 1 && isPlainObj(a[0]),
  "history.deleteUrl": (a) => a.length === 1 && isPlainObj(a[0]) && isNonEmptyStr(a[0].url),
  "history.deleteRange": (a) => a.length === 1 && isPlainObj(a[0]),
  "history.deleteAll": (a) => a.length === 0,
  "tabs.query": (a) => a.length === 1 && isPlainObj(a[0]),
  "tabs.update": (a) =>
    (a.length === 1 && isPlainObj(a[0])) ||
    (a.length === 2 && Number.isInteger(a[0]) && isPlainObj(a[1])),
  "tabs.create": (a) => a.length === 1 && isPlainObj(a[0]),
  "windows.create": (a) => a.length === 1 && isPlainObj(a[0]),
  "extension.isAllowedIncognitoAccess": (a) => a.length === 0,
  "commands.getAll": (a) => a.length === 0,
  "permissions.contains": (a) => a.length === 1 && isPlainObj(a[0]),
};

const validateProxyArgs = (ns, method, args) => {
  const validator = PROXY_ARG_VALIDATORS[`${ns}.${method}`];
  return typeof validator === "function" ? validator(args) : false;
};

const SESSION_TOKENS_KEY = "fmOverlayTokensByTab";

const isOwnExtensionSender = (sender) => sender?.id === extApi.runtime.id;

async function storeOverlayToken(tabId, token) {
  let set = overlayTokensByTab.get(tabId);
  if (!set) {
    set = new Set();
    overlayTokensByTab.set(tabId, set);
  }
  if (set.size >= MAX_TOKENS_PER_TAB) {
    const oldest = set.values().next().value;
    set.delete(oldest);
  }
  set.add(token);
  if (extApi.storage?.session?.get && extApi.storage?.session?.set) {
    try {
      const data = await extApi.storage.session.get(SESSION_TOKENS_KEY);
      const map = isPlainObj(data?.[SESSION_TOKENS_KEY]) ? { ...data[SESSION_TOKENS_KEY] } : {};
      const key = String(tabId);
      const list = Array.isArray(map[key]) ? map[key].slice(-(MAX_TOKENS_PER_TAB - 1)) : [];
      if (!list.includes(token)) list.push(token);
      map[key] = list;
      await extApi.storage.session.set({ [SESSION_TOKENS_KEY]: map });
    } catch { }
  }
}

async function consumeOverlayToken(tabId, token) {
  const set = overlayTokensByTab.get(tabId);
  let ok = Boolean(set && set.delete(token));
  if (set && set.size === 0) overlayTokensByTab.delete(tabId);
  if (extApi.storage?.session?.get && extApi.storage?.session?.set) {
    try {
      const data = await extApi.storage.session.get(SESSION_TOKENS_KEY);
      const map = isPlainObj(data?.[SESSION_TOKENS_KEY]) ? { ...data[SESSION_TOKENS_KEY] } : {};
      const key = String(tabId);
      const list = Array.isArray(map[key]) ? map[key] : [];
      const idx = list.indexOf(token);
      if (idx !== -1) {
        ok = true;
        list.splice(idx, 1);
        if (list.length) map[key] = list;
        else delete map[key];
        await extApi.storage.session.set({ [SESSION_TOKENS_KEY]: map });
      }
    } catch { }
  }
  return ok;
}

async function clearTabOverlayTokens(tabId) {
  overlayTokensByTab.delete(tabId);
  if (extApi.storage?.session?.get && extApi.storage?.session?.set) {
    try {
      const data = await extApi.storage.session.get(SESSION_TOKENS_KEY);
      const map = isPlainObj(data?.[SESSION_TOKENS_KEY]) ? { ...data[SESSION_TOKENS_KEY] } : null;
      const key = String(tabId);
      if (map && key in map) {
        delete map[key];
        await extApi.storage.session.set({ [SESSION_TOKENS_KEY]: map });
      }
    } catch { }
  }
}

extApi.tabs?.onRemoved?.addListener((tabId) => {
  void clearTabOverlayTokens(tabId);
});

extApi.runtime?.onMessage?.addListener((message, sender, sendResponse) => {
  if (!message || typeof message !== "object") return false;
  if (message.type === "frostmark:overlay:sync-mode") {
    if (!isOwnExtensionSender(sender)) return false;
    if (isFirefoxBg) return syncDisplayMode();
    syncDisplayMode().then((status) => sendResponse(status));
    return true;
  }
  if (message.type === "frostmark:overlay:register-token") {
    const tabId = sender?.tab?.id;
    const token = typeof message.token === "string" ? message.token : "";
    if (!isOwnExtensionSender(sender) || tabId == null || !/^[a-f0-9]{32}$/.test(token)) {
      if (isFirefoxBg) return Promise.resolve({ ok: false });
      sendResponse({ ok: false });
      return false;
    }
    const storePromise = storeOverlayToken(tabId, token).then(() => ({ ok: true }));
    if (isFirefoxBg) return storePromise;
    storePromise.then((res) => sendResponse(res));
    return true;
  }
  if (message.type === "frostmark:overlay:verify-token") {
    const tabId = sender?.tab?.id;
    const token = typeof message.token === "string" ? message.token : "";
    const sidebarBase = extApi.runtime.getURL("sidebar.html");
    const validSender =
      isOwnExtensionSender(sender) &&
      typeof sender?.url === "string" &&
      sender.url.startsWith(sidebarBase);
    if (!validSender || tabId == null || !/^[a-f0-9]{32}$/.test(token)) {
      if (isFirefoxBg) return Promise.resolve({ ok: false });
      sendResponse({ ok: false });
      return false;
    }
    const verifyPromise = consumeOverlayToken(tabId, token).then((ok) => ({ ok }));
    if (isFirefoxBg) return verifyPromise;
    verifyPromise.then((res) => sendResponse(res));
    return true;
  }
  if (message.type === "frostmark:api-proxy") {
    const sidebarBase = extApi.runtime.getURL("sidebar.html");
    const validSender =
      isOwnExtensionSender(sender) &&
      typeof sender?.url === "string" &&
      sender.url.startsWith(sidebarBase);
    const ns = message.ns;
    const method = message.method;
    const args = Array.isArray(message.args) ? message.args : [];
    const allowedMethods = ALLOWED_PROXY_METHODS[ns];
    const apiObj = extApi?.[ns];
    if (
      !validSender ||
      !allowedMethods?.has(method) ||
      !validateProxyArgs(ns, method, args) ||
      typeof apiObj?.[method] !== "function"
    ) {
      const errRes = { ok: false, error: `${ns}.${method} proxy rejected` };
      if (isFirefoxBg) return Promise.resolve(errRes);
      sendResponse(errRes);
      return false;
    }
    const callPromise = Promise.resolve()
      .then(() =>
        ns === "tabs" && method === "update" && args.length === 1 && sender?.tab?.id != null
          ? apiObj.update(sender.tab.id, args[0])
          : apiObj[method](...args)
      )
      .then((result) => ({ ok: true, result }))
      .catch((err) => ({ ok: false, error: err?.message || String(err) }));
    if (isFirefoxBg) return callPromise;
    callPromise.then((res) => sendResponse(res));
    return true;
  }
  if (message.type === "frostmark:overlay:open-sidepanel") {
    if (isFirefoxBg) return openFallbackSidePanel(sender?.tab).then((ok) => ({ ok: Boolean(ok) }));
    openFallbackSidePanel(sender?.tab).then((ok) => sendResponse({ ok: Boolean(ok) }));
    return true;
  }
  return false;
});

function resolveToolbarIconColor(rawColor, autoDark, accent, customAccent) {
  if (typeof rawColor === "string" && /^#[0-9a-f]{6}$/i.test(rawColor)) {
    return rawColor;
  }
  if (rawColor === "accent") {
    if (accent === "custom" && typeof customAccent === "string" && /^#[0-9a-f]{6}$/i.test(customAccent)) {
      return customAccent;
    }
    return ICON_ACCENT_HEX[accent] || ICON_ACCENT_HEX.teal;
  }
  if (typeof autoDark === "boolean") {
    return autoDark ? "#f1f5f9" : "#1f2937";
  }
  if (typeof self !== "undefined" && typeof self.matchMedia === "function") {
    return self.matchMedia("(prefers-color-scheme: dark)").matches ? "#f1f5f9" : "#1f2937";
  }
  return "#14b8a6";
}

const BOOKMARK_SOLID_PATH =
  "M19.041 1.501c-4.604-.002-9.467 0-14.071 0-1.077 0-1.836.848-1.833 1.744 0 5.789.002 11.578-.003 17.366 0 .56.18 1.02.587 1.41.495.472 1.343.64 1.927.298 1.956-1.145 2.374-1.44 6.183-3.831a.39.39 0 0 1 .338 0c.332.199 1.917 1.181 5.365 3.358.782.5 1.13.696 1.815.613.817-.1 1.515-.879 1.515-1.696 0-5.813-.003-11.625.002-17.438 0-1.015-.78-1.823-1.825-1.824";

const BOOKMARK_OUTLINE_PATH =
  "M5.807 1.5c-1.596 0-2.854 1.286-2.85 2.774 0 5.1.003 10.198-.001 15.294v.002c0 .757.32 1.579.896 2.132l.002.002v.001c.84.8 2.057 1.087 3.173.434 1.575-.922 2.397-1.459 4.971-3.078.44.269 1.497.92 4.22 2.64.35.223.651.422 1.058.574.409.153.905.201 1.347.148l.002-.002c1.402-.172 2.417-1.295 2.417-2.717q-.002-7.683.002-15.362V4.34c0-1.526-1.283-2.838-2.84-2.84v1.233V1.5c-4.058-.002-8.341 0-12.397 0m0 2.466h12.396c.284.001.375.112.375.374-.004 5.122-.002 10.243-.002 15.364 0 .017-.213.262-.25.268-.163.02-.12.019-.187-.007s-.262-.132-.598-.347l-.004-.002-.003-.002c-3.04-1.92-4.409-2.768-4.751-2.973l-.048-.03-.052-.023a1.58 1.58 0 0 0-1.366 0l-.062.029-.06.038c-3.36 2.109-3.704 2.354-5.414 3.355.086-.05-.185-.059-.222-.09l-.001-.001c-.138-.132-.136-.122-.136-.35q.004-7.65.003-15.3v-.003c0-.09.08-.3.382-.3";

function renderBookmarkIconData(size, style, color) {
  let canvas = null;
  if (typeof OffscreenCanvas !== "undefined") {
    canvas = new OffscreenCanvas(size, size);
  } else if (typeof document !== "undefined" && document.createElement) {
    canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
  }
  if (!canvas || typeof Path2D === "undefined") return null;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const scale = size / 24;
  ctx.clearRect(0, 0, size, size);
  ctx.save();
  ctx.scale(scale, scale);
  ctx.fillStyle = color;
  const path = new Path2D(style === "solid" ? BOOKMARK_SOLID_PATH : BOOKMARK_OUTLINE_PATH);
  ctx.fill(path, "evenodd");
  ctx.restore();
  return ctx.getImageData(0, 0, size, size);
}

async function applyToolbarIcon() {
  const iconApi = extApi.action || extApi.browserAction;
  if (!iconApi?.setIcon) return;
  const data = await storageGetSyncBg([
    ICON_STYLE_KEY,
    ICON_COLOR_KEY,
    ICON_AUTO_DARK_KEY,
    ACCENT_KEY,
    CUSTOM_ACCENT_KEY,
  ]);
  const style = data[ICON_STYLE_KEY];
  if (style !== "solid" && style !== "outline") {
    try {
      const res = iconApi.setIcon({ path: DEFAULT_ICON_PATHS });
      if (res && typeof res.catch === "function") res.catch(() => { });
    } catch { }
    return;
  }

  const color = resolveToolbarIconColor(
    data[ICON_COLOR_KEY],
    data[ICON_AUTO_DARK_KEY],
    data[ACCENT_KEY],
    data[CUSTOM_ACCENT_KEY]
  );
  const imageData = {};
  for (const size of [16, 32, 48, 128]) {
    const img = renderBookmarkIconData(size, style, color);
    if (img) imageData[size] = img;
  }
  if (!Object.keys(imageData).length) return;
  try {
    const res = iconApi.setIcon({ imageData });
    if (res && typeof res.catch === "function") res.catch(() => { });
  } catch { }
}

extApi.storage?.onChanged?.addListener((changes, area) => {
  if (area !== "sync" && area !== "local") return;
  if (DISPLAY_MODE_KEY in changes || HYBRID_ICON_ACTION_KEY in changes) {
    syncInitPromise = syncDisplayMode();
  }
  if (
    ICON_STYLE_KEY in changes ||
    ICON_COLOR_KEY in changes ||
    ICON_AUTO_DARK_KEY in changes ||
    ACCENT_KEY in changes ||
    CUSTOM_ACCENT_KEY in changes
  ) {
    applyToolbarIcon();
  }
});

extApi.permissions?.onRemoved?.addListener(() => {
  syncInitPromise = syncDisplayMode();
});

syncInitPromise = syncDisplayMode();
applyToolbarIcon();

let contextMenuSetupPromise = null;

function setupContextMenu() {
  if (!extApi.contextMenus) return;
  if (contextMenuSetupPromise) return contextMenuSetupPromise;
  contextMenuSetupPromise = new Promise((resolve) => {
    extApi.contextMenus.removeAll(() => {
      void extApi.runtime?.lastError;
      extApi.contextMenus.create(
        {
          id: "frostmark-add-bookmark",
          title: extApi.i18n?.getMessage("addBookmarkContextMenu") || "Add to bookmarks",
          contexts: ["page", "link", "selection", "image"],
        },
        () => {
          void extApi.runtime?.lastError;
          contextMenuSetupPromise = null;
          resolve();
        }
      );
    });
  });
  return contextMenuSetupPromise;
}

const UNINSTALL_URL = "https://forms.gle/CWNQnwhQviohEitLA";

function setupUninstallUrl() {
  if (!extApi.runtime?.setUninstallURL) return;
  try {
    const res = extApi.runtime.setUninstallURL(UNINSTALL_URL);
    if (res && typeof res.catch === "function") {
      res.catch(() => { });
    }
  } catch { }
}

extApi.runtime?.onInstalled?.addListener(() => {
  setupContextMenu();
  setupUninstallUrl();
  applyToolbarIcon();
});
extApi.runtime?.onStartup?.addListener(() => {
  setupContextMenu();
  applyToolbarIcon();
});

extApi.contextMenus?.onClicked?.addListener(async (info, tab) => {
  if (info.menuItemId !== "frostmark-add-bookmark") return;
  const url = info.linkUrl || info.pageUrl || tab?.url;
  if (!url || !/^https?:|^file:|^ftp:/i.test(url)) return;
  const getHostTitle = (rawUrl) => {
    try {
      return new URL(rawUrl).hostname.replace(/^www\./i, "") || rawUrl;
    } catch {
      return rawUrl;
    }
  };
  const title = info.linkUrl
    ? (info.linkText || info.selectionText || getHostTitle(url))
    : (tab?.title || getHostTitle(url));

  try {
    if (typeof browser !== "undefined") {
      await browser.bookmarks.create({ title, url });
    } else {
      await chrome.bookmarks.create({ title, url });
    }
  } catch (err) {
    console.warn("Failed to add bookmark from context menu:", err);
  }
});
