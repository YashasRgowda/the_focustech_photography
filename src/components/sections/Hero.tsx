import clsx from "clsx";
import { HERO_FILM } from "@/data/site";
import { FilmTrigger } from "@/components/site/FilmPlayer";
import { ButtonLink, buttonClass, Container, Eyebrow, Grain } from "@/components/ui/primitives";
import { PlayIcon } from "@/components/ui/icons";
import { HeroVideo } from "./HeroVideo";

// Intro choreography: these start hidden (`intro:`) and ease in when <html> gets .is-ready.
const introFade = "transition-[opacity,translate] duration-[1.2s,1.4s] ease-lux intro:translate-y-4 intro:opacity-0";
const titleLine = "block overflow-hidden px-[.06em] pb-[.1em] -mb-[.1em]";
const titleWord = "inline-block transition-[translate] duration-[1.6s] ease-lux intro:translate-y-[112%]";

// Tuned for legibility over the brightest frames of the loop (white curtains, window light)
const SHADE = [
  "radial-gradient(ellipse 58% 46% at 50% 52%, rgba(12, 9, 7, .34) 0%, rgba(12, 9, 7, .12) 62%, rgba(12, 9, 7, 0) 100%)",
  "linear-gradient(180deg, rgba(12, 9, 7, .6) 0%, rgba(12, 9, 7, .16) 22%, rgba(12, 9, 7, .2) 58%, rgba(12, 9, 7, .8) 100%)",
  "radial-gradient(ellipse at 50% 55%, rgba(12, 9, 7, 0) 35%, rgba(12, 9, 7, .32) 100%)",
  "rgba(12, 9, 7, .14)",
].join(", ");

export function Hero() {
  return (
    <section
      id="top"
      aria-label="Introduction"
      className="relative isolate h-screen min-h-[640px] overflow-hidden bg-[#1b140f] bg-[url(/video/hero-poster.jpg)] bg-cover bg-center bg-no-repeat text-paper supports-[height:100svh]:h-svh"
    >
      <div className="absolute inset-0 z-0 will-change-transform" data-parallax="0.18">
        <HeroVideo />
      </div>
      <div className="absolute inset-0 z-1" style={{ background: SHADE }} aria-hidden="true" />
      <Grain />

      <Container className="relative z-2 flex h-full flex-col items-center justify-center pt-(--header-h) pb-[clamp(64px,10vh,120px)] text-center">
        <Eyebrow
          center
          tone="light"
          spacing="mb-[clamp(22px,3.2vh,34px)]"
          className={clsx(introFade, "max-sm:tracking-[.26em] max-sm:before:hidden max-sm:after:hidden")}
        >
          <span>
            Wedding &amp; Portrait Photography<span className="max-md:hidden"> · Bengaluru</span>
          </span>
        </Eyebrow>

        <h1 className="m-0 font-serif text-[clamp(3.1rem,1.3rem+6.4vw,8.6rem)] leading-[.96] font-light tracking-[-.018em] text-balance [text-shadow:0_2px_36px_rgba(12,9,7,.28)]">
          <span className={titleLine}>
            <span className={titleWord}>Stories of love,</span>
          </span>{" "}
          <span className={titleLine}>
            <span className={clsx(titleWord, "delay-[.12s]")}>
              <em className="font-light text-gold-3 italic">told in light.</em>
            </span>
          </span>
        </h1>

        <p
          className={clsx(
            introFade,
            "delay-[.35s] mx-auto mt-[clamp(22px,3.2vh,34px)] mb-0 max-w-[42ch] text-[clamp(.98rem,.9rem+.3vw,1.14rem)] leading-[1.7] text-paper/90 [text-shadow:0_1px_14px_rgba(12,9,7,.45)]",
          )}
        >
          Cinematic films and fine-art photographs for weddings, new beginnings and every celebration in between — across India.
        </p>

        <div
          className={clsx(
            introFade,
            "delay-[.5s] mt-[clamp(30px,4.6vh,46px)] flex flex-wrap justify-center gap-3.5 max-md:w-[min(100%,320px)] max-md:flex-col max-md:items-stretch",
          )}
        >
          <ButtonLink variant="light" href="#collections">
            <span>Explore the Collections</span>
          </ButtonLink>
          <FilmTrigger film={HERO_FILM.src} filmTitle={HERO_FILM.title} className={buttonClass("ghostLight")}>
            <PlayIcon className="h-[11px] w-[9px] fill-current" />
            <span>Watch Our Film</span>
          </FilmTrigger>
        </div>
      </Container>

      <Container
        className={clsx(
          introFade,
          "delay-[.75s] absolute inset-x-0 bottom-0 z-2 grid grid-cols-[1fr_auto_1fr] items-end pb-[30px] max-md:grid-cols-1 max-md:justify-items-center",
          "font-sans text-[.62rem] leading-none font-medium tracking-[.3em] text-paper/72 uppercase",
        )}
        aria-hidden="true"
      >
        <span className="max-md:hidden">Bengaluru — Across India</span>
        <span className="flex flex-col items-center gap-3.5 pl-[.3em]">
          <span className="relative h-14 w-px overflow-hidden bg-paper/24 after:absolute after:top-0 after:left-0 after:h-[45%] after:w-px after:animate-cue after:bg-paper" />
          Scroll
        </span>
        <span className="justify-self-end max-md:hidden">Weddings · Pre-Weddings · Portraits</span>
      </Container>
    </section>
  );
}
