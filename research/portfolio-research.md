# Portfolio research for zolosolo's site

December 2026. Twelve sites looked at; only findings that change the build are kept.

**How far to trust this.** The session's network blocked most live sites. Evidence level is marked per site: **[source]** = read from the site's own HTML or code, **[listing]** = award listings, studio write-ups and search summaries only. Nothing here was watched moving in a browser, so no timing below is a measurement unless it came out of source code.

## Award-level personal portfolios

| Site | What works | What's weak |
|---|---|---|
| **Bruno Simon**, bruno-simon.com. Awwwards Developer Award, SOTD/SOTM early 2026. **[source]** open repo `folio-2025`: Three.js WebGPU, Rapier, GSAP. | The loader is the reveal: a progress ring becomes the start control. A `#skip` path runs the intro 4x faster. Tight motion vocabulary in the code: about 0.3 s hovers, 1 to 2 s scene changes, `power2.inOut` for moves, `back`/`elastic` only for arrivals. Loads 4 assets, paints, then 40 in parallel. | Nothing renders without JS and a GPU, no `<noscript>`. Phone users reported load freezes of about 30 s. No headline or HTML call to action; contact is a Discord modal inside a game. |
| **Dylan Brouwer**, dylanbrouwer.design. Awwwards SOTD Feb 2026. **[listing]** Webflow, GSAP ScrollTrigger and Flip. | Hero is one positioning sentence: role, what, for whom ("Sites that move"). Projects carry proof inline (award tags per project). | One contact channel (an email). Two live domains with identical copy. |
| **Glenn Catteeuw**, glenncatteeuw.com. Awwwards SOTD + Developer Award 2026. **[listing]** WebGL, Three.js. | Title states the role plus availability. Case pages list his role tags and collaborators; one real outcome number ("2,500+ early signups"). | Availability month goes stale. A game and extra pages add weight. Contact not findable in indexed text. |
| **Nicola Romei**, nicolaromei.com. Awwwards SOTD Feb 2026. **[listing]** Webflow, GSAP SplitText, video and audio backgrounds. | Masked line-by-line text reveals, one global parallax setup reused everywhere. | Concept names ("The Artboard", "The Archive") replace plain navigation. No numbers at all. |

## Roblox developer, tester and designer portfolios

| Site | What works | What's weak |
|---|---|---|
| **httpDerpyy** (scripter), httpderpyy.github.io. **[source]** one 100 KB HTML file, dev build of React plus in-browser Babel. | The strongest in the niche: giant count-up of total visits as the hero, per-studio impact tiles (+37% CCU), a reduced-motion rule. | No name on the first screen. The "87.3B+" total folds in a whole game's visits with his share unexplained. The Discord card says "Add on Discord" but is a plain `div`: no link, no copy. Heavy JS for a static page. |
| **Enhancing UX / Ivory** (UI designer and QA tester), enhanceux.carrd.co. **[source]** Carrd, 13 font families. | Names each studio tested for, with paid/volunteer notes. | No name in the hero. QA work is long first-person prose (bans, team drama); stats buried in sentences; a "more coming soon" placeholder; Discord tag is plain text inside About. |
| **Baum** (scripter), baumchen.carrd.co. **[source]** Carrd. | Clear list of systems he can build, each with a clip. | One text block split by `---` lines, so no hierarchy. No shipped games, no numbers. Contact is a Discord tag at the very bottom. |
| **cjhatter** (scripter, anime games), cjhatter.carrd.co. **[source]** Carrd, zero images. | Name fills the first screen. | Every proof point is an outbound link; no numbers, dates or role labels. |
| **ColdCr4ft** (QA lead), DevForum thread. **[source]** | Role per project stated plainly ("The Wave: QA Lead"); "QA Lead for 1,000+ testers". | Stock forum template; says nothing about what was tested or found. |

Niche pattern: the DevForum skeleton (About, Skills, Showcase, Contact) on one dark page, Carrd fade-ins as the only motion, one inflated headline number, Discord as plain text. None of the four personal sites puts name, role and a call to action together on the first screen. None has clipboard code.

## Medieval and fantasy sites

| Site | What works | What's weak |
|---|---|---|
| **The Pendragon Cycle**, pendragoncycle.com. Awwwards SOTD + Typography Honors Jan 2026, Webby 2026. **[listing]** Next.js, WebGL. | Two-colour palette (near-black `#262626`, warm stone `#9C8E7D`). The mood comes from light, fog and particles, not from parchment clip-art. Bold display type for titles only. Each section composed as one "shot" with one focal point. | An enable-audio gate before any content. WebGL-only. |
| **Amazon New World lore map**, Immersive Garden. Awwwards SOTD 2021. **[listing]** WebGL. | A diegetic object (the map) is the navigation. | Hover-led interaction does not carry to touch; dense markers. |
| **The Nosam Chronicles**, thenosamchronicles.com. Awwwards nominee 2026. **[listing]** WordPress. | Dark ground, cream and one gold: fantasy on an ordinary stack. | Nominee only; convention and events pages dilute the world. |

Takeaway for the theme: fantasy reads as premium when the palette is narrow, the display face is kept large and rare, and ornament is sparse and repeated. It reads as kitsch when blackletter runs small, text sits low-contrast on texture, and every block gets its own decoration.

## What we'll do better

1. **Name, exact role and one action on the first screen.** No Roblox site studied does all three.
2. **Contact that works in one click:** a direct Discord profile link plus a copy-username button with visible and screen-reader confirmation. Nobody in the niche has clipboard code.
3. **Honest numbers.** The headline total is labelled "combined Discord membership across the servers he works on", dated, and computed from the same array that draws the cards, so it cannot drift or inflate like the 87B example.
4. **Every game is a card with role, size and one action,** sorted biggest first, with a bar showing its size against the largest server and a gold seal where he leads. Proof sits on the page instead of behind outbound links.
5. **Content does not depend on the CDN.** Text and cards render from local files; GSAP and Lenis only add motion. If the CDN is blocked, the site is still complete (Bruno Simon and Pendragon show nothing without their engines).
6. **The intro is the reveal and never a wait:** CSS-driven gate, under 1.5 s, any key, click or scroll skips it, shown once per visit, no audio gate.
7. **A fraction of the weight:** two self-hosted font files, two small texture tiles, inline SVG art. Target under 300 KB before the client's own images, against 100 KB of HTML plus dev React and Babel, or 13 font families.
8. **One motion vocabulary,** taken from the best-engineered site studied: about 0.25 s hovers, 0.8 s reveals, 1 to 1.3 s scene moves, one ease-out family, transform and opacity only.
9. **Readable medieval.** Blackletter only for headings at 24 px and up; body in Cormorant Garamond on flat parchment or stone panels at WCAG AA contrast; palette held to violet stone, magenta and gold, with gold reserved for Lead.
10. **Themed rooms with plain labels.** Each room name carries a plain subtitle (Stats, Experience, Skills, Contact) so the concept never hides the navigation, the Romei problem.
11. **His own heraldry.** The spider lily from his banner is redrawn as an original charge and used on banners, shield and hero, so the castle is his and not a stock one.
12. **Measured accessibility and speed:** Lighthouse 90+ on mobile for performance and accessibility, reduced-motion fallback to fades, keyboard focus states on everything clickable.

## What the research says we cannot match yet

Award sites win on real-time 3D spectacle; this build deliberately trades that for load speed and reach on phones. The stronger gap is evidence: the best portfolios show an outcome per project. A tester and balancer's equivalent is a sample bug report, a before/after balance change, or a line from a game owner. That needs material from the client.
