/* Motion layer. GSAP + ScrollTrigger + Lenis arrive from the CDN; if any of
   them is missing the page stays fully readable and this file does nothing.
   Rule: only transform and opacity are animated. */
(() => {
  "use strict";

  const gsap = window.gsap, ScrollTrigger = window.ScrollTrigger, Lenis = window.Lenis;
  if (!gsap || !ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);

  const root = document.documentElement;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const $$ = (sel) => gsap.utils.toArray(sel);

  /* shared vocabulary */
  const EASE = "power3.out";
  const DUR = reduce ? 0.45 : 0.85;
  const RISE = reduce ? 0 : 34;

  /* ---------- smooth scrolling ---------- */
  let lenis = null;
  if (Lenis && !reduce) {
    lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);

    document.addEventListener("click", (e) => {
      const link = e.target.closest && e.target.closest('a[href^="#"]');
      if (!link || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const id = link.getAttribute("href");
      const target = id.length > 1 && document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      /* Lenis already honours the CSS scroll-padding-top, so no extra header offset here */
      lenis.scrollTo(target.id === "gatehouse" ? 0 : target, {
        duration: 1.25,
        easing: (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
        onComplete: () => {
          if (target.matches("[tabindex]")) target.focus({ preventScroll: true });
          history.replaceState(null, "", id);
        }
      });
    });
  }

  /* ---------- scroll progress and current room in the nav ---------- */
  gsap.to(".progress__bar", { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } });
  $$(".nav__list a").forEach((link) => {
    const section = document.querySelector(link.getAttribute("href"));
    if (!section) return;
    ScrollTrigger.create({
      trigger: section, start: "top 55%", end: "bottom 55%",
      onToggle: (self) => { if (self.isActive) link.setAttribute("aria-current", "true"); else link.removeAttribute("aria-current"); }
    });
  });

  /* ---------- hero parallax (scroll, plus a light pointer drift on desktop) ---------- */
  if (!reduce) {
    const scrub = { trigger: ".hero", start: "top top", end: "bottom top", scrub: true };
    gsap.to(".hero__sky", { yPercent: 7, ease: "none", scrollTrigger: scrub });
    gsap.to(".hero__moon", { y: 150, ease: "none", scrollTrigger: scrub });
    gsap.to(".hero__far", { y: 90, ease: "none", scrollTrigger: scrub });
    gsap.to(".hero__castle", { y: 44, ease: "none", scrollTrigger: scrub });
    gsap.to(".hero__lilies", { y: 14, ease: "none", scrollTrigger: scrub });
    gsap.to(".hero__content", {
      y: -70, opacity: 0, ease: "none",
      scrollTrigger: { trigger: ".hero", start: "top top", end: "62% top", scrub: true }
    });

    if (finePointer) {
      const hero = document.querySelector(".hero");
      const movers = $$(".hero [data-depth]").map((node) => ({
        depth: parseFloat(node.dataset.depth),
        x: gsap.quickTo(node, "x", { duration: 1, ease: EASE })
      }));
      hero.addEventListener("pointermove", (e) => {
        const nx = e.clientX / window.innerWidth - 0.5;
        movers.forEach((m) => m.x(nx * -38 * m.depth));
      });
      hero.addEventListener("pointerleave", () => movers.forEach((m) => m.x(0)));
    }
  }

  /* ---------- reveals ---------- */
  $$("[data-reveal]").forEach((node) => {
    gsap.from(node, { autoAlpha: 0, y: RISE, duration: DUR, ease: EASE, scrollTrigger: { trigger: node, start: "top 88%", once: true } });
  });

  /* standards drop in, then their numbers count up */
  const standards = $$(".standard");
  if (standards.length) {
    gsap.from(standards, {
      autoAlpha: 0, y: reduce ? 0 : -46, duration: reduce ? DUR : 1.1, ease: EASE, stagger: 0.12,
      scrollTrigger: { trigger: "#tally", start: "top 82%", once: true }
    });
    if (!reduce) {
      $$(".standard__num").forEach((num, i) => {
        const end = Number(num.dataset.count) || 0, suffix = num.dataset.suffix || "";
        const state = { v: 0 };
        const write = () => { num.textContent = Math.round(state.v).toLocaleString("en-US") + suffix; };
        gsap.to(state, {
          v: end, duration: end > 100 ? 2 : 1.2, ease: "power2.out", delay: 0.25 + i * 0.12, onUpdate: write,
          onStart: write, scrollTrigger: { trigger: "#tally", start: "top 82%", once: true }
        });
      });
    }
  }

  /* cards rise in rows; each size bar draws once its card has landed */
  const cards = $$(".card");
  if (cards.length) {
    gsap.set(cards, { autoAlpha: 0, y: RISE });
    if (!reduce) gsap.set(".card__bar span", { scaleX: 0 });
    ScrollTrigger.batch(cards, {
      start: "top 90%", once: true,
      onEnter: (batch) => {
        gsap.to(batch, { autoAlpha: 1, y: 0, duration: DUR, ease: EASE, stagger: 0.09, overwrite: true });
        if (reduce) return;
        batch.forEach((card, i) => {
          const fill = card.querySelector(".card__bar span");
          const share = parseFloat(fill.dataset.share) || 1;
          gsap.to(fill, { scaleX: share, duration: 1.1, ease: "power3.inOut", delay: 0.25 + i * 0.09 });
        });
      }
    });
  }

  /* the scroll unrolls */
  const sheet = document.querySelector(".parch-scroll__sheet");
  if (sheet) {
    const trigger = { trigger: "#parch-scroll", start: "top 80%", once: true };
    if (reduce) {
      gsap.from("#parch-scroll", { autoAlpha: 0, duration: DUR, ease: "none", scrollTrigger: trigger });
    } else {
      gsap.timeline({ scrollTrigger: trigger })
        .from(sheet, { yPercent: -100, duration: 1.3, ease: "power3.inOut" }, 0)
        .from(".parch-scroll__rod--foot", { y: () => -sheet.offsetHeight, duration: 1.3, ease: "power3.inOut" }, 0)
        .from(".skill", { autoAlpha: 0, y: 18, duration: 0.7, ease: EASE, stagger: 0.1 }, 0.75);
    }
  }

  /* the raven lands */
  gsap.from(".raven__bird", {
    autoAlpha: 0, x: reduce ? 0 : 70, y: reduce ? 0 : -50, rotation: reduce ? 0 : 10, duration: reduce ? DUR : 1.2, ease: EASE,
    scrollTrigger: { trigger: ".raven__perch", start: "top 85%", once: true }
  });

  /* ---------- torch-light cursor ---------- */
  if (finePointer && !reduce) {
    const light = document.querySelector(".torchlight");
    if (light) {
      const x = gsap.quickTo(light, "x", { duration: 0.55, ease: EASE });
      const y = gsap.quickTo(light, "y", { duration: 0.55, ease: EASE });
      window.addEventListener("pointermove", (e) => {
        x(e.clientX); y(e.clientY);
        light.classList.add("is-on");
      }, { passive: true });
      document.addEventListener("pointerleave", () => light.classList.remove("is-on"));
    }
  }

  /* layout can move when the web fonts land */
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => ScrollTrigger.refresh());
  root.classList.add("has-motion");
})();
