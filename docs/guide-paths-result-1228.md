# Direct links to website and business examples

The [brief](guide-paths-1228.md) for `labs-home-guide-paths-20261228` was fixed at `162e8df6cedffaa011a9cfc110aa65752c54aaa4`. The comparison uses `d5589c980b060d124626370949fb817835d1eb97`. The acknowledgement, registration, claim and start for `gq-guide-paths-20261228-claim-01a283db` were read back at revisions 2243 through 2246.

## Implementation and checks

- **Scope** Only `scripts/site.mjs`, `test/site-build.test.mjs` and the two maintenance documents are in scope. In both builds, only `index.html` and `en/index.html` differ from the original output.
- **Intent** Someone comparing two quotes can go straight to the example. The original tools shortcut, full business directory, language switch and practical guides still appear first.
- **Usefulness** The six questions cover comparing web design quotes, adding registration and renewal fees, testing a restore, reconciling a refund, comparing store visits by channel and reading course syllabi.
- **Accuracy** Checked each question against both versions of its article. The examples compare equivalent quotes, cover three years of domain costs, time a restore, follow order A17 through a refund, compare traffic with store visits and examine how much course work is individual.
- **Parity** Both lists follow the same order. The generator checks the destination exists for the selected language before emitting each link.
- **Discovery** The new navigation contains six ordinary links per homepage. The preview keeps its noindex directive. The production pages retain their canonical addresses. The sitemap, headers and all other files present in each build retain their original bytes.
- **Usability** The navigation has its own heading and reuses the responsive guide list. The primary tool shortcut skips the examples. Independent review still needs to check narrow layouts down to 320 CSS pixels, keyboard focus and the jump to the tool list.
- **Privacy** Labels and paths pass through the existing HTML escaping function. The change adds no scripts, forms, dependencies, tracking or external requests.
- **Checks** Root tests passed on the source (103) and implementation (105) with no skips. Root checks, preview build, production preparation and both generated tree checks passed. Compared all 49 preview and 50 production files with the source. Removing just the new navigation from each homepage reproduced its original bytes, including the 86 Chinese and 63 English links in their original order. Environment and Git configuration guards passed.

Rebuild from the fixed candidate and compare both generated trees before review. Acceptance, merge and publication are separate steps. To undo the navigation, revert the renderer and its added tests, preserving the coordination history.
