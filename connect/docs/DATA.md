# Data inventory and migration limits

## Storage actually used

| Store                  | Identifier                              | Content                       | Access boundary                 |
| ---------------------- | --------------------------------------- | ----------------------------- | ------------------------------- |
| localStorage           | `kel-connect-public-demo-v2`            | Entire JSON application state | Same browser profile and origin |
| IndexedDB database     | `kel-connect-local-files-v1`, version 1 | Attachment blobs              | Same browser profile and origin |
| IndexedDB object store | `files`, key path `id`                  | `{ id, file }`                | No per-user isolation           |
| Download               | `KEL-Connect-<year>.ics`                | Calendar events               | File saved by evaluator         |

The older README incorrectly named the v1 JSON key; v2 above is read directly from the reviewed code. State has `version: 2`; HR initialization also manages `hrVersion`. There is no SQL schema, server backup or production migration script to hand over.

## Record map (observed fields; not a formal API schema)

- `people`: `id`, name/initials, job, department, role, active flag, email, photo URL, colors, allowances; optional birthday, wedding `anniversary`, and `hireDate`.
- `channels`: `id`, group/dm kind, optional name/nameKey, member IDs and private flag.
- `messages`: `id`, channel, author, text, timestamp; optional attachment metadata `{ id, name, size, kind }`.
- `requests`: `id`, person, type, date range, status, note, created date; optional hour unit/range, grant ID, decision actor/time/note and demo-anniversary flags.
- `settings`: `hoursPerDay`.
- `holidays`: administrator-configured company closures, dates, title/nameKey, active flag and creator.
- `bonuses`: recipient, reason/year, +1 day grant, optional expiry, active flag, creator and demo-anniversary flag.
- `audit`: `id`, action key/detail, actor and timestamp; mutable in the browser.
- Preferences/version fields include language, demo actor and HR version.

IDs link records in memory; there are no database foreign keys, uniqueness guarantees or server validation. See `seed()`, `initializeHR()` and submit handlers for authoritative field handling.

## Policy and time handling

The code uses `America/Edmonton` for displayed current day, message times and hourly Outlook conversion. Tests cover a winter and summer hourly-export case. Most date-only helpers construct local-noon dates, so browser timezone handling is still an integration-test concern.

Weekends and configured closures affect leave accounting. Holiday markers in `milestones.js` are informational, not an authoritative company calendar. HR must verify holiday/observance and working-day rules. Default allowances and 8-hour days are examples.

Wedding-anniversary dates can automatically create a local +1 anniversary grant/booking through `syncAnniversaryDemoBonus()`. **Employment service anniversaries** use `hireDate` and are informational celebrations without bonus entitlement. This is actual demo behavior, not approved HR policy.

## Migration and recovery

Do not migrate demo seed records into a staff system. A future backend needs validated schemas, IDs, policy versioning, authorization and a reviewed migration. If any real browser data must be retained, first agree its ownership and retention, then build a validated export/import process including the IndexedDB blobs. Copying the JSON key alone loses file contents.

Changing hostname, protocol or port changes the browser storage origin. Moving the code to a new server does not move existing browser data. Clearing site data or using Reset can destroy local evaluation records. The handover archive contains code and static images only, not browser data.
