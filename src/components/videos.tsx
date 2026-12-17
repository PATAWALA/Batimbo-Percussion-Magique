"use client";

import Image from "next/image";
import { contact, videos, type Video } from "@/lib/content";
import { useLang } from "./lang";
import { Reveal } from "./reveal";
import { SectionLabel } from "./section-label";
import { usePlayVideo } from "./video-player";

function VideoCard({ video, featured = false }: { video: Video; featured?: boolean }) {
  const { t, lang } = useLang();
  const play = usePlayVideo();

  return (
    <button
      type="button"
      onClick={() => play(video.id)}
      className="group block w-full text-left"
      aria-label={`${t.videos.play} : ${video.title[lang]}`}
    >
      <div className="relative aspect-video overflow-hidden bg-bark">
        <Image
          src={`https://i.ytimg.com/vi/${video.id}/sddefault.jpg`}
          alt=""
          fill
          sizes={featured ? "(min-width: 768px) 60vw, 100vw" : "(min-width: 768px) 30vw, 100vw"}
          className="object-cover opacity-80 transition-[transform,opacity] duration-700 ease-[var(--ease-strike)] group-hover:scale-105 group-hover:opacity-100"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
        <span
          className={`absolute grid place-items-center rounded-full bg-red text-bone transition-transform duration-500 group-hover:scale-110 ${
            featured ? "bottom-6 left-6 h-20 w-20 md:h-24 md:w-24" : "bottom-4 left-4 h-12 w-12"
          }`}
          aria-hidden
        >
          <svg width={featured ? 20 : 12} height={featured ? 22 : 14} viewBox="0 0 9 10" fill="currentColor">
            <path d="M0 0l9 5-9 5z" />
          </svg>
        </span>
      </div>
      <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-bone/10 pb-4">
        <p className={`font-display font-black uppercase ${featured ? "text-3xl md:text-5xl" : "text-xl md:text-2xl"}`}>
          {video.title[lang]}
        </p>
        <p className="text-[0.7rem] tracking-[0.2em] text-bone/70 uppercase">
          {video.place[lang]} · {video.year}
        </p>
      </div>
    </button>
  );
}

export function Videos() {
  const { t } = useLang();
  const [featured, ...rest] = videos;

  return (
    <section id="videos" className="bg-ink py-24 md:py-36">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <SectionLabel n="03">{t.videos.label}</SectionLabel>
            <Reveal>
              <h2 className="font-serif mt-6 text-5xl leading-none italic md:text-8xl">{t.videos.title}</h2>
            </Reveal>
          </div>
          <a
            href={contact.youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs tracking-[0.2em] text-bone/70 uppercase underline decoration-red decoration-2 underline-offset-8 transition-colors hover:text-bone"
          >
            {t.videos.all} ↗
          </a>
        </div>

        <div className="mt-14 grid gap-10 md:mt-20 md:grid-cols-12 md:gap-8">
          <Reveal className="md:col-span-8">
            <VideoCard video={featured} featured />
          </Reveal>
          <div className="grid gap-8 md:col-span-4">
            {rest.map((v, i) => (
              <Reveal key={v.id} delay={i * 100}>
                <VideoCard video={v} />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
