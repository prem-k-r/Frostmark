# Frostmark Guidelines

- **Targets & Build:** Support Chrome MV3 (`manifest.json`), Firefox MV2 (`manifest.firefox.json`), and Opera MV3 (`manifest.opera.json`). Build packages with `.\build.ps1`.
- **Browser APIs:** Use Promise-first `browser.*` APIs on Firefox (`onMessage` handlers return Promises directly). On Chrome/Opera, use `chrome.*` callbacks (`onMessage` handlers call `sendResponse` and `return true` for async replies).
- **Scope & Quality:** Skip impractical or overkill fixes, but do not ignore real edge cases—double-check changes against affected code paths.
- **Settings & Backup:** Add any new persistent setting key to `allowedKeys` in `scripts/settings.js`.
- **Responsive & RTL:** Check narrow sidebars (`<= 390px`), wide Settings (`>= 600px`), and `[dir="rtl"]` when changing UI/layout.
- **i18n:** Maintain key parity and UI order across `en`, `en_GB`, `en_US`, `bn`, and `hi`. Keep `I18N_FALLBACKS` in `scripts/browser-compat.js` strictly JS-only and sorted alphabetically.
- **Comments:** Do not add explanatory inline comments. Only top-of-file banners and section headers are allowed.
- **Releases & Commits:** Do not bump version or commit unless explicitly asked. Follow [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/) (`feat:`, `fix:`, `docs:`, `build:`) and keep `CHANGELOG.md` concise and non-technical.
