"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

export function ManifestoCard() {
  const [dismissed, setDismissed] = useState(false);
  const t = useTranslations("landing");
  if (dismissed) return null;

  return (
    <aside className="fixed right-4 top-20 z-30 w-[260px] animate-[rise_0.9s_ease-out_0.5s_both] border border-black/85 bg-white/95 p-3 shadow-[0_18px_40px_-20px_rgba(0,0,0,0.4)] backdrop-blur md:right-8 md:top-24">
      <div className="flex items-start gap-3">
        <div
          className="h-12 w-10 shrink-0 ring-1 ring-black/40"
          style={{
            background:
              "linear-gradient(180deg, #1a1a1a 0%, #4a4a4a 50%, #b5b5b5 100%)",
          }}
        />
        <div className="flex-1 pr-4">
          <p className="font-[family-name:var(--font-mono)] text-[9px] uppercase tracking-[0.22em] text-black/55">
            {t("manifestoLabel")}
          </p>
          <p className="mt-1 font-[family-name:var(--font-serif)] text-[15px] leading-[1.18] italic">
            {t("manifestoBody")}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Dismiss"
          className="absolute right-2 top-2 grid h-5 w-5 place-items-center text-black/55 transition hover:text-black"
        >
          <svg
            viewBox="0 0 12 12"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            className="h-3 w-3"
          >
            <path d="M2 2 L10 10 M10 2 L2 10" />
          </svg>
        </button>
      </div>
    </aside>
  );
}
