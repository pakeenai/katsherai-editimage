"use client";

import Link from "next/link";
import { Search } from "lucide-react";
import { useTranslations } from "next-intl";
import UserMenu from "@/components/editor/UserMenu";
import LanguageToggle from "@/components/LanguageToggle";

export default function DashboardTopbar() {
  const t = useTranslations("dashboard");
  return (
    <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b border-black/10 bg-[#f6f4ef]/95 px-6 text-black backdrop-blur md:px-10">
      <div className="flex items-center gap-4">
        <Link
          href="/dashboard"
          aria-label="Katsher AI"
          className="relative grid h-10 w-10 place-items-center border border-black/85 bg-white"
        >
          <span className="font-[family-name:var(--font-display)] text-[20px] leading-none">
            K
          </span>
          <span className="absolute -bottom-1 -right-1 grid h-3.5 w-6 place-items-center border border-black/85 bg-[#f6f4ef] font-[family-name:var(--font-mono)] text-[7px] tracking-widest">
            AI
          </span>
        </Link>
      </div>

      <div className="hidden flex-1 max-w-lg items-center md:flex">
        <div className="relative w-full">
          <Search
            size={14}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-black/45"
          />
          <input
            placeholder={t("topbarSearch")}
            className="w-full border-0 border-b border-black/15 bg-transparent py-2 pl-8 pr-3 font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.18em] outline-none placeholder:text-black/40 focus:border-black"
          />
        </div>
      </div>

      <div className="flex items-center gap-3">
        <span className="hidden items-center gap-1.5 border border-black/85 bg-white px-2.5 py-1 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.22em] md:inline-flex">
          <span className="grid h-1.5 w-1.5 place-items-center rounded-full bg-emerald-500" />
          {t("sneakPeek")}
        </span>
        <LanguageToggle />
        <UserMenu variant="light" />
      </div>
    </header>
  );
}
