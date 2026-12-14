// Studio details used across the page. Change contact numbers here only.
export const SITE = {
  name: "The FocusTech Photography",
  shortName: "The FocusTech",
  city: "Bengaluru",
  region: "Karnataka",
  phones: [
    { display: "+91 97402 30549", tel: "+919740230549", schema: "+91-97402-30549" },
    { display: "+91 98455 63331", tel: "+919845563331", schema: "+91-98455-63331" },
  ],
  /** WhatsApp number for enquiries (country code, no +) */
  whatsapp: "919740230549",
} as const;

export const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#collections", label: "Collections" },
  { href: "#portfolio", label: "Portfolio" },
  { href: "#films", label: "Films" },
  { href: "#destinations", label: "Destinations" },
  { href: "#enquire", label: "Enquire" },
] as const;

export const HERO_FILM = { src: "/video/film-red-and-gold.mp4", title: "An Evening in Red & Gold" } as const;

export const HERO_POSTER = "/video/hero-poster.jpg";
