# Independent review of five bilingual guide updates

[PR 563](https://github.com/KYStr/glossquote-labs-home/pull/563) · 22 December 2026 · [Fixed brief](https://github.com/KYStr/glossquote-labs-home/blob/8df69b8c067a8ebc15ad0bf9a36c4fc7fb269bc6/docs/business-intent-1222.md)

I independently reviewed candidate `32648f6cd84c21cdfbb4694a1289428da964eecf` against `b15e0803076336958d62823265a1d894fdb5b59b`. The author, contributor list, claim, scope, open PR and candidate matched registry revision 2223. I did not author the candidate. This review covers the fixed submission and the pre-release checks.

## Scope · 99/100

The six-file diff contains three business modules, the two task documents and one root test file. Compared against the 92-test baseline, only the same ten article files change in each build. The two directories, all other articles, homepages, styles, sitemap, policies and redirect rules keep their original bytes.

## Coverage · 98/100

Each of five Traditional Chinese guides and its English counterpart has a topic-specific decision link, one heading and three actions. I compared the original examples, practice blocks, checklists, source lists, charts and related links on all ten pages. The advertising section also gains a separate attribution example.

## Usefulness · 97/100

A store owner can now pick a sales platform, compare a complete annual maintenance bill, choose a marketing channel, compare consulting quotes or decide who builds a booking flow. The shopping and consulting cases specify the scope of each fee. A booking test identifies who restores a seat and points after a payment failure.

## Accuracy · 99/100

Independent recalculation gives NT$29,700 annually for maintenance. Both platforms cost NT$2,000 at NT$40,000 in net product receipts. An extra NT$800 to find customers outweighs the NT$600 fee saving by NT$200. The follow-up brings one consulting quote to NT$28,000 against NT$27,000. Deduplicating 21 claims to 18 orders changes CPA from NT$285.71 to NT$333.33 and reverses the decision at a NT$300 ceiling. These are worked examples.

## Bilingual · 98/100

I read the five pairs side by side. The fee assumptions, exclusions, campaign observation window, order identifiers, and handover tests match across languages. All ten language switches went to their paired URLs in a browser. Neither guide purports to represent a school, vendor or registration office.

## Discovery · 98/100

All ten localized jump links reached the matching decision with Enter. Each build passed 312 internal link checks across the 22 business URLs. All 35 public HTML pages appear once in the production sitemap. The paired canonicals, language alternates, updated descriptions and social previews agree. Preview remains excluded.

## Usability · 97/100

I rendered the ten changed pages at 320, 375, 390, 768 and 1280 CSS pixels. No horizontal overflow surfaced in 50 checks. The maintenance link put the heading 16 pixels from the top on a narrow screen. Space toggled the first recovery checkbox twice in each language with a solid 2-pixel focus outline. The existing print styles and original worksheets were preserved. Physical printing was outside the check.

## Privacy · 99/100

The new content renders as escaped HTML with no scripts, event handlers, external assets, storage, form submission or data collection. The same 30 reference URLs, stylesheet hashes, security headers, verification artifact and deployment route definitions are retained.

## Checks · 98/100

I rebuilt both fixed commits in isolated directories with Node 24. The baseline passed 92 tests and the candidate passed 94. The source checks, preview and production generators, generated checks and release checks passed. The original public site matched all 43 expected HTTP responses, including verification, plus redirect and missing-page controls. Git configuration and environment fingerprint checks passed.

## Decision

All nine required areas passed on the same candidate. The change is ready for the separate merge and release checks. Search engine discovery, index status and rankings require their own evidence after publication.
