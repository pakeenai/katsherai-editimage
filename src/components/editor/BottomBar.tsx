"use client";

import { Minus, Plus, Maximize2 } from "lucide-react";
import { useEditor } from "@/store/editor";

const ZOOM_STEPS = [0.1, 0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4];

export default function BottomBar() {
  const { zoom, setZoom } = useEditor();

  const zoomOut = () => {
    const next = [...ZOOM_STEPS].reverse().find((z) => z < zoom);
    if (next !== undefined) setZoom(next);
  };
  const zoomIn = () => {
    const next = ZOOM_STEPS.find((z) => z > zoom);
    if (next !== undefined) setZoom(next);
  };
  const fit = () => setZoom(0.5);

  return (
    <footer className="flex h-10 shrink-0 items-center justify-end gap-1 border-t border-zinc-200 bg-white px-3 text-xs">
      <button
        onClick={fit}
        className="flex h-7 items-center gap-1.5 rounded-md px-2 text-zinc-600 hover:bg-zinc-100"
        title="Fit to screen"
      >
        <Maximize2 size={13} />
        Fit
      </button>
      <button
        onClick={zoomOut}
        className="flex h-7 w-7 items-center justify-center rounded-md text-zinc-600 hover:bg-zinc-100"
      >
        <Minus size={14} />
      </button>
      <span className="w-12 text-center font-medium tabular-nums text-zinc-700">
        {Math.round(zoom * 100)}%
      </span>
      <button
        onClick={zoomIn}
        className="flex h-7 w-7 items-center justify-center rounded-md text-zinc-600 hover:bg-zinc-100"
      >
        <Plus size={14} />
      </button>
    </footer>
  );
}
