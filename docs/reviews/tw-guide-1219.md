# Independent maintenance review · Calendar and image guides

[PR 527](https://github.com/KYStr/glossquote-labs-home/pull/527) at `4befda6584c8a33c5ee39d8d36ab08df0d594d78`. Independent source and release review passed for the six agreed maintenance criteria.

## Scope · 100/100

The fixed diff contains two guide scripts, site tests and two documents. The only production changes are the date, image and print guides, home page and sitemap. The previous length article is byte identical.

## Dates · 98/100

Checked signed and inclusive day counts, three nights across New Year, same-day counting, and March 1 minus seven days in 2027 and 2028 against independent calendar arithmetic.

## Images · 98/100

The three orientation examples preserve aspect ratio. Verified 201,000 bytes against 200,000 and 204,800 bytes, input and transparency restrictions, and the stated print PPI. The copy does not guarantee target size.

## Usability · 95/100

Ordered instructions follow the published controls. The two direct tool links per guide, the print and resize cross-references, and the room photo example match the user tasks. One main heading per page and no new layout or navigation code.

## Safety · 99/100

No new scripts, forms or frames. Checked raw markup including noindex previews and production canonical URLs, icons, redirects, security headers and the unchanged ownership asset. The 47 existing route bindings match.

## Release · 97/100

Rebuilt frozen and proposed outputs. 84 tests passed. Source LF bytes were verified after rejecting a Windows archive newline difference. The 22-file sealed package includes one additional guide. Existing public assets matched and the release dry run passed.

Visual checks on physical devices, production rollout and future search measurements are outside this source review. After release, verify HTTPS content, reciprocal links, redirects, language variants, indexability and ownership verification. Keep the previous release until the checks are complete.
