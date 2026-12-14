import clsx from "clsx";
import { FilmTrigger } from "@/components/site/FilmPlayer";
import { Photo, photoBg } from "@/components/ui/Photo";
import { Container, Grain, SplitHead } from "@/components/ui/primitives";
import { PlayIcon } from "@/components/ui/icons";

type Film = { src: string; title: string; kicker: string; slug: string; alt: string; position?: string };

const FEATURE: Film = {
  src: "/video/film-red-and-gold.mp4",
  title: "An Evening in Red & Gold",
  kicker: "Wedding Film · 1:03",
  slug: "film-red-and-gold",
  alt: "A bride in a gold silk saree smiling as she opens a window shutter",
  position: "62% 40%",
};
const FILMS: Film[] = [
  {
    src: "/video/film-kiran-mary.mp4",
    title: "Kiran & Mary",
    kicker: "Church Wedding · Teaser · 1:02",
    slug: "film-kiran-mary",
    alt: "Bride and groom walking hand in hand down a church aisle",
  },
  {
    src: "/video/film-vasuki-balaji.mp4",
    title: "Vasuki & Balaji",
    kicker: "Pre-Wedding · Save the Date · 1:02",
    slug: "film-vasuki-balaji",
    alt: "A couple in a royal-blue gown and tuxedo seated on sea rocks",
    position: "70% 50%",
  },
];

/** keep "· 1:03" and "Red & Gold" from breaking across lines */
const nbsp = (s: string) => s.replace(/ · /g, " · ").replace(/ & /g, " & ");

// Where a card is too short for a centred play button to clear the caption (the small cards up to
// 1200px, the feature on phones), the button moves into the caption row: right-aligned and centred on
// the title's last line, so the kicker keeps the full width. A deeper shade keeps the caption legible.
// (Two explicit class sets, because Tailwind needs complete class names in the source.)
const STYLES = {
  feature: {
    root: "[--title-size:clamp(1.9rem,1.2rem+1.9vw,3.4rem)]",
    media:
      "aspect-[2.35/1] after:bg-[linear-gradient(180deg,rgba(8,6,5,0)_38%,rgba(8,6,5,.74)_100%)] max-md:aspect-[4/3] max-md:after:bg-[linear-gradient(180deg,rgba(8,6,5,0)_30%,rgba(8,6,5,.5)_64%,rgba(8,6,5,.84)_100%)]",
    play: "[--size:clamp(66px,7vw,108px)] max-md:top-auto max-md:right-(--inset-x) max-md:bottom-[calc(var(--inset-y)+(var(--title-size)*1.02-var(--size))/2)] max-md:left-auto max-md:translate-x-0 max-md:translate-y-0 max-md:[--size:48px] max-md:group-hover:scale-[1.08]",
    meta: "max-md:gap-4",
    title: "max-md:pr-16",
    sizes: "(min-width: 1440px) 1440px, 100vw",
  },
  card: {
    root: "[--title-size:clamp(1.6rem,1.2rem+.9vw,2.3rem)]",
    media:
      "aspect-video after:bg-[linear-gradient(180deg,rgba(8,6,5,0)_38%,rgba(8,6,5,.74)_100%)] max-xl:after:bg-[linear-gradient(180deg,rgba(8,6,5,0)_30%,rgba(8,6,5,.5)_64%,rgba(8,6,5,.84)_100%)]",
    play: "[--size:clamp(58px,5vw,76px)] max-xl:top-auto max-xl:right-(--inset-x) max-xl:bottom-[calc(var(--inset-y)+(var(--title-size)*1.02-var(--size))/2)] max-xl:left-auto max-xl:translate-x-0 max-xl:translate-y-0 max-xl:[--size:48px] max-xl:group-hover:scale-[1.08]",
    meta: "max-xl:gap-4",
    title: "max-xl:pr-16",
    sizes: "(min-width: 1024px) 46vw, 100vw",
  },
};

function FilmCard({ film, feature, delay }: { film: Film; feature?: boolean; delay?: number }) {
  const s = feature ? STYLES.feature : STYLES.card;
  return (
    <FilmTrigger
      film={film.src}
      filmTitle={film.title}
      className={clsx(
        "group relative block w-full cursor-pointer text-left text-paper [--inset-x:clamp(20px,3vw,48px)] [--inset-y:clamp(20px,3vw,44px)]",
        s.root,
      )}
      data-reveal
      data-delay={delay ? String(delay) : undefined}
    >
      <span className={clsx("relative block overflow-hidden after:absolute after:inset-0", s.media)} style={photoBg(film.slug)}>
        <Photo
          slug={film.slug}
          alt={film.alt}
          sizes={s.sizes}
          position={film.position}
          className="absolute inset-0 size-full object-cover transition-transform duration-[1.8s] ease-lux group-hover:scale-[1.04]"
        />
      </span>
      <span
        className={clsx(
          "absolute top-1/2 left-1/2 z-2 grid size-(--size) -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-paper/60 bg-paper/6 backdrop-blur-[6px]",
          "transition-[translate,scale,background-color,border-color] duration-[.8s] ease-lux group-hover:scale-110 group-hover:border-paper group-hover:bg-paper",
          s.play,
        )}
        aria-hidden="true"
      >
        <PlayIcon className="ml-[3px] h-[15px] w-[13px] fill-paper transition-[fill] duration-[.6s] ease-lux group-hover:fill-ink" />
      </span>
      <span className={clsx("absolute right-(--inset-x) bottom-(--inset-y) left-(--inset-x) z-2 grid gap-3", s.meta)}>
        <span className="font-sans text-[.62rem] leading-[1.4] font-medium tracking-[.28em] text-balance text-gold-3 uppercase [text-shadow:0_1px_12px_rgba(8,6,5,.45)]">
          {nbsp(film.kicker)}
        </span>
        <span className={clsx("font-serif text-(length:--title-size) leading-[1.02] font-light", s.title)}>{feature ? nbsp(film.title) : film.title}</span>
      </span>
    </FilmTrigger>
  );
}

export function Films() {
  return (
    <section id="films" className="relative overflow-hidden bg-night py-(--section) text-paper">
      <Grain soft />
      <Container className="relative z-2">
        <SplitHead
          dark
          eyebrow="Films"
          title={
            <>
              Stories in <em>motion.</em>
            </>
          }
          aside="Cinematic wedding films and teasers, cut to music and made to be watched again and again — on anniversaries, with family, years from now."
        />
        <FilmCard film={FEATURE} feature />
        <div className="mt-(--grid-gap) grid grid-cols-2 gap-(--grid-gap) max-md:grid-cols-1">
          {FILMS.map((f, i) => (
            <FilmCard key={f.src} film={f} delay={i} />
          ))}
        </div>
      </Container>
    </section>
  );
}
