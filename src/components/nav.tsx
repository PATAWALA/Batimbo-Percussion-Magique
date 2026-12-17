"use client";

import { useCallback, useEffect, useState } from "react";
import { contact } from "@/lib/content";
import { BeadBand } from "./bead-band";
import { useLang } from "./lang";

function LangSwitch({ className = "" }: { className?: string }) {
  const { lang, setLang } = useLang();
  return (
    <div className={`flex items-center gap-1 text-xs tracking-[0.2em] ${className}`} role="group" aria-label="Langue / Language">
      {(["fr", "en"] as const).map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          className={`px-2 py-2 uppercase transition-colors ${lang === l ? "text-bone" : "text-bone/55 hover:text-bone"}`}
        >
          {l}
        </button>
      ))}
    </div>
  );
}

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function Nav() {
  const { t } = useLang();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // While the menu is open: lock page scroll, close on Escape, close if the screen grows to desktop.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    root.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onDesktop = () => desktop.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onDesktop);
    return () => {
      root.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onDesktop);
    };
  }, [open]);

  // Menu links: close first, then scroll once the page is unlocked, so the jump is smooth and lands right.
  const go = useCallback((e: React.MouseEvent<HTMLAnchorElement>) => {
    const href = e.currentTarget.getAttribute("href");
    const target = href ? document.querySelector(href) : null;
    if (!target) return;
    e.preventDefault();
    setOpen(false);
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        target.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth", block: "start" });
        history.replaceState(null, "", href);
      }),
    );
  }, []);

  const links = [
    ["#ingoma", t.nav.ingoma],
    ["#galerie", t.nav.gallery],
    ["#videos", t.nav.videos],
    ["#scenes", t.nav.stages],
    ["#prestations", t.nav.services],
  ] as const;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color] duration-500 ${
          open ? "border-transparent bg-ink" : solid ? "border-bone/10 bg-ink/90 lg:bg-ink/80 lg:backdrop-blur-md" : "border-transparent"
        }`}
      >
        <nav className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-5 md:h-20 md:px-10">
          <a
            href="#top"
            onClick={open ? go : undefined}
            className="font-display text-2xl leading-none font-black tracking-wide uppercase md:text-[1.7rem]"
          >
            Batimbo<span className="text-red">.</span>
          </a>

          <ul className="hidden items-center gap-8 text-[0.8rem] tracking-[0.18em] uppercase lg:flex">
            {links.map(([href, label]) => (
              <li key={href}>
                <a href={href} className="text-bone/70 transition-colors hover:text-bone">
                  {label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <LangSwitch className="hidden sm:flex" />
            <a
              href="#reserver"
              className="hidden bg-red px-5 py-2.5 text-[0.8rem] font-semibold tracking-[0.18em] uppercase transition-colors hover:bg-bone hover:text-ink sm:inline-block"
            >
              {t.nav.book}
            </a>
            <button
              type="button"
              className="relative -mr-2 grid h-11 w-11 place-items-center lg:hidden"
              aria-label="Menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((o) => !o)}
            >
              <span
                className={`absolute h-0.5 w-6 bg-bone transition-transform duration-500 ease-[var(--ease-strike)] ${
                  open ? "translate-y-0 rotate-45" : "-translate-y-[5px]"
                }`}
              />
              <span
                className={`absolute h-0.5 w-6 bg-bone transition-transform duration-500 ease-[var(--ease-strike)] ${
                  open ? "translate-y-0 -rotate-45" : "translate-y-[5px]"
                }`}
              />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile menu: a curtain that drops from the top, links rise in one after another. */}
      <div
        id="mobile-menu"
        inert={!open}
        aria-hidden={!open}
        className="menu-curtain fixed inset-0 z-40 flex flex-col bg-ink lg:hidden"
        data-open={open}
      >
        <nav className="flex flex-1 flex-col justify-center overflow-y-auto px-6 pt-20 pb-6" aria-label="Menu">
          <ul>
            {links.map(([href, label], i) => (
              <li key={href} className="menu-item" style={{ "--i": i } as React.CSSProperties}>
                <a
                  href={href}
                  onClick={go}
                  className="group flex items-baseline gap-4 py-1.5 active:text-red"
                >
                  <span className="font-display w-6 text-sm text-bone/45">{String(i + 1).padStart(2, "0")}</span>
                  <span className="font-display text-[clamp(2.6rem,12vw,4.2rem)] leading-[1.05] font-black uppercase transition-colors group-hover:text-red">
                    {label}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="menu-item px-6 pb-8" style={{ "--i": links.length } as React.CSSProperties}>
          <a
            href="#reserver"
            onClick={go}
            className="flex items-center justify-between bg-red px-6 py-4 text-sm font-semibold tracking-[0.18em] uppercase active:bg-bone active:text-ink"
          >
            {t.hero.cta}
            <span aria-hidden>→</span>
          </a>
          <div className="mt-5 flex items-center justify-between text-sm">
            <a href={`mailto:${contact.email}`} className="truncate text-bone/75">
              {contact.email}
            </a>
            <LangSwitch className="-mr-2 shrink-0" />
          </div>
        </div>
        <BeadBand />
      </div>
    </>
  );
}
