"use client";

import Image from "next/image";
import { photos } from "@/lib/content";
import { useLang } from "./lang";
import { Reveal } from "./reveal";
import { SectionLabel } from "./section-label";

export function Stages() {
  const { t, lang } = useLang();

  return (
    <section id="scenes" className="relative overflow-hidden bg-bone py-24 text-ink md:py-36">
      <div className="mx-auto grid max-w-[1400px] gap-16 px-5 md:grid-cols-12 md:gap-10 md:px-10">
        <div className="md:col-span-7">
          <SectionLabel n="04" tone="light">
            {t.stages.label}
          </SectionLabel>
          <Reveal>
            <h2 className="font-display mt-6 text-6xl leading-[0.92] font-black text-balance uppercase md:text-8xl">{t.stages.title}</h2>
          </Reveal>

          <ol className="mt-14 md:mt-20">
            {t.stages.items.map((s, i) => (
              <Reveal as="li" key={s.t} delay={i * 70}>
                <div className="group grid grid-cols-[4.5rem_1fr] items-baseline gap-4 border-t border-ink/15 py-6 transition-colors md:grid-cols-[7rem_1fr] md:py-7">
                  <span className="font-display text-2xl font-black text-red md:text-3xl">{s.y}</span>
                  <div>
                    <p className="font-display text-2xl leading-tight font-bold uppercase transition-transform duration-500 group-hover:translate-x-2 md:text-4xl">
                      {s.t}
                    </p>
                    <p className="mt-1 text-sm text-ink/75">{s.d}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>

        <Reveal className="md:col-span-5" delay={150}>
          <figure className="md:sticky md:top-28">
            <div className="relative rotate-[1.5deg] shadow-[0_30px_60px_-20px_rgb(14_10_8/0.55)] transition-transform duration-700 hover:rotate-0">
              <Image
                src={photos.afrofestival.src}
                alt={photos.afrofestival.alt[lang]}
                width={photos.afrofestival.w}
                height={photos.afrofestival.h}
                sizes="(min-width: 768px) 38vw, 100vw"
                className="h-auto w-full"
              />
            </div>
            <figcaption className="mt-6 text-[0.7rem] tracking-[0.22em] text-ink/70 uppercase">
              {t.stages.poster} · AfroFestival Ottawa 2026
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
