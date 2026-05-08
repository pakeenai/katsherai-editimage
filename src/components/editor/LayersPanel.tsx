"use client";

import {
  Eye,
  EyeOff,
  Lock,
  Unlock,
  Trash2,
  Image as ImageIcon,
  Type as TypeIcon,
  Square,
  Circle as CircleIcon,
  Triangle,
  Minus,
} from "lucide-react";
import type { FabricObject } from "fabric";
import { useEditor } from "@/store/editor";
import { cn } from "@/lib/cn";

function iconFor(o: FabricObject) {
  switch (o.type) {
    case "image":
      return ImageIcon;
    case "i-text":
    case "text":
    case "textbox":
      return TypeIcon;
    case "rect":
      return Square;
    case "circle":
      return CircleIcon;
    case "triangle":
      return Triangle;
    case "line":
      return Minus;
    default:
      return Square;
  }
}

function labelFor(o: FabricObject, idx: number) {
  if (o.type === "i-text" || o.type === "text" || o.type === "textbox") {
    const text = (o as unknown as { text?: string }).text ?? "";
    return text.slice(0, 24) || `Text ${idx + 1}`;
  }
  return `${o.type ?? "Layer"} ${idx + 1}`;
}

export default function LayersPanel() {
  const { canvas, selected, version, bump } = useEditor();
  // subscribe to version so list refreshes
  void version;

  const objects = canvas ? [...canvas.getObjects()].reverse() : [];

  if (!canvas || objects.length === 0) {
    return (
      <p className="text-sm text-zinc-500">
        No layers yet. Add an image, text, or shape to get started.
      </p>
    );
  }

  return (
    <ul className="space-y-1">
      {objects.map((o, i) => {
        const Icon = iconFor(o);
        const isSelected = selected === o;
        const visible = o.visible !== false;
        const locked = o.selectable === false;
        return (
          <li
            key={i}
            onClick={() => {
              canvas.setActiveObject(o);
              canvas.requestRenderAll();
            }}
            className={cn(
              "group flex cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 text-sm",
              isSelected
                ? "bg-zinc-900 text-white"
                : "text-zinc-700 hover:bg-zinc-100",
            )}
          >
            <Icon size={14} />
            <span className="flex-1 truncate">
              {labelFor(o, objects.length - 1 - i)}
            </span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                o.visible = !visible;
                canvas.requestRenderAll();
                bump();
              }}
              className={cn(
                "opacity-0 transition group-hover:opacity-100",
                !visible && "opacity-100",
                isSelected ? "hover:text-zinc-200" : "hover:text-zinc-900",
              )}
              title={visible ? "Hide" : "Show"}
            >
              {visible ? <Eye size={14} /> : <EyeOff size={14} />}
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                if (locked) {
                  o.selectable = true;
                  o.evented = true;
                } else {
                  o.selectable = false;
                  o.evented = false;
                  if (canvas.getActiveObject() === o) {
                    canvas.discardActiveObject();
                    canvas.requestRenderAll();
                  }
                }
                bump();
              }}
              className={cn(
                "opacity-0 transition group-hover:opacity-100",
                locked && "opacity-100",
                isSelected ? "hover:text-zinc-200" : "hover:text-zinc-900",
              )}
              title={locked ? "Unlock" : "Lock"}
            >
              {locked ? <Lock size={14} /> : <Unlock size={14} />}
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                canvas.remove(o);
                canvas.requestRenderAll();
              }}
              className={cn(
                "opacity-0 transition group-hover:opacity-100",
                isSelected ? "hover:text-zinc-200" : "hover:text-red-600",
              )}
              title="Delete"
            >
              <Trash2 size={14} />
            </button>
          </li>
        );
      })}
    </ul>
  );
}
