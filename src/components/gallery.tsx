"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { gallery } from "@/lib/content";
import { useLang } from "./lang";
import { Reveal } from "./reveal";
import { SectionLabel } from "./section-label";

export function Gallery() {
  const { t, lang } = useLang();
  const [index, setIndex] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (index !== null && !d.open) d.showModal();
    if (index === null && d.open) d.close();
  }, [index]);

  const step = useCallback(
    (dir: 1 | -1) => setIndex((i) => (i === null ? i : (i + dir + gallery.length) % gallery.length)),
    [],
  );

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, step]);

  const current = index === null ? null : gallery[index];

  return (
    <section id="galerie" className="bg-soil py-24 md:py-36">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <SectionLabel n="02">{t.gallery.label}</SectionLabel>
            <Reveal>
              <h2 className="font-display mt-6 text-6xl leading-[0.92] font-black text-balance uppercase md:text-[8.5rem]">
                {t.gallery.title}
              </h2>
            </Reveal>
          </div>
        </div>

        <div className="mt-14 columns-2 gap-3 md:mt-20 md:columns-3 md:gap-4 lg:columns-4">
          {gallery.map((photo, i) => (
            <Reveal key={photo.src} className="mb-3 break-inside-avoid md:mb-4" delay={(i % 4) * 80}>
              <button
                type="button"
                onClick={() => setIndex(i)}
                className="group relative block w-full overflow-hidden bg-bark"
                aria-label={photo.alt[lang]}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt[lang]}
                  width={photo.w}
                  height={photo.h}
                  sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                  style={photo.zoom ? { transform: `scale(${photo.zoom})` } : undefined}
                  className="h-auto w-full transition-[transform,filter] duration-700 ease-[var(--ease-strike)] group-hover:scale-[1.04] md:grayscale-[35%] md:group-hover:grayscale-0"
                />
                <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-red transition-transform duration-500 group-hover:scale-x-100" />
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <dialog
        ref={dialog}
        onClose={() => setIndex(null)}
        onClick={(e) => e.target === e.currentTarget && setIndex(null)}
        className="m-0 h-[100svh] max-h-none w-screen max-w-none bg-transparent p-0 text-bone"
      >
        {current && (
          <div className="flex h-full flex-col" onClick={(e) => e.target === e.currentTarget && setIndex(null)}>
            <div className="flex items-center justify-between px-5 py-4 text-xs tracking-[0.2em] uppercase md:px-10">
              <span className="text-bone/70">
                {String(index! + 1).padStart(2, "0")} / {String(gallery.length).padStart(2, "0")}
              </span>
              <button type="button" onClick={() => setIndex(null)} className="text-bone/70 hover:text-bone">
                {t.lightbox.close} ✕
              </button>
            </div>
            <figure className="relative min-h-0 flex-1" onClick={(e) => e.target === e.currentTarget && setIndex(null)}>
              <Image
                key={current.src}
                src={current.src}
                alt={current.alt[lang]}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </figure>
            <div className="flex items-center justify-between gap-4 px-5 py-5 md:px-10">
              <button type="button" onClick={() => step(-1)} className="px-2 py-2 text-2xl text-bone/70 hover:text-bone" aria-label={t.lightbox.prev}>
                ←
              </button>
              <p className="text-center text-sm text-bone/70">
                {current.alt[lang]}
                {current.credit && <span className="ml-2 text-bone/60">© {current.credit}</span>}
              </p>
              <button type="button" onClick={() => step(1)} className="px-2 py-2 text-2xl text-bone/70 hover:text-bone" aria-label={t.lightbox.next}>
                →
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
