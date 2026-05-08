"use client";

import { cn } from "@/lib/cn";

type Props = {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
};

export default function Toggle({ label, checked, onChange }: Props) {
  return (
    <label className="flex cursor-pointer items-center justify-between text-xs">
      <span className="font-medium text-zinc-600">{label}</span>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={cn(
          "relative inline-flex h-5 w-9 items-center rounded-full transition",
          checked ? "bg-zinc-900" : "bg-zinc-200",
        )}
      >
        <span
          className={cn(
            "inline-block h-4 w-4 transform rounded-full bg-white transition",
            checked ? "translate-x-4" : "translate-x-0.5",
          )}
        />
      </button>
    </label>
  );
}
