# Independent review of the Taiwan VPS quote exercise

[PR 571](https://github.com/KYStr/glossquote-labs-home/pull/571) · 28 December 2026 · [Acceptance criteria](https://github.com/KYStr/glossquote-labs-home/blob/433c3227e2d08c7a7d7a8f604a31d6e347157b07/docs/vps-quotes-1228.md)

I independently reviewed `b4ec16c3f5dc99685a1084e405f1c3245a233bc2` against `d84bb507ae7521ccd648f5efcd60e8a9f6996a96`. I matched the task owner, claim, pre-implementation brief and candidate with the submitted evidence at registry revision 2274. I did not contribute to the implementation.

| Criterion | Score out of 100 | Findings |
| --- | ---: | --- |
| scope | 100 | The five-file diff has two maintenance documents, two business modules and one test file. The only production changes are the two VPS guides and sitemap.xml. The other 48 release files are identical. |
| intent | 96 | The quote check appears with the annual hosting comparison, before the memory exercise. Readers can see who can try a plan, what each provider bills and what still needs written confirmation. |
| usefulness | 98 | I recomputed 840 × 12 = 10,080 and 10,080 − 9,240 = 840. At 150 GB of billable transfer the two allowances leave 50 GB over or 50 GB unused. The checklist asks for excess rates, tax, retention and term. |
| accuracy | 97 | I checked 28 details from the four official pages on 28 December in Taipei. The two 6DO listings stay separate. Weekly backup costs extra, the example requires daily copies and the trial lasts one month for verified businesses. |
| parity | 99 | Both languages preserve all measured quantities and caveats. I normalized the spelled-out twelve and the brand 6DO in the comparison. Each English link flags the original language. Both versions distinguish GB from GiB. |
| discovery | 100 | Removing just the new block restores every original byte in both builds and languages. I compared the sitemap after removing just the two obsolete VPS dates. All 41 URLs and the 29 other dates remain. |
| usability | 97 | I checked 320, 375, 390, 768 and 1280 CSS pixels in each language. I tabbed through four links and toggled and restored the first checkbox. Language and anchor links worked. Simulated print styles kept the quotes readable. |
| privacy | 100 | The source allowlist contains four specific official URLs with noreferrer links. Source and artifact comparisons show static text only. No scripts, forms, dependency, styling or configuration changes were introduced. |
| checks | 99 | I reproduced 113 baseline tests and 116 candidate tests, source checks and both builds with generated checks. Each build passed 41 HTML, 444 internal link, 70 source and 104 checkbox checks. Independent and maker public file hashes agree. |

I checked [Host.com.tw](https://host.com.tw/%E5%8F%B0%E7%81%A3VPS%E4%B8%BB%E6%A9%9F), the [6DO brochure](https://6do.com.tw/tw-hicloud.php), the [6DO store listing](https://my.6do.com.tw/index.php/store/tw-hicloud) and [MTSC](https://www.mtsc.com.tw/cloud-hosting/). Prices and eligibility can change. This check covers displayed terms and arithmetic. It includes no purchase, speed comparison or claim about printed page breaks.

I accept this fixed candidate for maintenance. Merge, live release verification, indexing and search performance each need separate evidence.
