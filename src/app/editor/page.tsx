"use client";

import dynamic from "next/dynamic";

const Editor = dynamic(() => import("@/components/editor/Editor"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center bg-zinc-100 text-sm text-zinc-500">
      Loading editor…
    </div>
  ),
});

export default function EditorPage() {
  return <Editor />;
}
