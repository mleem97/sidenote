# SideNote product roadmap

This roadmap preserves SideNote's defining constraints: local-first storage, no
account requirement, no telemetry, no remote code, minimal permissions, and no
Opera support. New capabilities must work across Chrome, Edge, Firefox, and
Thunderbird unless a clearly documented host-specific adaptation is required.

## Release principles

- Keep notes and todos readable without a network connection.
- Request sensitive or host permissions only when the user enables the feature
  that needs them.
- Never read website or email content silently.
- Keep browser packages target-specific and warning-free in their store
  validators.
- Preserve forwards-compatible JSON exports and tested storage migrations.
- Maintain German, English, Spanish, and French localization for every shipped
  user-facing string.

## Version 1.4 — Organize and finish

Goal: make larger local collections manageable without changing the privacy
model.

### Notes

- Add optional Markdown shortcuts for headings, lists, links, inline code, and
  checkboxes while storing editable source text.
- Add pin, archive, duplicate, and restore actions.
- Add user-defined tags with autocomplete and tag filters.
- Add an undo bar for destructive single-item actions.
- Add an optional character count and last-edited timestamp.

### Todos

- Add priority, due date, and optional reminder fields.
- Add subtasks with independent completion state.
- Add recurring schedules with explicit timezone handling.
- Add Today, Upcoming, Overdue, Completed, and No date smart views.
- Keep overdue state available offline and calculate it locally.

### Quality gates

- Storage migration tests from every previously released schema.
- Keyboard-only and screen-reader checks for every new control.
- Zero errors, warnings, and notices for Mozilla packages.
- No new required permissions.

## Version 1.5 — Faster contextual capture

Goal: reduce the time between seeing something and saving it.

- Add configurable keyboard shortcuts for opening SideNote and creating a note
  or todo.
- Add an optional context-menu action to create a note from selected text.
- Store the source URL only after an explicit capture action.
- Add quick-add mode with type, scope, and due-date keyboard syntax.
- Add path-prefix scopes in addition to exact paths.
- Add user-managed query-parameter rules for applications where the route is
  encoded in the URL query.
- Add a per-item “Open source page” action.
- Add scope templates such as “all pages below this documentation section.”

Host permissions for selection capture must be optional and requested at the
moment the feature is enabled. The default installation continues to read only
the active tab URL through the existing `tabs` permission.

## Version 1.6 — Search, backups, and portability

Goal: make SideNote safe for long-term use and easy to leave.

- Add indexed local full-text search with phrase, tag, type, scope, completion,
  priority, and date filters.
- Add saved searches and a compact command palette.
- Add a versioned backup format with integrity metadata.
- Add Markdown, CSV, and iCalendar exports alongside JSON.
- Add Markdown and plain-text imports with a preview and duplicate detection.
- Add scheduled backup reminders without silently writing files.
- Add an encrypted backup option using a user-provided passphrase and a modern
  authenticated encryption format.
- Add a recovery screen for malformed or partially migrated local data.

## Version 1.7 — Thunderbird context

Goal: make the Thunderbird package useful beyond a generic popup while keeping
mail access strictly opt-in.

- Add optional scopes for account, folder, conversation thread, and individual
  message.
- Use stable message identifiers where available and provide a documented
  fallback when messages are moved between folders.
- Add message-display and compose quick actions where supported.
- Add “follow up” todos linked to a message, without copying the message body.
- Offer selected-text capture only after explicit interaction.
- Clearly separate ordinary website scopes from mail scopes in storage and UI.

Any permission that can expose email metadata or content must be optional,
explained before activation, and reflected in the Thunderbird privacy listing.

## Version 2.0 — Optional encrypted sync

Goal: synchronize devices without making an account or cloud service mandatory.

- Keep local-only mode as the default.
- Add end-to-end encrypted WebDAV/Nextcloud sync as the first provider.
- Encrypt item content and metadata before upload; never transmit the
  passphrase.
- Add deterministic conflict detection, a human-readable conflict screen, and
  a complete local rollback snapshot before applying remote changes.
- Support manual sync, configurable periodic sync, offline queues, and retry
  backoff.
- Request provider host access only for the configured server origin.
- Document threat model, key derivation, backup recovery, and provider-visible
  metadata.

## Cross-cutting engineering work

- Split shared application logic from Chrome, Firefox, and Thunderbird host
  adapters so unsupported APIs never enter the wrong package.
- Add end-to-end tests for Chrome, Firefox, and Thunderbird with fixtures for
  global, domain, exact-path, path-prefix, and mail scopes.
- Maintain at least 90% line and branch coverage for storage, migrations,
  imports, exports, scope matching, recurrence, and sync conflict handling.
- Add deterministic package-content tests and store-linter checks for every
  release artifact.
- Add accessibility regression tests for focus order, labels, contrast,
  reduced motion, zoom, and high-contrast mode.
- Add performance budgets for sidebar startup, search latency, storage writes,
  and large Keep imports.
- Add a human-readable changelog and reproducible release checklist.

## Explicit non-goals

- Opera support.
- Advertising, analytics, behavioral tracking, or sale of user data.
- Required SideNote accounts or a mandatory Meyer Media backend.
- Remote JavaScript or WebAssembly.
- Silent page-content or email-content collection.
- Collaborative editing before encrypted single-user sync is stable and
  independently reviewed.
