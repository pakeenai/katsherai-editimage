import Link from "next/link";
import { ManifestoCard } from "@/components/landing/ManifestoCard";

const NAV = [
  { label: "Studio", href: "#studio" },
  { label: "Showcase", href: "#showcase" },
  { label: "Pipeline", href: "#pipeline" },
  { label: "Journal", href: "#journal" },
  { label: "Contact", href: "#contact" },
];

export default function LandingPage() {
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

        <Link
          href="/login"
          className="group inline-flex items-center gap-2 border border-black bg-black px-4 py-2.5 font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.22em] text-white transition hover:bg-white hover:text-black"
        >
          <span className="relative grid h-1.5 w-1.5 place-items-center">
            <span className="absolute inset-0 rounded-full bg-emerald-400" />
            <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400/70" />
          </span>
          Enter Studio
        </Link>
      </header>

      <section className="relative z-10 grid grid-cols-1 gap-y-10 px-6 pt-10 md:grid-cols-12 md:gap-x-6 md:px-10 md:pt-14">
        <div className="md:col-span-7">
          <h1 className="font-[family-name:var(--font-display)] text-[clamp(72px,14vw,232px)] uppercase leading-[0.82] tracking-[-0.01em]">
            <span className="block animate-[rise_0.9s_ease-out_both]">
              Katsher
            </span>
            <span
              className="block animate-[rise_0.9s_ease-out_0.08s_both] text-[#d94f00]"
              style={{ fontStyle: "italic" }}
            >
              <span className="font-[family-name:var(--font-serif)] italic">
                ai
              </span>
            </span>
            <span className="block animate-[rise_0.9s_ease-out_0.16s_both]">
              Studio
            </span>
          </h1>

          <div className="mt-8 max-w-md animate-[rise_0.9s_ease-out_0.32s_both] font-[family-name:var(--font-mono)] text-[12px] uppercase leading-[1.55] tracking-[0.18em] text-black/85 md:mt-12">
            <p>Katsher — AI image studio in Bangkok,</p>
            <p>editing culture for luxury brands.</p>
            <p className="mt-4 text-black/55">
              Generate. Retouch. Upscale. Relight.
            </p>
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
  return (
    <div className="relative h-[380px] w-full md:h-[640px]">
      <GalleryTile
        label="Brief / Hermes"
        index="01"
        className="absolute bottom-0 left-0 h-[58%] w-[44%] animate-[rise_1s_ease-out_0.24s_both] md:bottom-12"
        gradient="conic-gradient(from 220deg at 60% 40%, #ff6a00, #ff2d6f 25%, #6c2bd9 55%, #00c2c7 78%, #ff6a00)"
      />
      <GalleryTile
        label="Shot / La Mer"
        index="02"
        className="absolute bottom-[8%] left-[28%] h-[78%] w-[42%] animate-[rise_1s_ease-out_0.4s_both] md:bottom-[16%]"
        gradient="radial-gradient(120% 80% at 30% 20%, #f9fbff 0%, #b9d4ff 28%, #2c4f8c 55%, #07111f 95%)"
        accent
      />
      <GalleryTile
        label="Series / Horizon"
        index="03"
        className="absolute right-0 top-[8%] h-[64%] w-[58%] animate-[rise_1s_ease-out_0.56s_both]"
        gradient="linear-gradient(170deg, #ffd29a 0%, #ff7a6b 40%, #b53077 75%, #1d0a2c 100%)"
        bleed
      />
    </div>
  );
}

function GalleryTile({
  label,
  index,
  className,
  gradient,
  accent,
  bleed,
}: {
  label: string;
  index: string;
  className: string;
  gradient: string;
  accent?: boolean;
  bleed?: boolean;
}) {
  return (
    <figure
      className={`group relative overflow-hidden ring-1 ring-black/10 shadow-[0_24px_60px_-30px_rgba(0,0,0,0.45)] ${
        bleed ? "translate-x-6" : ""
      } ${className}`}
    >
      <div className="absolute inset-0" style={{ background: gradient }} />
      <div className="absolute inset-0 mix-blend-overlay opacity-60 [background:radial-gradient(120%_80%_at_50%_120%,rgba(255,255,255,0.55),transparent_60%)]" />
      <div
        aria-hidden
        className="absolute inset-0 opacity-30 mix-blend-soft-light"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/></filter><rect width='100%' height='100%' filter='url(%23n)' opacity='0.85'/></svg>\")",
        }}
      />
      {accent && (
        <div className="absolute left-1/2 top-1/2 h-[58%] w-[34%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/30 bg-gradient-to-b from-white/60 via-white/10 to-transparent blur-[2px]" />
      )}
      <figcaption className="absolute left-3 top-3 flex items-center gap-2 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.22em] text-white/95 mix-blend-difference">
        <span className="grid h-1.5 w-1.5 place-items-center rounded-full bg-white" />
        {label}
      </figcaption>
      <span className="absolute right-3 top-3 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.22em] text-white/95 mix-blend-difference">
        {index}
      </span>
    </figure>
  );
}

function BottomMeta() {
  return (
    <footer className="relative z-10 mt-12 grid grid-cols-1 items-end gap-6 px-6 pb-6 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.22em] text-black/60 md:grid-cols-3 md:px-10 md:pb-8">
      <div className="flex items-center gap-3">
        <span className="inline-block h-px w-10 bg-black/40" />
        <span>https://katsher.ai/studio</span>
      </div>
      <div className="text-center text-black/45">
        © 2026 — Crafting culture, pixel by pixel.
      </div>
      <div className="text-right text-black/45">
        Bangkok / Paris / Always online
      </div>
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
