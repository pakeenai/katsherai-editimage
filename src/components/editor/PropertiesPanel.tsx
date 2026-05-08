"use client";

import { useEffect, useState } from "react";
import * as fabric from "fabric";
import {
  FlipHorizontal2,
  FlipVertical2,
  Copy,
  Trash2,
  ArrowUp,
  ArrowDown,
} from "lucide-react";
import { useEditor } from "@/store/editor";
import Slider from "@/components/ui/Slider";
import {
  bringForward,
  sendBackward,
  duplicateSelected,
  deleteSelected,
} from "@/lib/canvas-actions";

const PRESET_COLORS = [
  "#0a0a0a",
  "#ffffff",
  "#ef4444",
  "#f97316",
  "#eab308",
  "#d4ff00",
  "#22c55e",
  "#06b6d4",
  "#3b82f6",
  "#8b5cf6",
  "#ec4899",
  "#a3a3a3",
];

type TextLike = fabric.IText | fabric.Textbox;

function isTextLike(o: fabric.FabricObject): o is TextLike {
  return o.type === "i-text" || o.type === "text" || o.type === "textbox";
}

export default function PropertiesPanel() {
  const { canvas, selected, bump } = useEditor();
  const [, force] = useState(0);

  // Re-render when the selected object's props change locally
  useEffect(() => {
    if (!selected) return;
    const handler = () => force((v) => v + 1);
    selected.on("modified", handler);
    selected.on("scaling", handler);
    selected.on("moving", handler);
    selected.on("rotating", handler);
    return () => {
      selected.off("modified", handler);
      selected.off("scaling", handler);
      selected.off("moving", handler);
      selected.off("rotating", handler);
    };
  }, [selected]);

  if (!selected || !canvas) {
    return (
      <div className="p-4 text-sm text-zinc-500">
        Select an object on the canvas to edit its properties.
      </div>
    );
  }

  const setProp = (props: Partial<fabric.FabricObject>) => {
    selected.set(props);
    canvas.requestRenderAll();
    bump();
    force((v) => v + 1);
  };

  const fill = (selected.fill as string) ?? "#000000";
  const opacity = selected.opacity ?? 1;
  const text = isTextLike(selected) ? selected : null;

  return (
    <div className="space-y-5 p-4">
      {/* Quick actions */}
      <div className="grid grid-cols-4 gap-1">
        <IconButton
          title="Duplicate"
          onClick={() => duplicateSelected(canvas)}
          icon={<Copy size={16} />}
        />
        <IconButton
          title="Bring forward"
          onClick={() => bringForward(canvas)}
          icon={<ArrowUp size={16} />}
        />
        <IconButton
          title="Send backward"
          onClick={() => sendBackward(canvas)}
          icon={<ArrowDown size={16} />}
        />
        <IconButton
          title="Delete"
          onClick={() => deleteSelected(canvas)}
          icon={<Trash2 size={16} />}
          danger
        />
      </div>

      {/* Color (skip for image — can't recolor pixels) */}
      {selected.type !== "image" && (
        <Section title="Color">
          <div className="grid grid-cols-6 gap-1.5">
            {PRESET_COLORS.map((c) => (
              <button
                key={c}
                onClick={() => setProp({ fill: c })}
                className="aspect-square rounded ring-1 ring-zinc-200 transition hover:scale-110"
                style={{ backgroundColor: c }}
                title={c}
              />
            ))}
          </div>
          <input
            type="color"
            value={typeof fill === "string" ? fill : "#000000"}
            onChange={(e) => setProp({ fill: e.target.value })}
            className="mt-2 h-9 w-full cursor-pointer rounded border border-zinc-200"
          />
        </Section>
      )}

      {/* Text-specific */}
      {text && (
        <Section title="Text">
          <Slider
            label="Font size"
            value={text.fontSize ?? 32}
            min={8}
            max={200}
            step={1}
            onChange={(v) => setProp({ fontSize: v } as Partial<fabric.FabricObject>)}
          />
          <div className="flex gap-1">
            <button
              onClick={() =>
                setProp({
                  fontWeight: text.fontWeight === "bold" ? "normal" : "bold",
                } as Partial<fabric.FabricObject>)
              }
              className={`flex-1 rounded-md border py-1.5 text-sm font-bold ${
                text.fontWeight === "bold"
                  ? "border-zinc-900 bg-zinc-900 text-white"
                  : "border-zinc-200 hover:border-zinc-900"
              }`}
            >
              B
            </button>
            <button
              onClick={() =>
                setProp({
                  fontStyle: text.fontStyle === "italic" ? "normal" : "italic",
                } as Partial<fabric.FabricObject>)
              }
              className={`flex-1 rounded-md border py-1.5 text-sm italic ${
                text.fontStyle === "italic"
                  ? "border-zinc-900 bg-zinc-900 text-white"
                  : "border-zinc-200 hover:border-zinc-900"
              }`}
            >
              I
            </button>
            <button
              onClick={() =>
                setProp({
                  underline: !text.underline,
                } as Partial<fabric.FabricObject>)
              }
              className={`flex-1 rounded-md border py-1.5 text-sm underline ${
                text.underline
                  ? "border-zinc-900 bg-zinc-900 text-white"
                  : "border-zinc-200 hover:border-zinc-900"
              }`}
            >
              U
            </button>
          </div>
          <div className="flex gap-1">
            {(["left", "center", "right"] as const).map((a) => (
              <button
                key={a}
                onClick={() =>
                  setProp({ textAlign: a } as Partial<fabric.FabricObject>)
                }
                className={`flex-1 rounded-md border py-1.5 text-xs capitalize ${
                  text.textAlign === a
                    ? "border-zinc-900 bg-zinc-900 text-white"
                    : "border-zinc-200 hover:border-zinc-900"
                }`}
              >
                {a}
              </button>
            ))}
          </div>
        </Section>
      )}

      {/* Opacity */}
      <Section title="Opacity">
        <Slider
          label="Opacity"
          value={opacity}
          min={0}
          max={1}
          step={0.01}
          onChange={(v) => setProp({ opacity: v })}
          format={(v) => `${Math.round(v * 100)}%`}
        />
      </Section>

      {/* Flip */}
      <Section title="Flip">
        <div className="flex gap-1">
          <button
            onClick={() => setProp({ flipX: !selected.flipX })}
            className="flex flex-1 items-center justify-center gap-1.5 rounded-md border border-zinc-200 py-2 text-xs hover:border-zinc-900"
          >
            <FlipHorizontal2 size={14} />
            Horizontal
          </button>
          <button
            onClick={() => setProp({ flipY: !selected.flipY })}
            className="flex flex-1 items-center justify-center gap-1.5 rounded-md border border-zinc-200 py-2 text-xs hover:border-zinc-900"
          >
            <FlipVertical2 size={14} />
            Vertical
          </button>
        </div>
      </Section>

      {/* Position info (read-only-ish) */}
      <Section title="Transform">
        <div className="grid grid-cols-2 gap-2 text-xs">
          <NumberField
            label="X"
            value={Math.round(selected.left ?? 0)}
            onChange={(v) => setProp({ left: v })}
          />
          <NumberField
            label="Y"
            value={Math.round(selected.top ?? 0)}
            onChange={(v) => setProp({ top: v })}
          />
          <NumberField
            label="Rotation"
            value={Math.round(selected.angle ?? 0)}
            onChange={(v) => setProp({ angle: v })}
          />
          <NumberField
            label="Scale"
            value={Number((selected.scaleX ?? 1).toFixed(2))}
            step={0.05}
            onChange={(v) =>
              setProp({ scaleX: v, scaleY: v } as Partial<fabric.FabricObject>)
            }
          />
        </div>
      </Section>
    </div>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <h3 className="text-[11px] font-semibold uppercase tracking-wide text-zinc-500">
        {title}
      </h3>
      <div className="space-y-2">{children}</div>
    </div>
  );
}

function IconButton({
  title,
  onClick,
  icon,
  danger,
}: {
  title: string;
  onClick: () => void;
  icon: React.ReactNode;
  danger?: boolean;
}) {
  return (
    <button
      title={title}
      onClick={onClick}
      className={`flex h-9 items-center justify-center rounded-md border border-zinc-200 transition ${
        danger
          ? "text-zinc-600 hover:border-red-500 hover:bg-red-50 hover:text-red-600"
          : "text-zinc-700 hover:border-zinc-900 hover:bg-zinc-100"
      }`}
    >
      {icon}
    </button>
  );
}

function NumberField({
  label,
  value,
  step = 1,
  onChange,
}: {
  label: string;
  value: number;
  step?: number;
  onChange: (v: number) => void;
}) {
  return (
    <label className="flex items-center gap-1.5 rounded-md border border-zinc-200 px-2 py-1.5 focus-within:border-zinc-900">
      <span className="text-zinc-400">{label}</span>
      <input
        type="number"
        value={value}
        step={step}
        onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
        className="w-full bg-transparent text-right outline-none"
      />
    </label>
  );
}
