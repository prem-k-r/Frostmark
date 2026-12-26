# Changelog

All notable changes to **Frostmark** will be documented in this file.

## [2.0.3] - 2026-12-27

### Fixed

- **Toolbar Icon Opening in a Tab**: Fixed clicking the extension icon (or pressing the **Open / toggle sidebar** shortcut) sometimes opening Frostmark in a new tab instead of the Side Panel on non-web pages or after the browser wakes the extension.

## [2.0.2] - 2026-12-26

### Added

- **Open in Tab**: Added an **Open in tab** option in the `⋯` menu and a browser shortcut (`Alt+Shift+F`, customizable) to open Frostmark in a full browser tab.
- **Settings Footer Links**: Added a keyboard shortcuts guide link in **Settings → Shortcuts** and a local-data note with a **Privacy Policy** link in **Settings → Backup**.

### Fixed

- **Open Sidebar Shortcut**: Moved `Alt+B` on Chrome to a dedicated **Open / toggle sidebar** shortcut so it always opens the Side Panel even when the extension icon is set to open Overlay Mode.
- **Auto Toolbar Icon Color**: Fixed the **Auto** extension icon switching to dark/black when opening the overlay on light-themed websites while in dark mode.

## [2.0.0] - 2026-12-20

### Added

- **Overlay Mode**: Optional slide-over sidebar that opens over web pages without shrinking them, gated behind optional site-access permission. Customize position (Left/Right), width, opacity, blur, open trigger (`Shortcut / Icon only`, `Mouseover edge`, `Left click edge`, `Right click edge`, or `Popup arrow`), trigger area, edge indicator (`None`, `Bar`, or draggable `Arrow`), open delay, auto-hide on click, auto-close on mouse leave, scroll lock, remembered folders & scroll position, and per-site rules.
- **Hybrid Mode**: Use both Side Panel and Overlay together with a separate **Toggle overlay** shortcut (`Alt+Shift+B`) and customizable extension icon click behavior (**Side Panel** or **Overlay**).
- **Open in Side Panel Handoff**: Added an **Open in Side Panel** option in Overlay Mode's `⋯` menu to switch directly to the built-in Side Panel.
- **Options Page**: Open Settings directly in a full-page tab via the extension icon's right-click **Options** menu.
- **Tabbed Settings Navigation**: Reorganized Settings into 5 tabs (`Appearance`, `Bookmarks`, `Overlay`, `Shortcuts`, `Backup`).
- **Customizable Extension Icon**: Choose between **Color**, **Solid**, or **Outline** bookmark styles with **Auto** (follows OS light/dark), **Accent**, or a custom color.
- **Text Color**: Choose **Auto**, soft dark, soft light, or a custom text color in **Appearance**.
- **Grid Item Width**: Added a **Grid item width** slider in **Bookmarks → Behavior**; the default width automatically adapts to the visible panel width until customized.

### Changed

- **Color Pickers**: **Accent Color** and **Extension Icon** color pickers now open with the currently active color.
- **Right-Click Context Menu**: Right-clicking a bookmark, folder, Reading List, History, or Most Visited item now opens its `⋯` actions menu instead of opening the edit/rename dialog directly.
- **Header `⋯` Menu**: Removed the duplicate **Open in new tab** toggle (still available in **Settings → Bookmarks → Behavior** and the per-item context menu).

### Fixed

- **Settings Shortcut in Bookmark Analyser**: Pressing the Settings shortcut (`Ctrl+,` / `⌘+,`) while **Bookmark Analyser** is open now closes the analyser and opens **Settings**.

## [1.5.3] - 2026-12-17

### Added

- **Copy Link in QR Modal**: Added a **Copy link** button to the Share via QR Code modal.
- **Domain-Level Selection**: Added per-domain checkboxes on expanded multi-bookmark domains in Domain distribution.
- **Wallpaper Clear Confirmation**: Ask for confirmation before removing a custom background image.
- **Section Dividers**: Added separators between visible sidebar sections.

### Changed

- **Wallpaper Clear Button**: Shown only when a custom wallpaper is set.
- **Optional Tab Groups Permission**: Moved `tabGroups` to `optional_permissions` across Chrome, Firefox, and Opera so it is requested only when opening a tab group.

## [1.5.1] - 2026-12-14

### Added

- **Back / Forward Navigation**: Support mouse Back/Forward buttons and keyboard `Alt+←` / `Alt+→` (`BrowserBack` / `BrowserForward`) to step back or re-open **Bookmark Analyser** and **Settings** (and dismiss open menus/modals).

## [1.5.0] - 2026-12-13

### Added

