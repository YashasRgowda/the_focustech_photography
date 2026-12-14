"use client";

// Enquiry form → WhatsApp. Nothing is stored or sent anywhere else: on submit it opens WhatsApp
// with the details written out as a message to the studio.
import clsx from "clsx";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { OCCASION_OPTIONS } from "@/data/categories";
import { SITE } from "@/data/site";
import { Button } from "@/components/ui/primitives";
import { useSite } from "@/components/site/SiteProvider";

const control = (invalid?: boolean) =>
  clsx(
    "w-full appearance-none rounded-none border-0 border-b bg-transparent pt-2 pb-3 font-sans text-[1.04rem] leading-[1.4] font-light text-paper outline-none [color-scheme:dark]",
    "transition-[border-color] duration-[.4s] ease-lux focus:border-gold-2",
    invalid ? "border-error" : "border-paper/24",
  );

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="grid gap-2">
      <span className="font-sans text-[.6rem] leading-none font-medium tracking-[.26em] text-paper/55 uppercase">{label}</span>
      {children}
    </label>
  );
}

function buildMessage(data: FormData) {
  const get = (n: string) => String(data.get(n) ?? "").trim();
  let date = get("date");
  if (date) {
    const d = new Date(`${date}T00:00:00`);
    if (!isNaN(d.getTime())) date = d.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
  }
  const occasion = get("occasion");
  const what = !occasion || occasion === "Something else" ? "a shoot" : `${/^[aeiou]/i.test(occasion) ? "an" : "a"} ${occasion.toLowerCase()} shoot`;
  return [
    `Hello The FocusTech! I'd like to enquire about ${what}.`,
    "",
    `Name: ${get("name")}`,
    `Phone: ${get("phone")}`,
    date ? `Date: ${date}` : null,
    get("city") ? `City / venue: ${get("city")}` : null,
    get("message") ? `About it: ${get("message")}` : null,
  ]
    .filter((l) => l !== null)
    .join("\n");
}

export function EnquiryForm() {
  const { occasionRequest } = useSite();
  const [invalid, setInvalid] = useState<{ name: boolean; phone: boolean } | null>(null);
  const selectRef = useRef<HTMLSelectElement>(null);

  /* "Plan your … shoot" links preselect the occasion */
  useEffect(() => {
    const select = selectRef.current;
    if (!select || !occasionRequest) return;
    if (Array.from(select.options).some((o) => o.value === occasionRequest.value)) select.value = occasionRequest.value;
  }, [occasionRequest]);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const missing = { name: !String(data.get("name") ?? "").trim(), phone: !String(data.get("phone") ?? "").trim() };
    setInvalid(missing);
    if (missing.name || missing.phone) return;
    window.open(`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(buildMessage(data))}`, "_blank", "noopener");
  };
  const hasError = !!invalid && (invalid.name || invalid.phone);

  return (
    <form className="grid gap-[30px]" noValidate onSubmit={onSubmit} data-reveal>
      <div className="grid grid-cols-2 gap-[30px] max-md:grid-cols-1">
        <Field label="Your name">
          <input className={control(invalid?.name)} type="text" name="name" autoComplete="name" required aria-invalid={invalid?.name || undefined} />
        </Field>
        <Field label="Phone">
          <input
            className={control(invalid?.phone)}
            type="tel"
            name="phone"
            autoComplete="tel"
            inputMode="tel"
            required
            aria-invalid={invalid?.phone || undefined}
          />
        </Field>
      </div>
      <div className="grid grid-cols-2 gap-[30px] max-md:grid-cols-1">
        <Field label="Occasion">
          <span className="relative block">
            <select ref={selectRef} className={clsx(control(), "cursor-pointer pr-7 [&>option]:bg-white [&>option]:text-[#111]")} name="occasion" required>
              {OCCASION_OPTIONS.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </select>
            <svg
              className="pointer-events-none absolute top-1/2 right-0.5 h-2 w-3 -translate-y-1/2 fill-none stroke-gold-2 stroke-[1.2]"
              viewBox="0 0 12 8"
              aria-hidden="true"
            >
              <path d="M1 1l5 5 5-5" />
            </svg>
          </span>
        </Field>
        <Field label="Date">
          <input className={control()} type="date" name="date" />
        </Field>
      </div>
      <Field label="City / venue">
        <input className={control()} type="text" name="city" autoComplete="address-level2" />
      </Field>
      <Field label="Tell us a little about it">
        <textarea className={clsx(control(), "min-h-[92px] resize-y")} name="message" rows={3} />
      </Field>
      <div className="mt-1.5 flex flex-wrap items-center gap-x-6 gap-y-[18px]">
        <Button variant="gold" type="submit" className="max-md:flex-[1_1_100%]">
          <span>Send Enquiry on WhatsApp</span>
        </Button>
        <p className="m-0 max-w-[28ch] text-[.8rem] leading-[1.55] text-paper/50">Opens WhatsApp with your details — nothing is stored on this site.</p>
      </div>
      <p className="m-0 text-[.88rem] text-error" role="alert" hidden={!hasError}>
        Please add your name and phone number so we can reach you.
      </p>
    </form>
  );
}
