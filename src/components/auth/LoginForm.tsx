"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { createClient } from "@/lib/supabase/client";
import { findMockUser } from "@/lib/mock-users";

type Mode = "signin" | "signup";

export function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const next = params.get("next") ?? "/dashboard";
  const t = useTranslations("login");

  const [mode, setMode] = useState<Mode>("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [info, setInfo] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setInfo(null);
    setLoading(true);
    try {
      if (mode === "signin" && findMockUser(email, password)) {
        document.cookie = `katsher-mock-auth=1; path=/; max-age=${60 * 60 * 24 * 7}; samesite=lax`;
        document.cookie = `katsher-mock-email=${encodeURIComponent(email.trim().toLowerCase())}; path=/; max-age=${60 * 60 * 24 * 7}; samesite=lax`;
        router.push(next);
        router.refresh();
        return;
      }
      const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
      const isPlaceholder =
        !supabaseUrl ||
        supabaseUrl.includes("placeholder") ||
        supabaseUrl.includes("your-project-ref");
      if (isPlaceholder) {
        throw new Error(t("mockHint"));
      }
      const supabase = createClient();
      if (mode === "signin") {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) throw error;
        router.push(next);
        router.refresh();
      } else {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(next)}`,
          },
        });
        if (error) throw error;
        setInfo(t("checkInbox"));
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  async function handleGoogle() {
    setError(null);
    setLoading(true);
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(next)}`,
        },
      });
      if (error) throw error;
    } catch (e) {
      setError(e instanceof Error ? e.message : "Google sign-in failed.");
      setLoading(false);
    }
  }

  return (
    <div className="flex w-full flex-col gap-6">
      <button
        type="button"
        onClick={handleGoogle}
        disabled={loading}
        className="group flex items-center justify-between border border-black/85 bg-white px-4 py-3.5 font-[family-name:var(--font-mono)] text-[12px] uppercase tracking-[0.2em] transition hover:bg-black hover:text-white disabled:opacity-50"
      >
        <span className="flex items-center gap-3">
          <GoogleMark />
          {t("googleCta")}
        </span>
        <Arrow />
      </button>

      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 text-black/45">
        <span className="h-px bg-black/15" />
        <span className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.28em]">
          {t("or")}
        </span>
        <span className="h-px bg-black/15" />
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <Field
          label={t("email")}
          type="email"
          autoComplete="email"
          value={email}
          onChange={(v) => setEmail(v)}
          required
        />
        <Field
          label={t("password")}
          type="password"
          autoComplete={
            mode === "signin" ? "current-password" : "new-password"
          }
          value={password}
          onChange={(v) => setPassword(v)}
          required
          minLength={mode === "signup" ? 6 : undefined}
        />

        {error && (
          <p className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.18em] text-red-700">
            {error}
          </p>
        )}
        {info && (
          <p className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.18em] text-emerald-800">
            {info}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="group mt-2 flex items-center justify-between border border-black bg-black px-4 py-3.5 font-[family-name:var(--font-mono)] text-[12px] uppercase tracking-[0.2em] text-white transition hover:bg-white hover:text-black disabled:opacity-50"
        >
          {loading
            ? t("submitting")
            : mode === "signin"
              ? t("submitSignin")
              : t("submitSignup")}
          <Arrow />
        </button>
      </form>

      <button
        type="button"
        onClick={() => setMode(mode === "signin" ? "signup" : "signin")}
        className="self-start font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.22em] text-black/55 underline-offset-4 transition hover:text-black hover:underline"
      >
        {mode === "signin"
          ? t("toggleToSignup")
          : t("toggleToSignin")}
      </button>
    </div>
  );
}

function Field({
  label,
  type,
  value,
  onChange,
  autoComplete,
  required,
  minLength,
}: {
  label: string;
  type: string;
  value: string;
  onChange: (v: string) => void;
  autoComplete?: string;
  required?: boolean;
  minLength?: number;
}) {
  return (
    <label className="group block">
      <span className="block font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.22em] text-black/55">
        {label}
      </span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        autoComplete={autoComplete}
        required={required}
        minLength={minLength}
        className="mt-1 block w-full border-0 border-b border-black/30 bg-transparent py-2 font-[family-name:var(--font-sans)] text-[16px] outline-none transition focus:border-black"
      />
    </label>
  );
}

function GoogleMark() {
  return (
    <svg viewBox="0 0 18 18" className="h-4 w-4">
      <path
        fill="#4285F4"
        d="M17.64 9.205c0-.639-.057-1.252-.164-1.841H9v3.481h4.844a4.14 4.14 0 0 1-1.796 2.716v2.259h2.908c1.702-1.567 2.684-3.875 2.684-6.615z"
      />
      <path
        fill="#34A853"
        d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.583-5.036-3.71H.957v2.332A8.997 8.997 0 0 0 9 18z"
      />
      <path
        fill="#FBBC05"
        d="M3.964 10.71A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.042l3.007-2.332z"
      />
      <path
        fill="#EA4335"
        d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 0 0 .957 4.958L3.964 7.29C4.672 5.163 6.656 3.58 9 3.58z"
      />
    </svg>
  );
}

function Arrow() {
  return (
    <svg
      viewBox="0 0 24 12"
      className="h-2.5 w-6 transition-transform group-hover:translate-x-1"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M0 6h22M16 1l6 5-6 5" />
    </svg>
  );
}
