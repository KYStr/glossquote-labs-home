# Review of Taiwan domain pricing and renewal terms

[PR 573](https://github.com/KYStr/glossquote-labs-home/pull/573) · [Acceptance criteria](https://github.com/KYStr/glossquote-labs-home/blob/924efcb3a902152e03b6364f668133b60fe8677a/docs/domain-fees-1229.md) · 29 December 2026

I reviewed `d07029ddc30c200f209ae60be9b1857ecda138c9` against `ba4a5011e9013af71e30da726c12e09390665820`. The submission at registry revision 2286 matches the owner and claim recorded before implementation. I independently rebuilt, read and tested this candidate. Editorial review feedback preceded the submission. I wrote no candidate code.

| Criterion | Score out of 100 | Evidence |
| --- | ---: | --- |
| scope | 100 | Only two editorial/rendering modules, the root test and two task documents changed. Preview changed exactly two guides. Production also omitted the two stale sitemap timestamps as designed. |
| intent | 96 | The opening section answers the cost of a standard .tw domain with two dated provider offers. The headline continues to serve readers who also need DNS setup or transfers. |
| usefulness | 98 | I verified 800 × 3 − 2,160 = 240 and 820 × 3 − (720 + 700 × 2) = 340. Additional costs of 339, 340 and 341 put the bundle below, at and above the standalone total. |
| accuracy | 97 | The one-year and three-year columns match Chunghwa. The two bundle columns and renewal notes match URL.com.tw. The text identifies Net-Chinese, separates the service cost and preserves the hypothetical NT$112 example. |
| parity | 97 | Both languages have the same date, unit, amounts, eligibility assumptions, checkout reminders and links. The English links identify the two price sheets as Chinese. |
| discovery | 99 | Removing the fee block restores each prior HTML file byte for byte. All old anchors and metadata remain. Both language pairs and all 41 sitemap entries resolved in the build. |
| usability | 94 | Edge showed no horizontal overflow at 320, 390, 768 and 1280 CSS pixels in either language. Tab reached both prices and the SSL guide in order. The phone layout is readable but the longer English passage requires extra scrolling. |
| privacy | 100 | No runtime code, storage, form, third-party assets, customer data or site-owner analytics entered the change. The two exact provider URLs are allowed only on the two domain pages. |
| checks | 99 | I rebuilt the fixed Git tree. All 119 tests, source checks, both generated checks and release verification passed. Both builds matched the maker’s clean output. The existing public site matched all 49 baseline responses. |

I used the [Chunghwa Telecom rate table](https://www.cht.com.tw/home/enterprise/products-services/enterprise-value-added/business-app/165), [URL.com.tw prices and renewal terms](https://hosting.url.com.tw/buyurl.html) and [TWNIC registrar directory](https://twnic.tw/dnservice/register/registrar.php?lang=zh-tw). The comparison holds the displayed rates and bundle conditions constant. Confirm the applicable total at checkout.

I checked 444 internal links, the 72 distinct external destinations against the approved list and 104 checklist controls per build. The three source pages above were checked directly. Browser checks included ten full-page captures, twelve keyboard actions and two comparisons of the existing worked example. Print styling was simulated on screen. No actual printing or order was performed.

Review outcome for this candidate is accepted. The public site must still match the approved merged build after deployment. Indexing, traffic and rankings require separate observations.
