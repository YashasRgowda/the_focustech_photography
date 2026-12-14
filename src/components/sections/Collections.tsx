import clsx from "clsx";
import { COLLECTIONS, type Collection } from "@/data/collections";
import { Photo, photoBg } from "@/components/ui/Photo";
import { Container, SplitHead } from "@/components/ui/primitives";
import { ArrowRightIcon } from "@/components/ui/icons";

const SIZES = {
  lg: "(min-width: 1024px) 56vw, 100vw",
  md: "(min-width: 1024px) 40vw, 100vw",
  sm: "(min-width: 1024px) 31vw, 50vw",
};

/** stagger: the two feature cards, then 0-1-2 across each row of three */
const revealDelay = (i: number) => (i < 2 ? i : (i - 2) % 3);

function CollectionCard({ item, index }: { item: Collection; index: number }) {
  const size = item.size ?? "sm";
  const small = size === "sm";
  const delay = revealDelay(index);
  return (
    <a
      href="#portfolio"
      data-filter-link={item.category}
      data-reveal
      data-delay={delay ? String(delay) : undefined}
      className={clsx(
        "group flex flex-col",
        size === "lg" && "col-span-7 max-md:col-span-full",
        size === "md" && "col-span-5 max-md:col-span-full",
        small && "col-span-4 max-md:col-span-6",
      )}
    >
      <span
        className={clsx(
          "relative block overflow-hidden",
          size === "lg" && "aspect-[16/11]",
          size === "md" && "min-h-[320px] flex-[1_1_auto] max-md:aspect-[4/3] max-md:min-h-0 max-md:flex-none",
          small && "aspect-[4/5]",
        )}
        style={photoBg(item.slug)}
      >
        <Photo
          slug={item.slug}
          alt={item.alt}
          sizes={SIZES[size]}
          maxWidth={small ? 1600 : undefined}
          position={item.position}
          className="absolute inset-0 size-full scale-[1.001] object-cover transition-transform duration-[1.8s] ease-lux group-hover:scale-[1.055]"
        />
      </span>
      <span className="flex items-end justify-between gap-5 pt-6 max-md:pt-4">
        <span className="grid min-w-0 gap-2">
          <span className="font-sans text-[.66rem] leading-none font-medium tracking-[.26em] text-gold">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span
            className={clsx(
              "font-serif leading-[1.05] font-normal text-ink",
              small ? "text-[clamp(1.7rem,1.25rem+1vw,2.4rem)] max-md:text-[1.42rem]" : "text-[clamp(2rem,1.3rem+1.6vw,3.05rem)]",
            )}
          >
            {item.title}
          </span>
          <span className={clsx("text-[.92rem] leading-[1.6] text-muted", small && "max-md:hidden")}>{item.description}</span>
        </span>
        <span
          className={clsx(
            "grid size-[52px] flex-none place-items-center rounded-full border border-line-strong max-md:size-[46px]",
            "transition-[background-color,border-color,color] duration-500 ease-lux group-hover:border-ink group-hover:bg-ink group-hover:text-paper",
            small && "max-md:hidden",
          )}
          aria-hidden="true"
        >
          <ArrowRightIcon className="size-[18px] fill-none stroke-current stroke-[1.2] transition-transform duration-[.6s] ease-lux group-hover:translate-x-[3px]" />
        </span>
      </span>
    </a>
  );
}

export function Collections() {
  return (
    <section id="collections" className="relative pb-(--section)">
      <Container>
        <SplitHead
          eyebrow="The Collections"
          title={
            <>
              Every chapter, <em>beautifully kept.</em>
            </>
          }
          aside="Explore our work by occasion. Each collection is curated from real celebrations we have had the honour of photographing."
        />
        <div className="grid grid-cols-12 gap-x-(--grid-gap) gap-y-[clamp(48px,5vw,76px)] max-md:gap-x-3 max-md:gap-y-9">
          {COLLECTIONS.map((item, i) => (
            <CollectionCard key={item.category} item={item} index={i} />
          ))}
        </div>
      </Container>
    </section>
  );
}
