import React, { useState } from 'react';
import { GradientConfig } from '../types';
import { IconPlus, IconTrash } from '../Icons';

interface GradientEditorProps {
  gradient: GradientConfig;
  onChange: (next: GradientConfig) => void;
  darkDock: boolean;
}

const GRADIENT_PRESETS: { name: string; stops: [string, string, string?] }[] = [
  { name: 'Cyber Blue', stops: ['#2563EB', '#06B6D4'] },
  { name: 'Royal Gold', stops: ['#FEF08A', '#F59E0B', '#B45309'] },
  { name: 'Neon Berry', stops: ['#EC4899', '#8B5CF6', '#3B82F6'] },
  { name: 'Emerald Lush', stops: ['#10B981', '#047857'] },
  { name: 'Sunset Fire', stops: ['#F97316', '#EF4444', '#7F1D1D'] },
  { name: 'Silver Chrome', stops: ['#F8FAFC', '#64748B', '#0F172A'] },
];

export const GradientEditor: React.FC<GradientEditorProps> = ({ gradient, onChange, darkDock }) => {
  const stops = gradient?.stops?.length ? gradient.stops : [
    { id: 's1', offset: 0, color: '#2563EB' },
    { id: 's2', offset: 1, color: '#06B6D4' },
  ];
  const [activeStopId, setActiveStopId] = useState<string>(stops[0].id);
  const activeStop = stops.find((s) => s.id === activeStopId) || stops[0];

  const tileBase = darkDock
    ? 'bg-white/[0.04] hover:bg-white/[0.08] border-white/[0.08] text-slate-200'
    : 'bg-slate-900/[0.04] hover:bg-slate-900/[0.08] border-black/[0.08] text-slate-700';
  const tileActive = darkDock
    ? 'bg-blue-600/20 border-blue-500/70 text-blue-300 ring-1 ring-blue-500/40'
    : 'bg-blue-600/12 border-blue-600/70 text-blue-700 ring-1 ring-blue-600/30';

  const cssPreview =
    gradient.type === 'radial'
      ? `radial-gradient(circle, ${[...stops]
          .sort((a, b) => a.offset - b.offset)
          .map((s) => `${s.color} ${Math.round(s.offset * 100)}%`)
          .join(', ')})`
      : `linear-gradient(${gradient.angle}deg, ${[...stops]
          .sort((a, b) => a.offset - b.offset)
          .map((s) => `${s.color} ${Math.round(s.offset * 100)}%`)
          .join(', ')})`;

  return (
    <div className="flex flex-col gap-2.5 p-2.5 rounded-[12px] border border-current/10 bg-current/[0.02]">
      {/* Live Gradient Preview Bar */}
      <div
        className="w-full h-7 rounded-[9px] border border-white/20 shadow-inner"
        style={{ background: cssPreview }}
      />

      {/* Linear vs Radial + Angle */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => onChange({ ...gradient, type: 'linear' })}
          className={`min-h-[34px] px-2.5 py-1 rounded-[9px] border text-xs font-medium transition ${
            gradient.type === 'linear' ? tileActive : tileBase
          }`}
        >
          Linear
        </button>
        <button
          type="button"
          onClick={() => onChange({ ...gradient, type: 'radial' })}
          className={`min-h-[34px] px-2.5 py-1 rounded-[9px] border text-xs font-medium transition ${
            gradient.type === 'radial' ? tileActive : tileBase
          }`}
        >
          Radial
        </button>

        {gradient.type === 'linear' && (
          <label className="flex items-center gap-2 text-xs flex-1 min-w-[130px] ml-auto">
            <span className="opacity-75 shrink-0">{gradient.angle}°</span>
            <input
              type="range"
              min={0}
              max={360}
              value={gradient.angle || 0}
              onChange={(e) => onChange({ ...gradient, angle: Number(e.target.value) })}
              className="studio-slider flex-1"
            />
          </label>
        )}
      </div>

      {/* Color Stops Strip */}
      <div className="flex flex-wrap items-center gap-1.5">
        {stops.map((st, idx) => (
          <button
            key={st.id}
            type="button"
            onClick={() => setActiveStopId(st.id)}
            className={`min-h-[32px] px-2 py-1 rounded-[9px] border text-[11px] font-medium flex items-center gap-1.5 transition ${
              activeStop.id === st.id ? tileActive : tileBase
            }`}
          >
            <span className="w-3.5 h-3.5 rounded-full border border-white/40" style={{ backgroundColor: st.color }} />
            <span>#{idx + 1}</span>
          </button>
        ))}

        <button
          type="button"
          onClick={() => {
            const newId = 'stop-' + Date.now();
            const nextStops = [...stops, { id: newId, offset: 0.5, color: '#38BDF8' }];
            onChange({ ...gradient, stops: nextStops });
            setActiveStopId(newId);
          }}
          className={`min-h-[32px] px-2 py-1 rounded-[9px] border text-[11px] font-semibold flex items-center gap-1 ${tileBase}`}
          title="Add Gradient Stop"
        >
          <IconPlus size={13} />
          <span>Stop</span>
        </button>

        {stops.length > 2 && (
          <button
            type="button"
            onClick={() => {
              const nextStops = stops.filter((s) => s.id !== activeStop.id);
              onChange({ ...gradient, stops: nextStops });
              setActiveStopId(nextStops[0].id);
            }}
            className="min-h-[32px] px-2 py-1 rounded-[9px] border border-red-500/30 bg-red-500/10 text-red-400 text-[11px] flex items-center"
            title="Remove Stop"
          >
            <IconTrash size={13} />
          </button>
        )}
      </div>

      {/* Active Stop Color & Offset Controls */}
      {activeStop && (
        <div className="flex items-center gap-2.5">
          <label className="relative w-9 h-9 rounded-[10px] border border-current/20 overflow-hidden cursor-pointer shrink-0">
            <input
              type="color"
              value={activeStop.color}
              onChange={(e) => {
                const next = stops.map((s) => (s.id === activeStop.id ? { ...s, color: e.target.value } : s));
                onChange({ ...gradient, stops: next });
              }}
              className="absolute -inset-2 w-12 h-12 cursor-pointer opacity-0"
            />
            <span className="block w-full h-full" style={{ backgroundColor: activeStop.color }} />
          </label>
          <label className="flex items-center gap-2 text-xs flex-1">
            <span className="opacity-75 shrink-0">Pos {Math.round(activeStop.offset * 100)}%</span>
            <input
              type="range"
              min={0}
              max={100}
              value={Math.round(activeStop.offset * 100)}
              onChange={(e) => {
                const val = Number(e.target.value) / 100;
                const next = stops.map((s) => (s.id === activeStop.id ? { ...s, offset: val } : s));
                onChange({ ...gradient, stops: next });
              }}
              className="studio-slider flex-1"
            />
          </label>
        </div>
      )}

      {/* Quick Presets */}
      <div className="flex flex-wrap gap-1.5 pt-1 border-t border-current/10">
        {GRADIENT_PRESETS.map((p) => (
          <button
            key={p.name}
            type="button"
            onClick={() => {
              const pStops = p.stops
                .filter((c): c is string => Boolean(c))
                .map((c, i, arr) => ({
                  id: `p_${i}`,
                  offset: i / Math.max(1, arr.length - 1),
                  color: c,
                }));
              onChange({ ...gradient, stops: pStops });
              setActiveStopId(pStops[0].id);
            }}
            className={`min-h-[28px] px-2 py-0.5 rounded-[8px] border text-[10px] font-medium flex items-center gap-1.5 ${tileBase}`}
          >
            <span
              className="w-3 h-3 rounded-full"
              style={{ background: `linear-gradient(135deg, ${p.stops[0]}, ${p.stops[p.stops.length - 1]})` }}
            />
            <span>{p.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
};
