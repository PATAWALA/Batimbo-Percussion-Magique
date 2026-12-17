"use client";

import { contact } from "@/lib/content";
import { useLang } from "./lang";
import { Reveal } from "./reveal";

const field =
  "peer w-full border-0 border-b-2 border-bone/60 bg-transparent px-0 pt-6 pb-2 text-lg text-bone placeholder-transparent outline-none transition-colors focus:border-bone [color-scheme:dark]";
const label =
  "pointer-events-none absolute top-0 left-0 text-[0.7rem] tracking-[0.22em] text-bone uppercase";

/**
 * No backend yet: the form composes an email to the group in the visitor's own mail app.
 * To receive requests directly, swap onSubmit for a POST to a form service (Formspree, Resend...).
 */
export function Booking() {
  const { t } = useLang();
  const b = t.book;

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    const body = [
      `${b.name} : ${get("name")}`,
      `${b.email} : ${get("email")}`,
      `${b.type} : ${get("type")}`,
      `${b.date} : ${get("date")}`,
      `${b.city} : ${get("city")}`,
      "",
      get("message"),
    ].join("\n");
    const subject = `${b.subject} · ${get("type")} · ${get("date")}`;
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <section id="reserver" className="relative overflow-hidden bg-red py-24 md:py-36">
      <div
        aria-hidden
        className="font-display pointer-events-none absolute -right-8 -bottom-16 text-[38vw] leading-none font-black text-ink/10 uppercase select-none md:-bottom-24"
      >
        Ingoma
      </div>

      <div className="relative mx-auto grid max-w-[1400px] gap-16 px-5 md:grid-cols-12 md:gap-10 md:px-10">
        <div className="md:col-span-5">
          <p className="text-[0.72rem] tracking-[0.3em] text-bone uppercase">{b.label}</p>
          <Reveal>
            <h2 className="font-display mt-6 text-6xl leading-[0.92] font-black text-balance uppercase md:text-7xl xl:text-8xl">{b.title}</h2>
          </Reveal>
          <p className="mt-8 max-w-sm text-lg text-bone">{b.sub}</p>

          <div className="mt-14 space-y-4">
            <p className="text-[0.7rem] tracking-[0.22em] text-bone/90 uppercase">{b.direct}</p>
            <a href={`mailto:${contact.email}`} className="block text-xl break-all underline-offset-8 hover:underline md:text-2xl">
              {contact.email}
            </a>
            {contact.whatsapp ? (
              <a
                href={`https://wa.me/${contact.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-ink px-5 py-3 text-sm tracking-[0.18em] uppercase transition-colors hover:bg-bone hover:text-ink"
              >
                {b.whatsapp} ↗
              </a>
            ) : (
              <p className="text-lg text-bone/90">
                <span className="mr-3 text-[0.7rem] tracking-[0.22em] text-bone/90 uppercase">{b.whatsapp}</span>
                {contact.whatsappHandle}
              </p>
            )}
          </div>
        </div>

        <Reveal className="md:col-span-6 md:col-start-7">
          <form onSubmit={onSubmit} className="grid gap-8 sm:grid-cols-2">
            <div className="relative">
              <input id="name" name="name" required autoComplete="name" placeholder={b.name} className={field} />
              <label htmlFor="name" className={label}>{b.name}</label>
            </div>
            <div className="relative">
              <input id="email" name="email" type="email" required autoComplete="email" placeholder={b.email} className={field} />
              <label htmlFor="email" className={label}>{b.email}</label>
            </div>
            <div className="relative">
              <select id="type" name="type" required defaultValue="" className={`${field} appearance-none`}>
                <option value="" disabled className="bg-ink" />
                {b.types.map((ty) => (
                  <option key={ty} value={ty} className="bg-ink">
                    {ty}
                  </option>
                ))}
              </select>
              <label htmlFor="type" className={label}>{b.type}</label>
              <span className="pointer-events-none absolute right-0 bottom-3 text-bone/70" aria-hidden>↓</span>
            </div>
            <div className="relative">
              <input id="date" name="date" type="date" className={field} />
              <label htmlFor="date" className={label}>{b.date}</label>
            </div>
            <div className="relative sm:col-span-2">
              <input id="city" name="city" autoComplete="address-level2" placeholder={b.city} className={field} />
              <label htmlFor="city" className={label}>{b.city}</label>
            </div>
            <div className="relative sm:col-span-2">
              <textarea id="message" name="message" rows={4} placeholder={b.message} className={`${field} resize-none`} />
              <label htmlFor="message" className={label}>{b.message}</label>
            </div>
            <div className="sm:col-span-2">
              <button
                type="submit"
                className="group flex w-full items-center justify-between bg-ink px-7 py-5 text-sm font-semibold tracking-[0.2em] uppercase transition-colors hover:bg-bone hover:text-ink sm:w-auto sm:gap-10"
              >
                {b.send}
                <span className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden>→</span>
              </button>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
