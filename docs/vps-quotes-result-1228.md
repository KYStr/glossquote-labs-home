# Taiwan VPS quotes and trial boundaries

The acceptance brief was committed before implementation at `433c3227e2d08c7a7d7a8f604a31d6e347157b07`. The source is `d84bb507ae7521ccd648f5efcd60e8a9f6996a96`. See [the fixed brief](vps-quotes-1228.md) for all nine review aspects.

The existing bilingual VPS guide now has four concise checks beside the original hypothetical annual-cost and memory cases. Each provider listing has an adjacent official source link. The two 6DO pages remain separate observations. The guide asks readers to confirm their applicable contracts, transfer direction, excess charges, backup terms and tax treatment. A 150 GB example makes the allowance question concrete. Host.com.tw monthly and annual payment arithmetic stays separate from operating costs. The MTSC first-month trial is limited to verified business applicants and has an expiry to clarify.

## Source verification

All four original public pages were read on 2026-12-28, Taipei time, through web research without signing in or selecting a plan. English links identify the sources as Chinese-language pages.

- [Host.com.tw Taiwan VPS](https://host.com.tw/%E5%8F%B0%E7%81%A3VPS%E4%B8%BB%E6%A9%9F) gives the TW - VPS - XS specifications and monthly/annual prices. Weekly VM backup is an extra purchase. It does not satisfy the original example’s daily-backup requirement by itself.
- [6DO HiCloud brochure](https://6do.com.tw/tw-hicloud.php) gives the TWHICLOUDL2-12 listing.
- [6DO public plan list](https://my.6do.com.tw/index.php/store/tw-hicloud) gives the Linux 1C / 2G / 30G listing. This public list was successfully read by following the brochure’s original link. Two direct HTTPS reads returned 403 while the web reads succeeded. This access difference was retained in local evidence and was not bypassed. The figures are not a claim that both pages describe the same contract or that either page is wrong.
- [MTSC cloud hosting](https://www.mtsc.com.tw/cloud-hosting/) gives the verified-business first-month trial and contract boundaries. Readers must check conditions on their actual application date.

The primary reviewer also kept a separate official-page check. The maker’s figures were independently checked against the same original pages. There were no performance measurements, purchases or endorsements.

## Verification performed

The baseline passed 113 root tests. The implementation and clean candidate export passed 116. For each export, `npm run check`, `build:preview`, `check:generated:preview`, `prepare:production` and `check:generated:production` passed. Added tests cover provider figures, annual-payment arithmetic, the 150 GB transfer question, finite trial language, adjacent source order, escaping and source-substitution rejection.

Preview output has 49 files and changes only the two VPS pages. Production has 50 files and changes only those pages and `sitemap.xml`. Removing the new static check block restores both pages byte for byte. H1, description, first H2, original cases, navigation, anchors and links remain unchanged. Production sitemap bytes differ only by removal of the two VPS historical `lastmod` values. All other 29 known dates remain exact. No publication timestamp or date hash record was changed. Those two dates await a separate post-release record.

The clean export was verified against Git blob IDs and its generated SHA-256 manifest matches the implementation. Git configuration and persistent environment guards passed. No stylesheet, dependency, deployment setting, tracker or client script changed.

## Independent acceptance remains pending

Browser layout, keyboard use, phone, tablet and desktop rendering, and the 320 CSS pixel check are NOT_RUN by the maker. The independent reviewer must inspect the same fixed candidate. No approval, merge, deployment or live-site verification was performed here. Published terms can change after the check date.
