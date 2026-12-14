import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});
const sans = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-jost",
  display: "swap",
});

// TODO before launch: set NEXT_PUBLIC_SITE_URL to the final domain (e.g. in Vercel's project settings)
// so the Open Graph image resolves to an absolute URL.
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

export const metadata: Metadata = {
  ...(siteUrl && { metadataBase: new URL(siteUrl), alternates: { canonical: "/" } }),
  title: "The FocusTech Photography — Luxury Wedding & Portrait Photographers, Bengaluru",
  description:
    "Cinematic wedding films and fine-art photography for weddings, pre-weddings, engagements, maternity, baby showers, newborns and celebrations — based in Bengaluru, available across India.",
  openGraph: {
    type: "website",
    title: "The FocusTech Photography — Stories of love, told in light",
    description: "Cinematic wedding films and fine-art photography, based in Bengaluru and available across India.",
    images: ["/img/og-image.jpg"],
  },
  twitter: { card: "summary_large_image" },
  icons: {
    icon: [
      { url: "/img/favicon.svg", type: "image/svg+xml" },
      { url: "/img/favicon-32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: "/img/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0e0c0a",
};

// Runs before first paint: enables the JS-only styles (reveals, intro) and raises the loader.
// Fail-safe: if the app never hydrates, drop the loader after 6s so the page is still usable.
const BOOT = `(function(){var c=document.documentElement.classList;c.add('js','is-loading');setTimeout(function(){if(c.contains('is-loading')){c.remove('is-loading');c.add('is-ready')}},6000)})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${serif.variable} ${sans.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: BOOT }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
