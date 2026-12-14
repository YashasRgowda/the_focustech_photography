import { COLLECTIONS } from "@/data/collections";
import { NAV_LINKS, SITE } from "@/data/site";
import { Brand } from "@/components/site/Brand";
import { CurrentYear } from "@/components/site/CurrentYear";
import { ButtonLink, Container, Display } from "@/components/ui/primitives";

const heading = "m-0 mb-2.5 font-sans text-[.64rem] leading-none font-medium tracking-[.3em] text-gold-2 uppercase";
const item = "w-fit text-[.95rem] leading-[1.5] text-paper/70 transition-colors duration-300";

export function Footer() {
  return (
    <footer className="border-t border-night-line bg-night pt-[clamp(84px,9vw,140px)] pb-[34px] text-paper/70">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-8 border-b border-night-line pb-[clamp(56px,6vw,96px)] max-md:flex-col max-md:items-start">
          <Display as="p" size="footer" dark className="max-w-[15ch] text-paper">
            Let&apos;s create something <em>timeless.</em>
          </Display>
          <ButtonLink variant="ghostLight" href="#enquire">
            <span>Start an Enquiry</span>
          </ButtonLink>
        </div>

        <div className="grid grid-cols-[2fr_1fr_1fr_1.25fr] gap-x-(--grid-gap) gap-y-10 py-[clamp(52px,5.5vw,84px)] max-lg:grid-cols-2">
          <div className="max-lg:col-span-full">
            <Brand variant="footer" />
            <p className="mt-[26px] max-w-[34ch] text-[.95rem] leading-[1.8]">
              Wedding &amp; portrait photographers and filmmakers based in Bengaluru, telling stories across India.
            </p>
          </div>
          <nav className="grid content-start gap-3" aria-label="Footer">
            <h3 className={heading}>Explore</h3>
            {NAV_LINKS.slice(0, 5).map((l) => (
              <a key={l.href} className={`${item} hover:text-paper`} href={l.href}>
                {l.label}
              </a>
            ))}
          </nav>
          <nav className="grid content-start gap-3" aria-label="Collections">
            <h3 className={heading}>Collections</h3>
            {COLLECTIONS.map((c) => (
              <a key={c.category} className={`${item} hover:text-paper`} href="#portfolio" data-filter-link={c.category}>
                {c.title}
              </a>
            ))}
          </nav>
          <div className="grid content-start gap-3 max-lg:col-span-full">
            <h3 className={heading}>Contact</h3>
            {SITE.phones.map((p) => (
              <a key={p.tel} className={`${item} hover:text-paper`} href={`tel:${p.tel}`}>
                {p.display}
              </a>
            ))}
            <a className={`${item} hover:text-paper`} href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noopener">
              WhatsApp
            </a>
            <span className={item}>Bengaluru, Karnataka, India</span>
          </div>
        </div>

        <div className="flex flex-wrap justify-between gap-x-6 gap-y-4 border-t border-night-line pt-7 text-[.78rem] tracking-[.04em] text-paper/46">
          <span>
            © <CurrentYear /> The FocusTech Photography. All rights reserved.
          </span>
          <a href="#top" className="hover:text-paper">
            Back to top <span aria-hidden="true">↑</span>
          </a>
        </div>
      </Container>
    </footer>
  );
}
