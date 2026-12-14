"use client";

// Opening curtain. Shown (via the `loading:` variant) while <html> has .is-loading, which an inline
// script in the layout sets before first paint. Once the hero poster and fonts are in (or after
// 2.6s at most, and never before 1.25s), it wipes away and the intro choreography plays.
import clsx from "clsx";
import { useEffect, useState } from "react";
import { HERO_POSTER } from "@/data/site";
import { useSite } from "./SiteProvider";

const MIN_MS = 1250;
const MAX_WAIT_MS = 2600;

export function Loader() {
  const { markReady } = useSite();
  const [phase, setPhase] = useState<"loading" | "leaving" | "gone">("loading");

  useEffect(() => {
    let cancelled = false;
    const timers: number[] = [];
    const poster = new Promise<void>((resolve) => {
      const img = new Image();
      img.onload = img.onerror = () => resolve();
      img.src = HERO_POSTER;
    });
    const fonts = document.fonts?.ready ?? Promise.resolve();
    Promise.race([Promise.all([poster, fonts]), new Promise((r) => timers.push(window.setTimeout(r, MAX_WAIT_MS)))]).then(() => {
      if (cancelled) return;
      // performance.now() counts from navigation start, so the curtain is up for at least MIN_MS overall
      const wait = Math.max(0, MIN_MS - performance.now());
      timers.push(
        window.setTimeout(() => {
          setPhase("leaving");
          const html = document.documentElement;
          html.classList.remove("is-loading");
          html.classList.add("is-ready");
          markReady();
          timers.push(window.setTimeout(() => setPhase("gone"), 1200));
        }, wait),
      );
    });
    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
    };
  }, [markReady]);

  if (phase === "gone") return null;
  const leaving = phase === "leaving";

  return (
    <div
      className={clsx(
        "fixed inset-0 z-120 place-items-center bg-night text-paper",
        leaving ? "grid animate-wipe" : "hidden loading:grid",
      )}
      aria-hidden="true"
    >
      <div className={clsx("grid justify-items-center gap-4", leaving && "animate-fade-out")}>
        <span className="[transform:translateY(14px)] font-serif text-[4rem] leading-none font-light tracking-[.08em] opacity-0 [animation:rise_1.2s_var(--ease-lux)_.1s_forwards]">
          FT
        </span>
        <span className="pl-[.55em] font-sans text-[.62rem] leading-none font-medium tracking-[.55em] text-gold-2 uppercase opacity-0 [animation:rise_1.2s_var(--ease-lux)_.3s_forwards]">
          The FocusTech
        </span>
        <span className="mt-3 h-px w-[120px] overflow-hidden bg-paper/14">
          <span className="block h-full origin-left [transform:scaleX(0)] bg-gold-2 animate-bar" />
        </span>
      </div>
    </div>
  );
}
