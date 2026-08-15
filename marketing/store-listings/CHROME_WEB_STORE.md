# Chrome Web Store listing — SideNote 1.3.1

Use the English text as the default listing. Add the German localization below as a second locale. Store screenshots are uploaded in the Developer Dashboard; they do **not** belong in the extension ZIP.

## Product details

- Package name: `SideNote`
- Package summary: `Private notes and todos for every site, domain, or exact page path.`
- Category: `Productivity` → `Tools`
- Default language: `English (United States)`
- Mature content: `No`
- Item support: `Enabled`
- Homepage: `https://sidenote.meyermedia.eu/`
- Support URL: `https://sidenote.meyermedia.eu/support`
- Privacy policy: `https://sidenote.meyermedia.eu/privacy`
- Official URL: select `sidenote.meyermedia.eu` after domain ownership is verified in Google Search Console.
- Promotional video: leave empty until an official video exists.

### English description

SideNote gives your browser a private margin for notes and todos.

Capture a thought or next step without leaving the page you are working on. Every item can be available everywhere, attached to the current domain, or linked to the exact origin and page path. The Relevant view automatically brings the right context together when you return.

Highlights:

• Notes and checkable todos in the browser’s native side panel  
• Global, domain, and exact page-path scopes  
• Local search and context filters  
• Local Google Keep import from an extracted Google Takeout folder  
• JSON backup export  
• Automatic light and dark appearance  
• No account, backend, analytics, ads, content scripts, or remote code

Your notes, todos, settings, imported records, and the active-tab URL used for context stay in your local browser profile. SideNote does not read webpage content and does not transmit extension data to Meyer Media or third parties.

SideNote is open source under the MIT License. Opera is intentionally unsupported.

### German summary

`Private Notizen und Todos für jede Website, Domain oder den exakten Seitenpfad.`

### German description

SideNote gibt deinem Browser einen privaten Rand für Notizen und Todos.

Halte Gedanken und nächste Schritte fest, ohne die aktuelle Seite zu verlassen. Jeder Eintrag kann überall verfügbar, an die aktuelle Domain gebunden oder exakt mit Ursprung und Seitenpfad verknüpft werden. Die Ansicht „Relevant“ führt beim nächsten Besuch automatisch den passenden Kontext zusammen.

Funktionen:

• Notizen und abhakbare Todos im nativen Browser-Seitenpanel  
• Globale, Domain- und exakte Seitenpfad-Bereiche  
• Lokale Suche und Kontextfilter  
• Lokaler Google-Keep-Import aus einem entpackten Google-Takeout-Ordner  
• JSON-Backup-Export  
• Automatischer Hell- und Dunkelmodus  
• Kein Konto, Backend, Tracking, Werbung, Content-Script oder Remotecode

Notizen, Todos, Einstellungen, importierte Datensätze und die für den Kontext benötigte URL des aktiven Tabs bleiben im lokalen Browserprofil. SideNote liest keine Webseiteninhalte und übermittelt keine Erweiterungsdaten an Meyer Media oder Dritte.

SideNote ist Open Source unter der MIT-Lizenz. Opera wird bewusst nicht unterstützt.

### Spanish summary

`Notas privadas y tareas para cada sitio, dominio o ruta de página exacta.`

### Spanish description

SideNote añade a tu navegador un espacio privado para notas y tareas. Guarda cada elemento de forma global, para el dominio actual o para el origen y la ruta exactos. Incluye búsqueda local, filtros de contexto, importación local desde Google Keep Takeout, copia de seguridad JSON y modo claro/oscuro automático. No requiere cuenta ni servidor y no contiene analítica, publicidad, scripts de contenido o código remoto. Todos los datos permanecen en el perfil local del navegador. Opera no es compatible de forma intencionada.

### French summary

`Notes privées et tâches pour chaque site, domaine ou chemin de page exact.`

### French description

SideNote ajoute à votre navigateur un espace privé pour les notes et les tâches. Enregistrez chaque élément partout, pour le domaine actuel ou pour l’origine et le chemin exacts. L’extension comprend une recherche locale, des filtres contextuels, l’import local de Google Keep Takeout, une sauvegarde JSON et un thème clair/sombre automatique. Aucun compte ni serveur n’est requis et aucun outil d’analyse, publicité, script de contenu ou code distant n’est utilisé. Toutes les données restent dans le profil local du navigateur. Opera n’est volontairement pas pris en charge.

## Privacy practices

### Single purpose

`SideNote lets users create, organize, search, import, and locally store private notes and todos that are global, associated with the active website domain, or associated with the active page’s exact origin and path.`

### Permission justifications

- `sidePanel`: `Required to display SideNote in Chromium’s native side panel when the user selects the extension action. It is the extension’s primary user interface.`
- `storage`: `Required to save notes, todos, completion state, preferences, and Google Keep import fingerprints locally in the user’s browser profile.`
- `tabs`: `Required to read only the active tab’s URL so SideNote can calculate the user-selected domain or exact origin-and-path context. SideNote does not read page content or browsing history beyond the active tab.`
- `unlimitedStorage`: `Required so larger user-created note collections and local Google Keep imports are not blocked by the small default extension-storage quota. Data remains local.`

### Remote code

- Selection: `No, I am not using remote code.`
- Explanation: `All JavaScript, HTML, CSS, fonts, icons, and other executable resources are included in the uploaded package. SideNote does not load or evaluate remote JavaScript or WebAssembly and does not use eval().`

### Data-use disclosure

Select **Web history**. Chrome defines handling broadly enough to include locally processing domains or URLs. SideNote uses the current active-tab URL solely for its visible domain/page scoping feature and never transmits it. Do not select Website content: the extension has no host permissions or content scripts and does not read page content. User-entered notes remain local.

Confirm all three Limited Use declarations:

1. Data is not sold or transferred to third parties except approved cases.
2. Data is not used or transferred for purposes unrelated to SideNote’s single purpose.
3. Data is not used or transferred for creditworthiness or lending.

## Graphic uploads

- Store icon: `marketing/logos/png/sidenote-icon-128.png` — 128 × 128 PNG.
- Screenshots, upload in order: `chrome-01-notes-dark.png` through `chrome-05-auto-theme.png` — 1280 × 800, opaque 24-bit PNG.
- Small promotional tile: `promo-small-440x280.png` — required, 440 × 280.
- Large promotional tile: `promo-large-1400x560.png` — optional, 1400 × 560.

The package icon is also embedded inside the ZIP. Store screenshots and promotional tiles are separate listing uploads.
