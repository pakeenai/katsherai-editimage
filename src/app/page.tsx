import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { ManifestoCard } from "@/components/landing/ManifestoCard";
import LanguageToggle from "@/components/LanguageToggle";

export default async function LandingPage() {
  const t = await getTranslations();
  const NAV = [
    { label: t("nav.studio"), href: "#studio" },
    { label: t("nav.showcase"), href: "#showcase" },
    { label: t("nav.pipeline"), href: "#pipeline" },
    { label: t("nav.journal"), href: "#journal" },
    { label: t("nav.contact"), href: "#contact" },
  ];
  return (
    <main className="relative min-h-svh overflow-hidden bg-[#f6f4ef] text-black">
      <GrainOverlay />

      <header className="relative z-30 grid grid-cols-[auto_1fr_auto] items-center gap-6 px-6 pt-6 md:px-10 md:pt-8">
        <Link
          href="/"
          aria-label="Katsher AI"
          className="group relative grid h-12 w-12 place-items-center border border-black/85 bg-white"
        >
          <span className="font-[family-name:var(--font-display)] text-[22px] leading-none">
            K
          </span>
          <span className="absolute -bottom-1 -right-1 grid h-4 w-7 place-items-center border border-black/85 bg-[#f6f4ef] font-[family-name:var(--font-mono)] text-[8px] tracking-widest">
            AI
          </span>
        </Link>

        <nav className="hidden items-center justify-center gap-10 lg:flex">
          {NAV.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.22em] text-black/85 transition hover:text-black"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <LanguageToggle />
          <Link
            href="/login"
            className="group inline-flex items-center gap-2 border border-black bg-black px-4 py-2.5 font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.22em] text-white transition hover:bg-white hover:text-black"
          >
            <span className="relative grid h-1.5 w-1.5 place-items-center">
              <span className="absolute inset-0 rounded-full bg-emerald-400" />
              <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400/70" />
            </span>
            {t("nav.enterStudio")}
          </Link>
        </div>
      </header>

      <section className="relative z-10 grid grid-cols-1 gap-y-10 px-6 pt-10 md:grid-cols-12 md:gap-x-6 md:px-10 md:pt-14">
        <div className="md:col-span-7">
          <h1 className="font-[family-name:var(--font-display)] text-[clamp(72px,14vw,232px)] uppercase leading-[0.82] tracking-[-0.01em]">
            <span className="block animate-[rise_0.9s_ease-out_both]">
              {t("landing.heroLine1")}
            </span>
            <span
              className="block animate-[rise_0.9s_ease-out_0.08s_both] text-[#d94f00]"
              style={{ fontStyle: "italic" }}
            >
              <span className="font-[family-name:var(--font-serif)] italic">
                {t("landing.heroLine2")}
              </span>
            </span>
            <span className="block animate-[rise_0.9s_ease-out_0.16s_both]">
              {t("landing.heroLine3")}
            </span>
          </h1>

          <div className="mt-8 max-w-md animate-[rise_0.9s_ease-out_0.32s_both] font-[family-name:var(--font-mono)] text-[12px] uppercase leading-[1.55] tracking-[0.18em] text-black/85 md:mt-12">
            <p>{t("landing.tagline1")}</p>
            <p>{t("landing.tagline2")}</p>
            <p className="mt-4 text-black/55">{t("landing.tagline3")}</p>
          </div>
        </div>

        <div className="relative md:col-span-5">
          <Gallery />
        </div>
      </section>

      <ManifestoCard />

      <BottomMeta />
    </main>
  );
}

