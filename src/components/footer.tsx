"use client";

import { useEffect, useState } from "react";
import { contact } from "@/lib/content";
import { BeadBand } from "./bead-band";
import { useLang } from "./lang";

export function Footer() {
  const { t } = useLang();

  return (
    <footer className="bg-ink pb-24 md:pb-0">
      <BeadBand />
      <div className="mx-auto max-w-[1400px] px-5 pt-20 pb-10 md:px-10">
        <p className="font-display text-[20vw] leading-[0.78] font-black uppercase md:text-[15vw] xl:text-[13.5rem]">
          Batimbo<span className="text-red">.</span>
        </p>
        <div className="mt-10 grid gap-10 border-t border-bone/12 pt-10 text-sm md:grid-cols-3">
          <div>
            <p className="font-serif text-2xl italic">Percussion Magique</p>
            <p className="mt-2 text-bone/75">{t.footer.tagline}</p>
          </div>
          <div className="space-y-2">
            <a href={`mailto:${contact.email}`} className="block text-bone/80 hover:text-bone">
              {contact.email}
            </a>
            {contact.whatsapp ? (
              <a href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noopener noreferrer" className="block text-bone/80 hover:text-bone">
                WhatsApp ↗
              </a>
            ) : (
              <p className="text-bone/80">WhatsApp : {contact.whatsappHandle}</p>
            )}
            <a href={contact.youtube} target="_blank" rel="noopener noreferrer" className="block text-bone/80 hover:text-bone">
              YouTube ↗
            </a>
          </div>
          <div className="text-bone/65 md:text-right">
            <p>{contact.city}</p>
            <p className="mt-2">
              {t.footer.credits} : Wizart Image, Burundi Bwiza Photography
            </p>
            <p className="mt-2">© Batimbo Percussion Magique. {t.footer.rights}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

/** Mobile only: a booking button that appears once the hero is out of view. */
export function MobileBookBar() {
  const { t } = useLang();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const booking = document.getElementById("reserver");
      const past = window.scrollY > window.innerHeight * 0.8;
      const atBooking = booking ? booking.getBoundingClientRect().top < window.innerHeight : false;
      setShow(past && !atBooking);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`book-bar fixed inset-x-4 bottom-4 z-30 transition-[transform,opacity] duration-500 md:hidden ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-8 opacity-0"
      }`}
    >
      <a
        href="#reserver"
        className="flex items-center justify-between bg-red px-6 py-4 text-sm font-semibold tracking-[0.18em] uppercase shadow-[0_12px_30px_-8px_rgb(0_0_0/0.6)]"
      >
        {t.hero.cta}
        <span aria-hidden>→</span>
      </a>
    </div>
  );
}
