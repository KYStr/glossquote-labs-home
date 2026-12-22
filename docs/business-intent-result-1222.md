# Five paired business decisions

Source `b15e0803076336958d62823265a1d894fdb5b59b` and [scope](business-intent-1222.md) at `8df69b8c067a8ebc15ad0bf9a36c4fc7fb269bc6`. Maker checks used Windows and Node 24.14.0, with isolated site inputs extracted from Git blobs.

## Reader checks

Each of the five pairs has a localized jump to `#choice` preceding the original example.

- Website maintenance adds the out-of-scope hours and overnight labor to twelve monthly payments. NT$24,000 + NT$2,700 + NT$3,000 = NT$29,700. The first reply and a restored checkout measure different milestones.
- Online stores compare buyer and seller types and equal fee bases. At NT$40,000 in monthly product receipts both fees are NT$2,000. At NT$60,000 savings of NT$600 fall NT$200 short of an extra NT$800 acquisition cost. The shipping example stays independent.
- Ad planning identifies intent, picks a channel and checks purchases. Two lists share three orders. Counting 21 claims instead of 18 orders understates CPA at NT$285.71, below the NT$300 ceiling.
- Consulting compares the same deliverables. NT$24,000 plus a follow-up costing NT$4,000 costs NT$1,000 more than the inclusive NT$27,000 quote.
- Web design starts with one seat, compares external booking, internal integration and custom payment handling, then tests staff handover.

## Reproduction

Run `npm test`, `npm run check`, `npm run build:preview`, `npm run check:generated:preview`, `npm run prepare:production` and `npm run check:generated:production` from each site root. Both sequences passed. Baseline tests passed 92/92 and the candidate passed 94/94. New tests cover the ten anchors and decisions, arithmetic and escaping.

SHA-256 comparisons found the same paths in each build, 43 preview files and 44 production files. Exactly the ten scoped HTML files differed per mode. Parsed examples, practice sections, references, worksheets, H1s, headers and related links matched their prior versions. Persistent environment and Git settings fingerprints matched. Browser review, independent acceptance, release, index status and ranking are separate.
