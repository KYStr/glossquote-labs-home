# Move the inspection directory to paths on review.glossquote.com

Keep the existing inspection Worker and its frozen 140 tools. Work from the manifest in releases/remaining-audit-2026-11-10. Do not alter the product implementations, ownership, other sites, access credentials, account settings or DNS for unrelated services.

| Aspect | Acceptance criteria |
| --- | --- |
| scope | Verify pinned input digests and exactly 140 tools plus the bilingual directory. Keep slug and hostname mapping explicit. Provide a reproducible build and deployment manifest. |
| routing | Preserve the index and both languages. Give each tool its own stable path, with functional local navigation, absolute and relative links, assets and metadata. Serve only allowlisted paths. |
| isolation | Maintain original per-file security headers, CSP and noindex. Check storage, service workers, cross-tool references and routing boundaries. No new external services or telemetry. |
| behavior | Test both languages and static assets, executable dependencies, error paths, worker loading and representative functionality. Record any existing limitations. Keep existing public inspection status. |
| release | Preserve the known good release for rollback. Test shared paths while old hosts still work. Require live checks before retiring only matching inspection records. Keep unrelated DNS and production intact. Verify domain ownership separately. |

The maintenance candidate covers the staging code and tests. Verify production as a separate operation after independent candidate acceptance. Full external product acceptance is outside this hosting change.
