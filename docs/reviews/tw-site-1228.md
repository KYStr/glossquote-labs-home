# Independent review of five website decisions in two languages

[PR 566](https://github.com/KYStr/glossquote-labs-home/pull/566) · 28 December 2026 · [Scope](https://github.com/KYStr/glossquote-labs-home/blob/0da90ddd7589c65a8c971a4cbe265abc6aaf95c3/docs/web-decisions-1228.md)

I reviewed the submission at `9bfc85137785b69ed1c6d3cf2fbf2f5c277d8450` against `44fbf6a580d5da1524e523beaa55518298f54fe4`. The author, scope, source, claim and evidence match the submission at registry revision 2241. I did not contribute to the candidate.

## Scope · 99/100

I compared the submitted six paths with the agreed scope. The production and preview output differ from the baseline only for the ten named HTML documents and their shared business stylesheet. All prior style rules remain intact. The homepages, other guides, both hubs, sitemap and hosting files retain their previous bytes.

## Intent · 97/100

The booking exercise answers the visitor’s price, service and time questions. The registration guide covers name search, eligibility and renewal. The search guide branches on inspection and performance evidence. Certificate scope and annual hosting responsibilities are distinct decisions. I confirmed the original worked cases, chart, headings, metadata and worksheets in both languages were retained.

## Usefulness · 97/100

I used Enter to open Saturday times and Space to close them. The mobile English version also opened on tap. Both show a full 10:00 and an available 11:00 slot. The guide distinguishes this local example from the matching R-17 record and recovery checks on a test site. I followed every new contextual path, including the link from hosting to a restore exercise.

## Accuracy · 98/100

I recalculated three 12-month totals with NT$600 per staff hour. Shared hosting comes to NT$8,160, the self-managed plan to NT$21,600 and the managed plan to NT$18,000. The one-hour break-even point and NT$3,600 difference are consistent. The fictional estimates exclude taxes, setup and migration. I checked the registration categories against TWNIC, hostname coverage against RFC 9525 and discovery versus indexing against Search Console documentation.

## Language parity · 97/100

I compared the questions, examples, reference terms, follow-up links and step counts. All ten additions have matching numbers in the alternate language. I also checked the ordered values in the original tables for all 13 pairs. I opened the English and Chinese lookup, registrar and eligibility pages in alternation and verified their displayed headings.

## Discovery · 98/100

I verified 436 internal links and fragment destinations per build across 28 guide and index pages. Each guide has its original anchors and links back to its counterpart. The production sitemap contains all 41 indexable documents once. Preview has no public sitemap, has indexing disabled and omits production canonicals.

## Usability · 96/100

I checked all 28 pages at 320, 375, 390, 768 and 1280 CSS pixels. There was no horizontal overflow. I measured 8 and 24 pixels between the example content blocks and a 48-pixel disclosure control. Focus remained visible for keyboard actions and moved to the next checkbox on Tab. One pointer check hit the empty center of a wrapped DNS link. Clicking the visible first line reached the correct section. Ten isolated CSS print previews at 794 pixels included both time slots even when collapsed. Actual paper pagination was outside the test.

## Privacy · 99/100

The candidate keeps the existing static policy. The booking example only reveals text using native details. No form submission, script, tracker, active SVG element or external subresource was introduced. I verified exact destinations for all 55 distinct sources. Direct checks returned 200 for 54 on the final pass. I opened the remaining OECD article in a normal browser and confirmed its heading.

## Checks · 98/100

I built the baseline and candidate independently from fixed Git objects on Windows. The test command passed 98 baseline tests and 103 candidate tests without skips. I ran the source and generated checks for both modes and verified a reproducible release. Both generated file sets match the author’s clean rebuild. The existing site verification file remains separate from public sources.

The reviewed candidate meets the nine required checks. Deployment, crawler activity and search rankings require separate verification.
