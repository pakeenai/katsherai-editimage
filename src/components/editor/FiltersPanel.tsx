"use client";

import { useEffect, useState } from "react";
import * as fabric from "fabric";
import { useEditor } from "@/store/editor";
import Slider from "@/components/ui/Slider";
import Toggle from "@/components/ui/Toggle";

type FilterValues = {
  brightness: number;
  contrast: number;
  saturation: number;
  blur: number;
  grayscale: boolean;
  sepia: boolean;
  invert: boolean;
};

const DEFAULTS: FilterValues = {
  brightness: 0,
  contrast: 0,
  saturation: 0,
  blur: 0,
  grayscale: false,
  sepia: false,
  invert: false,
};

type ImageWithFilters = fabric.FabricImage & { _filterValues?: FilterValues };

export default function FiltersPanel() {
  const { canvas, selected } = useEditor();
  const img =
    selected && selected.type === "image"
      ? (selected as ImageWithFilters)
      : null;

  const [values, setValues] = useState<FilterValues>(DEFAULTS);

  useEffect(() => {
    setValues(img?._filterValues ?? DEFAULTS);
  }, [img]);

  const apply = (next: FilterValues) => {
    if (!img || !canvas) return;
    setValues(next);
    img._filterValues = next;

    const filters: fabric.filters.BaseFilter<string>[] = [];
    if (next.brightness !== 0)
      filters.push(new fabric.filters.Brightness({ brightness: next.brightness }));
    if (next.contrast !== 0)
      filters.push(new fabric.filters.Contrast({ contrast: next.contrast }));
    if (next.saturation !== 0)
      filters.push(new fabric.filters.Saturation({ saturation: next.saturation }));
    if (next.blur > 0)
      filters.push(new fabric.filters.Blur({ blur: next.blur }));
    if (next.grayscale) filters.push(new fabric.filters.Grayscale());
    if (next.sepia) filters.push(new fabric.filters.Sepia());
    if (next.invert) filters.push(new fabric.filters.Invert());

    img.filters = filters;
    img.applyFilters();
    canvas.requestRenderAll();
  };

  if (!img) {
    return (
      <p className="text-sm text-zinc-500">
        Select an image on the canvas to apply filters.
      </p>
    );
  }

  return (
    <div className="space-y-4">
      <Slider
        label="Brightness"
        value={values.brightness}
        min={-1}
        max={1}
        step={0.05}
        onChange={(v) => apply({ ...values, brightness: v })}
      />
      <Slider
        label="Contrast"
        value={values.contrast}
        min={-1}
        max={1}
        step={0.05}
        onChange={(v) => apply({ ...values, contrast: v })}
      />
      <Slider
        label="Saturation"
        value={values.saturation}
        min={-1}
        max={1}
        step={0.05}
        onChange={(v) => apply({ ...values, saturation: v })}
      />
      <Slider
        label="Blur"
        value={values.blur}
        min={0}
        max={1}
        step={0.02}
        onChange={(v) => apply({ ...values, blur: v })}
      />

      <div className="space-y-3 border-t border-zinc-100 pt-3">
        <Toggle
          label="Grayscale"
          checked={values.grayscale}
          onChange={(v) => apply({ ...values, grayscale: v })}
        />
        <Toggle
          label="Sepia"
          checked={values.sepia}
          onChange={(v) => apply({ ...values, sepia: v })}
        />
        <Toggle
          label="Invert"
          checked={values.invert}
          onChange={(v) => apply({ ...values, invert: v })}
        />
      </div>

      <button
        onClick={() => apply(DEFAULTS)}
        className="w-full rounded-lg border border-zinc-200 py-2 text-xs font-medium text-zinc-600 hover:border-zinc-900 hover:text-zinc-900"
      >
        Reset all filters
      </button>
    </div>
  );
}
