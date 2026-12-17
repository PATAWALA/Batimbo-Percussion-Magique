"use client";

import Image from "next/image";
import { heroVideoId, photos } from "@/lib/content";
import { useLang } from "./lang";
import { usePlayVideo } from "./video-player";

export function Hero() {
  const { t, lang } = useLang();
  const play = usePlayVideo();

  return (
    <section id="top" className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src={photos.hero.src}
          alt={photos.hero.alt[lang]}
          fill
          priority
          sizes="100vw"
          className="hero-photo object-cover object-[50%_30%]"
        />
        {/* Darken top and bottom so type reads; keep the faces in the middle alive. */}
        <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/10 to-ink" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/60 via-transparent to-transparent" />
      </div>

      <div className="relative mx-auto w-full max-w-[1400px] px-5 pt-28 pb-10 md:px-10 md:pb-14">
        <p className="strike relative z-10 flex items-center gap-3 text-[0.72rem] tracking-[0.3em] text-bone uppercase [text-shadow:0_1px_10px_rgb(0_0_0/0.8)] md:text-xs" style={{ animationDelay: "200ms" }}>
          <span className="flex gap-1.5" aria-hidden>
            <span className="beat h-1.5 w-1.5 rounded-full bg-red" />
            <span className="beat h-1.5 w-1.5 rounded-full bg-bone" style={{ animationDelay: "0.15s" }} />
            <span className="beat h-1.5 w-1.5 rounded-full bg-green" style={{ animationDelay: "0.3s" }} />
          </span>
          {t.hero.kicker}
        </p>

        <h1 className="mt-4 md:mt-6">
          <span
            className="strike font-display block text-[23vw] leading-[0.78] font-black tracking-[-0.01em] uppercase md:text-[19vw] xl:text-[17rem]"
            style={{ animationDelay: "350ms" }}
          >
            Batimbo
          </span>
          <span
            className="strike font-serif mt-2 block text-[9vw] leading-none text-hide italic [text-shadow:0_2px_18px_rgb(0_0_0/0.75)] md:mt-0 md:text-[5.2vw] xl:text-[4.6rem]"
            style={{ animationDelay: "650ms" }}
          >
            {t.hero.sub}
          </span>
        </h1>

        <div
          className="strike mt-10 flex flex-col gap-6 md:mt-12 md:flex-row md:items-end md:justify-between"
          style={{ animationDelay: "900ms" }}
        >
          <div className="flex flex-wrap gap-3">
            <a
              href="#reserver"
              className="bg-red px-7 py-4 text-sm font-semibold tracking-[0.18em] uppercase transition-colors hover:bg-bone hover:text-ink"
            >
              {t.hero.cta}
            </a>
            <button
              type="button"
              onClick={() => play(heroVideoId)}
              className="group flex items-center gap-3 border border-bone/40 px-6 py-4 text-sm tracking-[0.18em] uppercase transition-colors hover:border-bone hover:bg-bone/10"
            >
              <span className="grid h-6 w-6 place-items-center rounded-full bg-bone text-ink transition-transform group-hover:scale-110" aria-hidden>
                <svg width="9" height="10" viewBox="0 0 9 10" fill="currentColor">
                  <path d="M0 0l9 5-9 5z" />
                </svg>
              </span>
              {t.hero.watch}
            </button>
          </div>

          <div className="flex items-end gap-8">
            <p className="text-xs tracking-[0.3em] text-bone/80 uppercase">{t.hero.base}</p>
            <a href="#ingoma" className="hidden flex-col items-center gap-2 md:flex" aria-label={t.hero.scroll}>
              <span className="text-[0.65rem] tracking-[0.3em] text-bone/70 uppercase [writing-mode:vertical-rl]">{t.hero.scroll}</span>
              <span className="relative block h-12 w-px overflow-hidden bg-bone/15">
                <span className="scroll-line absolute inset-0 bg-bone" />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
