"use client";

import Image from "next/image";
import { photos } from "@/lib/content";
import { useLang } from "./lang";
import { Reveal } from "./reveal";
import { SectionLabel } from "./section-label";

export function Ingoma() {
  const { t, lang } = useLang();

  return (
    <section id="ingoma" className="relative bg-ink py-24 md:py-40">
      <div className="mx-auto grid max-w-[1400px] gap-14 px-5 md:grid-cols-12 md:gap-10 md:px-10">
        <div className="md:col-span-7">
          <SectionLabel n="01">{t.ingoma.label}</SectionLabel>

          <Reveal>
            <p className="font-serif mt-8 text-[2.6rem] leading-[1.02] md:text-[4.6rem]">
              {t.ingoma.lead} <span className="text-bone/60 italic">{t.ingoma.lead2}</span>
            </p>
          </Reveal>

          <Reveal delay={150}>
            <p className="mt-10 max-w-md text-base leading-relaxed text-bone/85 md:text-lg">{t.ingoma.body}</p>
          </Reveal>

          <dl className="mt-16 grid grid-cols-3 gap-4 border-t border-bone/15 pt-8 md:mt-24 md:max-w-2xl">
            {t.ingoma.stats.map((s, i) => (
              <Reveal key={s.l} delay={i * 120}>
                <dt className="sr-only">{s.l}</dt>
                <dd>
                  <span className="font-display block text-6xl leading-none font-black md:text-8xl">
                    {s.n}
                    {i === 0 && <span className="text-red">+</span>}
                  </span>
                  <span className="mt-3 block text-[0.7rem] tracking-[0.22em] text-bone/75 uppercase md:text-xs">{s.l}</span>
                </dd>
              </Reveal>
            ))}
          </dl>
        </div>

        <Reveal className="relative md:col-span-5 md:pt-24" delay={100}>
          <div className="relative aspect-[4/5] overflow-hidden">
            <Image
              src={photos.sepia.src}
              alt={photos.sepia.alt[lang]}
              fill
              sizes="(min-width: 768px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
          {/* Mobile: drum and text side by side. Desktop: drum overlaps the photo's corner, text right-aligned. */}
          <div className="flex items-start gap-5 md:block">
            <div className="relative -mt-10 ml-3 w-28 shrink-0 overflow-hidden border-4 border-ink md:absolute md:-bottom-8 md:-left-16 md:mt-0 md:ml-0 md:w-56">
              <Image src={photos.drum.src} alt={photos.drum.alt[lang]} width={photos.drum.w} height={photos.drum.h} sizes="(min-width: 768px) 224px, 112px" />
            </div>
            <p className="pt-5 text-[0.95rem] leading-relaxed text-bone/85 md:mt-16 md:ml-auto md:max-w-xs md:pt-0 md:text-right md:text-sm md:text-bone/75">
              <span className="mb-2 block text-[0.72rem] tracking-[0.25em] text-hide uppercase">UNESCO · 2014</span>
              {t.ingoma.unesco}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
