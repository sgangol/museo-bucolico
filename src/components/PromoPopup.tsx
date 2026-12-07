"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { X } from "lucide-react";

// Campagna attiva: cambiare chiave e immagine per una nuova campagna, così riappare a tutti.
const STORAGE_KEY = "popup-natale-2026";
const SHOW_UNTIL = new Date("2026-12-26T00:00:00"); // dopo Natale non compare più

export default function PromoPopup() {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (new Date() >= SHOW_UNTIL) return;
    try {
      if (localStorage.getItem(STORAGE_KEY)) return;
      localStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // storage bloccato (es. navigazione privata restrittiva): mostra comunque
    }
    ref.current?.showModal();
    document.documentElement.style.overflow = "hidden";
  }, []);

  const close = () => ref.current?.close();

  return (
    <dialog
      ref={ref}
      data-lenis-prevent
      aria-label="A Natale regala la tessera di Bucolicò"
      onClose={() => (document.documentElement.style.overflow = "")}
      onClick={(e) => e.target === e.currentTarget && close()}
      className="m-auto overflow-visible bg-transparent p-0 backdrop:bg-brand-black/80"
    >
      <button
        type="button"
        onClick={close}
        aria-label="Chiudi"
        autoFocus
        className="absolute -top-3 -right-3 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-brand-white text-brand-dark shadow-lg transition-transform hover:scale-110"
      >
        <X className="h-6 w-6" />
      </button>
      <Link href="/sostienici" onClick={close}>
        {/* eslint-disable-next-line @next/next/no-img-element -- immagine statica già compressa, niente ottimizzazione server */}
        <img
          src="/images/popup-natale.webp"
          alt="A Natale regala la tessera di Bucolicò: un anno di cultura, eventi, relax, amici, attività, musica. Scopri come nella sezione Sostienici."
          width={1080}
          height={1350}
          className="block h-auto max-h-[85vh] w-auto max-w-[90vw] rounded-lg shadow-2xl"
        />
      </Link>
    </dialog>
  );
}
