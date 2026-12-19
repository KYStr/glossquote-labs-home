# Restore 24 short entry URLs

Maintenance task labs-tool-entry-repair-20261220. Source index at 8a018ef861e4079dcbc0f89cbb4dbc56c673427d. Preserve existing owners and archived sources.

- Scope. Pin ten existing production packages by SHA-256 and build into fresh directories.
- Routing. Add 301 rules for / to /index.html and both /en and /en/ to /en/index.html on agenda, grades, printsize, reading, restock, rota and subscriptions. Only append the /en rule on cuts, labels and tiles. Preserve their existing rules, order and statuses.
- Integrity. Keep all other bytes including HTML, canonicals and headers unchanged. No infrastructure changes or dependencies.
- Tests. Compare all files and verify rules, destinations and baseline drift rejection.
- Release. Document reproduction, verification limits and rollback. Separate independent review, publication and live HTTP checks.
