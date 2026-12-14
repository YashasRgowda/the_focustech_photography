// Shared building blocks. Rule of thumb for overrides: a component's base classes are never re-set
// by an unprefixed class from outside (two utilities for one property have no reliable winner);
// variations are props, responsive tweaks use max-*: variants.
import clsx from "clsx";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ComponentPropsWithoutRef, ElementType, ReactNode } from "react";

/* ---------- Layout ---------- */
export function Container({ className, ...rest }: ComponentPropsWithoutRef<"div">) {
  return <div className={clsx("mx-auto w-full max-w-[calc(var(--maxw)+var(--gutter)*2)] px-(--gutter)", className)} {...rest} />;
}

export function Grain({ soft }: { soft?: boolean }) {
  return <div className={clsx("grain", soft && "grain--soft")} aria-hidden="true" />;
}

/* ---------- Type ---------- */
const rule = "before:h-px before:w-9 before:flex-none before:bg-current before:opacity-70";
const ruleAfter = "after:h-px after:w-9 after:flex-none after:bg-current after:opacity-70";

type EyebrowProps = ComponentPropsWithoutRef<"p"> & {
  center?: boolean;
  /** gold on light backgrounds; light on photographs */
  tone?: "gold" | "light";
  /** bottom margin class */
  spacing?: string;
};
export function Eyebrow({ center, tone = "gold", spacing = "mb-[26px]", className, ...rest }: EyebrowProps) {
  return (
    <p
      className={clsx(
        "flex items-center gap-4 font-sans text-[.7rem] leading-[1.4] font-medium tracking-[.34em] uppercase",
        tone === "gold" ? "text-gold" : "text-paper/86",
        rule,
        center && ["justify-center", ruleAfter],
        spacing,
        className,
      )}
      {...rest}
    />
  );
}

const DISPLAY_SIZES = {
  section: "text-[clamp(2.5rem,1.3rem+3.9vw,5.25rem)]",
  enquire: "text-[clamp(2.6rem,1.4rem+3.4vw,4.9rem)]",
  footer: "text-[clamp(2.5rem,1.2rem+4.2vw,5.8rem)]",
} as const;

type DisplayProps<T extends ElementType> = {
  as?: T;
  size?: keyof typeof DISPLAY_SIZES;
  /** on dark backgrounds the italic accent is pale gold */
  dark?: boolean;
  className?: string;
  children: ReactNode;
} & Omit<ComponentPropsWithoutRef<T>, "as" | "className" | "children">;

export function Display<T extends ElementType = "h2">({ as, size = "section", dark, className, children, ...rest }: DisplayProps<T>) {
  const Tag = (as ?? "h2") as ElementType;
  return (
    <Tag
      className={clsx(
        "m-0 font-serif leading-[1.04] font-light tracking-[-0.012em] text-balance [&_em]:font-light [&_em]:italic",
        dark ? "[&_em]:text-gold-3" : "[&_em]:text-gold-deep",
        DISPLAY_SIZES[size],
        className,
      )}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/* ---------- Section heads ---------- */
type SplitHeadProps = {
  eyebrow: ReactNode;
  title: ReactNode;
  aside: ReactNode;
  dark?: boolean;
};
export function SplitHead({ eyebrow, title, aside, dark }: SplitHeadProps) {
  return (
    <header className="mb-[clamp(52px,6vw,92px)] grid grid-cols-12 items-end gap-x-(--grid-gap) gap-y-7">
      <div className="col-[1/span_7] max-lg:col-span-full">
        <Eyebrow data-reveal>{eyebrow}</Eyebrow>
        <Display dark={dark} data-reveal>
          {title}
        </Display>
      </div>
      <p
        className={clsx(
          "col-[9/span_4] m-0 max-w-[40ch] pb-[.5em] text-base leading-[1.8] max-lg:col-span-full max-lg:max-w-[52ch]",
          dark ? "text-paper/62" : "text-muted",
        )}
        data-reveal
      >
        {aside}
      </p>
    </header>
  );
}

type CenterHeadProps = {
  eyebrow: ReactNode;
  title: ReactNode;
  lede?: ReactNode;
  /** bottom margin class */
  spacing?: string;
};
export function CenterHead({ eyebrow, title, lede, spacing = "mb-[clamp(52px,6vw,92px)]" }: CenterHeadProps) {
  return (
    <header className={clsx("mx-auto max-w-[920px] text-center", spacing)}>
      <Eyebrow center data-reveal>
        {eyebrow}
      </Eyebrow>
      <Display data-reveal>{title}</Display>
      {lede && (
        <p className="mx-auto mt-[30px] mb-0 max-w-[58ch] text-[1.04rem] leading-[1.8] text-muted" data-reveal>
          {lede}
        </p>
      )}
    </header>
  );
}

/* ---------- Buttons & links ---------- */
const BUTTON_BASE = clsx(
  "relative isolate inline-flex h-14 cursor-pointer items-center justify-center gap-3 overflow-hidden border px-8 whitespace-nowrap",
  "font-sans text-[.7rem] leading-none font-medium tracking-[.26em] uppercase",
  "transition-[color,border-color] duration-[.6s] ease-lux [&>span]:relative",
  "max-md:h-[52px] max-md:px-6",
  // the fill wipes up from the bottom on hover
  "before:absolute before:inset-0 before:-z-1 before:origin-bottom before:scale-y-0 before:bg-(--btn-fill) before:transition-transform before:duration-[.7s] before:ease-lux hover:before:scale-y-100",
);
const BUTTON_VARIANTS = {
  light: "border-paper bg-paper text-ink [--btn-fill:var(--color-gold-3)]",
  ghostLight: "border-paper/50 text-paper [--btn-fill:var(--color-paper)] hover:border-paper hover:text-ink",
  gold: "border-gold-2 bg-gold-2 text-night [--btn-fill:var(--color-gold-3)]",
} as const;
export type ButtonVariant = keyof typeof BUTTON_VARIANTS;

export const buttonClass = (variant: ButtonVariant, className?: string) => clsx(BUTTON_BASE, BUTTON_VARIANTS[variant], className);

export function ButtonLink({ variant, className, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement> & { variant: ButtonVariant }) {
  return <a className={buttonClass(variant, className)} {...rest} />;
}

export function Button({ variant, className, type = "button", ...rest }: ButtonHTMLAttributes<HTMLButtonElement> & { variant: ButtonVariant }) {
  return <button type={type} className={buttonClass(variant, className)} {...rest} />;
}

export function LinkArrow({ children, className, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a
      className={clsx(
        "group/arrow inline-flex items-center gap-[18px] font-sans text-[.7rem] leading-none font-medium tracking-[.26em] text-ink uppercase",
        className,
      )}
      {...rest}
    >
      {children}
      <span
        className={clsx(
          "relative h-px w-[46px] bg-current transition-[width] duration-[.6s] ease-lux group-hover/arrow:w-[68px]",
          "after:absolute after:-top-[3px] after:right-0 after:size-[7px] after:rotate-45 after:border-t after:border-r after:border-current",
        )}
        aria-hidden="true"
      />
    </a>
  );
}

/* Round outline icon button used by the lightbox and film player */
export const iconButtonClass = clsx(
  "grid size-[52px] flex-none cursor-pointer place-items-center rounded-full border border-paper/28 bg-transparent text-paper",
  "transition-[background-color,color,border-color] duration-[.4s] ease-lux hover:border-paper hover:bg-paper hover:text-ink",
  "[&_svg]:size-5 [&_svg]:fill-none [&_svg]:stroke-current [&_svg]:stroke-[1.2]",
);
