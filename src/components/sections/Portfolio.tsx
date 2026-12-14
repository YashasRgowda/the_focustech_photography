"use client";

// Portfolio: occasion tabs over a justified masonry, with a lightbox.
//
// Masonry: frames are dealt into columns in reading order, each to the currently shortest column
// (Packery-style), so the curated sequence reads left → right. Then each column's frames are cropped
// (object-fit: cover) by one small factor — never more than ±20% — so every column ends on the same line.
// "All" is a 3-column mosaic; a single collection opens as a 2-column spread. Phones are always 2-up.
import clsx from "clsx";
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore, type CSSProperties } from "react";
import { CATEGORIES, CATEGORY_BY_ID, type CategoryId } from "@/data/categories";
import { PORTFOLIO, type PortfolioItem } from "@/data/portfolio";
import { photo, photoRatio } from "@/lib/photos";
import { Photo } from "@/components/ui/Photo";
import { CenterHead, Container, LinkArrow } from "@/components/ui/primitives";
import { useSite } from "@/components/site/SiteProvider";
import { Lightbox } from "./Lightbox";

type Frame = PortfolioItem & { ratio: number };
const FRAMES: Frame[] = PORTFOLIO.map((it) => ({ ...it, ratio: photoRatio(it.slug) }));
const COUNTS = Object.fromEntries(CATEGORIES.map((c) => [c.id, FRAMES.filter((f) => f.category === c.id).length]));

const framesFor = (filter: CategoryId) =>
  filter === "all"
    ? FRAMES.filter((f) => f.allOrder !== undefined).sort((a, b) => a.allOrder! - b.allOrder!)
    : FRAMES.filter((f) => f.category === filter);

const SIZES = "(min-width: 1024px) 30vw, 50vw";

/* ---------- small-screen media query, hydration-safe ---------- */
const SMALL = "(max-width: 760px)";
const subscribeSmall = (cb: () => void) => {
  const mq = window.matchMedia(SMALL);
  mq.addEventListener("change", cb);
  window.addEventListener("resize", cb); // belt and braces: some emulators skip media-query change events
  return () => {
    mq.removeEventListener("change", cb);
    window.removeEventListener("resize", cb);
  };
};
const useSmallScreen = () =>
  useSyncExternalStore(
    subscribeSmall,
    () => window.matchMedia(SMALL).matches,
    () => false,
  );

/** Deal frames into n columns, each to the shortest column (heights measured in column widths). */
function deal(frames: Frame[], n: number) {
  const heights = new Array(n).fill(0);
  const cols: Frame[][] = Array.from({ length: n }, () => []);
  frames.forEach((f) => {
    let k = 0;
    for (let j = 1; j < n; j++) if (heights[j] < heights[k] - 0.02) k = j;
    cols[k].push(f);
    heights[k] += f.ratio + 0.05; // 0.05 ≈ the gutter, in column widths
  });
  return cols;
}

/** Per-column crop factor that brings every column to the same height. `g` = gutter ÷ column width. */
function justify(cols: Frame[][], g: number) {
  const filled = cols.filter((c) => c.length);
  const sums = cols.map((c) => c.reduce((acc, f) => acc + f.ratio, 0));
  const target = filled.reduce((acc, c) => acc + c.reduce((s, f) => s + f.ratio, 0) + g * (c.length - 1), 0) / (filled.length || 1);
  return cols.map((c, i) => (c.length ? Math.min(1.2, Math.max(0.8, (target - g * (c.length - 1)) / sums[i])) : 1));
}

type RevealState = { key: string; slugs: Set<string>; delays: Record<string, number> };

