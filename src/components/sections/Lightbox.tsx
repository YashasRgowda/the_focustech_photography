"use client";

// Full-screen viewer for portfolio frames: arrows / swipe to step, Escape or backdrop click to close.
import clsx from "clsx";
import { useEffect, useRef, useState } from "react";
import { CATEGORY_BY_ID } from "@/data/categories";
import type { PortfolioItem } from "@/data/portfolio";
import { Photo } from "@/components/ui/Photo";
import { iconButtonClass } from "@/components/ui/primitives";
import { ChevronLeftIcon, ChevronRightIcon, CloseIcon } from "@/components/ui/icons";
import { useSite } from "@/components/site/SiteProvider";

type LightboxProps = {
  frames: (PortfolioItem & { ratio: number })[];
  /** null = closed */
  index: number | null;
  onIndexChange: (index: number) => void;
  onClose: () => void;
};

const pad = (n: number) => String(n).padStart(2, "0");

export function Lightbox({ frames, index, onIndexChange, onClose }: LightboxProps) {
  const { lockScroll, unlockScroll } = useSite();
  const open = index !== null && frames.length > 0;
  // keep showing the last frame while the viewer fades out
  const [shown, setShown] = useState<{ frames: LightboxProps["frames"]; index: number } | null>(null);
  if (open && (shown?.frames !== frames || shown.index !== index)) setShown({ frames, index });
  const [loadedSlug, setLoadedSlug] = useState<string | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const touchX = useRef<number | null>(null);

  const step = (d: number) => {
    if (index === null) return;
    onIndexChange((index + d + frames.length) % frames.length);
  };
  const stepRef = useRef(step);
  const closeCb = useRef(onClose);
  useEffect(() => {
    stepRef.current = step;
    closeCb.current = onClose;
  });

  useEffect(() => {
    if (!open) return;
    const lastFocus = document.activeElement as HTMLElement | null;
    lockScroll();
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCb.current();
      if (e.key === "ArrowRight") stepRef.current(1);
      if (e.key === "ArrowLeft") stepRef.current(-1);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      unlockScroll();
      lastFocus?.focus?.();
    };
  }, [open, lockScroll, unlockScroll]);

  useEffect(() => {
    if (open) return;
    const t = window.setTimeout(() => setShown(null), 450);
    return () => clearTimeout(t);
  }, [open]);

  const frame = shown ? shown.frames[shown.index] : null;

  return (
    <div
      className={clsx(
        "fixed inset-0 z-100 grid grid-rows-[auto_minmax(0,1fr)] bg-[rgba(12,10,8,.97)] text-paper",
        open
          ? "visible opacity-100 [transition:opacity_.5s_var(--ease-lux),visibility_0s]"
          : "invisible opacity-0 [transition:opacity_.5s_var(--ease-lux),visibility_0s_.5s]",
      )}
      role="dialog"
      aria-modal="true"
      aria-label="Image viewer"
      inert={!open}
      onClick={(e) => {
        if (e.target === e.currentTarget || (e.target as HTMLElement).dataset.stage !== undefined) onClose();
      }}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
        touchX.current = null;
      }}
    >
      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-5 px-(--gutter) py-[18px] font-sans text-[.64rem] leading-none font-medium tracking-[.26em] uppercase">
        <span>{shown && `${pad(shown.index + 1)} / ${pad(shown.frames.length)}`}</span>
        <span className="text-gold-3">{frame && CATEGORY_BY_ID[frame.category].caption}</span>
        <button ref={closeRef} className={clsx(iconButtonClass, "justify-self-end")} type="button" onClick={onClose} aria-label="Close viewer">
          <CloseIcon />
        </button>
      </div>

      <button
        className={clsx(iconButtonClass, "absolute top-1/2 left-[clamp(10px,2.4vw,40px)] -translate-y-1/2")}
        type="button"
        onClick={() => step(-1)}
        aria-label="Previous image"
      >
        <ChevronLeftIcon />
      </button>

      <figure className="m-0 grid min-h-0 place-items-center px-[clamp(16px,9vw,150px)] pb-[clamp(24px,4vh,48px)]" data-stage>
        {frame && (
          <Photo
            key={frame.slug}
            slug={frame.slug}
            alt={frame.alt}
            sizes="(min-width: 1200px) 82vw, 100vw"
            maxWidth={frame.ratio > 1 ? 1600 : undefined}
            eager
            className={clsx(
              "h-auto max-h-[calc(100vh-140px)] w-auto max-w-full object-contain transition-opacity duration-500 ease-lux supports-[height:100svh]:max-h-[calc(100svh-140px)]",
              loadedSlug === frame.slug ? "opacity-100" : "opacity-0",
            )}
            ref={(img: HTMLImageElement | null) => {
              if (img?.complete && img.naturalWidth) setLoadedSlug(frame.slug);
            }}
            onLoad={() => setLoadedSlug(frame.slug)}
          />
        )}
      </figure>

      <button
        className={clsx(iconButtonClass, "absolute top-1/2 right-[clamp(10px,2.4vw,40px)] -translate-y-1/2")}
        type="button"
        onClick={() => step(1)}
        aria-label="Next image"
      >
        <ChevronRightIcon />
      </button>
    </div>
  );
}
