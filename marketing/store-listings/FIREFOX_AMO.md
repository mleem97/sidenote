# Firefox Add-ons listing — SideNote 1.3.0

Screenshots are listing media uploaded separately on AMO. They do not belong inside the XPI. The XPI contains only the manifest-declared extension icons.

- Name: `SideNote`
- Slug: `sidenote-private-notes`
- Summary: `Private notes and todos for every site, domain, or exact page path.`
- Categories: `Tabs`, `Other`
- Support email: `info@meyermedia.eu`
- Support website: `https://sidenote.meyermedia.eu/support`
- Homepage: `https://sidenote.meyermedia.eu/`
- License: `MIT License`
- Privacy policy: `https://sidenote.meyermedia.eu/privacy`
- Requires payment: `No`
- Experimental: `No`
- Default locale: `English (en-US)`; add `German (de)` localization.

Use the matching descriptions from `CHROME_WEB_STORE.md`. Upload `sidenote-firefox-1.3.0.xpi`; AMO must sign it for persistent installation in standard Firefox.

Reviewer notes:

`No login, backend, remote code, minified extension runtime, or build step is required. Open the toolbar action to toggle the native Firefox sidebar. Create a note or todo and choose Global, Domain, or Page. The tabs permission is used only to obtain the active tab URL for visible context scoping. Google Keep import reads user-selected JSON files from an extracted Takeout folder locally. browser_specific_settings.gecko.data_collection_permissions declares required: ["none"].`

Media:

- Icon: `sidenote-icon-128.png` (square PNG; 128 × 128 recommended).
- Screenshots: use the five 1280 × 800 assets; AMO recommends 1280 × 800 and accepts other 1.6:1 images.
- Optional caption order: `Context-aware notes`, `Todos beside the page`, `Local Google Keep import`, `Global/domain/page scopes`, `Automatic light and dark mode`.
