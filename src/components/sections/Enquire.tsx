import { SITE } from "@/data/site";
import { Photo, photoBg } from "@/components/ui/Photo";
import { Display, Eyebrow, Grain } from "@/components/ui/primitives";
import { EnquiryForm } from "./EnquiryForm";

const label = "mb-2.5 font-sans text-[.6rem] leading-none font-medium tracking-[.26em] text-gold-2 uppercase";
const value = "w-fit font-serif text-[1.28rem] leading-[1.45] text-paper";

export function Enquire() {
  return (
    <section id="enquire" className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] bg-night text-paper max-lg:grid-cols-1">
      <div
        className="relative min-h-[600px] overflow-hidden max-lg:aspect-[4/3] max-lg:min-h-0 max-md:aspect-square"
        style={photoBg("prewedding-golden-grass")}
      >
        <Photo
          slug="prewedding-golden-grass"
          alt="A couple embracing in tall golden grass at sunset"
          sizes="(min-width: 1024px) 50vw, 100vw"
          // keep the couple's faces clear of the top edge on the shorter, stacked crop
          className="absolute inset-0 size-full object-cover will-change-transform [transform:scale(1.12)] max-lg:object-[50%_40%]"
          data-parallax-img
        />
      </div>

      <div className="relative flex items-center overflow-hidden px-(--gutter) py-(--section)">
        <Grain soft />
        <div className="relative z-2 mx-auto w-full max-w-[560px]">
          <Eyebrow data-reveal>Enquiries</Eyebrow>
          <Display size="enquire" dark data-reveal>
            Let&apos;s tell <em>your</em> story.
          </Display>
          <p className="mt-[26px] mb-[50px] max-w-[44ch] text-paper/70" data-reveal>
            Tell us about your celebration — the date, the city, the people who matter — and we&apos;ll get back to you personally.
          </p>

          <EnquiryForm />

          <div className="mt-[60px] grid grid-cols-2 gap-7 border-t border-night-line pt-[34px] max-md:grid-cols-1" data-reveal>
            <div className="grid content-start gap-1">
              <span className={label}>Call or WhatsApp</span>
              {SITE.phones.map((p) => (
                <a key={p.tel} className={`${value} hover:text-gold-3`} href={`tel:${p.tel}`}>
                  {p.display}
                </a>
              ))}
            </div>
            <div className="grid content-start gap-1">
              <span className={label}>Studio</span>
              <span className={value}>Bengaluru, Karnataka</span>
              <span className={value}>Available across India</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
