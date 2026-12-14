"use client";

// Full-screen film player. FilmTrigger opens it from anywhere on the page.
import clsx from "clsx";
import { useEffect, useRef, useState, type ButtonHTMLAttributes } from "react";
import { iconButtonClass } from "@/components/ui/primitives";
import { CloseIcon } from "@/components/ui/icons";
import { useSite } from "./SiteProvider";

type FilmTriggerProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "type" | "onClick"> & { film: string; filmTitle: string };

export function FilmTrigger({ film, filmTitle, ...rest }: FilmTriggerProps) {
  const { openFilm } = useSite();
  return <button type="button" onClick={() => openFilm(film, filmTitle)} {...rest} />;
}

export function FilmModal() {
  const { film, closeFilm, lockScroll, unlockScroll } = useSite();
  const videoRef = useRef<HTMLVideoElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  // keep the last film mounted while the player fades out, then release it
  const [shown, setShown] = useState(film);
  const open = film !== null;
  if (film && film !== shown) setShown(film);

  useEffect(() => {
    if (!film) return;
    const lastFocus = document.activeElement as HTMLElement | null;
    lockScroll();
    const video = videoRef.current;
    video?.play()?.catch(() => {});
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeFilm();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      video?.pause();
      unlockScroll();
      lastFocus?.focus?.();
    };
  }, [film, closeFilm, lockScroll, unlockScroll]);

  useEffect(() => {
    if (open) return;
    const t = window.setTimeout(() => setShown(null), 450);
    return () => clearTimeout(t);
  }, [open]);

  return (
    <div
      className={clsx(
        "fixed inset-0 z-100 grid grid-rows-[auto_minmax(0,1fr)] bg-[#050404] text-paper",
        open
          ? "visible opacity-100 [transition:opacity_.5s_var(--ease-lux),visibility_0s]"
          : "invisible opacity-0 [transition:opacity_.5s_var(--ease-lux),visibility_0s_.5s]",
      )}
      role="dialog"
      aria-modal="true"
      aria-label="Film player"
      inert={!open}
    >
      <div className="grid grid-cols-[1fr_auto] items-center gap-5 px-(--gutter) py-[18px]">
        <span className="font-serif text-2xl leading-none font-light tracking-[.01em] italic">{shown?.title}</span>
        <button ref={closeRef} className={clsx(iconButtonClass, "justify-self-end")} type="button" onClick={closeFilm} aria-label="Close film">
          <CloseIcon />
        </button>
      </div>
      <div className="grid min-h-0 place-items-center px-(--gutter) pb-[clamp(24px,4vh,48px)]">
        {shown && (
          <video
            key={shown.src}
            ref={videoRef}
            className="max-h-[calc(100vh-140px)] w-full max-w-[calc((100vh-140px)*16/9)] bg-black"
            src={shown.src}
            controls
            playsInline
            preload="none"
          />
        )}
      </div>
    </div>
  );
}
