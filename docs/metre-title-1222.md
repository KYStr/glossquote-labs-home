# Clarify the main question of the metre guide

Maintenance task `labs-home-metre-title-20261222` against `scripts/guides.mjs` at `28a207a115cce5eb5d349f86941714bcde7dcdbb`. Distinguish a reader asking about synonymous units from one converting a metre into centimetres. Keep the same useful answer and the established URL. Measure search performance separately.

- **scope** Only change the existing Chinese length guide title and its conversion question, corresponding root tests, brief and results. Keep generated changes limited to that guide and automatic link labels for it.
- **answer** Lead the title and H1 with the natural question 一米幾公尺？. Preserve the immediate answer. Keep 1 米是幾公分？ as a separate subheading. Avoid stacked questions.
- **practice** Keep all numeric conversions, the full comparison table, measurement examples and calculator journey intact.
- **access** Preserve URLs, canonicals, index rules, accessibility, privacy and navigation. Both business guide locales must stay byte-identical.
- **checks** Run full root tests, source checks, preview and production builds and generated checks. Verify exact output differences in both modes, line endings and settings guards.
