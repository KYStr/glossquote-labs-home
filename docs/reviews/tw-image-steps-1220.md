# Review of the image size instructions

[PR 533](https://github.com/KYStr/glossquote-labs-home/pull/533) at `0702cc450d2cce44181474db5b4d8aa69afddc33` on 2026-12-20. I reviewed the revised candidate independently after IMG-01. The shorter instructions now use the exact action shown for each setting.

## Scope · 99/100

I compared all six file changes with e6a96baabc5738341a8913e94e8dbfc4fd467917 and rebuilt both site modes and both tools from Git objects with Node 24.14.0 on Windows. In the 22 home, 17 image and 12 date release files, only the Traditional Chinese resize guide and image index differ. The preview changes only its copy of the guide.

## Instructions · 98/100

The guide now walks through a capped JPEG using 嘗試壓到容量上限 and the download condition. The same action applies to supported WebP. Both pages distinguish the single PNG check 產生並核對容量 from unlimited 產生圖片. I checked all three actions against the actual runtime and Traditional Chinese locale. The unconditional capped-flow instruction is gone.

## Integrity · 99/100

I reproduced the candidate by replacing exactly two text fragments in the guide and one on the tool page. Element markup, head bytes, titles, controls, scripts, example dimensions, links including FORMA and the byte examples agree with the original. I independently verified the 35 served assets and checked both live bindings, header behavior, redirects and version pins.

## Tests · 98/100

The fresh site suite passed 88 tests, date passed 58 and images passed 38. Site source checks, both generated-output checks and the production release check passed. On disposable copies each of four controls passed. The same tests rejected an incorrect capped JPEG instruction in the guide and incorrect JPEG or WebP, PNG and unlimited actions in the tool. git diff --check passed.

## Release readiness · 97/100

The PR head matches the submitted candidate, its source and the existing claim. Both isolated Wrangler dry runs passed. I verified the immutable file manifests and retained both active versions for recovery. Deploy only after the registry review and exact merge readback, compare the merged rebuild with these outputs, then repeat live HTTP and Chrome checks.

## Reproduction

Before release I used generated landscape and portrait test files in Chrome at a 390 × 844 CSS viewport. The 3000 × 2000 example at width 1200 produced a 1200 × 800 JPEG of 87,678 bytes. A portrait JPEG at a 1 kB cap used nine attempts and its smallest result had 7,478 bytes, so the download stayed unavailable. The portrait PNG at 200 KiB checked once at 630,175 bytes and also kept the download unavailable. Actual file sizes depend on the image and browser. These checks cover the current unchanged application. Live verification of the revised copy and supported WebP follows release.

| Release file | SHA-256 |
| --- | --- |
| guides/resize-image.html | `1726ef2f16479c398f680d50a1c25394e187bf6b6e04a37febe517176752cbb0` |
| images index.html | `bc829db8baf8713a8559dea89d168fa2f222d51dae9e7a80441bf864b1fc4c9a` |

This review covers the maintenance change. Search visibility, crawling after release and ranking require separate observations.
