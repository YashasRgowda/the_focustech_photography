"use client";

// Fixed header: transparent over the hero, solid once scrolled, tucks away while scrolling down.
// Below 1024px the navigation moves into a full-screen menu.
import clsx from "clsx";
import { useEffect, useRef, useState } from "react";
import { NAV_LINKS, SITE } from "@/data/site";
import { Container } from "@/components/ui/primitives";
import { Brand } from "./Brand";
import { useSite } from "./SiteProvider";

const LEFT_LINKS = NAV_LINKS.slice(0, 3);
const RIGHT_LINKS = NAV_LINKS.slice(3, 5);
const CTA = NAV_LINKS[5];

export function Header() {
  const { menuOpen, setMenuOpen, lockScroll, unlockScroll } = useSite();
  const [solid, setSolid] = useState(false);
  const [tucked, setTucked] = useState(false);
  const menuOpenRef = useRef(menuOpen);

  useEffect(() => {
    menuOpenRef.current = menuOpen;
  }, [menuOpen]);

  /* solid after 60px; hide on scroll down past 480px, show again on scroll up */
  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;
    const update = () => {
      ticking = false;
      const y = window.scrollY;
      setSolid(y > 60);
      if (!menuOpenRef.current) {
        if (y > 480 && y > lastY + 6) setTucked(true);
        else if (y < lastY - 6 || y <= 480) setTucked(false);
      }
      lastY = y;
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    requestAnimationFrame(update);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  /* the open menu locks page scroll and closes on Escape */
  useEffect(() => {
    if (!menuOpen) return;
    lockScroll();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      unlockScroll();
    };
  }, [menuOpen, lockScroll, unlockScroll, setMenuOpen]);

  const paper = solid && !menuOpen; // light, frosted header
  const navLink =
    "relative inline-block py-2.5 font-sans text-[.68rem] leading-none font-medium tracking-[.24em] uppercase after:absolute after:inset-x-0 after:bottom-0.5 after:h-px after:scale-x-0 after:bg-current after:transition-transform after:duration-[.6s] after:ease-lux hover:after:scale-x-100";

  return (
    <>
      <header
        className={clsx(
          "fixed inset-x-0 top-0 z-60 border-b",
          "[transition:height_.6s_var(--ease-lux),background-color_.6s_var(--ease-lux),color_.6s_var(--ease-lux),border-color_.6s_var(--ease-lux),translate_.7s_var(--ease-lux)]",
          solid ? "h-[74px] max-lg:h-[66px]" : "h-(--header-h)",
          paper ? "border-line bg-paper/88 text-ink backdrop-blur-[16px] backdrop-saturate-[1.2]" : "border-transparent text-paper",
          tucked && !menuOpen && "-translate-y-[101%]",
        )}
      >
        <Container
          className={clsx(
            "grid h-full grid-cols-[1fr_auto_1fr] items-center gap-x-6 max-lg:grid-cols-[1fr_auto]",
            "transition-[opacity,translate] delay-[.4s] duration-[1.2s,1.4s] ease-lux intro:-translate-y-[10px] intro:opacity-0",
          )}
        >
          <nav className="max-lg:hidden" aria-label="Primary">
            <ul className="flex items-center gap-[clamp(22px,2.6vw,44px)]">
              {LEFT_LINKS.map((l) => (
                <li key={l.href}>
                  <a className={navLink} href={l.href}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <Brand variant="header" solid={solid} />

          <nav className="max-lg:hidden" aria-label="Secondary">
            <ul className="flex items-center justify-end gap-[clamp(22px,2.6vw,44px)]">
              {RIGHT_LINKS.map((l) => (
                <li key={l.href}>
                  <a className={navLink} href={l.href}>
                    {l.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  className={clsx(
                    "inline-block border border-current px-[22px] py-[13px] font-sans text-[.68rem] leading-none font-medium tracking-[.24em] uppercase",
                    "transition-[background-color,color,border-color] duration-500 ease-lux",
                    paper ? "hover:border-ink hover:bg-ink hover:text-paper" : "hover:border-paper hover:bg-paper hover:text-ink",
                  )}
                  href={CTA.href}
                >
                  {CTA.label}
                </a>
              </li>
            </ul>
          </nav>

          <button
            className="hidden cursor-pointer items-center gap-3.5 justify-self-end py-2.5 font-sans text-[.66rem] leading-none font-medium tracking-[.26em] uppercase max-lg:inline-flex"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span>{menuOpen ? "Close" : "Menu"}</span>
            <span className="relative h-2 w-[26px]" aria-hidden="true">
              <span
                className={clsx(
                  "absolute left-0 h-px w-full bg-current transition-[top,rotate] duration-500 ease-lux",
                  menuOpen ? "top-1 rotate-45" : "top-0",
                )}
              />
              <span
                className={clsx(
                  "absolute left-0 h-px w-full bg-current transition-[top,rotate] duration-500 ease-lux",
                  menuOpen ? "top-1 -rotate-45" : "top-[7px]",
                )}
              />
            </span>
          </button>
        </Container>
      </header>

      <div
        id="mobile-menu"
        className={clsx(
          "fixed inset-0 z-55 flex flex-col justify-between gap-10 overflow-y-auto bg-night text-paper",
          "px-(--gutter) pt-[calc(var(--header-h)+28px)] pb-[max(36px,env(safe-area-inset-bottom))]",
          menuOpen
            ? "visible opacity-100 [transition:opacity_.6s_var(--ease-lux),visibility_0s]"
            : "invisible opacity-0 [transition:opacity_.6s_var(--ease-lux),visibility_0s_.6s]",
        )}
        inert={!menuOpen}
      >
        <nav className="grid" aria-label="Mobile">
          {NAV_LINKS.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              className={clsx(
                "flex items-baseline gap-[18px] border-b border-night-line py-2.5 font-serif text-[clamp(2.1rem,8.5vw,3.2rem)] leading-[1.15] font-light",
                "transition-[opacity,translate] duration-[.8s,.9s] ease-lux",
                menuOpen ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0",
              )}
              style={{ transitionDelay: menuOpen ? `${i * 0.05}s` : "0s" }}
            >
              <span className="font-sans text-[.62rem] leading-none font-medium tracking-[.2em] text-gold-2">
                {String(i + 1).padStart(2, "0")}
              </span>
              {l.label}
            </a>
          ))}
        </nav>
        <div className="grid gap-2 text-[.95rem] text-paper/70">
          {SITE.phones.map((p) => (
            <a key={p.tel} href={`tel:${p.tel}`}>
              {p.display}
            </a>
          ))}
          <span className="mt-2 font-sans text-[.62rem] leading-[1.6] font-medium tracking-[.26em] text-gold-2 uppercase">
            Bengaluru · Across India
          </span>
        </div>
      </div>
    </>
  );
}
