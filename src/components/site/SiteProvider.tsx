"use client";

// Page-wide state and behaviour shared by the sections: smooth scrolling (Lenis, desktop only),
// scroll locking for overlays, in-page anchor links, the portfolio filter, the enquiry-form
// occasion, the film player and the intro "ready" signal.
import Lenis from "lenis";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { isCategoryId, type CategoryId } from "@/data/categories";

export type FilterState = { id: CategoryId; /** bumps on every selection, so re-picking a tab replays its animation */ nonce: number };
export type OccasionRequest = { value: string; nonce: number } | null;
export type Film = { src: string; title: string } | null;

type SiteContextValue = {
  /** true once the loader has finished and the intro has started */
  ready: boolean;
  markReady: () => void;
  filter: FilterState;
  selectFilter: (id: CategoryId) => void;
  occasionRequest: OccasionRequest;
  film: Film;
  openFilm: (src: string, title: string) => void;
  closeFilm: () => void;
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
  lockScroll: () => void;
  unlockScroll: () => void;
  scrollToElement: (el: Element | null) => void;
};

const SiteContext = createContext<SiteContextValue | null>(null);

export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error("useSite must be used inside <SiteProvider>");
  return ctx;
}

const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function SiteProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [filter, setFilter] = useState<FilterState>({ id: "all", nonce: 0 });
  const [occasionRequest, setOccasionRequest] = useState<OccasionRequest>(null);
  const [film, setFilm] = useState<Film>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const lenisRef = useRef<Lenis | null>(null);
  const locks = useRef(0);
  const menuOpenRef = useRef(menuOpen);
  useEffect(() => {
    menuOpenRef.current = menuOpen;
  }, [menuOpen]);

  /* ---------- Smooth scrolling (desktop with a mouse/trackpad only) ---------- */
  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (prefersReducedMotion() || !finePointer) return;
    const lenis = new Lenis({ lerp: 0.09, smoothWheel: true, autoRaf: true });
    lenisRef.current = lenis;
    if (locks.current > 0) lenis.stop();
    return () => {
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const lockScroll = useCallback(() => {
    if (locks.current++ === 0) {
      document.documentElement.classList.add("is-locked");
      lenisRef.current?.stop();
    }
  }, []);
  const unlockScroll = useCallback(() => {
    if (locks.current > 0 && --locks.current === 0) {
      document.documentElement.classList.remove("is-locked");
      lenisRef.current?.start();
    }
  }, []);

  const scrollToElement = useCallback((el: Element | null) => {
    if (!el) return;
    const top = el === document.body ? 0 : el.getBoundingClientRect().top + window.scrollY;
    if (lenisRef.current) lenisRef.current.scrollTo(top, { duration: 1.6 });
    else window.scrollTo({ top, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  }, []);

  const selectFilter = useCallback((id: CategoryId) => setFilter((prev) => ({ id, nonce: prev.nonce + 1 })), []);
  const openFilm = useCallback((src: string, title: string) => setFilm({ src, title }), []);
  const closeFilm = useCallback(() => setFilm(null), []);
  const markReady = useCallback(() => setReady(true), []);

  /* ---------- In-page links (+ collection / occasion shortcuts) ----------
     <a href="#portfolio" data-filter-link="wedding"> opens the portfolio on that collection;
     <a href="#enquire" data-occasion="Wedding"> preselects the occasion in the enquiry form. */
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.<HTMLAnchorElement>('a[href^="#"]');
      if (!a) return;
      const hash = a.getAttribute("href") ?? "";
      if (hash.length < 2) return;
      const target = hash === "#top" ? document.body : document.getElementById(decodeURIComponent(hash.slice(1)));
      if (!target) return;
      e.preventDefault();
      const filterLink = a.dataset.filterLink;
      if (isCategoryId(filterLink)) selectFilter(filterLink);
      const occasion = a.dataset.occasion;
      if (occasion) setOccasionRequest((prev) => ({ value: occasion, nonce: (prev?.nonce ?? 0) + 1 }));
      const go = () => scrollToElement(target);
      if (menuOpenRef.current) {
        setMenuOpen(false);
        window.setTimeout(go, 350);
      } else go();
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [scrollToElement, selectFilter]);

  const value = useMemo<SiteContextValue>(
    () => ({
      ready,
      markReady,
      filter,
      selectFilter,
      occasionRequest,
      film,
      openFilm,
      closeFilm,
      menuOpen,
      setMenuOpen,
      lockScroll,
      unlockScroll,
      scrollToElement,
    }),
    [ready, markReady, filter, selectFilter, occasionRequest, film, openFilm, closeFilm, menuOpen, lockScroll, unlockScroll, scrollToElement],
  );

  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}