function Gallery() {
  const tiles = [
    { label: "Brief / Hermes", index: "01", src: "https://picsum.photos/seed/katsher-hermes/600/800", offset: { rotate: -16, x: -120, y: -60 } },
    { label: "Shot / La Mer", index: "02", src: "https://picsum.photos/seed/katsher-lamer/600/800", offset: { rotate: -12, x: -90, y: -36 } },
    { label: "Series / Aman", index: "03", src: "https://picsum.photos/seed/katsher-aman/600/800", offset: { rotate: -8, x: -60, y: -20 } },
    { label: "Edit / Dior", index: "04", src: "https://picsum.photos/seed/katsher-dior/600/800", offset: { rotate: -4, x: -30, y: -8 } },
    { label: "Frame / Loewe", index: "05", src: "https://picsum.photos/seed/katsher-loewe/600/800", offset: { rotate: 0, x: 0, y: 0 } },
    { label: "Cut / Celine", index: "06", src: "https://picsum.photos/seed/katsher-celine/600/800", offset: { rotate: 4, x: 30, y: 10 } },
    { label: "Brief / Aesop", index: "07", src: "https://picsum.photos/seed/katsher-aesop/600/800", offset: { rotate: 8, x: 60, y: 22 } },
    { label: "Shot / Byredo", index: "08", src: "https://picsum.photos/seed/katsher-byredo/600/800", offset: { rotate: 12, x: 90, y: 36 } },
    { label: "Set / Issey", index: "09", src: "https://picsum.photos/seed/katsher-issey/600/800", offset: { rotate: 16, x: 120, y: 52 } },
    { label: "Cover / Six", index: "10", src: "https://picsum.photos/seed/katsher-six/600/800", offset: { rotate: 20, x: 150, y: 70 } },
  ];

  return (
    <div className="relative h-[480px] w-full md:h-[680px]">
      <div className="absolute left-1/2 top-1/2 h-[80%] w-[100%] -translate-x-1/2 -translate-y-1/2">
        {tiles.map((t, i) => (
          <GalleryTile
            key={t.label}
            label={t.label}
            index={t.index}
            src={t.src}
            offset={t.offset}
            zIndex={i + 1}
            delay={0.18 + i * 0.06}
          />
        ))}
      </div>
    </div>
  );
}

function GalleryTile({
  label,
  index,
  src,
  offset,
  zIndex,
  delay,
}: {
  label: string;
  index: string;
  src: string;
  offset: { rotate: number; x: number; y: number };
  zIndex: number;
  delay: number;
}) {
  const restTransform = `translate(-50%, -50%) translate(${offset.x}px, ${offset.y}px) rotate(${offset.rotate}deg)`;

  return (
    <figure
      style={
        {
          zIndex,
          animationDelay: `${delay}s`,
          ["--rest" as string]: restTransform,
        } as React.CSSProperties
      }
      className="group absolute left-1/2 top-1/2 aspect-[3/4] w-[44%] origin-center overflow-hidden bg-zinc-200 ring-1 ring-black/15 shadow-[0_18px_50px_-22px_rgba(0,0,0,0.55)] transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] [animation:fade-in_0.9s_ease-out_both] [transform:var(--rest)] hover:z-50 hover:shadow-[0_44px_100px_-30px_rgba(0,0,0,0.6)] hover:[transform:translate(-50%,-50%)_translate(0,-26px)_rotate(0deg)_scale(1.08)]"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={label}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-25 mix-blend-soft-light"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/></filter><rect width='100%' height='100%' filter='url(%23n)' opacity='0.85'/></svg>\")",
        }}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/0 via-black/0 to-black/30 opacity-0 transition duration-500 group-hover:opacity-100" />

      <figcaption className="absolute left-3 top-3 flex items-center gap-2 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.22em] text-white mix-blend-difference">
        <span className="grid h-1.5 w-1.5 place-items-center rounded-full bg-white" />
        {label}
      </figcaption>
      <span className="absolute right-3 top-3 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.22em] text-white mix-blend-difference">
        {index}
      </span>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-2 px-3 pb-3 opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
        <div className="flex items-center justify-between font-[family-name:var(--font-mono)] text-[9px] uppercase tracking-[0.22em] text-white mix-blend-difference">
          <span>View case</span>
          <span>→</span>
        </div>
        <div className="mt-1 h-px w-full bg-white/70 mix-blend-difference" />
      </div>
    </figure>
  );
}

async function BottomMeta() {
  const t = await getTranslations("landing");
  return (
    <footer className="relative z-10 mt-12 grid grid-cols-1 items-end gap-6 px-6 pb-6 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.22em] text-black/60 md:grid-cols-3 md:px-10 md:pb-8">
      <div className="flex items-center gap-3">
        <span className="inline-block h-px w-10 bg-black/40" />
        <span>https://katsher.ai/studio</span>
      </div>
      <div className="text-center text-black/45">{t("footerCopy")}</div>
      <div className="text-right text-black/45">{t("footerLocation")}</div>
    </footer>
  );
}

function GrainOverlay() {
  return (
    <>
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[5] opacity-[0.12] mix-blend-multiply"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none fixed inset-x-0 top-0 z-[6] h-px bg-black/20"
      />
    </>
  );
}
