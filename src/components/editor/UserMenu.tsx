"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { User, Settings, Package, LogOut, ChevronDown } from "lucide-react";
import { useTranslations } from "next-intl";
import { createClient } from "@/lib/supabase/client";
import { cn } from "@/lib/cn";

function readCookie(name: string): string | null {
  if (typeof document === "undefined") return null;
  const m = document.cookie.match(new RegExp("(^|;\\s*)" + name + "=([^;]*)"));
  return m ? decodeURIComponent(m[2]) : null;
}

function clearCookie(name: string) {
  document.cookie = `${name}=; path=/; max-age=0; samesite=lax`;
}

export default function UserMenu({
  variant = "light",
}: {
  variant?: "light" | "dark";
}) {
  const router = useRouter();
  const t = useTranslations("userMenu");
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState<string>("");
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mockEmail = readCookie("katsher-mock-email");
    if (mockEmail) {
      setEmail(mockEmail);
      return;
    }
    const supabase = createClient();
    supabase.auth.getUser().then(({ data }) => {
      if (data.user?.email) setEmail(data.user.email);
    });
  }, []);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (!ref.current) return;
      if (!ref.current.contains(e.target as Node)) setOpen(false);
    }
    if (open) document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, [open]);

  async function handleLogout() {
    clearCookie("katsher-mock-auth");
    clearCookie("katsher-mock-email");
    try {
      const supabase = createClient();
      await supabase.auth.signOut();
    } catch {
      // ignore — placeholder env may fail; mock cookies are cleared above
    }
    router.push("/login");
    router.refresh();
  }

  const initial = (email || "?").slice(0, 1).toUpperCase();

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "flex h-9 items-center gap-1.5 rounded-lg pl-1 pr-2 text-sm",
          variant === "dark"
            ? "text-zinc-100 hover:bg-zinc-800"
            : "text-zinc-700 hover:bg-zinc-100",
        )}
      >
        <span
          className={cn(
            "grid h-7 w-7 place-items-center rounded-full text-xs font-semibold",
            variant === "dark"
              ? "bg-white text-zinc-900"
              : "bg-zinc-900 text-white",
          )}
        >
          {initial}
        </span>
        <ChevronDown
          size={14}
          className={variant === "dark" ? "text-zinc-400" : "text-zinc-500"}
        />
      </button>

      {open && (
        <div className="absolute right-0 top-11 z-50 w-60 overflow-hidden rounded-lg border border-zinc-200 bg-white shadow-lg">
          <div className="border-b border-zinc-100 px-3 py-3">
            <div className="text-[11px] uppercase tracking-wider text-zinc-400">
              {t("signedInAs")}
            </div>
            <div className="truncate text-sm font-medium text-zinc-900">
              {email || t("guest")}
            </div>
          </div>
          <div className="p-1">
            <MenuItem icon={<User size={14} />} label={t("viewProfile")} onClick={() => setOpen(false)} />
            <MenuItem icon={<Settings size={14} />} label={t("settings")} onClick={() => setOpen(false)} />
            <MenuItem
              icon={<Package size={14} />}
              label={t("package")}
              right={<span className="rounded bg-zinc-100 px-1.5 py-0.5 text-[10px] font-medium text-zinc-600">{t("free")}</span>}
              onClick={() => setOpen(false)}
            />
          </div>
          <div className="border-t border-zinc-100 p-1">
            <MenuItem
              icon={<LogOut size={14} />}
              label={t("logout")}
              onClick={handleLogout}
              danger
            />
          </div>
        </div>
      )}
    </div>
  );
}

function MenuItem({
  icon,
  label,
  right,
  onClick,
  danger,
}: {
  icon: React.ReactNode;
  label: string;
  right?: React.ReactNode;
  onClick: () => void;
  danger?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "flex w-full items-center justify-between rounded px-3 py-2 text-sm hover:bg-zinc-100",
        danger ? "text-red-600 hover:bg-red-50" : "text-zinc-700",
      )}
    >
      <span className="flex items-center gap-2.5">
        {icon}
        {label}
      </span>
      {right}
    </button>
  );
}
