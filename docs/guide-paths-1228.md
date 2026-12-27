# Six practical examples on both homepages

Maintenance task `labs-home-guide-paths-20261228` uses `scripts/site.mjs` at `d5589c980b060d124626370949fb817835d1eb97` as its source.

The site already has a complete business guide directory. A visitor with a specific question about an order or a website currently reaches this material via that directory. Both homepages should also offer a short, directly accessible list of six examples.

Keep the main tool shortcut first. Place the new list between any existing practical guides and the directory of tools. Use the existing guide list styling and a distinct accessible name. The existing full business directory remains available in the introduction.

The six articles under `business/` and `en/business/` are `web-design.html`, `domain-registration.html`, `website-maintenance.html`, `ecommerce.html`, `online-marketing.html` and `management-courses.html`. Each link should describe the decision or exercise in its destination. Keep every article and both full directories unchanged.

## Required acceptance criteria

- **scope** Limit the change to scripts/site.mjs, focused root tests and the two maintenance documents. Only index.html and en/index.html may differ in either build.
- **intent** Give visitors a short route from each homepage to website and business tasks. Keep the hero, existing directory link, language switch, tool jump, original guides and tool ordering intact.
- **usefulness** Cover comparing a web design quote, reviewing domain renewal costs, testing a website restore, reconciling an order, comparing marketing channels and choosing a management course. Each label should tell the reader what they can do.
- **accuracy** Check each promise against the heading and content of the linked article. Do not promise unsupported features, results, estimates or prices.
- **parity** Use idiomatic Traditional Chinese and English with the same six tasks in the same order. Route each visitor to the matching language.
- **discovery** Use six distinct, visible, crawlable anchors with stable same-site article paths in both preview and production. Preserve existing metadata, alternates, original IDs, sitemap, indexing controls and all older links.
- **usability** Place the examples before the tool directory and after any existing practical guides. Reuse the existing responsive guide list. Check the fixed candidate down to 320 CSS pixels, keyboard focus and the tool jump during independent review.
- **privacy** Keep fixed content escaped. Add no script, form, tracking, external request, dependency, private data or change to hosting and security policies.
- **checks** Run the root tests and checks and validate both generated modes. Compare the built files against the pinned baseline and a fresh candidate export. Verify the environment and Git settings guards.
