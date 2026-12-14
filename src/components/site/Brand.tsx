import clsx from "clsx";

type BrandProps = {
  variant: "header" | "footer";
  /** header only: on the solid (scrolled) header the "Photography" line turns gold */
  solid?: boolean;
};

export function Brand({ variant, solid }: BrandProps) {
  const footer = variant === "footer";
  return (
    <a
      className={clsx(
        "flex flex-col gap-[7px] leading-none",
        footer ? "items-start text-paper" : "items-center max-lg:items-start",
      )}
      href="#top"
      aria-label={footer ? undefined : "The FocusTech Photography — home"}
    >
      <span
        className={clsx(
          "font-sans text-[.94rem] leading-none font-medium tracking-[.44em] whitespace-nowrap uppercase",
          footer ? "pl-0" : "pl-[.44em] max-lg:pl-0",
        )}
      >
        The FocusTech
      </span>
      <span
        className={clsx(
          "font-sans text-[.54rem] leading-none font-normal tracking-[.7em] uppercase transition-[color,opacity] duration-[.6s] ease-lux",
          footer ? "pl-0 text-gold-2" : ["pl-[.7em] max-lg:pl-0", solid ? "text-gold" : "opacity-72"],
        )}
      >
        Photography
      </span>
    </a>
  );
}
