import React from 'react';
import { BUILT_IN_BACKGROUNDS, GradientConfig } from '../types';
import { GradientEditor } from '../components/GradientEditor';
import {
  IconCamera,
  IconCanvasFrame,
  IconGradient,
  IconGrid,
  IconImage,
  IconPalette,
  IconTransparency,
  IconUpload,
} from '../Icons';

interface CanvasToolsPanelProps {
  bgMode: 'color' | 'transparent' | 'gradient' | 'image' | 'gallery';
  setBgMode: (m: 'color' | 'transparent' | 'gradient' | 'image' | 'gallery') => void;
  bgColor: string;
  setBgColor: (c: string) => void;
  bgGradient: GradientConfig;
  setBgGradient: (g: GradientConfig) => void;
  bgBlur: number;
  setBgBlur: (b: number) => void;
  bgGalleryId: string;
  setBgGalleryId: (id: string) => void;
  canvasW: number;
  canvasH: number;
  customWInput: string;
  customHInput: string;
  onChangeSize: (w: number, h: number) => void;
  showGrid: boolean;
  setShowGrid: React.Dispatch<React.SetStateAction<boolean>>;
  gridRows: number;
  setGridRows: (r: number) => void;
  gridCols: number;
  setGridCols: (c: number) => void;
  snapToGrid: boolean;
  setSnapToGrid: React.Dispatch<React.SetStateAction<boolean>>;
  showSafeMargins: boolean;
  setShowSafeMargins: React.Dispatch<React.SetStateAction<boolean>>;
  darkDock: boolean;
  onImportBgImage: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onOpenCamera: () => void;
}

const ASPECT_PRESETS: { label: string; w: number; h: number }[] = [
  { label: '1:1 Square', w: 1080, h: 1080 },
  { label: '4:5 Portrait', w: 1080, h: 1350 },
  { label: '9:16 Story', w: 1080, h: 1920 },
  { label: '16:9 Thumb', w: 1920, h: 1080 },
  { label: 'YT Banner', w: 2560, h: 1440 },
  { label: 'A4 Poster', w: 2480, h: 3508 },
  { label: 'A3 Print', w: 3508, h: 4960 },
];

