# Independent maintenance review of PR 529

Accepted for publication on 2026-12-20 in Taipei.

- Task `labs-tool-entry-repair-20261220`
- [Candidate](https://github.com/KYStr/glossquote-labs-home/tree/e92c2f6ee9f9a38662cccae4b4c6d55c3a866379) and [brief](https://github.com/KYStr/glossquote-labs-home/blob/ad052ba76b6a24c57f738ed55c0d17ad809dc1c3/docs/entry-repair.md)
- Independent reviewer `local-codex:01a283db-9348-73c2-99fa-29ef025e1b20`. The implementation actor, its ownership and claim remain separate.
- Base `8a018ef861e4079dcbc0f89cbb4dbc56c673427d`. The only intervening base changes at review time concern coordination.
- Rebuilt manifest SHA-256 `4b4ef887472602c5a5508986a6fe518fff3468db06244f396d550b59615b255d`.

## Scope · 98/100

All five PR files inspected, only new scripts and maintenance notes. All ten site/directory pairs and SHA-256 maps exactly match the frozen 127 files. Node 24.14.0 fresh build passed and reusing an existing output failed safely.

## Routing · 98/100

The independent before/after comparison found exactly 24 added lines. Seven sites get three 301s each. The other three get only /en to /en/index.html. Their six original 301, 308 and 302 rules remain byte-identical and first.

## Integrity · 98/100

Compared all 134 candidate files against input and author output, including every header and HTML file. All changes confined to _redirects. 114 live asset responses match the pinned originals. Production bindings and active versions verified for all ten sites.

## Tests · 97/100

Node tests passed ten of ten. Modified headers and extra-file negative cases passed for every site. Both canonical destinations per site were live 200, self-canonical, indexable and in maps. Missing control 404s and the 24 failing shortcuts reproduced by GET and HEAD.

## Release · 96/100

Documented Git blob reproduction, scope, live acceptance criteria and recovery. Isolated Wrangler dry-run passed on all ten pinned static site packages. Live post-deploy verification, external indexing and search outcomes are separate.

## Procedure and limits

Follow the two commands in the [pinned checks](https://github.com/KYStr/glossquote-labs-home/blob/e92c2f6ee9f9a38662cccae4b4c6d55c3a866379/docs/entry-repair-checks.md). This review extracted the five candidate blobs directly and used a separate fresh output with the original ten frozen release packages. No existing release directory was reused for the output. Both original and candidate SHA-256 inventories were checked separately from the implementation tests, including exact extra redirect lines and preserved prefixes. All ten domain-to-service bindings point to standalone production asset releases with no script handlers or resource bindings. The production header sources match the pinned files.

After each traffic switch, compare both GET and HEAD to the same canonical URL in one hop. Check the 20 content hashes and security headers against the original responses, verify the other assets and confirm unrelated URLs remain 404. If these regress, stop the sequence and restore just the affected service to its recorded previous version after confirming the active version belongs to this release. No browser or ranking change is claimed by this review.
