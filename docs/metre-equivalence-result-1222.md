# Metre guide implementation checks

Task labs-home-metre-equivalence-20261222 against 49e29adbf9a75f5880d9349196e42b39202d51ff.

The existing length guide explains why the same measurement can be read in 米 or 公尺. A bookshelf example shows how to go from metres to centimetres and back. Twelve rows now show both names alongside centimetres and millimetres, including 200 metres.

## Reproduction

- Run `node --test test/catalog.test.mjs test/coordination.test.mjs test/site-build.test.mjs test/workspace.test.mjs` from the project root. All 89 passed. Tests cover equal values for both names, centimetre and millimetre arithmetic, the worked conversions and each rendered term and definition.
- Run `node scripts/check.mjs`, then `node scripts/build.mjs --mode preview` and `node scripts/check-generated.mjs --mode preview`. All passed.
- Run `node scripts/release.mjs` and `node scripts/check-generated.mjs --mode production`. Both passed.
- Build the pinned source separately with the same two build commands. Compare every relative path and byte against each candidate output. Preview retained 20 files and production retained 21. Only `guides/metres-to-centimetres.html` changed in each tree. The head stayed byte-identical. H1, summary, navigation, calculator links and related links stayed identical. Internal destinations and fragments resolved in each build.
- Verified LF source and guide output and unchanged Git configuration fingerprints.

These are local generated-output checks. No browser, deployment, independent review, or search performance result is claimed.
