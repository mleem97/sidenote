# SideNote

SideNote is a small, private notes and todo companion for Chrome, Edge, Firefox, and Thunderbird. It stays beside the current website and saves each item at the level you choose:

- **Global** — available everywhere.
- **Domain** — attached to one hostname, such as `docs.example.com`.
- **Page** — attached to one origin and exact path, such as `https://example.com/docs/start`.
- **Relevant** — combines global items with items matching the current domain and page.

Everything remains in the browser profile. SideNote has no server, account, analytics, advertisements, content scripts, host permissions, or remote code.

## Highlights

- Manifest V3 packages for Chrome/Edge 116+, Firefox 142+, and Thunderbird 128+.
- Notes plus editable, checkable todos.
- Global, hostname, and exact page-path scopes.
- Local search and context filters.
- Local Google Keep import from an extracted Google Takeout folder.
- Duplicate protection for repeated imports and JSON backup export.
- Adaptive monochrome interface with light/dark mode and accessible keyboard focus.
- Complete German, English, Spanish, and French localization through the standard WebExtensions i18n system.
- Dependency-free extension runtime. The landing page is maintained separately in [mleem97/sidenote-web](https://github.com/mleem97/sidenote-web).
- Opera is intentionally unsupported.

## Official store listings

- [Chrome Web Store](https://chromewebstore.google.com/detail/sidenote/pjibgmpfbfekpggdjhfgnbbfceacpcdp)
- [Firefox Add-ons](https://addons.mozilla.org/de/firefox/addon/sidenotes/)
- [Thunderbird Add-ons](https://addons.thunderbird.net/de/thunderbird/addon/sidenote/)

Microsoft Edge Add-ons is not linked here until its canonical listing URL is available.

## Download artifacts

Running `npm run package` creates:

| Artifact | Purpose |
| --- | --- |
| `release/sidenote-chromium-1.3.1.zip` | Chrome/Chromium store and development package |
| `release/sidenote-edge-1.3.1.zip` | Microsoft Edge Add-ons package |
| `release/sidenote-firefox-1.3.1.xpi` | Unsigned Firefox package for AMO signing |
| `release/sidenote-thunderbird-1.3.1.xpi` | Dedicated Thunderbird toolbar-popup package |
| `release/sidenote-marketing-1.3.1.zip` | Store copy, screenshots, promos, and logo kit |
| `release/sidenote-source-1.3.1.zip` | Complete documented extension source |

### Chromium installation

1. Extract the Chromium ZIP to a permanent folder.
2. Open `chrome://extensions` or your Chromium browser's equivalent page.
3. Enable **Developer mode**, choose **Load unpacked**, and select the extracted folder.
4. Select the SideNote toolbar icon to open the side panel.

Chromium cannot load this development package directly from the ZIP.

### Firefox and Thunderbird installation

1. Open `about:debugging#/runtime/this-firefox`.
2. Choose **Load Temporary Add-on** in Firefox, or use Thunderbird's Add-ons Manager and **Debug Add-ons**.
3. Select the matching generated `.xpi`.

Temporary add-ons disappear when Firefox restarts. A persistent installation in standard Firefox requires a Mozilla-signed `.xpi`.

See [browser compatibility](docs/BROWSER_COMPATIBILITY.md) for the manifest split and support policy.

## Use

The sidebar starts in **Relevant**, showing global items plus those matching the active domain and exact page path. Choose another scope chip to narrow the list. The **Save for** field sets where a new item belongs.

Page scope deliberately ignores query strings and fragments. Both `https://example.com/docs?q=one` and `https://example.com/docs?q=two#part` therefore map to `https://example.com/docs`. Browser-internal pages without a normal website URL fall back to global scope.

## Import from Google Keep

Google Keep does not provide a general restore API for browser extensions. SideNote reads JSON files from a Google Takeout export locally instead:

1. Request a Takeout archive containing **Keep**, then extract it.
2. In SideNote, choose the destination scope. **Relevant** defaults the import to **Global**.
3. Select the import icon and choose the extracted `Takeout/Keep` folder.

Text records become notes. Checklist entries become individual todos and retain their completed state. Trashed and empty records are skipped, and re-importing the same record does not create a duplicate. Attachments, drawings, audio, collaborators, reminders, and Keep formatting are not imported.

See [Google Keep import mapping](docs/KEEP_IMPORT.md) for details.

## Permissions

| Permission | Why it is needed |
| --- | --- |
| `sidePanel` | Chromium only: displays SideNote in the native side panel. |
| `storage` | Saves notes, todos, preferences, and import fingerprints locally. |
| `tabs` | Reads the active tab URL for domain and page scope; it never reads page content. |
| `unlimitedStorage` | Supports larger local collections and Keep imports. |

Firefox declares its native sidebar through `sidebar_action` and explicitly declares that it collects no data. Thunderbird does not support that API, so its dedicated package opens the same interface from a toolbar popup.

## Development

Requirements: Node.js 22+ and the `zip` command.

```bash
npm ci
npm run check
npm run package
```

`npm run check` tests the extension and validates all four browser manifests. The website has its own build and CI in [mleem97/sidenote-web](https://github.com/mleem97/sidenote-web).

## Project structure

```text
assets/icons/              Extension mark and raster icons
docs/                      Architecture, compatibility, and import docs
src/lib/                   Context, data, runtime, storage, and import modules
src/background.js          Chromium service worker
src/background-firefox.js  Firefox event-page module
src/sidepanel.*             Shared sidebar application
tests/                     Extension unit tests
tools/                     Validation and multi-browser packaging
marketing/                 Store listing copy, screenshots, promos, and brand exports
manifest.json              Chrome/Chromium Manifest V3
manifest.edge.json         Microsoft Edge Manifest V3
manifest.firefox.json      Firefox Manifest V3 source manifest
manifest.thunderbird.json  Thunderbird Manifest V3 source manifest
_locales/                  German, English, Spanish, and French extension catalogs
```

## Privacy, security, and license

Read [PRIVACY.md](PRIVACY.md), [SECURITY.md](SECURITY.md), and [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md). Export a JSON backup before removing the extension if the data matters.

MIT — see [LICENSE](LICENSE).