- Added `Shift + Click` support to open bookmarks in a new window.
- **Share via QR Code**: Generate offline QR codes to share any bookmark link.
- **Custom Folder Icons**: Upload custom images as folder icons in the Add/Edit Folder modal (downscaled to 128px max).
- **Bookmark Analyser**: Added a **Bookmark Analyser** drawer (via the Options menu or `Alt+A` shortcut):
  - **Duplicate bookmarks**: Inspect and delete duplicate bookmarks.
  - **Empty folders**: View and delete empty bookmark folders.
  - **Single-bookmark folders**: View folders with a single bookmark and dissolve them.
  - **Tracking URLs**: Detect and clean tracking parameters (`utm_*`, `fbclid`, `gclid`, etc.).
  - **Special & non-web links**: Inspect non-HTTP/HTTPS links grouped by protocol.
  - **Domain distribution**: Browse domains by bookmark count or name with live search.
- **Right-Click Folder Editing**: Right-clicking an editable folder opens the Edit Folder modal.

### Changed

- Dissolving a favorited folder now transfers its Favorite slot to the moved child item(s).

## [1.4.0] - 2026-12-12

### Added

- **Delete History by Time Range**: Added **Delete history...** to the History section `⋯` menu with presets for **Last 15 minutes**, **Last hour**, **Last 24 hours**, **Last 7 days**, **Last 4 weeks**, and **All time**.
- **Search-Only History Mode**: Allowed setting **History items count** to `0` to hide the History section while keeping live History search active.
- **Reading List Selection Mode**: Added **Select reading list pages** in the Reading List `⋯` menu (plus press-and-hold) to bulk-delete, open selected pages, mark as read/unread, or add selected pages to bookmarks.
- **Sidebar Shortcut in Settings**: Added an **Open / toggle sidebar** row in Settings showing the browser's current shortcut with a customize (`↗`) button to open the browser shortcuts page.
- **Custom Wallpaper Dim / Lighten**: Added a `-80%` to `+80%` **Background Dim / Lighten** overlay slider for custom wallpapers.

### Changed

- Updated the extension icon.

## [1.3.1] - 2026-12-10

### Added

- Added **Expand all sections** and **Collapse all sections** to the header `⋯` menu.

## [1.3.0] - 2026-12-10

### Added

- **Open Selected in Selection Mode**: Added **Open selected**, **Open selected in new window**, **Open selected in incognito**, and **Open selected in new tab group** to the header `⋯` menu while in Selection Mode.
- **Reading List from Header Menu**: Added **Add current tab to reading list** (and **Add selected to reading list** in Selection Mode) to the header `⋯` menu on supported Chromium browsers.
- **Action Toast**: Added a floating toast for bookmark, folder, Reading List, and History create/edit/remove actions.

### Fixed

- Improved custom background image validation and error handling when an image exceeds storage or CSS size limits.

## [1.2.2] - 2026-12-09

### Added

- **Mass Delete Bookmarks & Folders** ([@prem-k-r](https://github.com/prem-k-r)) ([#1](https://github.com/prem-k-r/Frostmark/pull/1)):
  - Select multiple bookmarks and folders to delete at once via **Options (`⋯`) → Select bookmarks to delete**, or by **pressing and holding** any bookmark or folder in the Folders section.
  - Selecting a folder automatically selects all bookmarks inside it, and works in both List and Grid views.
  - Includes a bottom action bar with the selected count, **Unselect all**, **Cancel**, and **Delete** with a confirmation prompt.
- Added **Remove from history** option in the item menu (`⋯`) for History items ([@prem-k-r](https://github.com/prem-k-r) [#2](https://github.com/prem-k-r/Frostmark/pull/2)).

### Changed

- Improved singular, plural, and empty-folder wording in confirmation and reading list import messages across English, Bengali, and Hindi locales ([@prem-k-r](https://github.com/prem-k-r)) ([7ed09e3](https://github.com/prem-k-r/Frostmark/commit/7ed09e37acd4c83198b71a696bc4046e44f17b27)).
- Refined **Contour Glass** transparency on settings buttons, modal Cancel buttons, and the theme switcher, added glass styling to the history count input while editing, and smoothed the accent color selection animation ([@prem-k-r](https://github.com/prem-k-r)) ([baff95f](https://github.com/prem-k-r/Frostmark/commit/baff95ff6743ceb8e904f83efdda6e5e7929d484)).

### Fixed

- Prevented descender clipping in list view URLs ([@prem-k-r](https://github.com/prem-k-r)) ([cbeec19](https://github.com/prem-k-r/Frostmark/commit/cbeec19adadddf2f6000798242959fdfa6eb1d22))

## [1.1.1] - 2026-12-05

## [0.1.0] - 2026-12-01
