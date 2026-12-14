import { Photo, photoBg } from "@/components/ui/Photo";
import { Container, Display, Eyebrow, LinkArrow } from "@/components/ui/primitives";

export function About() {
  return (
    <section id="about" className="relative py-(--section)">
      <Container className="grid grid-cols-12 items-end gap-x-(--grid-gap) max-lg:gap-y-[clamp(72px,12vw,112px)]">
        {/* mb-[15%] = the detail photo's overhang (12% of a 4:5 frame's height = 15% of its width),
            so its bottom edge lines up with the signature row on the right */}
        <div className="relative col-[1/span_5] mb-[15%] max-lg:col-[1/span_10] max-lg:mb-0 max-md:col-[1/span_11]">
          <figure className="reveal-img relative m-0 aspect-[4/5] overflow-hidden" style={photoBg("wedding-bride-portrait")} data-reveal>
            <Photo
              slug="wedding-bride-portrait"
              alt="A bride in a red and gold silk saree and temple jewellery, smiling softly"
              sizes="(min-width: 1024px) 38vw, 88vw"
              className="absolute inset-0 size-full object-cover will-change-transform [transform:scale(1.12)]"
              data-parallax-img
            />
          </figure>
          <figure
            className="reveal-img absolute -right-[26%] -bottom-[12%] m-0 aspect-[2/3] w-[44%] overflow-hidden outline-[length:clamp(6px,.8vw,12px)] outline-paper outline-solid max-xl:-right-[18%] max-lg:-right-[12%] max-lg:-bottom-[10%] max-lg:w-[40%] max-md:-right-[6%] max-md:w-[42%]"
            style={photoBg("engagement-ring-drop")}
            data-reveal
            data-delay="2"
          >
            <Photo
              slug="engagement-ring-drop"
              alt="A groom's hand letting a gold ring fall into the bride's hennaed palm"
              sizes="(min-width: 1024px) 18vw, 40vw"
              maxWidth={1080}
              className="size-full object-cover"
            />
          </figure>
        </div>

        <div className="col-[8/span_5] max-xl:col-[7/span_6] max-lg:col-span-full">
          <Eyebrow data-reveal>The Studio</Eyebrow>
          <Display className="mb-[clamp(30px,3vw,44px)]" data-reveal>
            Unhurried, honest&nbsp;&amp;
            <br /> <em>quietly cinematic.</em>
          </Display>
          <div data-reveal>
            <p className="font-serif text-[clamp(1.32rem,1.1rem+.6vw,1.68rem)] leading-[1.42] font-normal text-ink">
              We are a team of photographers and filmmakers who believe the most beautiful images are the ones that feel true.
            </p>
            <p className="mb-[18px] max-w-[46ch] text-muted">
              From the first ritual of the morning to the last dance of the night, we document your celebration with an editorial eye and a
              filmmaker&apos;s sense of story — so that years from now, you don&apos;t just see your day, you feel it again.
            </p>
            <p className="mb-[18px] max-w-[46ch] text-muted">
              Weddings and pre-wedding journeys, engagements, maternity, newborns and family milestones: every chapter, told with the same care.
            </p>
          </div>
          <div className="mt-10 flex flex-wrap items-center justify-between gap-x-8 gap-y-5 border-t border-line pt-[30px]" data-reveal>
            <span className="font-serif text-[1.9rem] leading-none text-ink italic">The FocusTech</span>
            <LinkArrow href="#enquire">Begin your story</LinkArrow>
          </div>
        </div>
      </Container>
    </section>
  );
}
