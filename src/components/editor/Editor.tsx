"use client";

import Topbar from "./Topbar";
import LeftRail from "./LeftRail";
import LeftPanel from "./LeftPanel";
import CanvasArea from "./CanvasArea";
import RightPanel from "./RightPanel";
import BottomBar from "./BottomBar";

export default function Editor() {
  return (
    <div className="flex h-full flex-col bg-zinc-50">
      <Topbar />
      <div className="flex flex-1 overflow-hidden">
        <LeftRail />
        <LeftPanel />
        <CanvasArea />
        <RightPanel />
      </div>
      <BottomBar />
    </div>
  );
}
