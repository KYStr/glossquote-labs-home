# Short entry repair checks

Use Node 24.14.0. See [scope](entry-repair.md). No deployment step is included.

The release inputs are pinned in [pins.json](../scripts/entry-repair/pins.json) by site, project directory and SHA-256 for each relative file. For independent reproduction use commit 8a018ef861e4079dcbc0f89cbb4dbc56c673427d in this repository. For each listed directory strip its two-digit prefix and hyphen to locate sources/legacy/<slug>. Materialize each subtree into a fresh INPUT/<number>-<slug> directory using git ls-tree -r and git cat-file blob with raw bytes. Avoid newline conversion. Inside each copy run node scripts/build-production.mjs except for cut-planner (node scripts/production.mjs build) and label-printer (node scripts/production.mjs --build). No package installation is needed.

Run from repository root with INPUT pointing to those ten project directories' parent and OUTPUT a new sibling directory.

~~~sh
node scripts/entry-repair/build.mjs INPUT OUTPUT
node scripts/entry-repair/test.mjs INPUT OUTPUT
~~~

- Rebuilt 10 originals with raw Git blobs. All 127 paths and hashes matched existing release packages. All 20 destination HTML hashes matched the pre-repair HTTP audit from 2026-12-19 23:51 Taipei with status 200 and self-canonical URLs.
- Ten checks passed on Windows. Each compares all other bytes and checks route sets, destinations, statuses, original rule preservation and rejection of added files or changed headers.
- OUTPUT contains one dist-production per subdomain and a separate manifest.json with 134 file hashes. Only the ten _redirects files differ, seven new and three extended. Keep manifest.json outside deployment roots.
- Independent review and release pending. Browser, live candidate HTTP behavior and rankings were not tested. On release verify each short URL in one hop, both canonical responses, unrelated 404s and unchanged headers. If routing or content differs restore the corresponding prior deployment or original pinned package and recheck.
