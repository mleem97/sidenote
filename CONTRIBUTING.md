# Contributing

Thank you for helping improve SideNote.

1. Create a focused branch.
2. Keep runtime code dependency-free unless a dependency has a clear security and maintenance justification.
3. Add or update tests for pure data and scope logic.
4. Run `npm run check`.
5. Test all packages when practical: Chrome/Edge 116+, Firefox 142+, and Thunderbird 128+.
6. Explain user-visible behavior, permission changes, and privacy impact in the pull request.

The Chromium package is built from `manifest.json`; the Firefox package is built from `manifest.firefox.json`. Keep shared UI and data behavior browser-neutral through `src/lib/runtime.js`. Opera-specific support must not be added.

Interface text should be plain, specific, and calm. New interactions must remain keyboard accessible, respect system color preferences, and avoid relying on color alone.
