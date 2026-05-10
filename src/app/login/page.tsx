import Link from "next/link";
import { Suspense } from "react";
import { getTranslations } from "next-intl/server";
import { LoginForm } from "@/components/auth/LoginForm";
import LanguageToggle from "@/components/LanguageToggle";

export default async function LoginPage() {
  const t = await getTranslations("login");
  const tNav = await getTranslations("nav");

  return (
    <main className="relative min-h-svh overflow-hidden bg-[#f6f4ef] text-black">
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[5] opacity-[0.10] mix-blend-multiply"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")",
        }}
      />

      <header className="relative z-30 grid grid-cols-[auto_1fr_auto] items-center gap-6 px-6 pt-6 md:px-10 md:pt-8">
        <Link
          href="/"
          aria-label="Katsher AI"
          className="relative grid h-12 w-12 place-items-center border border-black/85 bg-white"
        >
          <span className="font-[family-name:var(--font-display)] text-[22px] leading-none">
            K
          </span>
          <span className="absolute -bottom-1 -right-1 grid h-4 w-7 place-items-center border border-black/85 bg-[#f6f4ef] font-[family-name:var(--font-mono)] text-[8px] tracking-widest">
            AI
          </span>
        </Link>
        <div />
        <div className="flex items-center gap-3">
          <LanguageToggle />
          <Link
            href="/"
            className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.22em] text-black/55 transition hover:text-black"
          >
            {tNav("backHome")}
          </Link>
        </div>
      </header>

      <section className="relative z-10 grid min-h-[calc(100svh-120px)] grid-cols-1 gap-y-12 px-6 pt-8 md:grid-cols-12 md:gap-x-8 md:px-10">
        <div className="md:col-span-7">
          <p className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.22em] text-black/55">
            <span className="mr-2 inline-block h-1.5 w-1.5 -translate-y-0.5 rounded-full bg-black/65 align-middle" />
            {t("doorLabel")}
          </p>

          <h1 className="mt-6 font-[family-name:var(--font-display)] text-[clamp(72px,12vw,196px)] uppercase leading-[0.85] tracking-[-0.01em]">
            <span className="block animate-[rise_0.9s_ease-out_both]">
              {t("headlineLine1")}
            </span>
            <span className="block animate-[rise_0.9s_ease-out_0.08s_both]">
              <span className="font-[family-name:var(--font-serif)] italic text-[#d94f00]">
                {t("headlineLine2")}
              </span>
            </span>
            <span className="block animate-[rise_0.9s_ease-out_0.16s_both]">
              {t("headlineLine3")}
            </span>
          </h1>

          <p className="mt-10 max-w-md animate-[rise_0.9s_ease-out_0.32s_both] font-[family-name:var(--font-mono)] text-[12px] uppercase leading-[1.55] tracking-[0.18em] text-black/65">
            {t("subtitle")}
          </p>

          <div className="mt-10 hidden items-center gap-4 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.22em] text-black/45 md:flex">
            <span className="inline-block h-px w-10 bg-black/35" />
            <span>{t("trust1")}</span>
            <span className="inline-block h-px w-10 bg-black/35" />
            <span>{t("trust2")}</span>
          </div>
        </div>

        <div className="md:col-span-5 md:pl-8">
          <div className="relative animate-[rise_0.9s_ease-out_0.4s_both] border border-black/85 bg-white p-6 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.35)] md:p-8">
            <div className="mb-6 flex items-center justify-between">
              <span className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.28em] text-black/55">
                {t("signin")}
              </span>
              <span className="relative grid h-1.5 w-1.5 place-items-center">
                <span className="absolute inset-0 rounded-full bg-emerald-500" />
                <span className="absolute inset-0 animate-ping rounded-full bg-emerald-500/60" />
              </span>
            </div>
            <Suspense fallback={null}>
              <LoginForm />
            </Suspense>
          </div>

          <p className="mt-4 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.22em] text-black/45">
            {t("agreement")}
          </p>
        </div>
      </section>

      <footer className="relative z-10 mt-12 flex flex-col items-start justify-between gap-3 px-6 pb-6 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.22em] text-black/45 md:flex-row md:items-center md:px-10 md:pb-8">
        <span>https://katsher.ai/login</span>
        <span>© 2026 — Katsher AI</span>
      </footer>
    </main>
  );
}
