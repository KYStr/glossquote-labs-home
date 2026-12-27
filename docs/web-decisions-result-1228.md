# Maker checks for five website decisions

The source for `labs-home-web-decisions-20261228` is `44fbf6a580d5da1524e523beaa55518298f54fe4`. The [brief](web-decisions-1228.md) was committed at `0da90ddd7589c65a8c971a4cbe265abc6aaf95c3`. Claim `gq-web-decisions-20261228-claim-01a283db` and the surrounding acknowledgement, registration and start operations were read back at revisions 2237–2240.

## What changed

- **Scope** Only the five named article pairs and `styles/business.css` differ in either generated tree. The renderer reads a new editorial module. No other HTML, assets, release settings or routes changed.
- **Intent** A rider needs a price and a time. A site owner needs to check a Taiwan name, isolate a search problem, choose certificate coverage or compare hosting responsibilities. Each decision appears before the existing case.
- **Usefulness** The fictional bike shop offers a real disclosure showing two time slots. The test scenarios describe a single matching confirmation and a last-minute conflict with a way back to date selection. No booking is sent. The hosting example separates monthly charges, labor and annual costs.
- **Accuracy** At NT$600 per hour for 12 months, the three illustrative plans cost NT$8,160, NT$21,600 and NT$18,000. Managed hosting saves NT$3,600 over the self-managed example only under the given assumptions. The search case retains the December 2026 observation period, 425 impressions and 5 clicks, including the 140-impression subset. No new private observations or ranking claims were added.
- **Parity** Compared the section structure and numbers across both languages. Verified the language switches and confirmed that TWNIC’s lookup, registrar list and eligibility pages display the requested language even after visiting the opposite locale in the same session.
- **Discovery** Compared original and new document heads, headers, existing case sections, comparison graphics, worksheets and related lists. Checked all local hrefs and fragments, the new in-page navigation and one contextual link per article. Both output inventories, sitemap, robots rules and preview restrictions are unchanged.
- **Usability** The bike example uses text, a decorative inline bicycle drawing and a native `details` control. Instructions include the slot status even when printed with the disclosure closed. New CSS is scoped to the decision or its reference date. Browser keyboard, responsive, print and focus checks remain **NOT_RUN by the maker** for independent verification.
- **Privacy** The renderer checks exact outbound URLs in page order and escapes labels and content. The new tests exercise rejected links and injected markup. There are no new inputs, submitted forms, executable scripts, remote subresources, dependencies or storage. Runtime browser observations remain with the independent reviewer.
- **Checks** On Windows with Node.js 24.14.0, the baseline passed 98 tests. The edited source passed 103 with no failures or skips. The following commands each exited successfully in both trees. The generated preview contained 49 files and production contained 50. SHA-256 comparisons found 38 unchanged preview files and 39 unchanged production files. The project Git settings and persistent Windows environment fingerprints matched their initial values.

```sh
npm test
npm run check
npm run build:preview
npm run check:generated:preview
npm run prepare:production
npm run check:generated:production
```

## Source checks on 28 December 2026 in Taiwan

The 38 external references across the ten pages use 34 distinct URLs. All 16 newly added URLs returned HTTP 200. Of the 18 retained URLs, ten returned 200 and eight existing Cloudflare Learning Center links returned 403 to a scripted request. The public web reader returned the corresponding articles for all eight. No content or access settings were changed to obtain a response.

- The bike shop example follows [W3C guidance on success and error messages](https://www.w3.org/WAI/tutorials/forms/notifications/).
- The Taiwan registration path uses [TWNIC’s eligibility rules](https://twnic.tw/dnservice/qa.php?lang=en), [lookup](https://twnic.tw/dnservice/register/?lang=en) and [registrar list](https://twnic.tw/dnservice/register/registrar.php?lang=en). The [ICANN list](https://www.icann.org/en/contracted-parties/accredited-registrars/list-of-accredited-registrars) covers generic top-level domains such as .com.
- The search decision follows Google’s [URL Inspection](https://support.google.com/webmasters/answer/9012289?hl=en), [Page indexing](https://support.google.com/webmasters/answer/7440203?hl=en) and [Performance](https://support.google.com/webmasters/answer/7576553?hl=en) documentation.
- The certificate examples use [RFC 9525 section 6.3](https://www.rfc-editor.org/rfc/rfc9525.html) for wildcard matching and the [CA/Browser Forum baseline requirements](https://cabforum.org/working-groups/server/baseline-requirements/requirements/) for identity validation.
- [AWS hosting models](https://aws.amazon.com/what-is/vps/) and [restore testing](https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/rel_backing_up_data_periodic_recovery_testing_data.html) support the operational comparisons. All cost figures are hypothetical.

Independent review, acceptance, merge and release are separate steps. To undo the site change, revert the implementation commit and verify both generated trees against the source above. Keep the coordination history intact.
