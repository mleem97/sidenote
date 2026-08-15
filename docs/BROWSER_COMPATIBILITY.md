# Browser compatibility

## Supported

| Family | Minimum | Package | Sidebar integration |
| --- | ---: | --- | --- |
| Chrome / Chromium | 116 | `sidenote-chromium-<version>.zip` | Manifest V3 `sidePanel` |
| Microsoft Edge | 116 | `sidenote-edge-<version>.zip` | Manifest V3 `sidePanel` |
| Firefox | 140 | `sidenote-firefox-<version>.xpi` | Manifest V3 `sidebar_action` |
| Thunderbird | 128 | `sidenote-thunderbird-<version>.xpi` | Manifest V3 toolbar `action` popup |

Chrome and Edge use separate store archives. Firefox uses a dedicated manifest because its native sidebar and background-script model differ from Chromium. Thunderbird requires another package because it does not implement Firefox's `sidebar_action`; mail and internal tabs safely fall back to global scope.

## Intentionally unsupported

Opera is not supported. Runtime detection prevents the application from initializing there, and the release process does not produce an Opera package.

## Installation notes

- Chromium development installs require extracting the ZIP and choosing **Load unpacked** from the browser's extensions page.
- Firefox development installs can use **Load Temporary Add-on** in `about:debugging`.
- Thunderbird development installs use **Add-ons Manager → Debug Add-ons → Load Temporary Add-on**.
- A persistent Firefox Stable installation requires the `.xpi` to be signed by Mozilla. The generated local `.xpi` is intentionally unsigned.

The manifests request no host permissions and inject no content scripts. The active tab URL is used only to calculate domain and exact-path scope.

## Upstream API references

- [Chrome Side Panel API](https://developer.chrome.com/docs/extensions/reference/api/sidePanel)
- [Firefox `sidebar_action`](https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/manifest.json/sidebar_action)
- [Firefox Manifest V3 background scripts](https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/manifest.json/background)
- [Firefox built-in data consent](https://extensionworkshop.com/documentation/develop/firefox-builtin-data-consent/)
- [Thunderbird supported manifest keys](https://developer.thunderbird.net/add-ons/mailextensions/supported-manifest-keys)
- [Thunderbird supported UI elements](https://developer.thunderbird.net/add-ons/mailextensions/supported-ui-elements)
