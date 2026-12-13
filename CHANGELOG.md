# Changelog

All notable changes to **Frostmark** will be documented in this file.

## [1.5.0] - 2026-12-13

### Added

- **Share via QR Code**: Generate scannable QR codes offline for sharing any bookmark link, with favicon preview and scan hint.
- **Custom Folder Icons**: Upload custom images as folder icons in the Add/Edit Folder modal (automatically downscaled to 256 px max, stored locally with backup/restore support, and animated reset button).
- **Bookmark Analyser**: Added a dedicated **Bookmark Analyser** drawer (via the Options menu or customizable `Alt+A` shortcut) with summary stats and 6 drill-down cards featuring glass checkboxes, per-row 3-dot menus, and 28 px page transitions:
  - **Duplicate bookmarks**: Inspect duplicates with group-level checkboxes and **Select duplicates** (preserves the first copy), plus per-row and bulk delete.
  - **Empty folders**: Find and bulk-delete empty user folders (excluding browser system folders).
  - **Single-bookmark folders**: Detect folders holding 1 bookmark (ignoring empty subfolders) and **Dissolve** them while preserving Favorite status.
  - **Tracking URLs**: Detect tracking parameters (`utm_*`, `fbclid`, `gclid`, `gad_*`, `ttclid`, etc.) and clean URLs in-place with a Previous/New URL confirmation modal and toast feedback.
  - **Special & non-web links**: Inspect non-HTTP/HTTPS links (`javascript:`, `file:`, `chrome:`, etc.) grouped by protocol.
  - **Domain distribution**: View domains sorted by count or alphabetically with percentage bars, live domain search, keyboard-navigable sort dropdown, **Expand all / Collapse all**, and smoothly animated expandable bookmark lists.
- **Right-Click Folder Editing**: Right-clicking an editable folder in the main list opens the Edit Folder modal.

### Changed

- Smooth modal open/close animations and updated QR icon styling.
- Dissolving a favorited folder now transfers its Favorite slot to the moved child item(s).
- Improved the unavailable-bookmarks alert message for preview/unsupported contexts.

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
