/* =====================================================================
   EDIT HERE. Every game on the site comes from this one array.

   name     the game's name
   roles    his roles there. Any role that starts with "Lead" earns the gold seal.
   members  Discord members, as a plain number (12500, not "12.5k")
   invite   the Discord invite link behind the "Join" seal

   Order does not matter: the page sorts biggest first and works out the
   totals in the Great Hall from these numbers.
   ===================================================================== */
const GAMES = [
  { name: "Shinto CC",         roles: ["Staff"],                                              members: 23000, invite: "https://discord.gg/NA77cbdBa" },
  { name: "Anime Conquest",    roles: ["Tester"],                                             members: 22000, invite: "https://discord.com/invite/animeconquest" },
  { name: "Shoujen",           roles: ["Tester", "Balancer", "Concept Team"],                 members: 12500, invite: "https://discord.gg/AF9VaTXPB" },
  { name: "Hunter x Affinity", roles: ["Lead Balance", "Staff", "Tester", "Concept Team"],    members: 5500,  invite: "https://discord.gg/cNzWnBPsb" },
  { name: "Anime Card Duels",  roles: ["Tester"],                                             members: 4400,  invite: "https://discord.gg/XJ3VUCPB5" },
  { name: "Soulkai",           roles: ["Lead Balance"],                                       members: 1400,  invite: "https://discord.gg/6hj3xP9ek" },
  { name: "Zero Trigger",      roles: ["Staff", "Tester"],                                    members: 1200,  invite: "https://discord.gg/Ha5eWPfep" },
  { name: "Warring States",    roles: ["Tester"],                                             members: 431,   invite: "https://discord.gg/acRnwYdw" },
  { name: "Yoshoku",           roles: ["Balancer"],                                           members: 311,   invite: "https://discord.gg/KjzdYNeuX" }
];

/* Profile details. The avatar and banner are looked for in this order;
   if neither file exists the heraldic shield and violet sky stay in place. */
const PROFILE = {
  discordTag: "@zolosolo232",
  discordUrl: "https://discord.com/users/1515715060608143511",
  countedOn: "December 2026",
  avatar: ["assets/avatar.webp", "assets/avatar.png"],
  banner: ["assets/banner.webp", "assets/banner.png"]
};

/* The four skills. "match" picks out the games where a role names that skill. */
const SKILLS = [
  { title: "Balancing",       icon: "i-scales", match: /balanc/i,  line: "Tunes damage, cooldowns and scaling so no single build decides every fight." },
  { title: "Playtesting",     icon: "i-target", match: /test/i,    line: "Plays new builds before release and reports what breaks, stalls or feels unfair." },
  { title: "Concept design",  icon: "i-quill",  match: /concept/i, line: "Proposes abilities, units and modes that fit the systems a game already has." },
  { title: "Community staff", icon: "i-key",    match: /staff/i,   line: "Helps run the servers: answers players, keeps order, passes feedback to the developers." }
];

/* ===================================================================== */

