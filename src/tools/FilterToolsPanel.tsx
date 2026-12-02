import React from 'react';
import { DEFAULT_GLOBAL_FILTERS, GlobalFilterConfig } from '../types';
import { IconRefreshCw, IconRotate } from '../Icons';

interface FilterToolsPanelProps {
  globalFilters: GlobalFilterConfig;
  setGlobalFilters: React.Dispatch<React.SetStateAction<GlobalFilterConfig>>;
  darkDock: boolean;
}

const LUT_PRESETS: { id: GlobalFilterConfig['activeLut']; label: string }[] = [
  { id: 'none', label: 'Original' },
  { id: 'cinematic', label: 'Cinematic' },
  { id: 'vintage', label: 'Vintage' },
  { id: 'bw', label: 'B&W Mono' },
  { id: 'matte', label: 'Soft Matte' },
  { id: 'warm-gold', label: 'Warm Gold' },
  { id: 'cool-studio', label: 'Cool Studio' },
];

export const FilterToolsPanel: React.FC<FilterToolsPanelProps> = ({
  globalFilters,
  setGlobalFilters,
  darkDock,
}) => {
  const tileBaseClass = darkDock
    ? 'bg-white/[0.04] hover:bg-white/[0.08] border-white/[0.08] text-slate-200'
    : 'bg-slate-900/[0.03] hover:bg-slate-900/[0.07] border-black/[0.08] text-slate-700';
  const tileActiveClass = darkDock
    ? 'bg-blue-600/20 border-blue-500/70 text-blue-300 ring-1 ring-blue-500/40'
    : 'bg-blue-600/12 border-blue-600/70 text-blue-700 ring-1 ring-blue-600/30';

  return (
    <div className="flex flex-col gap-3 text-xs">
      {/* 1. One-Tap LUT Color Grading Presets & Reset */}
      <div className="flex items-center justify-between">
        <span className="font-semibold opacity-80">LUT Color Grading Presets</span>
        <button
          type="button"
          onClick={() => setGlobalFilters({ ...DEFAULT_GLOBAL_FILTERS })}
          className={`min-h-[30px] px-2.5 rounded-[8px] border flex items-center gap-1 ${tileBaseClass}`}
        >
          <IconRefreshCw size={12} />
          <span>Reset All</span>
        </button>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {LUT_PRESETS.map((lut) => (
          <button
            key={lut.id}
            type="button"
            onClick={() => setGlobalFilters((f) => ({ ...f, activeLut: lut.id }))}
            className={`min-h-[32px] px-2.5 py-1 rounded-[9px] border text-[11px] font-medium transition ${
              globalFilters.activeLut === lut.id ? tileActiveClass : tileBaseClass
            }`}
          >
            {lut.label}
          </button>
        ))}
      </div>

      {/* 2. Rotate Canvas, Vignette, Stripes, Noise/Grain */}
      <div className="flex flex-col gap-2 pt-2 border-t border-current/10">
        <div className="flex items-center justify-between gap-2">
          <span className="opacity-80">Rotate Canvas ({globalFilters.canvasRotation}°)</span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() =>
                setGlobalFilters((f) => ({ ...f, canvasRotation: (f.canvasRotation + 90) % 360 }))
              }
              className={`min-h-[30px] px-2.5 rounded-[8px] border flex items-center gap-1 ${tileBaseClass}`}
            >
              <IconRotate size={13} />
              <span>+90°</span>
            </button>
            <button
              type="button"
              onClick={() => setGlobalFilters((f) => ({ ...f, canvasRotation: 0 }))}
              className={`min-h-[30px] px-2 rounded-[8px] border ${tileBaseClass}`}
            >
              0°
            </button>
          </div>
        </div>

        {/* Vignette */}
        <div className="flex items-center justify-between gap-2">
          <label className="flex items-center gap-1.5">
            <input
              type="checkbox"
              checked={globalFilters.vignetteEnabled}
              onChange={(e) => setGlobalFilters((f) => ({ ...f, vignetteEnabled: e.target.checked }))}
              className="w-3.5 h-3.5 accent-blue-600"
            />
            <span className="opacity-85">Vignette</span>
          </label>
          <label className="relative w-6 h-6 rounded border border-current/20 overflow-hidden cursor-pointer">
            <input
              type="color"
              value={globalFilters.vignetteColor}
              onChange={(e) => setGlobalFilters((f) => ({ ...f, vignetteColor: e.target.value }))}
              className="absolute -inset-2 w-10 h-10 cursor-pointer opacity-0"
            />
            <span className="block w-full h-full" style={{ backgroundColor: globalFilters.vignetteColor }} />
          </label>
          <input
            type="range"
            min={0}
            max={0.95}
            step={0.05}
            value={globalFilters.vignetteAlpha}
            onChange={(e) =>
              setGlobalFilters((f) => ({
                ...f,
                vignetteEnabled: true,
                vignetteAlpha: Number(e.target.value),
              }))
            }
            className="studio-slider w-32"
          />
        </div>

        {/* Stripes Overlay */}
        <div className="flex items-center justify-between gap-2">
          <label className="flex items-center gap-1.5">
            <input
              type="checkbox"
              checked={globalFilters.stripesEnabled}
              onChange={(e) => setGlobalFilters((f) => ({ ...f, stripesEnabled: e.target.checked }))}
              className="w-3.5 h-3.5 accent-blue-600"
            />
            <span className="opacity-85">Scanline Stripes</span>
          </label>
          <input
            type="range"
            min={0.02}
            max={0.5}
            step={0.02}
            value={globalFilters.stripesAlpha}
            onChange={(e) =>
              setGlobalFilters((f) => ({
                ...f,
                stripesEnabled: true,
                stripesAlpha: Number(e.target.value),
              }))
            }
            className="studio-slider w-32"
          />
        </div>

        {/* Noise / Film Grain */}
        <label className="flex items-center justify-between gap-2">
          <span className="opacity-85">Film Noise / Grain ({Math.round(globalFilters.noiseAlpha * 100)}%)</span>
          <input
            type="range"
            min={0}
            max={0.35}
            step={0.01}
            value={globalFilters.noiseAlpha}
            onChange={(e) => setGlobalFilters((f) => ({ ...f, noiseAlpha: Number(e.target.value) }))}
            className="studio-slider w-36"
          />
        </label>
      </div>

      {/* 3. Master Color Grading Sliders */}
      <div className="flex flex-col gap-1.5 pt-2 border-t border-current/10 max-h-44 overflow-y-auto studio-scroll pr-1">
        {(
          [
            ['brightness', 'Brightness', -100, 100],
            ['contrast', 'Contrast', -100, 100],
            ['exposure', 'Exposure', -100, 100],
            ['highlights', 'Highlights', -100, 100],
            ['shadows', 'Shadows', -100, 100],
            ['hue', 'Hue Shift', -180, 180],
            ['saturation', 'Saturation', -100, 100],
            ['warmth', 'Warmth', -100, 100],
            ['sharpen', 'Sharpen / Clarity', 0, 100],
          ] as [keyof GlobalFilterConfig, string, number, number][]
        ).map(([key, lbl, min, max]) => (
          <label key={key} className="flex items-center justify-between gap-2 min-h-[28px]">
            <span className="opacity-80">
              {lbl} ({Number(globalFilters[key] || 0)})
            </span>
            <input
              type="range"
              min={min}
              max={max}
              value={Number(globalFilters[key] || 0)}
              onChange={(e) =>
                setGlobalFilters((f) => ({
                  ...f,
                  [key]: Number(e.target.value),
                }))
              }
              className="studio-slider w-36"
            />
          </label>
        ))}
      </div>
    </div>
  );
};
