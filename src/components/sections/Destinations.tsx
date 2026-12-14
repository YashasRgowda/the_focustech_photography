import { CenterHead, Container } from "@/components/ui/primitives";
import { DestinationsMap } from "./DestinationsMap";
import { IndiaMapSvg } from "./IndiaMapSvg";

export function Destinations() {
  return (
    <section id="destinations" className="relative overflow-hidden bg-paper py-(--section)">
      <Container>
        <CenterHead
          eyebrow="Destinations Across India"
          title={
            <>
              Love Knows No Borders,
              <br /> <em>Neither Do We</em>
            </>
          }
          lede="From the backwaters of Kerala to the palaces of Rajasthan and the high passes of Ladakh — wherever your story unfolds in India, we travel to tell it."
          spacing="mb-[clamp(40px,5vw,72px)]"
        />

        <DestinationsMap svg={<IndiaMapSvg />} />

        <p
          className="mt-[clamp(48px,5vw,72px)] mb-0 flex flex-wrap items-center justify-center gap-3.5 text-center font-sans text-[.64rem] leading-[1.6] font-medium tracking-[.26em] text-muted uppercase"
          data-reveal
        >
          <span className="size-2.5 rounded-full bg-ink shadow-[0_0_0_3px_var(--color-paper),0_0_0_4px_var(--color-ink)]" aria-hidden="true" />
          Home studio in Bengaluru · Travelling to every state and union territory
        </p>
      </Container>
    </section>
  );
}
