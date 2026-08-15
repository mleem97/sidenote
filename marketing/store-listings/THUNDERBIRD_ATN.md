# Thunderbird Add-ons listing — SideNote 1.3.1

Thunderbird requires its own package because it does not support Firefox’s `sidebar_action` API. SideNote therefore opens from a toolbar action in a dedicated popup. Firefox and Thunderbird cannot be one package without compromising the native Firefox sidebar experience.

- Name: `SideNote`
- Summary: `Private local notes and todos beside your inbox.`
- Description: `SideNote keeps private notes and checkable todos close to your mail. Use global scope inside Thunderbird, search locally, import supported Google Keep Takeout notes and checklists, and export a JSON backup. Everything stays in the local Thunderbird profile. No account, analytics, advertisements, remote code, or data transmission.`
- Add-on ID: `sidenote-thunderbird@meyermedia.eu`
- Minimum Thunderbird: `128.0`
- License: `MIT License`
- Homepage: `https://sidenote.meyermedia.eu/`
- Support: `https://sidenote.meyermedia.eu/support`
- Privacy policy: `https://sidenote.meyermedia.eu/privacy`
- Support email: `info@meyermedia.eu`

Upload `sidenote-thunderbird-1.3.1.xpi`. Listing screenshots are uploaded separately to addons.thunderbird.net and are not embedded in the XPI. Use `thunderbird-01-todos-dark.png` as the first image, followed by the Keep import and automatic-theme images.

Reviewer note:

`This is a Manifest V3 MailExtension for Thunderbird 128+. The toolbar action opens sidepanel.html as a 400 × 600 popup. storage stores user-created data locally; tabs detects whether a normal web tab is active; unlimitedStorage supports larger local collections and Takeout imports. Mail and internal tabs safely use Global scope. No message content is read.`
