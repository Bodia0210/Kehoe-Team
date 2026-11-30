# KEL & Midwest Connect — IT evaluation package

**Status: functional browser-local prototype, not a production communication or HR system.**

This package demonstrates team conversations, files, time-off approvals, calendars and employee administration. Messages do not reach colleagues. All selectable roles operate on the same browser data; they are not authentication or authorization.

## Start in five minutes

Requirements: Node.js 22 or later and a current Edge, Chrome or Firefox browser. No application dependencies, account, database, cloud service or secret is required.

From the repository or extracted package root:

```sh
cd connect
npm run check
npm test
npm start
```

Open <http://127.0.0.1:4173/connect/>. Stop with Ctrl+C. The evaluation server binds to this computer only. If port 4173 is occupied, set `PORT` to another non-privileged port. Do not use this server for production.

The package keeps `connect/` beside the required subset of `picture/` to preserve employee-image paths. Serving only `connect/` with a generic server will not resolve those parent image paths. The supplied server handles this layout.

## Read in this order

| Document                                       | Audience and purpose                                                       |
| ---------------------------------------------- | -------------------------------------------------------------------------- |
| [Handover](docs/HANDOVER.md)                   | Receiving IT lead: scope, provenance, deliverables and decisions           |
| [Architecture](docs/ARCHITECTURE.md)           | Developers: execution order, code map and coupling                         |
| [Data](docs/DATA.md)                           | Developers/IT: exact storage locations, record shapes and migration limits |
| [Security](docs/SECURITY.md)                   | Security reviewer: trust boundaries and release blockers                   |
| [Operations](docs/OPERATIONS.md)               | IT operations: evaluation, packaging, data handling and recovery           |
| [Acceptance](docs/ACCEPTANCE.md)               | Testers: repeatable functional and future multi-user checks                |
| [Roadmap](docs/ROADMAP.md)                     | Product owner/IT: proposed production architecture and decision gates      |
| [Validation](docs/VALIDATION.md)               | Reviewers: checks performed and coverage limits                            |
| [Українська інструкція](docs/START-HERE-UK.md) | Bohdan: what to send and what still needs IT work                          |
| [Notices](NOTICE.md)                           | Source/assets/dependency and ownership considerations                      |

## Included behavior

- English and Ukrainian interface; responsive desktop/mobile layouts.
- Local direct/group conversations, search, emoji and attachments.
- Vacation, sick leave, hourly personal time and separate bonus-day workflows.
- Demo employee/manager/administrator profiles, employee activation and configurable allowances.
- Team/month calendars, closures, informational holiday and service-anniversary markers.
- Manual Outlook-compatible `.ics` export; no Microsoft 365 connection.

Initial allowances are illustrative **20 vacation days, 7 sick days, 30 personal hours and an 8-hour day**. They require company confirmation. The wedding-anniversary demo automation differs from service anniversaries: see [Data](docs/DATA.md).

No shared backend, corporate sign-in, real-time delivery, push/email notifications, payroll integration, tamper-resistant audit, backup service or production retention policy is included. Do not enter confidential company, employee or medical information. Presentation slides describe a concept; they do not override this status.

## Development and distribution

Runtime: plain HTML, CSS and ordered classic JavaScript files; no compilation. Existing URLs, browser storage keys and record version remain unchanged in this handover cleanup.

Formatting tooling is optional and pinned in `package-lock.json`:

```sh
npm ci --ignore-scripts
npm run format:check
npm run format
```

Build a source handover ZIP (Python 3.10+):

```sh
python3 scripts/package_handover.py
```

On Windows use `py -3 scripts/package_handover.py`. Output is under ignored `connect/artifacts/`, with per-file checksums and a separate archive checksum. No `.git`, credentials, browser database or installed packages are exported. An extracted export can run checks/tests/server without installing Prettier.
