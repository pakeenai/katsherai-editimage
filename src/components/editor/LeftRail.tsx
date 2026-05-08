"use client";

import {
  MousePointer2,
  Upload,
  Type,
  Shapes,
  SlidersHorizontal,
  Layers,
} from "lucide-react";
import { useEditor, type Tool } from "@/store/editor";
import { cn } from "@/lib/cn";

const TOOLS: { id: Tool; icon: React.ComponentType<{ size?: number }>; label: string }[] = [
  { id: "select", icon: MousePointer2, label: "Select" },
  { id: "upload", icon: Upload, label: "Upload" },
  { id: "text", icon: Type, label: "Text" },
  { id: "shapes", icon: Shapes, label: "Shapes" },
  { id: "filters", icon: SlidersHorizontal, label: "Filters" },
  { id: "layers", icon: Layers, label: "Layers" },
];

export default function LeftRail() {
  const { activeTool, setActiveTool } = useEditor();

  return (
    <div className="flex w-14 shrink-0 flex-col items-center gap-1 border-r border-zinc-200 bg-white py-3">
      {TOOLS.map(({ id, icon: Icon, label }) => (
        <button
          key={id}
          onClick={() => setActiveTool(id)}
          title={label}
          className={cn(
            "group flex h-11 w-11 flex-col items-center justify-center rounded-lg transition",
            activeTool === id
              ? "bg-zinc-900 text-white"
              : "text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900",
          )}
        >
          <Icon size={20} />
          <span className="mt-0.5 text-[9px] font-medium">{label}</span>
        </button>
      ))}
    </div>
  );
}
