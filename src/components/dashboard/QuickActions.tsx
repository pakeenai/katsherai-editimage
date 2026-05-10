"use client";

import {
  Heart,
  Smile,
  Ghost,
  Shield,
  Briefcase,
  Megaphone,
  MoreHorizontal,
} from "lucide-react";
import { useTranslations } from "next-intl";

export default function QuickActions() {
  const t = useTranslations("dashboard.categories");
  const ITEMS = [
    { label: t("cute"), icon: Heart, color: "from-pink-300 to-rose-500" },
    { label: t("fun"), icon: Smile, color: "from-amber-300 to-orange-500" },
    { label: t("scary"), icon: Ghost, color: "from-violet-700 to-zinc-900" },
    { label: t("serious"), icon: Shield, color: "from-zinc-500 to-zinc-800" },
    { label: t("formal"), icon: Briefcase, color: "from-blue-700 to-indigo-900" },
    { label: t("advertising"), icon: Megaphone, color: "from-fuchsia-400 to-rose-600" },
    { label: t("more"), icon: MoreHorizontal, color: "from-zinc-200 to-zinc-400" },
  ];

  return (
    <section className="mx-auto w-full max-w-6xl px-6 py-10 md:px-10">
      <h2 className="mb-6 font-[family-name:var(--font-display)] text-[clamp(28px,3.5vw,48px)] uppercase leading-none tracking-[-0.01em] text-black">
        {t("title")}
      </h2>
      <div className="grid grid-cols-4 gap-y-6 sm:grid-cols-7">
      {ITEMS.map((item) => {
        const Icon = item.icon;
        return (
          <button
            key={item.label}
            type="button"
            className="group flex flex-col items-center gap-2"
          >
            <span
              className={`relative grid h-14 w-14 place-items-center rounded-full text-white shadow-sm transition group-hover:-translate-y-0.5 group-hover:shadow-md bg-gradient-to-br ${item.color}`}
            >
              <Icon size={20} />
            </span>
            <span className="text-center font-[family-name:var(--font-sans)] text-[13px] font-medium text-black/85 group-hover:text-black">
              {item.label}
            </span>
          </button>
        );
      })}
      </div>
    </section>
  );
}
