# Inspection tools on one host

Build with Python 3.12 and Node 24. Use the archived R3 release ZIP whose deployed-artifacts tree matches the pinned 1,636 file manifest. Supply a fresh staging directory outside this checkout. Run the following in this folder.

~~~powershell
python -B -X utf8 build.py <r3-archive.zip> <stage>
node worker.test.mjs <stage>
node --experimental-vm-modules startup.test.mjs <stage>
node --experimental-vm-modules verify.mjs <stage>
~~~

The manifest beside the output has SHA-256 fde12d888c722262f2708725f064a34965c258cbfa43695d18ce45257381af97. Every source asset is preserved under the existing private asset binding path. Only the 575 changed files have a second copy, used on review.glossquote.com. The public path comes from each frozen slug. Nine differ from their original host label. The directory is still at /index.html and /en/index.html. Directory aliases resolve to the matching index. The legacy hosts keep the old files while live verification runs.

The original site CSP, per-path overrides, method restrictions, noindex and exact allowlists survive. All tools now share one origin. Existing scripts have no persistent storage, shared workers, service workers or cookies in the reviewed snapshot. Hosting under a path does not confer origin isolation. Review new versions for storage, account data, code execution and untrusted content before inclusion. Check the origin model again if any of these change.

Seven original handler tests and the full fixture verifier passed. It checks 1,633 public files, 282 bilingual index pages, 563 aliases, 601 JavaScript files, 4,204 references and denied paths. Seven scripts across six tools only prefix language targets. Two more scripts correct startup errors in the shared copy, with exact input digests checked before the change. Frozen HTML, source references, executable dependencies and URL checks cover the hosting change. Tool-specific device, media, download and product acceptance remain separate.

Use a version-only upload to the existing inspection Worker. The config intentionally does not reconcile routes. Confirm the active version and all routes before the switch, and keep the previous version for rollback. Check all live assets, aliases, navigation and functions before retiring only the matching inspection DNS and routes. Do not touch production hosts or unrelated zone records. See the [scope](../../docs/review-paths-1217.md).

## Startup corrections after independent review

The old BMI controller referenced a missing collection before its first render. The shared copy reads the correct radio inputs and keeps each unrounded measurement until its field is edited, including a round trip through imperial units. The JWT decoder used mutually incompatible Intl options. It now specifies individual time and date components and preserves a short local zone label. No calculation constants or token verification behavior changed.

Four bilingual fixture tests passed using the actual staged modules in isolated Node contexts. The original seven route tests and the full fixture verifier passed on the corrected release. A separate local jsdom pass exercised all 280 entries with synthetic data, including calculation, unit round trips, fake claim rendering and reset. Media, object URL, speech, and canvas interfaces were simulated where necessary. Validate the deployed bytes, real sample interactions and headers before removing legacy DNS.
