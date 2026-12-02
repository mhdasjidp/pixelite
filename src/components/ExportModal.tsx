import React, { useEffect, useState } from 'react';
import { IconClose, IconDownload, IconShare } from '../Icons';

export type ExportFormat = 'png' | 'jpeg' | 'webp' | 'pdf';

interface ExportModalProps {
  canvasW: number;
  canvasH: number;
  customWInput: string;
  customHInput: string;
  setCustomWInput: (v: string) => void;
  setCustomHInput: (v: string) => void;
  darkDock: boolean;
  previewDataUrl?: string | null;
  onGeneratePreview?: (format: ExportFormat) => void;
  onClose: () => void;
  onExport: (format: ExportFormat, share: boolean) => void;
}

const RES_PRESETS: { label: string; w: number; h: number }[] = [
  { label: 'Default', w: 1080, h: 1080 },
  { label: 'Medium HD', w: 1280, h: 1280 },
  { label: 'High FHD', w: 1920, h: 1920 },
  { label: 'Very High 2K', w: 2560, h: 2560 },
  { label: 'Ultra 4K', w: 3840, h: 3840 },
  { label: '8K Master', w: 7680, h: 7680 },
];

export const ExportModal: React.FC<ExportModalProps> = ({
  canvasW,
  canvasH,
  customWInput,
  customHInput,
  setCustomWInput,
  setCustomHInput,
  darkDock,
  previewDataUrl,
  onGeneratePreview,
  onClose,
  onExport,
}) => {
  const [format, setFormat] = useState<ExportFormat>('png');

  useEffect(() => {
    onGeneratePreview?.(format);
  }, [format, customWInput, customHInput, onGeneratePreview]);

  const glassClass = darkDock ? 'glass-dark text-slate-100' : 'glass-light text-slate-800';
  const tileBaseClass = darkDock
    ? 'bg-white/[0.04] hover:bg-white/[0.08] border-white/[0.08] text-slate-200'
    : 'bg-slate-900/[0.03] hover:bg-slate-900/[0.07] border-black/[0.08] text-slate-700';
  const tileActiveClass = darkDock
    ? 'bg-blue-600/20 border-blue-500/70 text-blue-300 ring-1 ring-blue-500/40'
    : 'bg-blue-600/12 border-blue-600/70 text-blue-700 ring-1 ring-blue-600/30';
  const inputSurfaceClass = darkDock
    ? 'bg-black/35 border-white/[0.1] text-white'
    : 'bg-white border-black/[0.12] text-slate-900';

  const aspect = canvasW / Math.max(1, canvasH);

  return (
    <div className="fixed inset-0 bg-black/65 backdrop-blur-sm flex items-center justify-center z-50 p-4 overflow-y-auto">
      <div className={`rounded-2xl p-5 w-full max-w-md border shadow-2xl my-auto ${glassClass}`}>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-bold tracking-wide uppercase">Export & Quick Share</h3>
          <button
            type="button"
            onClick={onClose}
            className={`min-h-[34px] min-w-[34px] flex items-center justify-center rounded-[10px] border ${tileBaseClass}`}
          >
            <IconClose size={15} />
          </button>
        </div>

        {/* Built-In Preview Image & Long-Press Fallback */}
        {previewDataUrl && (
          <div className="mb-3.5 flex flex-col items-center">
            <div className="w-full max-h-44 rounded-xl overflow-hidden border border-white/10 bg-black/30 flex items-center justify-center p-1.5">
              <img
                src={previewDataUrl}
                alt="Export Preview"
                className="max-h-40 w-auto object-contain rounded-lg select-auto"
              />
            </div>
            <p className="text-[11px] opacity-80 text-center mt-1.5 leading-snug">
              Tap Download, Share, or long-press the preview image to save to Gallery.
            </p>
          </div>
        )}

        {/* Format Selection (PNG, JPG, WebP, Print PDF) */}
        <div className="mb-3">
          <span className="block text-xs font-medium opacity-75 mb-1.5">Format</span>
          <div className="grid grid-cols-4 gap-1.5">
            {(
              [
                ['png', 'PNG (Alpha)'],
                ['jpeg', 'JPG'],
                ['webp', 'WebP'],
                ['pdf', 'Print PDF'],
              ] as [ExportFormat, string][]
            ).map(([fmt, lbl]) => (
              <button
                key={fmt}
                type="button"
                onClick={() => setFormat(fmt)}
                className={`min-h-[38px] px-2 py-1 rounded-[10px] border text-xs font-semibold transition ${
                  format === fmt ? tileActiveClass : tileBaseClass
                }`}
              >
                {lbl}
              </button>
            ))}
          </div>
        </div>

        {/* Resolution Presets */}
        <div className="mb-3">
          <span className="block text-xs font-medium opacity-75 mb-1.5">Quality / Resolution Preset</span>
          <div className="grid grid-cols-3 gap-1.5">
            {RES_PRESETS.map((p) => {
              const targetW = p.label === 'Default' ? canvasW : p.w;
              const targetH = p.label === 'Default' ? canvasH : Math.round(p.w / aspect);
              return (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => {
                    setCustomWInput(String(targetW));
                    setCustomHInput(String(targetH));
                  }}
                  className={`min-h-[36px] px-2 py-1 rounded-[10px] border text-[11px] font-medium transition ${tileBaseClass}`}
                >
                  {p.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Custom W × H (Supports 5+ digits) */}
        <div className="grid grid-cols-2 gap-2.5 mb-4">
          <label className="text-xs font-medium">
            Custom Width (px)
            <input
              type="number"
              min={64}
              max={20000}
              value={customWInput}
              onChange={(e) => setCustomWInput(e.target.value)}
              className={`w-full min-h-[42px] mt-1 px-2.5 py-1.5 rounded-[10px] border text-sm font-mono ${inputSurfaceClass}`}
            />
          </label>
          <label className="text-xs font-medium">
            Custom Height (px)
            <input
              type="number"
              min={64}
              max={20000}
              value={customHInput}
              onChange={(e) => setCustomHInput(e.target.value)}
              className={`w-full min-h-[42px] mt-1 px-2.5 py-1.5 rounded-[10px] border text-sm font-mono ${inputSurfaceClass}`}
            />
          </label>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className={`min-h-[42px] px-3.5 py-1.5 rounded-[11px] border text-xs font-medium ${tileBaseClass}`}
          >
            Close
          </button>
          {format !== 'pdf' && (
            <button
              type="button"
              onClick={() => onExport(format, true)}
              className={`min-h-[42px] px-3.5 py-1.5 rounded-[11px] border text-xs font-semibold flex items-center gap-1.5 ${tileBaseClass}`}
            >
              <IconShare size={15} />
              <span>Share / Save to Photos</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => onExport(format, false)}
            className="min-h-[42px] px-4 py-1.5 rounded-[11px] bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold flex items-center gap-1.5 shadow-sm"
          >
            <IconDownload size={15} />
            <span>Download</span>
          </button>
        </div>
      </div>
    </div>
  );
};
