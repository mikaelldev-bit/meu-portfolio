(() => {
  "use strict";
  const root = document.documentElement;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const revealItems = [...document.querySelectorAll(".reveal")];
  const staggerGroups = [
    [...document.querySelectorAll(".experience-row")],
    [...document.querySelectorAll(".education-list > div")],
    [...document.querySelectorAll(".skill-tags > span")]
  ].filter(group => group.length);

  const footerLabel = document.querySelector(".site-footer span");
  if (footerLabel) footerLabel.textContent = `PORTFÓLIO PESSOAL · ${new Date().getFullYear()}`;

  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach(item => item.classList.add("visible"));
    staggerGroups.flat().forEach(item => item.classList.add("motion-in"));
    return;
  }

  root.classList.add("motion-ready");
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });

  revealItems.forEach((item, index) => {
    const explicitDelay = Number(item.dataset.delay || 0);
    item.style.setProperty("--reveal-delay", `${explicitDelay || (index % 3) * 65}ms`);
    revealObserver.observe(item);
  });

  const staggerObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const siblings = [...entry.target.parentElement.children].filter(el =>
        el.matches(".experience-row, .education-list > div, .skill-tags > span")
      );
      const index = siblings.indexOf(entry.target);
      entry.target.style.transitionDelay = `${Math.max(0, index) * 75}ms`;
      entry.target.classList.add("motion-in");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.08, rootMargin: "0px 0px -5% 0px" });
  staggerGroups.flat().forEach(item => staggerObserver.observe(item));

  let ticking = false;
  const heroWord = document.querySelector(".hero-word");
  const updateScrollEffects = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollable > 0 ? window.scrollY / scrollable : 0;
    root.style.setProperty("--scroll-progress", String(Math.min(1, Math.max(0, progress))));
    if (heroWord) heroWord.style.setProperty("--hero-scroll", `${Math.min(window.scrollY * 0.12, 70)}px`);
    ticking = false;
  };
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(updateScrollEffects);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  updateScrollEffects();
})();
