"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { useLang } from "./lang";

const PlayerContext = createContext<(id: string) => void>(() => {});

export function usePlayVideo() {
  return useContext(PlayerContext);
}

/** One shared YouTube player in a native <dialog>. The iframe only exists while open. */
export function VideoPlayerProvider({ children }: { children: React.ReactNode }) {
  const { t } = useLang();
  const ref = useRef<HTMLDialogElement>(null);
  const [id, setId] = useState<string | null>(null);

  const play = useCallback((videoId: string) => setId(videoId), []);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (id && !d.open) d.showModal();
    if (!id && d.open) d.close();
  }, [id]);

  return (
    <PlayerContext.Provider value={play}>
      {children}
      <dialog
        ref={ref}
        onClose={() => setId(null)}
        onClick={(e) => e.target === e.currentTarget && setId(null)}
        className="m-auto w-[min(92vw,1200px)] bg-transparent p-0 text-bone backdrop:bg-ink/95"
      >
        <div className="mb-3 flex justify-end">
          <button
            type="button"
            onClick={() => setId(null)}
            className="text-xs tracking-[0.2em] text-bone/70 uppercase transition-colors hover:text-bone"
          >
            {t.lightbox.close} ✕
          </button>
        </div>
        <div className="aspect-video w-full bg-black">
          {id && (
            <iframe
              className="h-full w-full"
              src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1`}
              title="YouTube"
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
            />
          )}
        </div>
      </dialog>
    </PlayerContext.Provider>
  );
}
