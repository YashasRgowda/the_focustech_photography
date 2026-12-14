"use client";

// The hero's silent film loop. It only starts once the intro has played (so the poster carries the
// first impression), skips data-saver / 2G connections and reduced-motion users, picks the 720p file
// on small screens, and pauses while off-screen or while a film is playing.
import { useEffect, useRef } from "react";
import { HERO_POSTER } from "@/data/site";
import { useSite } from "@/components/site/SiteProvider";

const SOURCES = { small: "/video/hero-720.mp4", large: "/video/hero-1080.mp4" };

type NetworkInformation = { saveData?: boolean; effectiveType?: string };

export function HeroVideo() {
  const { ready, film } = useSite();
  const ref = useRef<HTMLVideoElement>(null);
  const inView = useRef(true);
  const filmOpen = useRef(false);

  useEffect(() => {
    const video = ref.current;
    if (!ready || !video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const conn = (navigator as Navigator & { connection?: NetworkInformation }).connection;
    if (conn && (conn.saveData || /2g/.test(conn.effectiveType || ""))) return;

    if (!video.getAttribute("src")) {
      video.src = window.matchMedia("(max-width: 900px)").matches ? SOURCES.small : SOURCES.large;
      video.load();
    }
    const tryPlay = () => {
      if (!filmOpen.current) video.play()?.catch(() => {});
    };
    tryPlay();
    const io = new IntersectionObserver(
      ([entry]) => {
        inView.current = entry.isIntersecting;
        if (entry.isIntersecting) tryPlay();
        else video.pause();
      },
      { threshold: 0.02 },
    );
    io.observe(video);
    return () => io.disconnect();
  }, [ready]);

  useEffect(() => {
    filmOpen.current = film !== null;
    const video = ref.current;
    if (!video || !video.getAttribute("src")) return;
    if (film) video.pause();
    else if (inView.current) video.play()?.catch(() => {});
  }, [film]);

  return (
    <video
      ref={ref}
      className="size-full object-cover"
      muted
      loop
      playsInline
      preload="none"
      poster={HERO_POSTER}
      aria-hidden="true"
    />
  );
}
