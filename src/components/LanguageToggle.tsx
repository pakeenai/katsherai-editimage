"use client";

import { useLocale, useTranslations } from "next-intl";
import { useTransition } from "react";

export default function LanguageToggle({
  variant = "light",
}: {
  variant?: "light" | "dark";
}) {
  const locale = useLocale();
  const t = useTranslations("language");
  const [, startTransition] = useTransition();

  function setLocale(next: "en" | "th") {
    if (next === locale) return;
    document.cookie = `NEXT_LOCALE=${next}; path=/; max-age=${60 * 60 * 24 * 365}; samesite=lax`;
    startTransition(() => {
      window.location.reload();
    });
  }

  const dark = variant === "dark";
  return (
    <div
      className={
        "inline-flex items-center font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.22em] " +
        (dark
          ? "border border-white/30 text-white"
          : "border border-black/85 text-black")
      }
      role="group"
      aria-label={t("label")}
    >
      <button
        type="button"
        onClick={() => setLocale("en")}
        aria-pressed={locale === "en"}
        className={
          "px-2.5 py-1 transition " +
          (locale === "en"
            ? dark
              ? "bg-white text-black"
              : "bg-black text-white"
            : "hover:bg-black/5")
        }
      >
        EN
      </button>
      <span className={dark ? "h-4 w-px bg-white/30" : "h-4 w-px bg-black/85"} />
      <button
        type="button"
        onClick={() => setLocale("th")}
        aria-pressed={locale === "th"}
        className={
          "px-2.5 py-1 transition " +
          (locale === "th"
            ? dark
              ? "bg-white text-black"
              : "bg-black text-white"
            : "hover:bg-black/5")
        }
      >
        TH
      </button>
    </div>
  );
}
