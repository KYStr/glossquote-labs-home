# Independent review of the two VPS sitemap dates

[PR 572](https://github.com/KYStr/glossquote-labs-home/pull/572) · 28 December 2026 · [Acceptance criteria](https://github.com/KYStr/glossquote-labs-home/blob/bccb3b70b1546200b3ed6e86873855c35c9ebc9e/docs/vps-dates-1228.md)

I independently reviewed `e6d1fb2e2fa41035724b4cc09ff3b642f00a1c28` against `fe5d50a57d1d5ba739f35c1fd24b051077f90181`. I matched the task owner, claim, pre-implementation brief and candidate with the submitted evidence at registry revision 2280. I did not contribute to the implementation.

| Criterion | Score out of 100 | Findings |
| --- | ---: | --- |
| scope | 100 | I inspected all four changed files. The diff contains the release records, tests, brief and result. I independently compared 51 production files and 49 preview files. Only the production sitemap changed. |
| intent | 100 | The two guides changed in PR 571. I checked the deployed HTML and observed that the prior version of the sitemap omitted those dates. The updated XML records that specific publication. |
| provenance | 100 | I matched the merge and deployment readback to the actual HTML on both public URLs. Each digest matches the release record and the time is 2026-12-28T02:55:52Z, recorded at whole-second precision. |
| freshness | 100 | The resolver implementation is byte-identical. All 31 dated files rejected changed bytes at the beginning, middle or end, a trailing newline and a truncated file. Missing and non-buffer values also produced no date. |
| discovery | 100 | The browser parsed 41 unique locations, 28 guide paths, 31 dates and eight distinct times. The two inserted tags account for the complete XML delta. All 29 other dates and 10 undated entries remain. The robots file points to the public sitemap. |
| parity | 100 | I matched each language to its own served bytes. Both VPS paths appear once and are the only two with this timestamp. Passing valid bytes under another path produced no date in 1,519 wrong-page checks. |
| privacy | 100 | The published diff only discloses public page identifiers, hashes, dates, references and test information. No local paths, account data, configuration, new dependencies or tracking appear. All HTML is unchanged. |
| compatibility | 99 | The same map was generated in UTC, Taipei and Los Angeles. I checked 248 altered paths, preview output and the new sibling-page test. The code uses fixed data and has no network, clock or repository requests. |
| checks | 99 | I reproduced the baseline 116 and candidate 117 tests, both builds, source and generated checks. Both builds passed 41 HTML, 444 internal link, 70 source and 104 checkbox checks. I matched the clean author scope and the published input hashes. |

[PR 571](https://github.com/KYStr/glossquote-labs-home/pull/571) supplied the public pages. The two restored entries use the time of the substantive page release. Changes to sitemap metadata do not advance that time. The review counted preview and production files separately.

I accept this fixed candidate for maintenance. Merge, live release verification, indexing and search performance each need separate evidence.
