# Security assessment — source review, not certification

## Present boundary

This prototype is suitable for synthetic-data evaluation. It has no authenticated employee identity, shared server storage or server-side authorization. A private host may restrict who downloads the page, but cannot turn local role switching into employee-level security. The GitHub repository and GitHub Pages demonstration inspected for this handover are public; this change does not change their visibility.

## Findings and release blockers

| Priority | Finding                                                                                         | Production action                                                                                                           |
| -------- | ----------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| Blocker  | Any evaluator can select demo admin/manager roles and inspect all local state                   | Corporate identity; validate sessions and role/membership on every server operation; remove demo actor switching            |
| Blocker  | Private groups and HR privacy are UI filters                                                    | Authorize conversation membership, attachment downloads and HR field visibility on the server                               |
| Blocker  | No shared messages/database/delivery                                                            | Implement durable server storage and authenticated message delivery, with concurrency/idempotency behavior                  |
| Blocker  | Attachments are browser blobs; extension/size checks are client-only                            | Server content validation, approved file types, scanning/quarantine, size quotas and authorized download headers            |
| Blocker  | Browser audit entries can be edited or removed                                                  | Durable server audit with restricted access, retention and monitoring                                                       |
| Blocker  | No operational backup, restore, support or retention controls                                   | Company-approved storage, encryption, recovery drills, retention and incident ownership                                     |
| High     | Profile photo URLs and other persisted values are not a validated external data contract        | Validate/allowlist URLs and IDs; keep contextual escaping; test stored-content injection before adding imports or a backend |
| High     | Message JSON and file blobs are written separately; JSON quota errors are caught by `persist()` | Transactional server persistence; explicit success/failure and cleanup of orphan blobs                                      |
| High     | Other tabs use last-write-wins browser state                                                    | Server version/conflict checks; no browser JSON as shared authoritative record                                              |
| High     | Allowances/anniversary behavior are unapproved examples                                         | HR policy sign-off and policy-versioned accounting before real records                                                      |

## Existing measures and their limits

Dynamic text generally passes through the `esc()` HTML-escaping helper. Attachment extensions, count and byte limits are checked locally; HTML/SVG uploads are not accepted by the picker validation. Calendar exports omit medical/private notes in tested cases. None of these measures substitutes for server-side checks or proves that all injection paths have been eliminated.

No runtime network API call or embedded credential was identified in the reviewed Connect scripts. This is a bounded source review, not a full Git-history secret scan, penetration test, dependency certification or legal/privacy review. Employee names/photos and logos are static source assets, not fictional identities, even though messages and leave requests are demonstration data.

## Future deployment checklist

- Corporate SSO, MFA policy, joiner/mover/leaver handling and least-privilege approver scopes.
- HTTPS, managed secrets, company-owned accounts, secure cookies/session lifecycle where applicable.
- Server checks for every read/write/export; rate limits and anti-CSRF controls where cookie-based writes apply.
- Validated data/file contracts, content scanning, attachment isolation and secure download behavior.
- Configured retention/deletion, staff privacy, audit access and a tested backup/restore process.
- Deployment-specific content/security headers after removing inline event handlers and reviewing blob previews; do not paste a generic CSP that breaks the current UI.
- Independent security review and multi-user acceptance before production approval.

No passwords or personal account credentials are part of the transfer package. Invite IT through company-controlled service roles when a real service is provisioned; rotate keys through an agreed secret-transfer channel if any are introduced later.
