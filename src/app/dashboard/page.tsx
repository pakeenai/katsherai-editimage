import { getTranslations } from "next-intl/server";
import DashboardTopbar from "@/components/dashboard/DashboardTopbar";
import PromptComposer from "@/components/dashboard/PromptComposer";
import QuickActions from "@/components/dashboard/QuickActions";
import RecentsGrid from "@/components/dashboard/RecentsGrid";

export default async function DashboardPage() {
  const t = await getTranslations("dashboard");
  const filters = [
    t("filters.type"),
    t("filters.category"),
    t("filters.owner"),
    t("filters.dateModified"),
  ];

  return (
    <main className="relative min-h-svh bg-[#f6f4ef] text-black">
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[5] opacity-[0.10] mix-blend-multiply"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")",
        }}
      />

      <DashboardTopbar />

      <section className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-12 pt-16 md:px-10 md:pt-20">
        <p className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.22em] text-black/55">
          <span className="mr-2 inline-block h-1.5 w-1.5 -translate-y-0.5 rounded-full bg-black/65 align-middle" />
          {t("kicker")}
        </p>

        <h1 className="mt-6 font-[family-name:var(--font-display)] text-[clamp(48px,9vw,128px)] uppercase leading-[0.86] tracking-[-0.01em]">
          <span className="block">{t("headlinePart1")}</span>
          <span className="block">
            <span className="font-[family-name:var(--font-serif)] italic text-[#d94f00]">
              {t("headlineAccent")}
            </span>{" "}
            {t("headlinePart2")}
          </span>
        </h1>

        <div className="mt-12 max-w-3xl">
          <PromptComposer />

          <div className="mt-5 flex flex-wrap items-center gap-2">
            {filters.map((f) => (
              <FilterPill key={f} label={f} />
            ))}
          </div>
        </div>
      </section>

      <div className="relative z-10">
        <QuickActions />
        <RecentsGrid />
      </div>

      <footer className="relative z-10 mt-12 grid grid-cols-1 items-end gap-6 px-6 pb-8 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.22em] text-black/55 md:grid-cols-3 md:px-10">
        <div className="flex items-center gap-3">
          <span className="inline-block h-px w-10 bg-black/40" />
          <span>https://katsher.ai/dashboard</span>
        </div>
        <div className="text-center text-black/45">{t("footerCopy")}</div>
        <div className="text-right text-black/45">{t("footerLocation")}</div>
      </footer>
    </main>
  );
}

function FilterPill({ label }: { label: string }) {
  return (
    <button className="inline-flex items-center gap-1.5 border border-black/85 bg-white px-3 py-1.5 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.22em] text-black/85 hover:bg-black hover:text-white">
      {label}
      <svg
        viewBox="0 0 12 12"
        className="h-3 w-3"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      >
        <path d="M3 5l3 3 3-3" />
      </svg>
    </button>
  );
}
