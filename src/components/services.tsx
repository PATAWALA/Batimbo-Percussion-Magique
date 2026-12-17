"use client";

import Image from "next/image";
import { photos } from "@/lib/content";
import { useLang } from "./lang";
import { Reveal } from "./reveal";
import { SectionLabel } from "./section-label";

export function Services() {
  const { t, lang } = useLang();

  return (
    <section id="prestations" className="relative overflow-hidden bg-ink py-24 md:py-36">
      {/* Leaping drummer bleeds in from the right edge, behind the list. */}
      <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[45%] lg:block">
        <Image
          src={photos.stageLeap.src}
          alt={photos.stageLeap.alt[lang]}
          fill
          sizes="45vw"
          className="object-cover object-top opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/60" />
      </div>

      <div className="relative mx-auto max-w-[1400px] px-5 md:px-10">
        <SectionLabel n="05">{t.services.label}</SectionLabel>
        <Reveal>
          <h2 className="font-serif mt-6 max-w-3xl text-5xl leading-none italic md:text-8xl">{t.services.title}</h2>
        </Reveal>

        <ol className="mt-14 max-w-3xl md:mt-20">
          {t.services.items.map((s, i) => (
            <Reveal as="li" key={s.t} delay={i * 70}>
              <div className="group grid grid-cols-[3rem_1fr] gap-4 border-t border-bone/12 py-7 md:grid-cols-[5rem_1fr] md:py-8">
                <span className="font-display pt-1 text-sm text-bone/50">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <p className="font-display text-3xl leading-none font-black uppercase transition-colors duration-300 group-hover:text-red md:text-5xl">
                    {s.t}
                  </p>
                  <p className="mt-3 text-bone/80">{s.d}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </ol>

        <Reveal>
          <p className="mt-10 flex items-center gap-3 text-xs tracking-[0.22em] text-hide uppercase">
            <span className="h-2 w-2 rounded-full bg-green" aria-hidden />
            {t.services.travel}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
