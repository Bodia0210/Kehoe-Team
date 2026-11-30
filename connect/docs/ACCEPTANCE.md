# Acceptance checklist

## Automated checks

Run `npm run check` and `npm test` from `connect/`. Optional: after `npm ci --ignore-scripts`, run `npm run format:check`. Record the revision, date, browser and result. Unit/VM checks do not prove browser or server security.

## Prototype walkthrough (synthetic data only)

| Step                                                                      | Expected result                                                                  |
| ------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| Open a fresh browser profile                                              | Demo banner, sample people and selectable demo actor; no real sign-in            |
| Switch EN / UA and reload                                                 | Labels change; local preference persists                                         |
| Create a private group with selected members                              | Group appears for included demo actors; UI filtering changes with actor          |
| Send text with `<script>` and quoted characters                           | Text is displayed as text; no script executes                                    |
| Attach an allowed small TXT/image and reload                              | Message metadata persists and its file opens in the same browser                 |
| Select an unsupported file or exceed 5 files / 10 MiB each / 25 MiB total | Rejection message; rejected file is not queued                                   |
| Request leave spanning a weekend and configured closure                   | Only working days consume the applicable allowance                               |
| Switch to another manager/admin                                           | Pending request can be approved; self-approval is blocked in the demo workflow   |
| Withdraw an eligible request                                              | Status and derived local balances/calendar update                                |
| Book a separate +1 bonus                                                  | Bonus is reserved/consumed independently of vacation balance                     |
| Export Outlook calendar                                                   | `.ics` download; no private notes; hourly booking has correct Edmonton start/end |
| Inspect shared calendar as employee                                       | Selected private request details are hidden in UI (not secured in stored data)   |
| Configure wedding anniversary versus employment hire date                 | Anniversary demo grant behavior differs from informational service celebration   |
| Open on a narrow/mobile viewport                                          | Navigation, dialogs and calendar remain usable                                   |
| Reset disposable demo records                                             | Local sample state returns; attachment cleanup attempted                         |

## Mandatory future multi-user acceptance (currently blocked)

These are requirements, not passing results:

- Employee A sends a message; Employee B on another device receives the same persisted message.
- Anonymous, deactivated and nonmember users cannot retrieve messages, files or leave details through direct API calls.
- Managers can approve only their assigned scope; nobody can self-approve by modifying requests or actor IDs.
- Concurrent approvals/retries cannot double-charge allowance or duplicate delivery.
- Files are scanned, access-controlled and deleted according to policy; expired links fail as designed.
- Company SSO and offboarding work; access/session revocation is verified.
- Restore database and attachment backups into staging; verify recovery against agreed objectives.
- HR confirms holidays, balances, bonus eligibility and exports; privacy/security owners approve the pilot.

Production acceptance requires documented evidence from that deployed backend. A successful local prototype walkthrough does not satisfy these requirements.
