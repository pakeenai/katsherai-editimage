"use client";

import { useEffect, useRef, useState } from "react";
import { Plus, Tag, X, Check, RefreshCw, ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";

type Attachment = { id: string; url: string; name: string };
type AgentResult = {
  caption: string;
  image: string;
  demo: boolean;
  agentName: string;
};

const TYPE_KEYS = [
  "cute",
  "fun",
  "scary",
  "serious",
  "formal",
  "advertising",
] as const;
type TypeKey = (typeof TYPE_KEYS)[number];

export default function PromptComposer() {
  const t = useTranslations("composer");
  const tCat = useTranslations("dashboard.categories");
  const [value, setValue] = useState("");
  const [files, setFiles] = useState<Attachment[]>([]);
  const [types, setTypes] = useState<TypeKey[]>([]);
  const [typeOpen, setTypeOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{
    kind: "idle" | "info" | "error";
    text: string;
  }>({ kind: "idle", text: "" });
  const [result, setResult] = useState<AgentResult | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const taRef = useRef<HTMLTextAreaElement>(null);
  const typeMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (!typeMenuRef.current) return;
      if (!typeMenuRef.current.contains(e.target as Node)) setTypeOpen(false);
    }
    if (typeOpen) document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, [typeOpen]);

  function toggleType(k: TypeKey) {
    setTypes((prev) =>
      prev.includes(k) ? prev.filter((x) => x !== k) : [...prev, k],
    );
  }
  function removeType(k: TypeKey) {
    setTypes((prev) => prev.filter((x) => x !== k));
  }

  function handlePickFiles(list: FileList | null) {
    if (!list) return;
    const next: Attachment[] = [];
    for (const f of Array.from(list)) {
      if (!f.type.startsWith("image/")) continue;
      next.push({
        id: `${f.name}-${f.lastModified}-${Math.random().toString(36).slice(2, 7)}`,
        url: URL.createObjectURL(f),
        name: f.name,
      });
    }
    setFiles((prev) => [...prev, ...next]);
  }

  function removeFile(id: string) {
    setFiles((prev) => {
      const target = prev.find((f) => f.id === id);
      if (target) URL.revokeObjectURL(target.url);
      return prev.filter((f) => f.id !== id);
    });
  }

  function autoGrow(el: HTMLTextAreaElement) {
    el.style.height = "0px";
    el.style.height = Math.min(el.scrollHeight, 240) + "px";
  }

  async function run() {
    if (loading) return;
    if (!result && !value.trim() && files.length === 0 && types.length === 0)
      return;
    setLoading(true);
    setStatus({ kind: "idle", text: "" });
    try {
      const res = await fetch("/api/agent/run", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          prompt: value.trim(),
          types,
          images: files.map((f) => f.url),
        }),
      });
      const data = (await res.json()) as {
        agent?: { name?: string };
        content?: string | null;
        image?: string | null;
        demo?: boolean;
        status?: "done" | "pending";
        error?: string;
      };
      if (!res.ok || data.error) {
        setStatus({
          kind: "error",
          text: data.error ?? `Agent service error (${res.status}).`,
        });
        return;
      }
      if (data.image) {
        const caption =
          data.content?.trim() ||
          value.trim() ||
          t("captionFallback");
        setResult({
          caption,
          image: data.image,
          demo: Boolean(data.demo),
          agentName: data.agent?.name ?? "Agent",
        });
        return;
      }
      if (data.status === "pending") {
        setStatus({
          kind: "info",
          text:
            (data.agent?.name ?? "Agent") +
            " is still working — click Send again in a moment.",
        });
        return;
      }
      setStatus({
        kind: "info",
        text: t("noOutputYet", { name: data.agent?.name ?? "Agent" }),
      });
    } catch (err) {
      setStatus({
        kind: "error",
        text: err instanceof Error ? err.message : "Network error.",
      });
    } finally {
      setLoading(false);
    }
  }

  function openInEditor() {
    if (!result) return;
    const params = new URLSearchParams();
    params.set("image", result.image);
    params.set("title", result.caption.slice(0, 60));
    window.location.href = `/editor?${params.toString()}`;
  }

  const sendDisabled =
    loading ||
    (!result && !value.trim() && files.length === 0 && types.length === 0);

  return (
    <div className="group relative w-full border border-black/85 bg-white shadow-[0_18px_40px_-24px_rgba(0,0,0,0.35)] transition focus-within:shadow-[0_24px_56px_-26px_rgba(0,0,0,0.45)]">
      <div className="absolute -top-3 left-4 z-10 inline-flex items-center gap-2 border border-black/85 bg-[#f6f4ef] px-2 py-0.5 font-[family-name:var(--font-mono)] text-[9px] uppercase tracking-[0.22em]">
        <span className="grid h-1.5 w-1.5 place-items-center rounded-full bg-emerald-500" />
        {t("label")}
      </div>

      <textarea
        ref={taRef}
        value={value}
        onChange={(e) => {
          setValue(e.target.value);
          autoGrow(e.target);
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
            e.preventDefault();
            run();
          }
        }}
        placeholder={t("placeholder")}
        rows={2}
        className="block w-full resize-none border-0 bg-transparent px-5 pb-3 pt-6 font-[family-name:var(--font-sans)] text-[16px] leading-[1.55] text-black outline-none placeholder:text-black/40"
      />

      {(files.length > 0 || types.length > 0) && (
        <div className="flex flex-wrap items-center gap-2 border-t border-black/10 px-5 py-3">
          {types.map((k) => (
            <span
              key={k}
              className="group/chip inline-flex items-center gap-1.5 border border-black/85 bg-black px-2 py-1 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.22em] text-white"
            >
              <Tag size={11} strokeWidth={2.2} />
              {tCat(k)}
              <button
                type="button"
                onClick={() => removeType(k)}
                aria-label={t("removeType", { name: tCat(k) })}
                className="ml-0.5 grid h-3.5 w-3.5 place-items-center transition hover:bg-white/15"
              >
                <X size={10} />
              </button>
            </span>
          ))}
          {files.map((f) => (
            <div
              key={f.id}
              className="group/chip relative h-14 w-14 overflow-hidden border border-black/85"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={f.url}
                alt={f.name}
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={() => removeFile(f.id)}
                aria-label={t("removeImage", { name: f.name })}
                className="absolute -right-1.5 -top-1.5 grid h-5 w-5 place-items-center rounded-full border border-black/85 bg-white text-black opacity-0 transition group-hover/chip:opacity-100"
              >
                <X size={11} />
              </button>
            </div>
          ))}
        </div>
      )}

      <div className="flex items-center justify-between border-t border-black/10 px-3 py-2">
        <div className="flex items-center gap-1">
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            multiple
            className="hidden"
            onChange={(e) => {
              handlePickFiles(e.target.files);
              if (fileRef.current) fileRef.current.value = "";
            }}
          />
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.22em] text-black/70 transition hover:bg-black hover:text-white"
          >
            <Plus size={13} strokeWidth={2.2} />
            {t("addImage")}
          </button>

          <div ref={typeMenuRef} className="relative">
            <button
              type="button"
              onClick={() => setTypeOpen((v) => !v)}
              aria-expanded={typeOpen}
              aria-haspopup="menu"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.22em] text-black/70 transition hover:bg-black hover:text-white"
            >
              <Plus size={13} strokeWidth={2.2} />
              {t("addType")}
            </button>
            {typeOpen && (
              <div
                role="menu"
                className="absolute bottom-full left-0 z-30 mb-2 min-w-[180px] border border-black/85 bg-white p-1 shadow-[0_18px_40px_-20px_rgba(0,0,0,0.4)]"
              >
                {TYPE_KEYS.map((k) => {
                  const selected = types.includes(k);
                  return (
                    <button
                      key={k}
                      type="button"
                      onClick={() => toggleType(k)}
                      className={
                        "flex w-full items-center justify-between gap-3 px-2.5 py-1.5 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.22em] transition " +
                        (selected
                          ? "bg-black text-white"
                          : "text-black/85 hover:bg-black/5")
                      }
                    >
                      <span className="flex items-center gap-2">
                        <Tag size={11} strokeWidth={2.2} />
                        {tCat(k)}
                      </span>
                      {selected && <Check size={12} strokeWidth={2.2} />}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <span className="mx-1 hidden h-4 w-px bg-black/15 sm:inline-block" />
          <span className="hidden font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.22em] text-black/40 sm:inline">
            {t("shortcut")}
          </span>
        </div>

        <button
          type="button"
          onClick={run}
          disabled={sendDisabled}
          className="group/send inline-flex items-center gap-2 border border-black bg-black px-4 py-2 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.22em] text-white transition hover:bg-white hover:text-black disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-black disabled:hover:text-white"
        >
          {loading
            ? "…"
            : result
              ? t("regenerate")
              : t("send")}
          {!loading && (
            <svg
              viewBox="0 0 24 12"
              className="h-2.5 w-6 transition-transform group-hover/send:translate-x-1"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
            >
              <path d="M0 6h22M16 1l6 5-6 5" />
            </svg>
          )}
        </button>
      </div>
      {status.text && (
        <div
          className={
            "border-t border-black/10 px-5 py-3 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.22em] " +
            (status.kind === "error" ? "text-red-700" : "text-black/65")
          }
        >
          {status.text}
        </div>
      )}

      {result && (
        <ResultPanel
          result={result}
          loading={loading}
          onRegenerate={run}
          onOpenInEditor={openInEditor}
          labels={{
            result: t("result"),
            regenerate: t("regenerate"),
            open: t("openInEditor"),
            demo: t("demoBadge"),
          }}
        />
      )}
    </div>
  );
}

function ResultPanel({
  result,
  loading,
  onRegenerate,
  onOpenInEditor,
  labels,
}: {
  result: AgentResult;
  loading: boolean;
  onRegenerate: () => void;
  onOpenInEditor: () => void;
  labels: { result: string; regenerate: string; open: string; demo: string };
}) {
  return (
    <div className="border-t border-black/85 bg-[#f6f4ef]">
      <div className="flex items-center justify-between border-b border-black/10 px-5 py-3 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.22em] text-black/65">
        <span className="flex items-center gap-2">
          <span className="grid h-1.5 w-1.5 place-items-center rounded-full bg-emerald-500" />
          {labels.result} — {result.agentName}
        </span>
        {result.demo && (
          <span className="border border-black/85 bg-white px-2 py-0.5 text-[9px] tracking-[0.22em] text-black">
            {labels.demo}
          </span>
        )}
      </div>

      <div className="px-5 pb-5 pt-4">
        <p className="font-[family-name:var(--font-serif)] text-[20px] italic leading-[1.25] text-black md:text-[24px]">
          “{result.caption}”
        </p>

        <div className="mt-4 overflow-hidden border border-black/85 bg-white">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={result.image}
            alt={result.caption}
            className="block w-full"
          />
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <p className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.22em] text-black/45">
            Refine the prompt above and regenerate, or take it into the editor.
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onRegenerate}
              disabled={loading}
              className="inline-flex items-center gap-2 border border-black/85 bg-white px-3 py-2 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.22em] text-black transition hover:bg-black hover:text-white disabled:opacity-50"
            >
              <RefreshCw
                size={12}
                strokeWidth={2.2}
                className={loading ? "animate-spin" : ""}
              />
              {labels.regenerate}
            </button>
            <button
              type="button"
              onClick={onOpenInEditor}
              className="group/edit inline-flex items-center gap-2 border border-black bg-black px-3 py-2 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.22em] text-white transition hover:bg-white hover:text-black"
            >
              {labels.open}
              <ArrowRight
                size={12}
                strokeWidth={2.2}
                className="transition-transform group-hover/edit:translate-x-0.5"
              />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
