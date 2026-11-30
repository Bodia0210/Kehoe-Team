# Current architecture

## Execution and trust boundary

The static host sends HTML, CSS, scripts and images to the browser. Application records live inside that browser origin. There is no application server, REST API, WebSocket service or remote database in this source tree. Changing the static host does not add any of those services.

`index.html` loads deferred classic scripts in this required order:

1. `app.js`: shared helpers, icons, translation dictionaries, seed/state, rendering and base events.
2. `attachments.js`: attachment controls and IndexedDB operations; extends shared translations/icons.
3. `milestones.js`: holiday/service-anniversary helpers, translations and celebration events.
4. `hr.js`: extends/replaces selected base functions, initializes HR state, then performs the initial render.

Top-level bindings share a global lexical environment. This is intentionally documented legacy coupling, not an ES-module architecture. Do not reorder scripts or add `type="module"` without refactoring their dependencies. `check.mjs` verifies entry-page order.

## Code map

| File                                | Responsibility                                                                                                                     |
| ----------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `app.js`                            | Local state, profile/channel/message UI, base calendars/modals, navigation, language and browser-storage synchronization           |
| `hr.js`                             | Demo permissions, employee profiles, allowances, closures, bonus grants, leave validation, approvals, audit list and `.ics` export |
| `attachments.js`                    | File-type/size/count checks, local blobs, queue, previews and downloads                                                            |
| `milestones.js`                     | Informational holiday calculations and service-anniversary display/celebrations                                                    |
| `style.css`                         | Base responsive application styling                                                                                                |
| `hr.css`                            | HR/calendar/admin styling                                                                                                          |
| `branding.css`                      | Company-mark placement                                                                                                             |
| `attachments.css`, `milestones.css` | Feature-specific styling                                                                                                           |
| `presentation.html`                 | Concept presentation; not an executable service specification                                                                      |
| `assets/`                           | Logos and celebration artwork; provenance in assets README                                                                         |
| `../picture/`                       | Referenced employee images from the existing parent website                                                                        |
| `tests/`                            | Node VM regression tests; no browser or production service is emulated                                                             |
| `scripts/`                          | Dependency-free evaluation server/preflight and Python source export                                                               |

## Main local flows

- Sending a message appends metadata to `state.messages` and persists JSON. Attachments are saved separately in IndexedDB before message metadata is added. These writes are not one transaction.
- Submitting leave validates dates, overlap and local balances. A different selectable demo manager/admin can decide a request. Approval is a local object mutation.
- Calendar rendering derives entries from approved requests and configured closures. Employee-facing views hide selected leave details in the UI; the underlying local data remains accessible.
- A `storage` event refreshes another tab in the same browser profile/origin. This is not cross-user synchronization or conflict resolution.

## Preserved technical debt

`hr.js` overrides base functions defined in `app.js`; translations and templates share globals. Rendering uses escaped template strings and full DOM replacement. A production refactor should introduce explicit domain services, typed contracts, UI components, server storage adapters and server authorization. Do this with workflow parity tests; a cosmetic file split would not remove the coupling.
