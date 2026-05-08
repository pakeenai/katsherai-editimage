"use client";

import { useEditor } from "@/store/editor";
import PropertiesPanel from "./PropertiesPanel";

export default function RightPanel() {
  const { selected } = useEditor();

  return (
    <aside className="flex w-72 shrink-0 flex-col border-l border-zinc-200 bg-white">
      <div className="flex h-12 shrink-0 items-center border-b border-zinc-200 px-4">
        <h2 className="text-sm font-semibold text-zinc-900">
          {selected ? "Properties" : "Project"}
        </h2>
      </div>
      <div className="flex-1 overflow-y-auto scrollbar-thin">
        {selected ? (
          <PropertiesPanel />
        ) : (
          <div className="space-y-4 p-4 text-sm">
            <div>
              <h3 className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-zinc-500">
                Canvas
              </h3>
              <div className="rounded-lg border border-zinc-200 px-3 py-2 text-xs text-zinc-600">
                1080 × 1080 px
              </div>
            </div>
            <div>
              <h3 className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-zinc-500">
                Tips
              </h3>
              <ul className="space-y-1 text-xs text-zinc-500">
                <li>• Click an object to edit its properties</li>
                <li>• Press Delete to remove the selection</li>
                <li>• Use the Filters tool on uploaded images</li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
