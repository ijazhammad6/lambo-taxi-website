/* ============================================================
   Lambo Taxi — "The Arrival"
   GSAP intro cinematic + scroll motion
   ============================================================ */
(function () {
  "use strict";

  gsap.registerPlugin(ScrollTrigger);

  const nav = document.getElementById("nav");
  const heroImg = document.querySelector(".hero-img");
  const bloom = document.querySelector(".hero-bloom");
  const kicker = document.querySelector(".hero-kicker");
  const sub = document.querySelector(".hero-sub");
  const cta = document.querySelector(".hero-cta");
  const hint = document.querySelector(".scroll-hint");

  // Nav: solid once you leave the top; auto-hide on scroll down, reveal on scroll up
  ScrollTrigger.create({
    start: "top -20",
    end: 99999,
    onUpdate: (self) => {
      const y = self.scroll();
      nav.classList.toggle("scrolled", y > 20);
      if (y > 320 && self.direction === 1) nav.classList.add("nav-hidden");
      else nav.classList.remove("nav-hidden");
    },
  });

  // Thin scroll-progress bar — scrubbed to scroll position
  gsap.to(".scroll-progress i", {
    scaleX: 1,
    ease: "none",
    scrollTrigger: { start: 0, end: "max", scrub: 0.25 },
  });

  const copyBits = [kicker, sub, cta].filter(Boolean);

  const mm = gsap.matchMedia();

  // ---- Full motion (no reduced-motion preference) ----
  mm.add("(prefers-reduced-motion: no-preference)", () => {
    // starting state — car sunk in darkness
    gsap.set(heroImg, { scale: 1.14, filter: "brightness(0.18) saturate(0.7)" });
    gsap.set(copyBits, { opacity: 0, y: 26 });
    gsap.set(hint, { opacity: 0 });

    const intro = gsap.timeline({ defaults: { ease: "power3.out" }, delay: 0.25 });

    // 1) the car emerges from the dark
    intro.to(heroImg, {
      scale: 1.0,
      filter: "brightness(1) saturate(1)",
      duration: 1.7,
      ease: "power2.out",
    });

    // 2) the Y-signature headlights ignite — a yellow bloom flash
    intro.to(bloom, { opacity: 0.95, duration: 0.18, ease: "power1.out" }, 0.55);
    intro.to(bloom, { opacity: 0.4, duration: 0.9, ease: "power2.out" }, ">-0.02");

    // 3) the words resolve
    intro.to(kicker, { opacity: 1, y: 0, duration: 0.6 }, 0.75);
    intro.from(".hero-title .line-in", { yPercent: 110, duration: 0.95, stagger: 0.12, ease: "power4.out" }, 0.85);
    intro.to(sub, { opacity: 1, y: 0, duration: 0.7 }, 1.5);
    intro.to(cta, { opacity: 1, y: 0, duration: 0.6 }, 1.7);
    intro.to(hint, { opacity: 1, duration: 0.6 }, 1.9);

    // ---- Scroll parallax on the hero ----
    gsap.to(heroImg, {
      yPercent: 12,
      scale: 1.08,
      ease: "none",
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
    });
    gsap.to(".hero-copy", {
      yPercent: -18,
      opacity: 0,
      ease: "none",
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
    });
    gsap.to(hint, {
      opacity: 0,
      ease: "none",
      scrollTrigger: { trigger: ".hero", start: "top top", end: "8% top", scrub: true },
    });

    // ---- Statement proofs reveal ----
    gsap.from(".proof", {
      opacity: 0,
      y: 40,
      duration: 0.7,
      stagger: 0.12,
      ease: "power3.out",
      scrollTrigger: { trigger: ".proofs", start: "top 80%" },
    });
    gsap.from([".statement-lead", ".statement-title", ".statement-body"], {
      opacity: 0,
      y: 30,
      duration: 0.8,
      stagger: 0.1,
      ease: "power3.out",
      scrollTrigger: { trigger: ".statement", start: "top 72%" },
    });

    // ---- App showcase reveal ----
    gsap.from(".app-copy > *", {
      opacity: 0, y: 30, duration: 0.7, stagger: 0.08, ease: "power3.out",
      scrollTrigger: { trigger: ".app", start: "top 72%" },
    });
    gsap.from(".app-phone-wrap", {
      opacity: 0, y: 48, scale: 0.96, duration: 0.9, ease: "power3.out",
      scrollTrigger: { trigger: ".app", start: "top 72%" },
    });

    // ---- How it works reveal ----
    gsap.from(".steps-title", {
      opacity: 0, y: 30, duration: 0.7, ease: "power3.out",
      scrollTrigger: { trigger: ".steps", start: "top 78%" },
    });
    gsap.from(".step", {
      opacity: 0, y: 36, duration: 0.7, stagger: 0.12, ease: "power3.out",
      scrollTrigger: { trigger: ".steps-row", start: "top 84%" },
    });

    // ---- Inside the Urus: parallax + reveal ----
    gsap.set(".inside-img", { scale: 1.16 });
    gsap.fromTo(
      ".inside-img",
      { yPercent: -7 },
      { yPercent: 7, ease: "none", scrollTrigger: { trigger: ".inside", start: "top bottom", end: "bottom top", scrub: true } }
    );
    gsap.from(".inside-copy > *", {
      opacity: 0, y: 32, duration: 0.8, stagger: 0.1, ease: "power3.out",
      scrollTrigger: { trigger: ".inside", start: "top 66%" },
    });

    // ---- Drive with us reveal ----
    gsap.from(".drive-media", {
      opacity: 0, x: -40, duration: 0.8, ease: "power3.out",
      scrollTrigger: { trigger: ".drive", start: "top 72%" },
    });
    gsap.from(".drive-copy > *", {
      opacity: 0, y: 28, duration: 0.7, stagger: 0.08, ease: "power3.out",
      scrollTrigger: { trigger: ".drive", start: "top 70%" },
    });

    // ---- FAQ reveal ----
    gsap.from(".faq-head, .faq-item", {
      opacity: 0, y: 26, duration: 0.6, stagger: 0.07, ease: "power3.out",
      scrollTrigger: { trigger: ".faq", start: "top 80%" },
    });

    // ---- Download CTA reveal + background drift ----
    gsap.from(".get-inner > *", {
      opacity: 0, y: 30, duration: 0.8, stagger: 0.1, ease: "power3.out",
      scrollTrigger: { trigger: ".get", start: "top 76%" },
    });
    gsap.to(".get-bg", {
      yPercent: -12, ease: "none",
      scrollTrigger: { trigger: ".get", start: "top bottom", end: "bottom top", scrub: true },
    });

    return () => {
      gsap.set([heroImg, ...copyBits, ".hero-title .line-in", hint, bloom, ".hero-copy"], { clearProps: "all" });
    };
  });

  // ---- Reduced motion — show everything, no cinematics ----
  mm.add("(prefers-reduced-motion: reduce)", () => {
    gsap.set(copyBits, { opacity: 1, y: 0 });
    gsap.set(heroImg, { clearProps: "all" });
    gsap.set(bloom, { opacity: 0.4 });
    gsap.set(hint, { opacity: 1 });
  });

  // keep positions correct once the hero image has fully loaded
  if (heroImg && !heroImg.complete) {
    heroImg.addEventListener("load", () => ScrollTrigger.refresh());
  }
  window.addEventListener("load", () => ScrollTrigger.refresh());
})();
