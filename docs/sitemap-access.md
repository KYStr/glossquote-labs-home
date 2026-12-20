# Exact sitemap access repair

Add only `Allow: /sitemap.xml$` to the sole wildcard robots group on agenda, labels and reading. Compose after the pinned entry-repair build; keep sitemap headers, redirects, HTML and assets byte-identical. No deployment is included.

- scope. Only these three robots files change by one exact allowance each.
- routing. Exact sitemap is crawlable; sitemap suffixes and descendants stay blocked.
- integrity. Pin every input byte and preserve every other output byte, including noindex/nofollow headers.
- tests. Reproducible builds, exact change comparisons and rejection of baseline drift pass.
- release. Supply fixed GitHub candidate and PR for independent review; deployment and live inspection remain separate gates.
