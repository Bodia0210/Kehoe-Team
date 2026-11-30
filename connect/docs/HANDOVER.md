# IT handover — receiving brief

Prepared for KEL / Midwest IT on 2026-11-30. Business sponsor: Bohdan Posykaliuk. Technical/service owner: to be assigned by the company.

## Scope and authoritative baseline

This handover is based on `Bodia0210/Kehoe-Team`, directory `connect/`, baseline commit `e813fda0efc872b1c43cd61c1081f9ea88c856d8`. The GitHub version includes attachments, company branding and milestone features that are absent from the older private hosted Site snapshot inspected at commit `f62046c918c5d5d598bdb407d59c2cfb7f6c9e83`.

These are separate deployments, with separate browser origins and storage. This work prepares a review branch and export; it does not merge, deploy, transfer account ownership or migrate user records. The archive's `SOURCE-REVISION.txt` records the exported source revision and whether it contained local changes.

The cleanup standardizes formatting, adds local development/check/package tooling, documents the actual implementation and extends regression checks. It deliberately preserves the current application paths and storage keys. It does not present the demo as a completed Teams replacement.

## What IT receives

- Application source, original runtime assets and only the referenced employee photographs.
- Pinned optional formatter and lockfile; no runtime dependency install needed.
- Automated model/module checks and a manual evaluation checklist.
- Architecture, local data inventory, security review, operations guide and production roadmap.
- Allowlisted source export with file-level SHA-256 manifest and archive checksum.

## Decisions for the receiving team

| Decision                                                     | Company owner            | Needed before              |
| ------------------------------------------------------------ | ------------------------ | -------------------------- |
| Intended product scope versus existing Microsoft Teams tools | Sponsor / IT             | Production design          |
| Corporate identity, access groups, approver hierarchy        | IT / management          | Backend development        |
| Hosting jurisdiction, service owner and costs                | IT                       | Infrastructure procurement |
| Actual leave, holiday, bonus and anniversary rules           | HR / management          | Policy implementation      |
| Retention, staff privacy, exports and photo consent          | Company privacy/HR owner | Real-data pilot            |
| Source/asset ownership and licence/transfer terms            | Company / author         | Formal ownership transfer  |
| Recovery objectives and support responsibility               | IT / business owner      | Operational launch         |

## Acceptance of the handover

1. Record the received archive checksum and source revision.
2. Run `npm run check` and `npm test` inside `connect/`.
3. Start the loopback demo and complete the evaluation checks in `ACCEPTANCE.md` with synthetic data.
4. Log gaps and choose the production scope. Approving this handover accepts a prototype for engineering review, not a production security sign-off.
5. Assign a technical owner and agree next deliverables before inviting employees.

## Suggested covering email

Subject: KEL & Midwest Connect — source code and IT evaluation package

Hi IT team,

Attached is the source and technical handover package for KEL & Midwest Connect. It includes setup instructions, tests, architecture and data notes, a security gap assessment, and a proposed rollout checklist.

The current application is a browser-local prototype. It does not yet provide corporate sign-in, shared messaging or a server-side HR database. Please review the package and advise on the approved hosting, identity, data and support approach before we use real company information.

Please start with `connect/README.md` and `connect/docs/HANDOVER.md`.

Thanks,
Bohdan

This is a draft to send manually; no message has been sent to IT.
