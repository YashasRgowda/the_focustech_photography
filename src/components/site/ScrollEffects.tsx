"use client";

// Scroll-driven effects on server-rendered markup:
//  - [data-reveal]        → gets .is-in when it scrolls into view (styles in globals.css)
//  - [data-parallax="k"]  → moves at k × the scroll speed while near the top of the page (hero)
//  - [data-parallax-img]  → drifts inside its frame as the frame crosses the viewport
// These elements keep a constant className in React, so the classes/styles set here are never overwritten.
import { useEffect } from "react";

export function ScrollEffects() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const layers = Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]"));
    const imgs = Array.from(document.querySelectorAll<HTMLElement>("[data-parallax-img]"));
    let ticking = false;
    const update = () => {
      ticking = false;
      const vh = window.innerHeight;
      const y = window.scrollY;
      layers.forEach((el) => {
        if (y > vh * 1.3) return;
        el.style.transform = `translate3d(0, ${(y * parseFloat(el.dataset.parallax || "0.15")).toFixed(1)}px, 0)`;
      });
      imgs.forEach((img) => {
        const frame = img.parentElement;
        if (!frame) return;
        const box = frame.getBoundingClientRect();
        if (box.bottom < -50 || box.top > vh + 50) return;
        const progress = (box.top + box.height / 2 - vh / 2) / (vh / 2 + box.height / 2); // -1 → 1
        img.style.transform = `translate3d(0, ${(progress * box.height * 0.055).toFixed(1)}px, 0) scale(1.12)`;
      });
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return null;
}