(() => {
  "use strict";

  const $ = (sel, root = document) => root.querySelector(sel);
  const SVG_NS = "http://www.w3.org/2000/svg";

  const el = (tag, cls, text) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = text;
    return node;
  };
  const icon = (id, viewBox, cls) => {
    const svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("viewBox", viewBox);
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");
    if (cls) svg.setAttribute("class", cls);
    const use = document.createElementNS(SVG_NS, "use");
    use.setAttribute("href", "#" + id);
    svg.appendChild(use);
    return svg;
  };

  const isLead = (role) => /^lead\b/i.test(role);
  const fullNumber = (n) => n.toLocaleString("en-US");
  const shortNumber = (n) => (n < 1000 ? String(n) : (n / 1000).toFixed(n % 1000 ? 1 : 0) + "k");
  const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII", "XIV", "XV", "XVI"];
  const listNames = (names) => names.join(" · ");

  const games = GAMES.slice().sort((a, b) => b.members - a.members);
  const total = games.reduce((sum, g) => sum + g.members, 0);
  const biggest = games.length ? games[0].members : 1;
  const leadGames = games.filter((g) => g.roles.some(isLead));

  /* ---------- Great Hall: three standards ---------- */
  function renderTally() {
    const list = $("#tally");
    if (!list) return;
    const roundedTotal = Math.floor(total / 1000) * 1000;
    const stats = [
      { value: roundedTotal, suffix: "+", label: "community members", sub: "across the servers he works on", main: true },
      { value: games.length, suffix: "", label: games.length === 1 ? "anime game" : "anime games", sub: "on Roblox" },
      { value: leadGames.length, suffix: "", label: leadGames.length === 1 ? "lead role" : "lead roles", sub: listNames(leadGames.map((g) => g.name)) }
    ];
    stats.forEach((s) => {
      const li = el("li", "standard" + (s.main ? " standard--main" : ""));
      const sway = el("div", "standard__sway");
      const cloth = el("div", "standard__cloth");
      const field = el("div", "standard__field");
      field.appendChild(icon("lily", "0 0 100 104", "standard__emblem"));

      const p = el("p");
      const num = el("span", "standard__num", fullNumber(s.value) + s.suffix);
      num.setAttribute("aria-hidden", "true");
      num.dataset.count = s.value;
      num.dataset.suffix = s.suffix;
      p.append(num, el("span", "visually-hidden", fullNumber(s.value) + s.suffix + " "), el("span", "standard__label", s.label));
      field.append(p, el("p", "standard__sub", s.sub));

      cloth.appendChild(field);
      sway.append(el("div", "standard__rod"), cloth);
      li.appendChild(sway);
      list.appendChild(li);
    });

    const note = "Combined Discord membership of all " + games.length + " servers, counted " + PROFILE.countedOn +
      ". Some members will be in more than one server.";
    const noteEl = $("#tally-note");
    if (noteEl) noteEl.textContent = note;
    const foot = $("#footer-note");
    if (foot) foot.textContent = "member counts as of " + PROFILE.countedOn;
  }

  /* ---------- Armory: one parchment card per game ---------- */
  function renderCards() {
    const list = $("#cards");
    if (!list) return;
    games.forEach((g, i) => {
      const lead = g.roles.some(isLead);
      const li = el("li", "card" + (lead ? " card--lead" : ""));
      const inner = el("div", "card__inner");
      const sheet = el("article", "card__sheet");

      const rank = el("p", "card__rank", "· " + (ROMAN[i] || i + 1) + " ·");
      rank.setAttribute("aria-hidden", "true");
      const name = el("h3", "card__name", g.name);

      const roles = el("ul", "roles");
      roles.setAttribute("aria-label", "Roles");
      g.roles.slice().sort((a, b) => isLead(b) - isLead(a)).forEach((r) => {
        roles.appendChild(el("li", "role" + (isLead(r) ? " role--lead" : ""), r));
      });

      const foot = el("div", "card__foot");
      const members = el("p", "card__members");
      const strong = el("strong", null, shortNumber(g.members));
      strong.title = fullNumber(g.members) + " members";
      members.append(strong, " members");
      const bar = el("div", "card__bar");
      bar.setAttribute("aria-hidden", "true");
      const fill = el("span");
      const share = Math.max(g.members / biggest, 0.015).toFixed(4);
      fill.dataset.share = share;
      fill.style.transform = "scaleX(" + share + ")";
      bar.appendChild(fill);
      foot.append(members, bar);

      sheet.append(rank, name, roles, foot);

      const seal = el("a", "seal" + (lead ? " seal--gold" : ""));
      seal.href = g.invite;
      seal.target = "_blank";
      seal.rel = "noopener noreferrer";
      seal.setAttribute("aria-label", "Join the " + g.name + " Discord server (opens in a new tab)");
      const wax = document.createElementNS(SVG_NS, "svg");
      wax.setAttribute("viewBox", "0 0 100 100");
      wax.setAttribute("aria-hidden", "true");
      wax.setAttribute("focusable", "false");
      [["seal__shadow", "translate(2 5)"], ["seal__wax", ""]].forEach(([cls, tf]) => {
        const use = document.createElementNS(SVG_NS, "use");
        use.setAttribute("href", "#wax");
        use.setAttribute("class", cls);
        if (tf) use.setAttribute("transform", tf);
        wax.appendChild(use);
      });
      seal.append(wax, el("span", "seal__txt", "Join"));

      const pin = el("span", "card__pin");
      pin.setAttribute("aria-hidden", "true");
      inner.append(sheet, seal, pin);
      li.appendChild(inner);
      list.appendChild(li);
    });
  }

  /* ---------- The Scroll: skills, each tied to the games it was used on ---------- */
  function renderSkills() {
    const list = $("#skill-list");
    if (!list) return;
    SKILLS.forEach((s) => {
      const where = games.filter((g) => g.roles.some((r) => s.match.test(r)));
      const li = el("li", "skill");
      const seal = el("div", "skill__seal");
      seal.setAttribute("aria-hidden", "true");
      seal.append(icon("wax", "0 0 100 100"), icon(s.icon, "0 0 24 24"));
      const body = el("div");
      body.append(el("h3", null, s.title), el("p", null, s.line));
      if (where.length) {
        const p = el("p", "skill__where");
        p.append(el("b", null, where.length + (where.length === 1 ? " game" : " games")), ": " + listNames(where.map((g) => g.name)));
        body.appendChild(p);
      }
      li.append(seal, body);
      list.appendChild(li);
    });
  }

  /* ---------- Avatar and banner: use the files if they exist, keep the shield if not ---------- */
  function loadFirst(candidates, img) {
    if (!img || !candidates || !candidates.length) return;
    const queue = candidates.slice();
    const probe = new Image();
    const next = () => {
      const src = queue.shift();
      if (!src) return;
      probe.src = src;
    };
    probe.onload = () => {
      img.src = probe.src;
      img.hidden = false;
      img.classList.add("is-loaded");
    };
    probe.onerror = next;
    next();
  }

  /* ---------- Contact: copy the username ---------- */
  function setupContact() {
    const dm = $("#dm-link");
    if (dm) dm.href = PROFILE.discordUrl;
    const btn = $("#copy-btn"), label = $("#copy-label"), status = $("#copy-status");
    if (!btn || !label) return;
    const idle = "Copy " + PROFILE.discordTag;
    label.textContent = idle;
    let timer;

    const fallbackCopy = (text) => {
      const ta = el("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.cssText = "position:fixed;top:0;left:0;opacity:0";
      document.body.appendChild(ta);
      ta.select();
      let ok = false;
      try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
      ta.remove();
      return ok;
    };
    const done = (ok) => {
      clearTimeout(timer);
      btn.classList.toggle("is-copied", ok);
      label.textContent = ok ? "Copied" : PROFILE.discordTag;
      if (status) status.textContent = ok
        ? PROFILE.discordTag + " is on your clipboard. Paste it into Discord's Add Friend box."
        : "Copy did not work here. His username is " + PROFILE.discordTag + ".";
      timer = setTimeout(() => {
        btn.classList.remove("is-copied");
        label.textContent = idle;
      }, 2600);
    };
    btn.addEventListener("click", () => {
      btn.style.minWidth = btn.offsetWidth + "px"; /* keep the button from shrinking when its label changes */
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(PROFILE.discordTag).then(() => done(true), () => done(fallbackCopy(PROFILE.discordTag)));
      } else {
        done(fallbackCopy(PROFILE.discordTag));
      }
    });
  }

  /* ---------- Looping decoration only animates while its section is on screen ---------- */
  function watchSections() {
    const sections = document.querySelectorAll("main > section");
    if (!("IntersectionObserver" in window)) {
      sections.forEach((s) => s.classList.add("in-view"));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => e.target.classList.toggle("in-view", e.isIntersecting));
    }, { rootMargin: "80px 0px" });
    sections.forEach((s) => io.observe(s));
  }

  renderTally();
  renderCards();
  renderSkills();
  setupContact();
  watchSections();
  loadFirst(PROFILE.avatar, $(".crest__avatar"));
  /* the banner is decoration behind the castle: fetch it once the page is idle */
  const idle = window.requestIdleCallback || ((fn) => setTimeout(fn, 300));
  idle(() => loadFirst(PROFILE.banner, $(".hero__banner")));
})();
