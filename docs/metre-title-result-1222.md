# Metre guide heading checks

The main question in the title, sharing metadata and H1 is now 「一米幾公尺？」. The conversion subheading reads 「1 米是幾公分？」. Both questions use the original immediate answer and examples. The [fixed brief](metre-title-1222.md) is at `d43317661e78864ed41b83aa1505069edec8d19e`.

## Verified changes

I checked 39 baseline inputs against Git blobs at `28a207a115cce5eb5d349f86941714bcde7dcdbb`. Only two editorial strings in `scripts/guides.mjs` and the corresponding root test file changed among these inputs. The two task documents are outside the build.

In the 43-file preview and the 44-file production output, exactly two files changed per mode. The complete generated files match the previous bytes after substituting only the following text.

- `guides/metres-to-centimetres.html` updates the title, Open Graph title, H1 and one H2.
- `index.html` renders two automatic labels pointing to the same Chinese guide. Both links use its new title.

Both directories, all 20 bilingual business articles, the English homepage and all other output retain their exact bytes. The conversion rows were independently checked for the identity of the two metre labels and multiplication by 100 and 1000. All twelve rows passed in each build.

## Reproduction

On Windows with Node 24.14.0 I ran the root package scripts for test, check, build:preview, check:generated:preview, prepare:production and check:generated:production on both isolated snapshots. Every command returned zero. Baseline tests passed 94 of 94 and candidate tests passed 95 of 95 without skips. The added test checks both generated modes and the answer position. LF and the Git configuration and environment fingerprint guards passed.

Production HTML SHA-256 digests

- Guide `85754d10a68a6a2479893d38310fe77960ad584f78ad16e784a10e3a809b8de2`
- Chinese homepage `e4ada1cfb41a19b93263d30aa319050b3cd1768b0fd058c96beca973de6cf3ae`

The primary reviewer independently checks browser layout and navigation on the pinned candidate. This record makes no claim of deployment, indexing or ranking.
