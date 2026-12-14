"use client";

// Destination lists ⇄ map pins: hovering (or focusing) a place in either highlights it in both.
// On touch screens a tap on a pin toggles its label (small maps hide labels until tapped).
import clsx from "clsx";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { HOME_PIN, PINS, REGIONS, type MapPin, type Region } from "@/data/india-map";
import { PinIcon } from "@/components/ui/icons";

type Highlight = (id: string | null) => void;

function RegionColumn({ regions, side, active, onHighlight }: { regions: Region[]; side: "left" | "right"; active: string | null; onHighlight: Highlight }) {
  return (
    <div className={clsx("grid content-between gap-11 max-sm:gap-9", side === "left" && "text-right max-xl:text-left")}>
      {regions.map((region, i) => (
        <div key={region.title} data-reveal data-delay={i ? "2" : undefined}>
          <h3
            className={clsx(
              "mb-3 flex items-center gap-3.5 font-sans text-[.66rem] leading-none font-medium tracking-[.3em] text-gold uppercase after:h-px after:flex-1 after:bg-line",
              side === "left" && "flex-row-reverse max-xl:flex-row",
            )}
          >
            {region.title}
          </h3>
          <ul>
            {region.destinations.map((d) => {
              const on = active === d.id;
              return (
                <li key={d.id}>
                  <button
                    className="block w-full cursor-default border-b border-line py-3 [text-align:inherit]"
                    type="button"
                    onMouseEnter={() => onHighlight(d.id)}
                    onMouseLeave={() => onHighlight(null)}
                    onFocus={() => onHighlight(d.id)}
                    onBlur={() => onHighlight(null)}
                  >
                    <span
                      className={clsx(
                        "block font-serif text-[1.32rem] leading-[1.2] font-normal transition-colors duration-[.4s] ease-lux",
                        on ? "text-gold-deep italic" : "text-ink",
                      )}
                    >
                      {d.name}
                    </span>
                    <span className="mt-[3px] block text-[.82rem] leading-[1.5] text-muted">{d.blurb}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
}

function Pin({ pin, home, active, onHighlight }: { pin: MapPin; home?: boolean; active: boolean; onHighlight: Highlight }) {
  const style = {
    "--x": `${pin.x}%`,
    "--y": `${pin.y}%`,
    "--d": `${pin.delay}s`,
    ...(pin.ldy !== undefined && { "--ldy": pin.ldy }),
  } as CSSProperties;
  return (
    <span
      className={clsx("pin", home && "pin--home", active && "is-active")}
      data-side={pin.side}
      style={style}
      aria-hidden="true"
      onMouseEnter={() => onHighlight(pin.id)}
      onMouseLeave={() => onHighlight(null)}
      onClick={() => {
        const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
        onHighlight(active && !finePointer ? null : pin.id);
      }}
    >
      <span className="pin__marker">{!home && <PinIcon />}</span>
      <span className="pin__label">
        {pin.label}
        {home && <small>Home</small>}
      </span>
    </span>
  );
}

export function DestinationsMap({ svg }: { svg: ReactNode }) {
  const [active, setActive] = useState<string | null>(null);
  const [inView, setInView] = useState(false);
  const mapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = mapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setInView(true);
        io.disconnect();
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const left = REGIONS.filter((r) => r.column === "left");
  const right = REGIONS.filter((r) => r.column === "right");

  return (
    <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,2.05fr)_minmax(0,1fr)] items-stretch gap-[clamp(24px,3.6vw,64px)] max-xl:grid-cols-2 max-xl:gap-x-[clamp(32px,6vw,96px)] max-xl:gap-y-16 max-sm:grid-cols-1">
      <RegionColumn regions={left} side="left" active={active} onHighlight={setActive} />

      <div ref={mapRef} className={clsx("map", inView && "is-in")}>
        {svg}
        <Pin pin={HOME_PIN} home active={active === HOME_PIN.id} onHighlight={setActive} />
        {PINS.map((p) => (
          <Pin key={p.id} pin={p} active={active === p.id} onHighlight={setActive} />
        ))}
        <p className="map__hint" aria-hidden="true">
          Tap a pin to reveal the place
        </p>
      </div>

      <RegionColumn regions={right} side="right" active={active} onHighlight={setActive} />
    </div>
  );
}
