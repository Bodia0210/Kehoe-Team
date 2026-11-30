# Evaluation operations and transfer

## Local start and stop

From `connect/`: run `npm run check`, `npm test`, then `npm start`. The Node server listens on `127.0.0.1:4173`, redirects `/` to `/connect/`, and serves an allowlist of runtime assets and referenced photographs. It cannot authenticate users and must remain a local evaluation tool. Ctrl+C stops it. It rejects write methods and does not expose `.git`, documentation, installed tools or environment files.

The runtime needs no package installation or environment secrets. `PORT` is an optional evaluation-server setting, not a production configuration. There is no `.env.example` because the current app has no backend or secret settings to configure.

For a static-host evaluation, publish `connect/` and the referenced sibling `picture/` files with their paths preserved. Host-level access is the receiving team's decision; do not make a private deployment public to simplify a test.

## Data caution, reset and failures

Use invented messages/requests/files. Reset in the UI replaces demo state and attempts to clear local attachment storage. It is not an archive or backup feature. Browser site-data deletion removes local data; there is no server recovery. Keep different evaluations in separate browser profiles if isolation is needed.

If storage is unavailable/full, a warning is shown, but not every user flow provides transactional failure handling. A quota error may leave the screen state different from persisted JSON or an orphaned blob. Do not treat a local success message as delivery to another employee.

If the UI fails to load: confirm the exact `/connect/` path, run preflight, check the browser console and confirm all four deferred scripts return successfully in order. Missing portraits usually mean the sibling `picture/` directory was omitted. Keep an untouched source ZIP for rollback; reverting files restores code, not prior browser records.

## Produce and verify the handover archive

1. Run tests/checks and formatting validation.
2. From `connect/`, run `python3 scripts/package_handover.py` (Windows: `py -3 ...`).
3. Send `artifacts/KEL-Midwest-Connect-IT-Handover.zip` and its `.zip.sha256` file through the company's approved channel.
4. The recipient verifies the archive hash before extraction. PowerShell: `Get-FileHash <archive> -Algorithm SHA256`; Linux: `sha256sum <archive>`; macOS: `shasum -a 256 <archive>`.
5. Extract, read root `SOURCE-REVISION.txt` and `SHA256SUMS.txt`, then run the checks from the extracted `connect/` folder. Python can rehash each listed file if platform tools differ.

The export uses explicit source/asset/document paths. It excludes Git history, `.env`, browser exports, logs, node_modules and unrelated parent-site files. It does include the referenced existing employee pictures and company marks; distribute to authorized reviewers. Any grant of ownership or asset usage rights is a separate company decision.

## Production operations still to implement

Hosting and company-owned service accounts; certificate/DNS management; deployment/staging pipeline; database and object-store provisioning; migrations and rollback; alerting/log handling; backups and restoration drills; incident response; support ownership; retention and offboarding. No production runbook can be truthfully completed until those services and policies are chosen.