export const CanvasToolsPanel: React.FC<CanvasToolsPanelProps> = ({
  bgMode,
  setBgMode,
  bgColor,
  setBgColor,
  bgGradient,
  setBgGradient,
  bgBlur,
  setBgBlur,
  bgGalleryId,
  setBgGalleryId,
  customWInput,
  customHInput,
  onChangeSize,
  showGrid,
  setShowGrid,
  gridRows,
  setGridRows,
  gridCols,
  setGridCols,
  snapToGrid,
  setSnapToGrid,
  showSafeMargins,
  setShowSafeMargins,
  darkDock,
  onImportBgImage,
  onOpenCamera,
}) => {
  const tileBaseClass = darkDock
    ? 'bg-white/[0.04] hover:bg-white/[0.08] border-white/[0.08] text-slate-200'
    : 'bg-slate-900/[0.03] hover:bg-slate-900/[0.07] border-black/[0.08] text-slate-700';
  const tileActiveClass = darkDock
    ? 'bg-blue-600/20 border-blue-500/70 text-blue-300 ring-1 ring-blue-500/40'
    : 'bg-blue-600/12 border-blue-600/70 text-blue-700 ring-1 ring-blue-600/30';
  const inputSurfaceClass = darkDock
    ? 'bg-black/35 border-white/[0.1] text-white'
    : 'bg-white border-black/[0.12] text-slate-900';

  return (
    <div className="flex flex-col gap-3 text-xs">
      {/* 1. Background Mode Grid */}
      <div className="tool-grid">
        <button
          type="button"
          onClick={() => setBgMode('color')}
          className={`flex flex-col items-center justify-center gap-1 min-h-[54px] p-1.5 rounded-[12px] border text-[10.5px] font-medium transition ${
            bgMode === 'color' ? tileActiveClass : tileBaseClass
          }`}
        >
          <IconPalette size={17} />
          <span>Solid Color</span>
        </button>

        <button
          type="button"
          onClick={() => setBgMode('gradient')}
          className={`flex flex-col items-center justify-center gap-1 min-h-[54px] p-1.5 rounded-[12px] border text-[10.5px] font-medium transition ${
            bgMode === 'gradient' ? tileActiveClass : tileBaseClass
          }`}
        >
          <IconGradient size={17} />
          <span>Gradient</span>
        </button>

        <button
          type="button"
          onClick={() => setBgMode('transparent')}
          className={`flex flex-col items-center justify-center gap-1 min-h-[54px] p-1.5 rounded-[12px] border text-[10.5px] font-medium transition ${
            bgMode === 'transparent' ? tileActiveClass : tileBaseClass
          }`}
        >
          <IconTransparency size={17} />
          <span>Transp. PNG</span>
        </button>

        <button
          type="button"
          onClick={() => setBgMode('gallery')}
          className={`flex flex-col items-center justify-center gap-1 min-h-[54px] p-1.5 rounded-[12px] border text-[10.5px] font-medium transition ${
            bgMode === 'gallery' ? tileActiveClass : tileBaseClass
          }`}
        >
          <IconCanvasFrame size={17} />
          <span>Bg Gallery</span>
        </button>

        <label
          className={`flex flex-col items-center justify-center gap-1 min-h-[54px] p-1.5 rounded-[12px] border text-[10.5px] font-medium cursor-pointer transition ${
            bgMode === 'image' ? tileActiveClass : tileBaseClass
          }`}
        >
          <IconUpload size={17} />
          <span>From Image</span>
          <input type="file" accept="image/*" className="hidden" onChange={onImportBgImage} />
        </label>

        <button
          type="button"
          onClick={onOpenCamera}
          className={`flex flex-col items-center justify-center gap-1 min-h-[54px] p-1.5 rounded-[12px] border text-[10.5px] font-medium transition ${tileBaseClass}`}
        >
          <IconCamera size={17} />
          <span>Camera</span>
        </button>

        <button
          type="button"
          onClick={() => setShowGrid((g) => !g)}
          className={`flex flex-col items-center justify-center gap-1 min-h-[54px] p-1.5 rounded-[12px] border text-[10.5px] font-medium transition ${
            showGrid ? tileActiveClass : tileBaseClass
          }`}
        >
          <IconGrid size={17} />
          <span>Grid Setup</span>
        </button>

        <button
          type="button"
          onClick={() => setShowSafeMargins((m) => !m)}
          className={`flex flex-col items-center justify-center gap-1 min-h-[54px] p-1.5 rounded-[12px] border text-[10.5px] font-medium transition ${
            showSafeMargins ? tileActiveClass : tileBaseClass
          }`}
        >
          <IconImage size={17} />
          <span>Safe Margin</span>
        </button>
      </div>

      {/* 2. Contextual Background Controls */}
      <div className="flex flex-col gap-2.5 pt-2 border-t border-current/10">
        {bgMode === 'color' && (
          <div className="flex items-center gap-2.5">
            <label
              className="relative w-10 h-10 rounded-[10px] border border-current/20 overflow-hidden cursor-pointer shadow-sm shrink-0"
              title="Background Color"
            >
              <input
                type="color"
                value={bgColor}
                onChange={(e) => setBgColor(e.target.value)}
                className="absolute -inset-2 w-14 h-14 cursor-pointer opacity-0"
              />
              <span className="block w-full h-full" style={{ backgroundColor: bgColor }} />
            </label>
            <div className="flex flex-wrap gap-1.5">
              {['#FFFFFF', '#0F172A', '#1E293B', '#FEF3C7', '#E0F2FE', '#FCE7F3', '#ECFDF5'].map((sw) => (
                <button
                  key={sw}
                  type="button"
                  onClick={() => setBgColor(sw)}
                  className="w-7 h-7 rounded-full border border-current/25 shadow-sm"
                  style={{ backgroundColor: sw }}
                />
              ))}
            </div>
          </div>
        )}

        {bgMode === 'gradient' && (
          <GradientEditor gradient={bgGradient} onChange={setBgGradient} darkDock={darkDock} />
        )}

        {bgMode === 'gallery' && (
          <div className="grid grid-cols-2 gap-1.5">
            {BUILT_IN_BACKGROUNDS.map((b) => (
              <button
                key={b.id}
                type="button"
                onClick={() => setBgGalleryId(b.id)}
                className={`min-h-[38px] px-2.5 py-1 rounded-[10px] border text-left flex items-center justify-between ${
                  bgGalleryId === b.id ? tileActiveClass : tileBaseClass
                }`}
              >
                <span className="truncate font-medium">{b.name}</span>
                <span
                  className="w-4 h-4 rounded-full border border-white/30 shrink-0 ml-1"
                  style={{ background: `linear-gradient(135deg, ${b.c1}, ${b.c2})` }}
                />
              </button>
            ))}
          </div>
        )}

        {bgMode === 'image' && (
          <label className="flex items-center justify-between gap-2">
            <span className="opacity-80">Background Blur ({bgBlur}px)</span>
            <input
              type="range"
              min={0}
              max={40}
              value={bgBlur}
              onChange={(e) => setBgBlur(Number(e.target.value))}
              className="studio-slider w-40"
            />
          </label>
        )}

        {/* Grid & Magnet Snap Configuration */}
        {showGrid && (
          <div className="flex flex-wrap items-center gap-2 p-2 rounded-[10px] border border-current/10">
            <label className="flex items-center gap-1.5">
              <span className="opacity-75">Cols</span>
              <input
                type="number"
                min={2}
                max={16}
                value={gridCols}
                onChange={(e) => setGridCols(Math.max(2, Number(e.target.value) || 3))}
                className={`w-14 min-h-[32px] px-2 rounded-[8px] border text-center font-mono ${inputSurfaceClass}`}
              />
            </label>
            <label className="flex items-center gap-1.5">
              <span className="opacity-75">Rows</span>
              <input
                type="number"
                min={2}
                max={16}
                value={gridRows}
                onChange={(e) => setGridRows(Math.max(2, Number(e.target.value) || 3))}
                className={`w-14 min-h-[32px] px-2 rounded-[8px] border text-center font-mono ${inputSurfaceClass}`}
              />
            </label>
            <button
              type="button"
              onClick={() => setSnapToGrid((s) => !s)}
              className={`ml-auto min-h-[32px] px-2.5 rounded-[8px] border font-semibold ${
                snapToGrid ? tileActiveClass : tileBaseClass
              }`}
            >
              Magnet Snap: {snapToGrid ? 'ON' : 'OFF'}
            </button>
          </div>
        )}

        {/* Aspect Ratio & Print Size Presets + Custom W × H */}
        <div className="flex flex-col gap-2 pt-2 border-t border-current/10">
          <div className="flex flex-wrap gap-1.5">
            {ASPECT_PRESETS.map((ap) => (
              <button
                key={ap.label}
                type="button"
                onClick={() => onChangeSize(ap.w, ap.h)}
                className={`min-h-[32px] px-2 py-1 rounded-[9px] border text-[11px] font-medium transition ${tileBaseClass}`}
              >
                {ap.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5">
            <span className="opacity-75 shrink-0">Size (px):</span>
            <input
              type="number"
              min={64}
              max={20000}
              value={customWInput}
              onChange={(e) => {
                const v = parseInt(e.target.value, 10);
                onChangeSize(v >= 64 ? v : 1080, parseInt(customHInput, 10) || 1080);
              }}
              className={`w-24 min-h-[36px] px-2.5 py-1 rounded-[9px] border text-xs font-mono ${inputSurfaceClass}`}
              placeholder="Width"
            />
            <span className="opacity-60">×</span>
            <input
              type="number"
              min={64}
              max={20000}
              value={customHInput}
              onChange={(e) => {
                const v = parseInt(e.target.value, 10);
                onChangeSize(parseInt(customWInput, 10) || 1080, v >= 64 ? v : 1080);
              }}
              className={`w-24 min-h-[36px] px-2.5 py-1 rounded-[9px] border text-xs font-mono ${inputSurfaceClass}`}
              placeholder="Height"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
