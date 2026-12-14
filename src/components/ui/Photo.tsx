/* eslint-disable @next/next/no-img-element -- photos are pre-sized responsive WebPs (tools/build_images.py),
   so a plain <img srcset> serves them directly and keeps the site deployable as static files. */
import type { ComponentPropsWithRef, CSSProperties } from "react";
import { photo, photoFallback, photoSrcSet } from "@/lib/photos";

type PhotoProps = Omit<ComponentPropsWithRef<"img">, "src" | "srcSet" | "width" | "height" | "alt"> & {
  slug: string;
  alt: string;
  /** e.g. "(min-width: 1024px) 38vw, 88vw" — required so the browser picks the right file */
  sizes: string;
  /** Largest file to offer (small frames don't need the 2400px version) */
  maxWidth?: number;
  /** CSS object-position, for art-directed crops */
  position?: string;
  /** Load immediately (above the fold) instead of lazily */
  eager?: boolean;
  "data-parallax-img"?: boolean;
};

export function Photo({ slug, alt, sizes, maxWidth, position, eager, style, ...rest }: PhotoProps) {
  const { w, h } = photo(slug);
  const merged: CSSProperties | undefined = position ? { objectPosition: position, ...style } : style;
  return (
    <img
      src={photoFallback(slug)}
      srcSet={photoSrcSet(slug, maxWidth)}
      sizes={sizes}
      width={w}
      height={h}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      style={merged}
      {...rest}
    />
  );
}

/** Placeholder colour (the photo's dominant colour) for a frame while it loads */
export const photoBg = (slug: string): CSSProperties => ({ backgroundColor: photo(slug).color });
