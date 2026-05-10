import * as fabric from "fabric";

export function addText(canvas: fabric.Canvas, value = "Double click to edit") {
  const text = new fabric.IText(value, {
    left: canvas.getWidth() / 2,
    top: canvas.getHeight() / 2,
    originX: "center",
    originY: "center",
    fontFamily: "Inter, Arial, sans-serif",
    fontSize: 64,
    fontWeight: 700,
    fill: "#0a0a0a",
  });
  canvas.add(text);
  canvas.setActiveObject(text);
  canvas.requestRenderAll();
}

export function addRect(canvas: fabric.Canvas) {
  const rect = new fabric.Rect({
    left: canvas.getWidth() / 2,
    top: canvas.getHeight() / 2,
    originX: "center",
    originY: "center",
    width: 240,
    height: 160,
    fill: "#d4ff00",
    rx: 8,
    ry: 8,
  });
  canvas.add(rect);
  canvas.setActiveObject(rect);
  canvas.requestRenderAll();
}

export function addCircle(canvas: fabric.Canvas) {
  const circle = new fabric.Circle({
    left: canvas.getWidth() / 2,
    top: canvas.getHeight() / 2,
    originX: "center",
    originY: "center",
    radius: 100,
    fill: "#7c3aed",
  });
  canvas.add(circle);
  canvas.setActiveObject(circle);
  canvas.requestRenderAll();
}

export function addTriangle(canvas: fabric.Canvas) {
  const tri = new fabric.Triangle({
    left: canvas.getWidth() / 2,
    top: canvas.getHeight() / 2,
    originX: "center",
    originY: "center",
    width: 200,
    height: 200,
    fill: "#f97316",
  });
  canvas.add(tri);
  canvas.setActiveObject(tri);
  canvas.requestRenderAll();
}

export function addLine(canvas: fabric.Canvas) {
  const line = new fabric.Line(
    [
      canvas.getWidth() / 2 - 150,
      canvas.getHeight() / 2,
      canvas.getWidth() / 2 + 150,
      canvas.getHeight() / 2,
    ],
    {
      stroke: "#0a0a0a",
      strokeWidth: 4,
    },
  );
  canvas.add(line);
  canvas.setActiveObject(line);
  canvas.requestRenderAll();
}

export async function addImageFromURL(canvas: fabric.Canvas, url: string) {
  const img = await fabric.FabricImage.fromURL(url, {
    crossOrigin: "anonymous",
  });

  const cw = canvas.getWidth();
  const ch = canvas.getHeight();
  const maxW = cw * 0.9;
  const maxH = ch * 0.9;
  const scale = Math.min(maxW / img.width!, maxH / img.height!, 1);

  img.set({
    left: cw / 2,
    top: ch / 2,
    originX: "center",
    originY: "center",
    scaleX: scale,
    scaleY: scale,
  });
  canvas.add(img);
  canvas.setActiveObject(img);
  canvas.requestRenderAll();
}

export async function addImageFromFile(canvas: fabric.Canvas, file: File) {
  const url = URL.createObjectURL(file);
  try {
    const img = await fabric.FabricImage.fromURL(url, {
      crossOrigin: "anonymous",
    });

    const cw = canvas.getWidth();
    const ch = canvas.getHeight();
    // Fit image into 80% of canvas
    const maxW = cw * 0.8;
    const maxH = ch * 0.8;
    const scale = Math.min(maxW / img.width!, maxH / img.height!, 1);

    img.set({
      left: cw / 2,
      top: ch / 2,
      originX: "center",
      originY: "center",
      scaleX: scale,
      scaleY: scale,
    });
    canvas.add(img);
    canvas.setActiveObject(img);
    canvas.requestRenderAll();
  } finally {
    // Defer revoke until after Fabric has loaded the image into a bitmap.
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
}

export function deleteSelected(canvas: fabric.Canvas) {
  const objs = canvas.getActiveObjects();
  objs.forEach((o) => canvas.remove(o));
  canvas.discardActiveObject();
  canvas.requestRenderAll();
}

export async function duplicateSelected(canvas: fabric.Canvas) {
  const obj = canvas.getActiveObject();
  if (!obj) return;
  const cloned = await obj.clone();
  cloned.set({
    left: (cloned.left ?? 0) + 24,
    top: (cloned.top ?? 0) + 24,
  });
  canvas.add(cloned);
  canvas.setActiveObject(cloned);
  canvas.requestRenderAll();
}

export function bringForward(canvas: fabric.Canvas) {
  const obj = canvas.getActiveObject();
  if (!obj) return;
  canvas.bringObjectForward(obj);
  canvas.requestRenderAll();
}

export function sendBackward(canvas: fabric.Canvas) {
  const obj = canvas.getActiveObject();
  if (!obj) return;
  canvas.sendObjectBackwards(obj);
  canvas.requestRenderAll();
}

export function bringToFront(canvas: fabric.Canvas) {
  const obj = canvas.getActiveObject();
  if (!obj) return;
  canvas.bringObjectToFront(obj);
  canvas.requestRenderAll();
}

export function sendToBack(canvas: fabric.Canvas) {
  const obj = canvas.getActiveObject();
  if (!obj) return;
  canvas.sendObjectToBack(obj);
  canvas.requestRenderAll();
}

export function exportPNG(canvas: fabric.Canvas, filename = "design.png") {
  const dataURL = canvas.toDataURL({
    format: "png",
    multiplier: 2,
  });
  triggerDownload(dataURL, filename);
}

export function exportJPG(canvas: fabric.Canvas, filename = "design.jpg") {
  const dataURL = canvas.toDataURL({
    format: "jpeg",
    quality: 0.92,
    multiplier: 2,
  });
  triggerDownload(dataURL, filename);
}

function triggerDownload(dataURL: string, filename: string) {
  const a = document.createElement("a");
  a.href = dataURL;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
}
