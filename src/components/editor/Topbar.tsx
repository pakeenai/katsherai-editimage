"use client";

import { Download, Share2, Undo2, Redo2, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useEditor } from "@/store/editor";
import { exportPNG, exportJPG } from "@/lib/canvas-actions";
import { useState } from "react";
import UserMenu from "./UserMenu";

export default function Topbar() {
  const { canvas, projectName, setProjectName } = useEditor();
  const [exportOpen, setExportOpen] = useState(false);

  return (
    <header className="flex h-14 shrink-0 items-center justify-between border-b border-zinc-200 bg-white px-4">
      <div className="flex items-center gap-2">
        <Link
          href="/dashboard"
          aria-label="Back to dashboard"
          title="Back to dashboard"
          className="flex h-9 w-9 items-center justify-center rounded-lg text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900"
        >
          <ArrowLeft size={18} />
        </Link>
        <Link
          href="/dashboard"
          aria-label="Katsher AI"
          className="flex h-9 w-9 items-center justify-center rounded-lg bg-zinc-900 font-bold text-white"
        >
          K
        </Link>
        <input
          value={projectName}
          onChange={(e) => setProjectName(e.target.value)}
          className="rounded px-2 py-1 text-sm font-medium text-zinc-800 outline-none hover:bg-zinc-100 focus:bg-zinc-100"
        />
      </div>

      <div className="flex items-center gap-1">
        <button
          className="flex h-9 w-9 items-center justify-center rounded-lg text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 disabled:opacity-40"
          title="Undo (coming soon)"
          disabled
        >
          <Undo2 size={18} />
        </button>
        <button
          className="flex h-9 w-9 items-center justify-center rounded-lg text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 disabled:opacity-40"
          title="Redo (coming soon)"
          disabled
        >
          <Redo2 size={18} />
        </button>
      </div>

      <div className="relative flex items-center gap-2">
        <button
          onClick={() => setExportOpen((v) => !v)}
          className="flex h-9 items-center gap-1.5 rounded-lg px-3 text-sm font-medium text-zinc-700 hover:bg-zinc-100"
        >
          <Download size={16} />
          Export
        </button>
        {exportOpen && (
          <div
            className="absolute right-0 top-11 z-50 w-44 rounded-lg border border-zinc-200 bg-white p-1 shadow-lg"
            onMouseLeave={() => setExportOpen(false)}
          >
            <button
              onClick={() => {
                if (canvas) exportPNG(canvas, `${projectName || "design"}.png`);
                setExportOpen(false);
              }}
              className="flex w-full items-center justify-between rounded px-3 py-2 text-sm hover:bg-zinc-100"
            >
              PNG
              <span className="text-xs text-zinc-400">2x</span>
            </button>
            <button
              onClick={() => {
                if (canvas) exportJPG(canvas, `${projectName || "design"}.jpg`);
                setExportOpen(false);
              }}
              className="flex w-full items-center justify-between rounded px-3 py-2 text-sm hover:bg-zinc-100"
            >
              JPG
              <span className="text-xs text-zinc-400">2x</span>
            </button>
          </div>
        )}
        <button className="flex h-9 items-center gap-1.5 rounded-lg bg-zinc-900 px-3 text-sm font-medium text-white hover:bg-zinc-800">
          <Share2 size={14} />
          Share
        </button>
        <div className="mx-1 h-6 w-px bg-zinc-200" />
        <UserMenu />
      </div>
    </header>
  );
}
