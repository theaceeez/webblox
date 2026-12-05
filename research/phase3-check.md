# Phase 3 check: the build against the research list

Tested 5 December 2026 at 375, 768 and 1440 px in headless Chromium. Screenshots are in `research/screenshots/`.

## Lighthouse

| Run | Performance | Accessibility | Best practices | SEO |
|---|---|---|---|---|
| Mobile (3 runs) | 100, 100, 99 | 100 | 96 | 100 |
| Desktop | 100 | 100 | 96 | 100 |

Mobile detail: LCP 0.8 to 1.5 s, total blocking time 10 to 20 ms, layout shift 0, page weight 164 KB transferred.

How it was measured: Lighthouse 13 with its default simulated slow-4G and 4x CPU throttling, against a local server. jsDelivr is blocked in the build sandbox, so GSAP and Lenis were served from a local stand-in for the CDN using the same pinned files. Expect small differences on the real host.

Best practices is 96 because the page looks for `assets/avatar.*` and `assets/banner.*`, which are not in the folder yet, and the browser logs those four 404s. It reaches 100 once the two images are added.

## Other checks

- Gate intro: doors fully open at 1.22 s, removed at 1.3 s; any key, click, scroll or tap skips it; not shown again in the same visit.
- Frame pacing over a 6 s scroll of the whole page at 1440 px: average 16.7 ms per frame, 95th percentile 16.7 ms, 2 of 359 frames over 20 ms. Headless software rendering, so a sanity check and not a device measurement.
- Animated properties: transform and opacity only (CSS keyframes, transitions and every GSAP tween).
- Reduced motion: no Lenis, no parallax, no sway or flicker; reveals become opacity fades.
- CDN blocked: all nine cards, the stats and the skills still render; no motion.
- Copy button writes `@zolosolo232` to the clipboard and confirms visibly and to screen readers.
- Folder size 246 KB, of which 71 KB is the link-preview image that the page itself never loads.

## Where it beats the sites studied

| Research item | Result |
|---|---|
| Name, role and one action on the first screen | Done. None of the four Roblox sites has all three. |
| One-click contact with copy | Done. Profile link plus copy button; no site studied has clipboard code. |
| Honest, labelled numbers | Done. Total is computed from the card data, labelled as combined membership, dated, with the overlap caveat. |
| Game cards with role, size, action | Done. Nine cards, biggest first, linear size bar, gold seal on the two lead roles. |
| Works without the CDN | Done and tested. |
| Intro is the reveal, never a wait | Done. 1.3 s, skippable, once per visit, CSS only. |
| Weight | 164 KB transferred against a 100 KB HTML file plus dev React and Babel (httpDerpyy) or 13 font families (Enhancing UX). |
| One motion vocabulary | Done. 0.25 s hovers, 0.85 s reveals, 1.1 to 1.3 s scene moves. |
| Readable medieval | Done. Blackletter from 24 px up only; body text on flat parchment or stone. |
| Themed rooms with plain labels | Done. Each room carries Stats, Experience, Skills or Contact; phone nav uses the plain words. |
| His own heraldry | Done. Original spider-lily charge on the banners, standards and at the castle foot. |
| Measured accessibility and speed | Done, numbers above. |

## Still weaker

1. **No evidence of the work itself.** The best portfolios show an outcome per project. This site shows roles and community size, which prove trust but not skill. A sample bug report, one before/after balance change, or a quote from a game owner would close the gap. Needs material from zolosolo.
2. **No avatar or banner yet.** The shield fallback is in place; the hero will read as more personal with his real images.
3. **Skill descriptions are written from his role titles,** not from his own words. He should confirm or rewrite the four lines in `SKILLS` in `js/main.js`.
4. **No real-time 3D.** A deliberate trade for load speed on phones; the award sites still win on spectacle.
5. **Not tested on physical phones or in Safari.** Only headless Chromium was available.
6. **Link preview needs one edit after hosting:** the `og:image` address must be made absolute for Discord to show the card.
