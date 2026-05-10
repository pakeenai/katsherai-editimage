"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { loadRecentsTouches } from "@/lib/recents-touch";

const RECENTS = [
  { title: "Hermes — SS26 Edit", thumb: "https://picsum.photos/seed/katsher-r1/600/450", whenEn: "2 days ago", whenTh: "2 วันที่แล้ว", badge: "Photo" },
  { title: "La Mer Campaign", thumb: "https://picsum.photos/seed/katsher-r2/600/450", whenEn: "5 days ago", whenTh: "5 วันที่แล้ว", badge: "Photo" },
  { title: "Aman Tokyo Set", thumb: "https://picsum.photos/seed/katsher-r3/600/450", whenEn: "1 week ago", whenTh: "1 สัปดาห์ที่แล้ว" },
  { title: "Dior Lookbook 03", thumb: "https://picsum.photos/seed/katsher-r4/600/450", whenEn: "2 weeks ago", whenTh: "2 สัปดาห์ที่แล้ว", badge: "Album" },
  { title: "Loewe Soft", thumb: "https://picsum.photos/seed/katsher-r5/600/450", whenEn: "3 weeks ago", whenTh: "3 สัปดาห์ที่แล้ว" },
  { title: "Celine Cut 02", thumb: "https://picsum.photos/seed/katsher-r6/600/450", whenEn: "1 month ago", whenTh: "1 เดือนที่แล้ว" },
  { title: "Aesop Botanic", thumb: "https://picsum.photos/seed/katsher-r7/600/450", whenEn: "1 month ago", whenTh: "1 เดือนที่แล้ว" },
  { title: "Byredo Glass", thumb: "https://picsum.photos/seed/katsher-r8/600/450", whenEn: "2 months ago", whenTh: "2 เดือนที่แล้ว" },
  { title: "Issey Pleats", thumb: "https://picsum.photos/seed/katsher-r9/600/450", whenEn: "2 months ago", whenTh: "2 เดือนที่แล้ว" },
  { title: "Six Cover Story", thumb: "https://picsum.photos/seed/katsher-r10/600/450", whenEn: "3 months ago", whenTh: "3 เดือนที่แล้ว", badge: "Cover" },
  { title: "Untitled Project", thumb: "https://picsum.photos/seed/katsher-r11/600/450", whenEn: "4 months ago", whenTh: "4 เดือนที่แล้ว" },
  { title: "Beach House Stills", thumb: "https://picsum.photos/seed/katsher-r12/600/450", whenEn: "5 months ago", whenTh: "5 เดือนที่แล้ว" },
];

import { useLocale } from "next-intl";

function relativeTime(ms: number, locale: string): string | null {
  const seconds = Math.floor((Date.now() - ms) / 1000);
  if (seconds < 0) return null;
  if (seconds < 60) return locale === "th" ? "เพิ่งแก้ไข" : "just now";
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return locale === "th" ? `${minutes} นาทีที่แล้ว` : `${minutes} min ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return locale === "th" ? `${hours} ชั่วโมงที่แล้ว` : `${hours} hr ago`;
  const days = Math.floor(hours / 24);
  if (days < 7) return locale === "th" ? `${days} วันที่แล้ว` : `${days} days ago`;
  return null;
}

export default function RecentsGrid() {
  const t = useTranslations("dashboard");
  const locale = useLocale();
  const [touches, setTouches] = useState<Record<string, number>>({});

  useEffect(() => {
    setTouches(loadRecentsTouches());
  }, []);

  const ordered = useMemo(() => {
    const arr = [...RECENTS];
    arr.sort((a, b) => (touches[b.title] ?? 0) - (touches[a.title] ?? 0));
    return arr;
  }, [touches]);

  return (
    <section className="mx-auto w-full max-w-6xl px-6 pb-24 md:px-10">
      <div className="mb-6 flex items-end justify-between">
        <h2 className="font-[family-name:var(--font-display)] text-[clamp(28px,3.5vw,48px)] uppercase leading-none tracking-[-0.01em] text-black">
          {t("recents.title")}
        </h2>
        <div className="flex items-center gap-2">
          <Pill label={t("filters.owner")} />
          <Pill label={t("filters.anyType")} />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 lg:grid-cols-6">
        {ordered.map((p) => (
          <Link
            key={p.title}
            href={`/editor?image=${encodeURIComponent(p.thumb.replace("/600/450", "/1600/1200"))}&title=${encodeURIComponent(p.title)}`}
            className="group block"
          >
            <div className="relative aspect-[16/10] overflow-hidden bg-zinc-100 ring-1 ring-black/15 transition group-hover:ring-black">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={p.thumb}
                alt={p.title}
                loading="lazy"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
              />
              {p.badge && (
                <span className="absolute left-2 top-2 border border-black/85 bg-white px-1.5 py-0.5 font-[family-name:var(--font-mono)] text-[9px] uppercase tracking-[0.18em] text-black">
                  {p.badge}
                </span>
              )}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 to-black/0 opacity-0 transition group-hover:opacity-100" />
            </div>
            <div className="mt-3 truncate font-[family-name:var(--font-sans)] text-[14px] font-medium text-black">
              {p.title}
            </div>
            <div className="mt-1 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.18em] text-black/55">
              {t("recents.edited", {
                when:
                  (touches[p.title] && relativeTime(touches[p.title], locale)) ||
                  (locale === "th" ? p.whenTh : p.whenEn),
              })}
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

function Pill({ label }: { label: string }) {
  return (
    <button className="inline-flex items-center gap-1.5 border border-black/85 bg-white px-3 py-1.5 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.22em] text-black/85 hover:bg-black hover:text-white">
      {label}
      <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M3 5l3 3 3-3" />
      </svg>
    </button>
  );
}
