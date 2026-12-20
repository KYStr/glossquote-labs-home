# PR 533 · First independent review

Candidate `b6f7d7691141840df86ae9547088a43f9dd165cf`. Base `e6a96baabc5738341a8913e94e8dbfc4fd467917`. Taipei, 2026-12-20. Scope limited to the two Traditional Chinese image instructions. Keep the original owner and claim on this PR.

## IMG-01 · Readability of the steps for a limited file size

Open the resize guide at step four and the resize tool's explanatory paragraph. The action labels match the live controls. The new passages combine several conditions in a single sentence, repeat the action name and use semicolons. On the tool page the instructions grew from 102 to 187 characters. The extra switching between modes makes the desired step harder to locate.

Use short sentences. Start with the 200 kB JPEG workflow. Keep the supported WebP behavior, one PNG check and the unlimited mode explicit. Mention each action label once per page where practical. Make the success and oversized results easy to tell apart. Keep dimensions, size units, related links and metadata intact. Recheck the exact output instructions against the built app and locale. Limit edits to the two original source files, their two tests and the check record. Stop if other deployed bytes differ.

## Evidence from the fixed candidate

On Windows and Node 24.14.0 I rebuilt the base and candidate independently from raw Git objects. The site suite passed 88 tests. The tool build passed 58 date and 38 image tests. Both static build modes and the production release checks passed. I compared all tags and head bytes and the output file hashes. Only the two intended pages changed. All 12 date resources matched. Earlier Chrome checks at 390 × 844 CSS pixels showed the correct JPEG and PNG actions, allowed downloads under 200 kB, and withheld them when the output was too large.

The next candidate must keep these checks green. A release rehearsal, merge and production checks are pending.