export function Portfolio() {
  const { filter, selectFilter } = useSite();
  const small = useSmallScreen();
  const frames = useMemo(() => framesFor(filter.id), [filter.id]);
  const colCount = filter.id === "all" ? (small ? 2 : 3) : 2;
  const columns = useMemo(() => deal(frames, colCount), [frames, colCount]);

  /* gutter ÷ column width, measured (the gutter is fluid); 0.04 is close enough for the first paint */
  const [gapRatio, setGapRatio] = useState(0.04);
  const masonryRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = masonryRef.current;
    if (!el) return;
    const measure = () => {
      const col = el.firstElementChild as HTMLElement | null;
      const colW = col?.getBoundingClientRect().width || 1;
      const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
      setGapRatio(Math.round((gap / colW) * 1000) / 1000);
    };
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [colCount]);
  const scales = useMemo(() => justify(columns, gapRatio), [columns, gapRatio]);

  /* ---------- reveal ----------
     First visit: frames fade up as they scroll into view. Choosing a tab replays the whole set,
     staggered. State is keyed by the filter selection, so a new selection starts hidden. */
  const revealKey = `${filter.id}#${filter.nonce}`;
  const animated = filter.nonce > 0;
  const [reveal, setReveal] = useState<RevealState>({ key: revealKey, slugs: new Set(), delays: {} });
  const current = reveal.key === revealKey ? reveal : { key: revealKey, slugs: new Set<string>(), delays: {} };

  useEffect(() => {
    if (!animated) return;
    // let the hidden state paint, then reveal everything with a stagger
    let raf2 = 0;
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => {
        const delays: Record<string, number> = {};
        frames.forEach((f, i) => (delays[f.slug] = Math.min(i, 8) * 70));
        setReveal({ key: revealKey, slugs: new Set(frames.map((f) => f.slug)), delays });
      });
    });
    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
    };
  }, [animated, revealKey, frames]);

  useEffect(() => {
    if (animated) return;
    const el = masonryRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        const hits: string[] = [];
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          io.unobserve(e.target);
          hits.push((e.target as HTMLElement).dataset.slug!);
        });
        if (!hits.length) return;
        setReveal((prev) => {
          const base = prev.key === revealKey ? prev : { key: revealKey, slugs: new Set<string>(), delays: {} };
          const slugs = new Set(base.slugs);
          const delays = { ...base.delays };
          hits.forEach((slug, n) => {
            slugs.add(slug);
            delays[slug] = (n % 6) * 90;
          });
          return { key: revealKey, slugs, delays };
        });
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.08 },
    );
    el.querySelectorAll<HTMLElement>("[data-slug]").forEach((f) => io.observe(f));
    return () => io.disconnect();
  }, [animated, revealKey, columns]);

  /* ---------- tabs ---------- */
  const scrollerRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const moveIndicator = useCallback(() => {
    const tab = scrollerRef.current?.querySelector<HTMLElement>('[aria-selected="true"]');
    const bar = indicatorRef.current;
    if (!tab || !bar) return;
    bar.style.width = `${tab.offsetWidth}px`;
    bar.style.transform = `translateX(${tab.offsetLeft}px)`;
  }, []);
  useLayoutEffect(() => {
    moveIndicator();
    const scroller = scrollerRef.current;
    const tab = scroller?.querySelector<HTMLElement>('[aria-selected="true"]');
    if (scroller && tab && filter.nonce > 0 && scroller.scrollWidth > scroller.clientWidth) {
      scroller.scrollTo({ left: tab.offsetLeft - (scroller.clientWidth - tab.offsetWidth) / 2, behavior: "smooth" });
    }
  }, [filter, moveIndicator]);
  useEffect(() => {
    window.addEventListener("resize", moveIndicator);
    document.fonts?.ready.then(moveIndicator);
    return () => window.removeEventListener("resize", moveIndicator);
  }, [moveIndicator]);

  /* ---------- lightbox ---------- */
  const [lightbox, setLightbox] = useState<{ frames: Frame[]; index: number } | null>(null);

  const ctaCategory = CATEGORY_BY_ID[filter.id];
  return (
    <section id="portfolio" className="relative bg-paper-2 py-(--section)">
      <Container>
        <CenterHead
          eyebrow="Portfolio"
          title={
            <>
              Selected <em>frames</em>
            </>
          }
          spacing="mb-[clamp(36px,4vw,56px)]"
        />

        <div className="mb-[clamp(40px,4.6vw,64px)] flex justify-center max-md:-mx-(--gutter)" data-reveal>
          <div
            ref={scrollerRef}
            className={clsx(
              "relative flex max-w-full gap-[clamp(22px,2.6vw,42px)] overflow-x-auto border-b border-line px-0.5 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
              "max-md:border-b-0 max-md:px-(--gutter) max-md:[mask-image:linear-gradient(90deg,transparent,#000_var(--gutter),#000_calc(100%-var(--gutter)),transparent)]",
            )}
            role="tablist"
            aria-label="Filter portfolio by occasion"
          >
            {CATEGORIES.map((c) => {
              const active = c.id === filter.id;
              return (
                <button
                  key={c.id}
                  className={clsx(
                    "flex-none cursor-pointer py-2 font-sans text-[.68rem] leading-none font-medium tracking-[.22em] whitespace-nowrap uppercase transition-colors duration-[.4s] ease-lux hover:text-ink",
                    active ? "text-ink" : "text-muted",
                  )}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => selectFilter(c.id)}
                >
                  {c.tab}
                  {c.id !== "all" && (
                    <sup className="relative -top-[.15em] ml-[5px] align-super font-serif text-[.86rem] leading-none font-normal tracking-normal text-gold italic">
                      {String(COUNTS[c.id]).padStart(2, "0")}
                    </sup>
                  )}
                </button>
              );
            })}
            <span
              ref={indicatorRef}
              className="absolute bottom-[-1px] left-0 h-px w-0 bg-ink transition-[transform,width] duration-[.7s] ease-lux"
              aria-hidden="true"
            />
          </div>
        </div>

        <div
          ref={masonryRef}
          className={clsx("flex items-start gap-(--m-gap) [--m-gap:clamp(10px,1.5vw,22px)]", colCount === 2 && "md:mx-auto md:max-w-[1120px]")}
        >
          {columns.map((col, ci) => (
            <div key={ci} className="min-w-0 flex-[1_1_0]">
              {col.map((f) => {
                const i = frames.indexOf(f);
                const shown = current.slugs.has(f.slug);
                return (
                  <figure
                    key={f.slug}
                    data-slug={f.slug}
                    className={clsx(
                      "m-item group relative m-0 mb-(--m-gap) block cursor-zoom-in overflow-hidden last:mb-0",
                      shown && "is-in",
                    )}
                    style={
                      {
                        aspectRatio: String(1 / (f.ratio * scales[ci])),
                        backgroundColor: photo(f.slug).color,
                        "--md": `${current.delays[f.slug] ?? 0}ms`,
                      } as CSSProperties
                    }
                    role="button"
                    tabIndex={0}
                    aria-label={`View larger: ${f.alt}`}
                    onClick={() => setLightbox({ frames, index: i })}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setLightbox({ frames, index: i });
                      }
                    }}
                  >
                    <Photo
                      slug={f.slug}
                      alt={f.alt}
                      sizes={SIZES}
                      maxWidth={f.ratio > 1 ? 1600 : undefined}
                      className="absolute inset-0 size-full object-cover transition-transform duration-[1.5s] ease-lux group-hover:scale-[1.035]"
                    />
                    <figcaption className="absolute inset-x-0 bottom-0 translate-y-2 bg-linear-to-b from-[rgba(10,8,6,0)] to-[rgba(10,8,6,.55)] px-5 pt-12 pb-[18px] font-sans text-[.62rem] leading-none font-medium tracking-[.26em] text-paper uppercase opacity-0 transition-[opacity,translate] duration-[.6s] ease-lux group-hover:translate-y-0 group-hover:opacity-100 max-md:hidden">
                      {CATEGORY_BY_ID[f.category].caption}
                    </figcaption>
                  </figure>
                );
              })}
            </div>
          ))}
        </div>

        <div className="mt-[clamp(44px,5vw,72px)] flex justify-center" data-reveal>
          <LinkArrow href="#enquire" data-occasion={ctaCategory.occasion || undefined}>
            {filter.id === "all" ? "Plan your shoot with us" : `Plan your ${ctaCategory.label.toLowerCase()} shoot`}
          </LinkArrow>
        </div>
      </Container>

      <Lightbox
        frames={lightbox?.frames ?? []}
        index={lightbox?.index ?? null}
        onIndexChange={(index) => setLightbox((lb) => (lb ? { ...lb, index } : lb))}
        onClose={() => setLightbox(null)}
      />
    </section>
  );
}
