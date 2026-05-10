"use client";

import { useEffect, useRef } from "react";
import { useSearchParams } from "next/navigation";
import * as fabric from "fabric";
import { useEditor } from "@/store/editor";
import { addImageFromURL, deleteSelected } from "@/lib/canvas-actions";
import { touchRecent } from "@/lib/recents-touch";

const DESIGN_W = 1080;
const DESIGN_H = 1080;

export default function CanvasArea() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const elRef = useRef<HTMLCanvasElement>(null);
  const canvasRef = useRef<fabric.Canvas | null>(null);
  const { setCanvas, bump, setSelected, zoom, setZoom, setProjectName } =
    useEditor();
  const params = useSearchParams();
  const seedImage = params.get("image");
  const seedTitle = params.get("title");

  useEffect(() => {
    if (!elRef.current) return;
    const canvas = new fabric.Canvas(elRef.current, {
      width: DESIGN_W,
      height: DESIGN_H,
      backgroundColor: "#ffffff",
      preserveObjectStacking: true,
      selection: true,
    });
    canvasRef.current = canvas;
    setCanvas(canvas);

    if (seedTitle) {
      setProjectName(seedTitle);
      touchRecent(seedTitle);
    }
    if (seedImage) {
      addImageFromURL(canvas, seedImage).catch((err) => {
        console.error("Failed to load seed image:", err);
      });
    }

    const handleSelection = () =>
      setSelected(canvas.getActiveObject() ?? null);
    const handleClear = () => setSelected(null);
    const handleListChange = () => bump();

    canvas.on("selection:created", handleSelection);
    canvas.on("selection:updated", handleSelection);
    canvas.on("selection:cleared", handleClear);
    canvas.on("object:added", handleListChange);
    canvas.on("object:removed", handleListChange);
    canvas.on("object:modified", handleListChange);

    // Fit-to-screen on first mount
    const fit = () => {
      if (!wrapRef.current) return;
      const r = wrapRef.current.getBoundingClientRect();
      const padding = 60;
      const z = Math.min(
        (r.width - padding * 2) / DESIGN_W,
        (r.height - padding * 2) / DESIGN_H,
        1,
      );
      setZoom(Math.max(0.1, z));
    };
    fit();

    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }
      // Skip when Fabric is in text editing mode
      const active = canvas.getActiveObject();
      if (
        active &&
        (active as fabric.IText).isEditing
      ) {
        return;
      }
      if (e.key === "Delete" || e.key === "Backspace") {
        if (canvas.getActiveObject()) {
          e.preventDefault();
          deleteSelected(canvas);
        }
      }
    };
    window.addEventListener("keydown", onKey);

    return () => {
      window.removeEventListener("keydown", onKey);
      canvas.dispose();
      setCanvas(null);
      canvasRef.current = null;
    };
  }, [setCanvas, bump, setSelected, setZoom, setProjectName, seedImage, seedTitle]);

  // Apply zoom changes via CSS only — keeps backstore at full design resolution.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const w = DESIGN_W * zoom;
    const h = DESIGN_H * zoom;
    canvas.setDimensions(
      { width: `${w}px`, height: `${h}px` },
      { cssOnly: true },
    );
  }, [zoom]);

  return (
    <div
      ref={wrapRef}
      className="relative flex h-full w-full items-center justify-center overflow-auto bg-zinc-100 scrollbar-thin"
    >
      <div className="my-12 shadow-xl ring-1 ring-zinc-200">
        <canvas ref={elRef} />
      </div>
    </div>
  );
}
