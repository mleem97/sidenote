# Architecture

## Design goals

SideNote is deliberately small: a native side panel, local storage, and pure browser APIs. There is no framework, bundler, backend, telemetry service, or external asset request. This keeps the review surface understandable and avoids remote-code concerns in Manifest V3.

## Runtime components

| Component | Responsibility |
| --- | --- |
| `manifest.json` | Chromium Manifest V3: side panel, service worker, icons, and minimum permissions. |
| `manifest.firefox.json` | Firefox Manifest V3: native sidebar, event-page script, Gecko ID, and no-data declaration. |
| `src/background.js` | Configures the Chromium toolbar action to open the side panel. |
| `src/background-firefox.js` | Toggles Firefox's native sidebar from the toolbar action. |
| `sidepanel.html` | Provides semantic UI structure and the editor dialog. |
| `src/sidepanel.js` | Coordinates browser context, rendering, editing, import, export, and persistence. |
| `src/lib/context.js` | Normalizes active-tab URLs and evaluates item scope. |
| `src/lib/model.js` | Creates records and normalizes the stored data envelope. |
| `src/lib/runtime.js` | Selects the WebExtensions namespace, detects supported engines, and rejects Opera. |
| `src/lib/storage.js` | Wraps the active browser's local storage API. |
| `src/lib/keep-import.js` | Converts supported Google Keep Takeout JSON records into SideNote records. |

## Data model

The single `sidenoteData` storage key contains a versioned envelope:

```json
{
  "schemaVersion": 1,
  "notes": [],
  "todos": [],
  "importFingerprints": []
}
```

Each note or todo carries a scope:

```json
{
  "type": "global | domain | page",
  "key": "* | docs.example.com | https://docs.example.com/path"
}
```

Query strings and URL fragments are excluded from page keys. Scheme and port remain part of the page key because they can identify different applications. Domain scope uses the exact normalized hostname; it does not automatically include sibling or parent subdomains.

## Security boundaries

- User strings are inserted with `textContent`, never interpreted as HTML.
- There are no content scripts or host permissions.
- There is no network request in runtime code.
- Google Takeout files are read through a user-selected local file input.
- The import accepts parsed JSON data only and maps a known subset of fields.
- Extension pages use Manifest V3's default Content Security Policy; no inline scripts are present.

## Browser split

Chromium and Firefox expose incompatible sidebar APIs and different Manifest V3 background environments. Packaging therefore swaps in a browser-specific manifest while sharing the panel, storage, model, scope, and import code. Chromium uses `sidePanel` plus a service worker. Firefox uses `sidebar_action`, `sidebarAction`, and a non-persistent module background script.

Opera is explicitly detected and shown an unsupported-browser message. No Opera manifest or release artifact is produced.

## Evolution

Future schema changes should increment `schemaVersion` and add a deterministic migration before rendering. Backup imports should validate every field and never trust exported HTML. Browser sync, if added, should be opt-in because `storage.sync` has smaller quotas and changes the current local-only privacy promise.
