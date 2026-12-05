# zolosolo · castle portfolio

A static site: HTML, CSS and JavaScript, no build step. Upload this folder as it is.

## Put it online

- **Netlify:** drag this folder onto https://app.netlify.com/drop.
- **GitHub Pages:** put the contents of this folder in a repository, then Settings → Pages → Deploy from a branch.

It must be served over http(s). Opening `index.html` straight from disk works too, but the copy button then uses its older fallback.

## Change the games

Open `js/main.js`. The `GAMES` array at the top is the only place game data lives:

```js
{ name: "Shinto CC", roles: ["Staff"], members: 23000, invite: "https://discord.gg/NA77cbdBa" },
```

- The page sorts biggest first and recalculates the Great Hall totals and the Skills lists by itself.
- A role that starts with `Lead` gives that card the gold seal.
- When you update member counts, also update `countedOn` in `PROFILE` just below.

## Add the avatar and banner

Drop the two files into `assets/`:

- `assets/avatar.webp` (or `avatar.png`): square, about 400 × 400 px. It is cropped to the shield.
- `assets/banner.webp` (or `banner.png`): about 1600 px wide. It shows faintly behind the castle.

No code change is needed. Until the files exist the site shows the heraldic "ZS" shield and the violet sky. WebP is preferred: keep the avatar under 60 KB and the banner under 250 KB so the folder stays well below 1.5 MB (https://squoosh.app converts in the browser).

## Link preview (Discord, X)

`assets/img/share.jpg` is the preview card. Discord needs a full address for it, so once the site has its URL, edit this line in `index.html`:

```html
<meta property="og:image" content="https://YOUR-SITE/assets/img/share.jpg">
```

## What loads from where

- GSAP, ScrollTrigger and Lenis load from the jsDelivr CDN (pinned versions) and only add motion. If the CDN is blocked, the page still shows everything.
- Fonts (UnifrakturCook, Cormorant Garamond, both SIL Open Font License) are in `assets/fonts/`.
- All artwork (castle, shield, banners, seals, raven, stone and parchment textures) was made for this site.
