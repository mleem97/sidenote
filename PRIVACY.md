# Privacy policy

Effective: 15 August 2026

SideNote stores notes, todos, preferences, and Google Keep import fingerprints locally in the browser profile through the WebExtensions local storage API (`chrome.storage.local` or `browser.storage.local`).

SideNote does not:

- send data to the developer or any third party;
- operate a server or user account system;
- include analytics, advertising, tracking, or remote code;
- read the content of visited pages;
- request access to browsing history.

The extension reads the active tab URL only to determine the current hostname and page path. Google Keep Takeout JSON files are processed locally after the user explicitly selects an extracted folder. Backup exports are created locally through the browser's download behavior.

Removing the extension normally removes its local extension storage. Export a backup before removal if the stored information should be retained.

If a future release introduces an optional network feature, this policy and the permission set must be updated before that feature ships.

The Firefox manifest declares `data_collection_permissions.required: ["none"]`, matching this no-transmission behavior. Chrome's store disclosure should still identify **Web history** because Chrome defines handling to include local use of the active domain or URL, even when it is never sent anywhere.

This policy applies to the Chrome, Edge, Firefox, and Thunderbird packages. In Thunderbird, internal and mail tabs use global scope; SideNote does not read message content.
