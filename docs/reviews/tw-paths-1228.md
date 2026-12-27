# Independent review of the six direct links on both homepages

[PR 567](https://github.com/KYStr/glossquote-labs-home/pull/567) · 28 December 2026 · [Scope](https://github.com/KYStr/glossquote-labs-home/blob/162e8df6cedffaa011a9cfc110aa65752c54aaa4/docs/guide-paths-1228.md)

I reviewed the submission at `226993b45382f7a4eff6037ac3aeb07d581bfa11` against `d5589c980b060d124626370949fb817835d1eb97`. The author, scope, source, claim and evidence match the submission at registry revision 2247. I did not contribute to the candidate.

## Scope · 99/100

I compared the four files with the pinned source. The renderer, root test and two maintenance documents match the approved scope. Removing the single new navigation and its indentation from each homepage restored every byte in both preview and production. No paths were added.

## Intent · 97/100

Both homepages keep the primary tool shortcut, the complete directory and the language switch. The Chinese introduction still leads into eleven practical guides. A visitor who recognizes one of the six tasks can now reach the corresponding article in one click from the homepage. I opened each directory and counted thirteen distinct articles.

## Usefulness · 97/100

I opened the six destinations in each language at 320 CSS pixels. Each question leads to an exercise a reader can use, including an estimate for a booking site, a renewal total over three years, a timed restore, an order refund, shop visits from two channels and a syllabus comparison. The other guides remain available in the directory.

## Accuracy · 98/100

I matched each label to its article heading and example in both builds. The domain example includes two renewals. The restore separates outage time from missing data. Order A17 illustrates a refund after a payment retry. The marketing example counts visits against sessions. Course 15.761 shows the share of individual work. The links make no outcome guarantees.

## Language parity · 97/100

The six questions use the same order in both lists. I verified all twelve rendered destinations, headings and example sections, including paths under /en/. The header switch worked both ways. Both lists have a distinct navigation name and a visible local heading.

## Discovery · 98/100

Each list contains six unique standard links with direct article URLs. I verified all 86 original Chinese and 63 original English homepage links in order. The original head elements, indexing directives, language alternates, sitemap, robots rules, 28 business pages and all other generated files remained byte identical.

## Usability · 93/100

I checked both pages at 320, 375, 390, 768 and 1280 CSS pixels. Link targets measured at least 50 pixels high, without clipping or overlap. Tab reached each example and continued to the first tool. Enter opened the first case. The tool jump worked on click and with settled keyboard focus in both languages. During automated locator centering, Enter could change the fragment before scrolling finished on both the old and new homes. I reproduced that condition and verified the same 320 px pages again after centering.

## Privacy · 99/100

The renderer checks each destination against the generated files and escapes both the URL and the fixed label. The new navigation has no form, script, embedded media, tracking parameters, external requests or stored state. Policies, hosting files, dependencies and the public proof are unchanged.

## Checks · 98/100

I rebuilt the fixed source and candidate. The suite went from 103 to 105 passing tests. Preview and production both passed their generation checks. File hashes agreed with the independent export for the common artifacts. I compared all 51 sealed release files, checked all twelve new routes and confirmed the prior article and stylesheet hashes.

The reviewed candidate meets the nine required checks. Deployment, crawler activity and search rankings require separate verification.
