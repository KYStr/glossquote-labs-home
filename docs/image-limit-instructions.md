# Image capacity instructions repair

Source: e6a96baabc5738341a8913e94e8dbfc4fd467917. Scope: scripts/guides.mjs and scripts/tool-pages/content.mjs; surgical regression tests only. Preserve SEO head and all unrelated output bytes.

- scope: Change only the Traditional Chinese resize guide and image tool instructions; retain examples, SEO head, UI, assets, English, date and all unrelated guides.
- instructions: Match actual labels: no limit 產生圖片; JPEG and supported WebP capacity mode 嘗試壓到容量上限; PNG capacity mode 產生並核對容量 checks once; compliant results only 下載圖片.
- integrity: Preserve exact title, summary, canonical, links to Visuals, dimensions and helpful examples. No runtime/dependency or privacy changes.
- tests: Add surgical assertions for actual image UI states; run relevant site tests and fresh preview, production and tool-pages builds; compare fixed baseline outputs.
- release: Provide fixed source, PR, candidate, changed paths, test evidence and output hash comparison; independent primary review/merge/publish only.

No deployment or self review. Primary independently verifies and publishes. Browser observations are supplied by primary; maker uses source and Node checks only.
