"use client";

import { useRef } from "react";
import { useEditor } from "@/store/editor";
import {
  addText,
  addRect,
  addCircle,
  addTriangle,
  addLine,
  addImageFromFile,
} from "@/lib/canvas-actions";
import LayersPanel from "./LayersPanel";
import FiltersPanel from "./FiltersPanel";
import { Upload as UploadIcon } from "lucide-react";

export default function LeftPanel() {
  const { activeTool, canvas } = useEditor();
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (activeTool === "select") return null;

  return (
    <aside className="flex w-72 shrink-0 flex-col border-r border-zinc-200 bg-white">
      <div className="flex h-12 shrink-0 items-center border-b border-zinc-200 px-4">
        <h2 className="text-sm font-semibold capitalize text-zinc-900">
          {activeTool}
        </h2>
      </div>

      <div className="flex-1 overflow-y-auto p-4 scrollbar-thin">
        {activeTool === "upload" && (
          <div className="space-y-3">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={async (e) => {
                const file = e.target.files?.[0];
                if (file && canvas) {
                  await addImageFromFile(canvas, file);
                }
                e.target.value = "";
              }}
            />
            <button
              onClick={() => fileInputRef.current?.click()}
              className="flex h-32 w-full flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed border-zinc-300 bg-zinc-50 text-zinc-500 transition hover:border-zinc-900 hover:text-zinc-900"
            >
              <UploadIcon size={28} />
              <span className="text-sm font-medium">Upload Image</span>
              <span className="text-xs text-zinc-400">PNG, JPG, WebP</span>
            </button>
            <p className="text-xs text-zinc-500">
              Drop or click to upload. The image will be added to the canvas.
            </p>
          </div>
        )}

        {activeTool === "text" && (
          <div className="space-y-2">
            <button
              onClick={() => canvas && addText(canvas, "Heading")}
              className="flex h-16 w-full items-center justify-center rounded-lg border border-zinc-200 text-2xl font-bold hover:border-zinc-900"
            >
              Add a heading
            </button>
            <button
              onClick={() => canvas && addText(canvas, "Subheading")}
              className="flex h-12 w-full items-center justify-center rounded-lg border border-zinc-200 text-lg font-semibold hover:border-zinc-900"
            >
              Add a subheading
            </button>
            <button
              onClick={() => canvas && addText(canvas, "Body text")}
              className="flex h-10 w-full items-center justify-center rounded-lg border border-zinc-200 text-sm hover:border-zinc-900"
            >
              Add body text
            </button>
          </div>
        )}

        {activeTool === "shapes" && (
          <div className="grid grid-cols-3 gap-2">
            <button
              onClick={() => canvas && addRect(canvas)}
              className="aspect-square rounded-lg border border-zinc-200 p-4 hover:border-zinc-900"
              title="Rectangle"
            >
              <div className="h-full w-full rounded bg-zinc-900" />
            </button>
            <button
              onClick={() => canvas && addCircle(canvas)}
              className="aspect-square rounded-lg border border-zinc-200 p-4 hover:border-zinc-900"
              title="Circle"
            >
              <div className="h-full w-full rounded-full bg-zinc-900" />
            </button>
            <button
              onClick={() => canvas && addTriangle(canvas)}
              className="aspect-square rounded-lg border border-zinc-200 p-4 hover:border-zinc-900"
              title="Triangle"
            >
              <div
                className="h-full w-full bg-zinc-900"
                style={{ clipPath: "polygon(50% 0, 100% 100%, 0 100%)" }}
              />
            </button>
            <button
              onClick={() => canvas && addLine(canvas)}
              className="col-span-3 flex h-10 items-center justify-center rounded-lg border border-zinc-200 hover:border-zinc-900"
              title="Line"
            >
              <div className="h-0.5 w-3/4 bg-zinc-900" />
            </button>
          </div>
        )}

        {activeTool === "filters" && <FiltersPanel />}
        {activeTool === "layers" && <LayersPanel />}
      </div>
    </aside>
  );
}
