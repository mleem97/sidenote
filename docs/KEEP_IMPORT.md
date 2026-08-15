# Google Keep import

SideNote imports JSON records from an extracted Google Takeout **Keep** folder. The import is intentionally local and one-way; it does not connect to a Google account.

## Field mapping

| Keep JSON field | SideNote behavior |
| --- | --- |
| `title` | Note title, or a prefix for each checklist todo. |
| `textContent` | Note body. |
| `listContent[].text` | One SideNote todo per non-empty checklist entry. |
| `listContent[].isChecked` | Todo completion state. |
| `labels[].name` | Note tags retained in the stored record. |
| `userEditedTimestampUsec` | Preferred imported creation date. |
| `createdTimestampUsec` | Fallback imported creation date. |
| `isTrashed` | Trashed records are skipped. |

Archived and pinned notes are imported as ordinary records. SideNote 1.0 does not model those states.

## Not imported

- Attachments, images, drawings, and audio.
- Reminders and location reminders.
- Collaborators and sharing permissions.
- Rich-text or Keep-specific visual formatting.
- Pin and archive state.

These files remain untouched in the Takeout folder. SideNote does not delete or modify an export.

## Duplicate handling

Each parsed Keep record receives a stable local fingerprint derived from its JSON content. Successful fingerprints are stored with SideNote data. Importing an unchanged record again skips it. If a Keep record changed before a new Takeout export was produced, the changed JSON has a new fingerprint and imports as a new item; SideNote does not attempt to merge revisions.

## Destination scope

Select a scope chip before opening the folder picker:

- **Global** imports everywhere.
- **Domain** imports for the active hostname.
- **Page** imports for the active origin and path.
- **Relevant** defaults to Global because it is a combined view, not a storage scope.
