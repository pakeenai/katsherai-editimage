import { create } from "zustand";
import type { Canvas, FabricObject } from "fabric";

export type Tool =
  | "select"
  | "upload"
  | "text"
  | "shapes"
  | "filters"
  | "layers";

type EditorState = {
  canvas: Canvas | null;
  setCanvas: (c: Canvas | null) => void;

  activeTool: Tool;
  setActiveTool: (t: Tool) => void;

  selected: FabricObject | null;
  setSelected: (o: FabricObject | null) => void;

  // bumped whenever the canvas object list changes — components subscribe to re-read.
  version: number;
  bump: () => void;

  zoom: number;
  setZoom: (z: number) => void;

  projectName: string;
  setProjectName: (n: string) => void;
};

export const useEditor = create<EditorState>((set) => ({
  canvas: null,
  setCanvas: (c) => set({ canvas: c }),

  activeTool: "select",
  setActiveTool: (t) => set({ activeTool: t }),

  selected: null,
  setSelected: (o) => set({ selected: o }),

  version: 0,
  bump: () => set((s) => ({ version: s.version + 1 })),

  zoom: 1,
  setZoom: (z) => set({ zoom: z }),

  projectName: "Untitled Project",
  setProjectName: (n) => set({ projectName: n }),
}));
