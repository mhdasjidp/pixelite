import React, { useState } from 'react';
import {
  BUILT_IN_TEXT_STYLES,
  BuiltInFont,
  LayerItem,
  SavedTextStyle,
} from '../types';
import { GradientEditor } from '../components/GradientEditor';
import {
  IconAlignCenter,
  IconAlignJustify,
  IconAlignLeft,
  IconAlignRight,
  IconBoldStyle,
  IconBringFront,
  IconCopy,
  IconCube3D,
  IconCurve,
  IconDroplet,
  IconEdit,
  IconEmboss,
  IconEyedropper,
  IconFontFamily,
  IconImage,
  IconItalicStyle,
  IconMask,
  IconMove,
  IconPalette,
  IconPerspective,
  IconPlus,
  IconQuote,
  IconReflection,
  IconRotate,
  IconSendBack,
  IconShadow,
  IconSpacing,
  IconSquare,
  IconStroke,
  IconTarget,
  IconTextSize,
  IconTrash,
  IconUnderlineStyle,
  IconUpload,
} from '../Icons';

interface TextToolsPanelProps {
  selectedLayer: LayerItem | null;
  activeTool: string;
  setActiveTool: (tool: string) => void;
  darkDock: boolean;
  canvasW: number;
  canvasH: number;
  allFonts: BuiltInFont[];
  recentFonts: string[];
  savedStyles: SavedTextStyle[];
  eyedropperTarget: string | null;
  setEyedropperTarget: (target: string | null) => void;
  onAddText: (txt?: string) => void;
  onOpenQuotes: () => void;
  onUpdateSelected: (updater: (l: LayerItem) => LayerItem, recordUndo?: boolean) => void;
  onDeleteSelected: () => void;
  onDuplicateSelected: () => void;
  onBringToFront: () => void;
  onSendToBack: () => void;
  onImportFont: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSaveStyle: () => void;
  onApplyStyle: (st: SavedTextStyle) => void;
  onSelectFont: (family: string) => void;
}

export const TextToolsPanel: React.FC<TextToolsPanelProps> = ({
  selectedLayer,
  activeTool,
  setActiveTool,
  darkDock,
  canvasW,
  canvasH,
  allFonts,
  recentFonts,
  savedStyles,
  eyedropperTarget,
  setEyedropperTarget,
  onAddText,
  onOpenQuotes,
  onUpdateSelected,
  onDeleteSelected,
  onDuplicateSelected,
  onBringToFront,
  onSendToBack,
  onImportFont,
  onSaveStyle,
  onApplyStyle,
  onSelectFont,
}) => {
  const [nudgeStep, setNudgeStep] = useState(8);
  const [fontFilter, setFontFilter] = useState<'All' | 'Malayalam' | 'Arabic' | 'Latin' | 'Recent' | 'My Fonts'>('All');
  const [selectedWordIdx, setSelectedWordIdx] = useState<number>(0);

  const tileBaseClass = darkDock
    ? 'bg-white/[0.04] hover:bg-white/[0.08] border-white/[0.08] text-slate-200'
    : 'bg-slate-900/[0.03] hover:bg-slate-900/[0.07] border-black/[0.08] text-slate-700';
  const tileActiveClass = darkDock
    ? 'bg-blue-600/20 border-blue-500/70 text-blue-300 ring-1 ring-blue-500/40'
    : 'bg-blue-600/12 border-blue-600/70 text-blue-700 ring-1 ring-blue-600/30';
  const inputSurfaceClass = darkDock
    ? 'bg-black/35 border-white/[0.1] text-white placeholder-slate-400'
    : 'bg-white border-black/[0.12] text-slate-900 placeholder-slate-400';

  if (!selectedLayer || selectedLayer.type !== 'text') {
    return (
      <div className="tool-grid">
        <button
          type="button"
          onClick={() => onAddText('New Text')}
          className="flex flex-col items-center justify-center gap-1.5 min-h-[60px] p-2 rounded-[12px] bg-blue-600 text-white text-xs font-semibold shadow-sm active:scale-[0.98] transition"
        >
          <IconPlus size={18} />
          <span>Add Text</span>
        </button>
        <button
          type="button"
          onClick={onOpenQuotes}
          className={`flex flex-col items-center justify-center gap-1.5 min-h-[60px] p-2 rounded-[12px] border text-xs font-semibold active:scale-[0.98] transition ${tileBaseClass}`}
        >
          <IconQuote size={18} />
          <span>Quotes</span>
        </button>
      </div>
    );
  }

  const visibleFonts = allFonts.filter((f) => {
    if (fontFilter === 'All') return true;
    if (fontFilter === 'My Fonts') return f.category === 'Custom';
    if (fontFilter === 'Recent') return recentFonts.includes(f.family);
    return f.category === fontFilter;
  });

  const handleTextureUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      onUpdateSelected((l) => ({ ...l, fillType: 'texture', textureDataUrl: reader.result as string }), true);
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const words = (selectedLayer.text || '').split(/\s+/).filter(Boolean);

  const TOOLS = [
    { id: 'styles', icon: <IconPalette size={16} />, label: 'Styles', action: () => setActiveTool('styles') },
    { id: 'edit', icon: <IconEdit size={16} />, label: 'Edit', action: () => setActiveTool('edit') },
    { id: 'delete', icon: <IconTrash size={16} />, label: 'Delete', action: onDeleteSelected },
    { id: 'copy', icon: <IconCopy size={16} />, label: 'Copy', action: onDuplicateSelected },
    { id: 'front', icon: <IconBringFront size={16} />, label: 'To Front', action: onBringToFront },
    { id: 'back', icon: <IconSendBack size={16} />, label: 'To Back', action: onSendToBack },
    { id: 'position', icon: <IconMove size={16} />, label: 'Position', action: () => setActiveTool('position') },
    { id: 'relpos', icon: <IconTarget size={16} />, label: 'Align', action: () => setActiveTool('relpos') },
    { id: 'size', icon: <IconTextSize size={16} />, label: 'Size', action: () => setActiveTool('size') },
    { id: 'padding', icon: <IconSpacing size={16} />, label: 'Padding', action: () => setActiveTool('padding') },
    { id: 'color', icon: <IconDroplet size={16} />, label: 'Color', action: () => setActiveTool('color') },
    { id: 'texture', icon: <IconImage size={16} />, label: 'Texture', action: () => setActiveTool('texture') },
    { id: 'opacity', icon: <IconShadow size={16} />, label: 'Opacity', action: () => setActiveTool('opacity') },
    { id: 'rotate', icon: <IconRotate size={16} />, label: 'Rotate', action: () => setActiveTool('rotate') },
    { id: 'mask', icon: <IconMask size={16} />, label: 'Mask', action: () => setActiveTool('mask') },
    { id: 'font', icon: <IconFontFamily size={16} />, label: 'Font', action: () => setActiveTool('font') },
    { id: 'style', icon: <IconBoldStyle size={16} />, label: 'B / I / U', action: () => setActiveTool('style') },
    { id: 'curve', icon: <IconCurve size={16} />, label: 'Curve', action: () => setActiveTool('curve') },
    { id: 'bgbox', icon: <IconSquare size={16} />, label: 'Bg Box', action: () => setActiveTool('bgbox') },
    { id: 'align', icon: <IconAlignCenter size={16} />, label: 'Text Align', action: () => setActiveTool('align') },
    { id: 'spacing', icon: <IconSpacing size={16} />, label: 'Spacing', action: () => setActiveTool('spacing') },
    { id: 'stroke', icon: <IconStroke size={16} />, label: 'Stroke', action: () => setActiveTool('stroke') },
    { id: 'shadow', icon: <IconShadow size={16} />, label: 'Shadow', action: () => setActiveTool('shadow') },
    { id: 'innershadow', icon: <IconShadow size={16} />, label: 'Inner Shd', action: () => setActiveTool('innershadow') },
    { id: 'emboss', icon: <IconEmboss size={16} />, label: 'Emboss', action: () => setActiveTool('emboss') },
    { id: 'perspective', icon: <IconPerspective size={16} />, label: 'Perspect.', action: () => setActiveTool('perspective') },
    { id: '3drotate', icon: <IconRotate size={16} />, label: '3D Rotate', action: () => setActiveTool('3drotate') },
    { id: '3d', icon: <IconCube3D size={16} />, label: '3D Text', action: () => setActiveTool('3d') },
    { id: '3dshadow', icon: <IconShadow size={16} />, label: '3D Shadow', action: () => setActiveTool('3dshadow') },
    { id: 'reflection', icon: <IconReflection size={16} />, label: 'Reflect', action: () => setActiveTool('reflection') },
  ];

  return (
    <div className="flex flex-col gap-3">
      {/* 4-Column Responsive Tool Grid */}
      <div className="tool-grid">
        {TOOLS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={t.action}
            className={`flex flex-col items-center justify-center gap-1 min-h-[52px] px-1 py-1.5 rounded-[12px] text-[10.5px] font-medium border active:scale-[0.97] transition ${
              activeTool === t.id ? tileActiveClass : tileBaseClass
            }`}
          >
            {t.icon}
            <span className="leading-tight text-center truncate max-w-full">{t.label}</span>
          </button>
        ))}
      </div>

      {/* Contextual Active Sub-Tool Inspector */}
      <div className="flex flex-col gap-2.5 pt-2.5 border-t border-current/10 text-xs">
        {activeTool === 'styles' && (
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <span className="font-semibold opacity-80">Typography Styles</span>
              <button
                type="button"
                onClick={onSaveStyle}
                className="min-h-[32px] px-2.5 py-1 rounded-[9px] bg-blue-600 text-white text-[11px] font-semibold flex items-center gap-1"
              >
                <IconPlus size={13} />
                <span>Save Current Style</span>
              </button>
            </div>
            <div className="grid grid-cols-2 gap-1.5 max-h-36 overflow-y-auto studio-scroll">
              {[...savedStyles, ...BUILT_IN_TEXT_STYLES].map((st) => (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => onApplyStyle(st)}
                  className={`min-h-[42px] px-2.5 py-1.5 rounded-[11px] border text-left flex items-center justify-between transition ${tileBaseClass}`}
                >
                  <span className="font-semibold truncate">{st.name}</span>
                  <span
                    className="w-4 h-4 rounded-full border border-white/30 shrink-0 ml-1"
                    style={{ backgroundColor: st.fill }}
                  />
                </button>
              ))}
            </div>
          </div>
        )}

        {activeTool === 'edit' && (
          <div className="flex flex-col gap-2">
            <textarea
              rows={2}
              value={selectedLayer.text || ''}
              onChange={(e) =>
                onUpdateSelected((l) => ({
                  ...l,
                  text: e.target.value,
                  name: e.target.value.slice(0, 18) || 'Text',
                }))
              }
              placeholder="Enter multi-line Latin, Malayalam, or Arabic text..."
              className={`w-full px-3 py-2 rounded-[11px] border text-xs sm:text-sm outline-none focus:ring-2 focus:ring-blue-500/50 transition ${inputSurfaceClass}`}
            />
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() =>
                  onUpdateSelected((l) => ({ ...l, text: (l.text || '').toUpperCase() }), true)
                }
                className={`min-h-[32px] px-2.5 py-1 rounded-[9px] border text-[11px] font-medium ${tileBaseClass}`}
              >
                UPPERCASE
              </button>
              <button
                type="button"
                onClick={() =>
                  onUpdateSelected((l) => ({ ...l, text: (l.text || '').toLowerCase() }), true)
                }
                className={`min-h-[32px] px-2.5 py-1 rounded-[9px] border text-[11px] font-medium ${tileBaseClass}`}
              >
                lowercase
              </button>
            </div>
          </div>
        )}

        {activeTool === 'position' && (
          <div className="flex flex-col gap-2">
            <label className="flex items-center justify-between gap-2">
              <span className="opacity-80">Nudge Step ({nudgeStep}px)</span>
              <input
                type="range"
                min={1}
                max={50}
                value={nudgeStep}
                onChange={(e) => setNudgeStep(Number(e.target.value))}
                className="studio-slider w-36"
              />
            </label>
            <div className="grid grid-cols-4 gap-1.5">
              <button
                type="button"
                onClick={() => onUpdateSelected((l) => ({ ...l, x: l.x - nudgeStep }))}
                className={`min-h-[36px] rounded-[10px] border font-semibold ${tileBaseClass}`}
              >
                Left
              </button>
              <button
                type="button"
                onClick={() => onUpdateSelected((l) => ({ ...l, x: l.x + nudgeStep }))}
                className={`min-h-[36px] rounded-[10px] border font-semibold ${tileBaseClass}`}
              >
                Right
              </button>
              <button
                type="button"
                onClick={() => onUpdateSelected((l) => ({ ...l, y: l.y - nudgeStep }))}
                className={`min-h-[36px] rounded-[10px] border font-semibold ${tileBaseClass}`}
              >
                Up
              </button>
              <button
                type="button"
                onClick={() => onUpdateSelected((l) => ({ ...l, y: l.y + nudgeStep }))}
                className={`min-h-[36px] rounded-[10px] border font-semibold ${tileBaseClass}`}
              >
                Down
              </button>
            </div>
          </div>
        )}

        {activeTool === 'relpos' && (
          <div className="grid grid-cols-3 gap-1.5">
            <button
              type="button"
              onClick={() => onUpdateSelected((l) => ({ ...l, x: l.width / 2 + 24 }), true)}
              className={`min-h-[38px] rounded-[10px] border font-medium ${tileBaseClass}`}
            >
              Left Edge
            </button>
            <button
              type="button"
              onClick={() => onUpdateSelected((l) => ({ ...l, x: canvasW / 2 }), true)}
              className={`min-h-[38px] rounded-[10px] border font-medium ${tileBaseClass}`}
            >
              H-Center
            </button>
            <button
              type="button"
              onClick={() => onUpdateSelected((l) => ({ ...l, x: canvasW - l.width / 2 - 24 }), true)}
              className={`min-h-[38px] rounded-[10px] border font-medium ${tileBaseClass}`}
            >
              Right Edge
            </button>
            <button
              type="button"
              onClick={() => onUpdateSelected((l) => ({ ...l, y: l.height / 2 + 24 }), true)}
              className={`min-h-[38px] rounded-[10px] border font-medium ${tileBaseClass}`}
            >
              Top Edge
            </button>
            <button
              type="button"
              onClick={() => onUpdateSelected((l) => ({ ...l, y: canvasH / 2 }), true)}
              className={`min-h-[38px] rounded-[10px] border font-medium ${tileBaseClass}`}
            >
              V-Center
            </button>
            <button
              type="button"
              onClick={() => onUpdateSelected((l) => ({ ...l, y: canvasH - l.height / 2 - 24 }), true)}
              className={`min-h-[38px] rounded-[10px] border font-medium ${tileBaseClass}`}
            >
              Bottom Edge
            </button>
          </div>
        )}

        {activeTool === 'size' && (
          <div className="flex flex-col gap-2">
            <label className="flex items-center justify-between gap-2">
              <span className="opacity-80">Font Size ({selectedLayer.fontSize || 80}px)</span>
              <input
                type="range"
                min={12}
                max={320}
                value={selectedLayer.fontSize || 80}
                onChange={(e) => onUpdateSelected((l) => ({ ...l, fontSize: Number(e.target.value) }))}
                className="studio-slider w-44"
              />
            </label>
            <label className="flex items-center justify-between gap-2">
              <span className="opacity-80">Box Width ({selectedLayer.width}px)</span>
              <input
                type="range"
                min={120}
                max={canvasW}
                value={selectedLayer.width}
                onChange={(e) => onUpdateSelected((l) => ({ ...l, width: Number(e.target.value) }))}
                className="studio-slider w-44"
              />
            </label>
          </div>
        )}

        {activeTool === 'padding' && (
          <div className="flex flex-col gap-2">
            <label className="flex items-center justify-between gap-2">
              <span className="opacity-80">Left Padding ({selectedLayer.paddingLeft || 0}px)</span>
              <input
                type="range"
                min={0}
                max={160}
                value={selectedLayer.paddingLeft || 0}
                onChange={(e) => onUpdateSelected((l) => ({ ...l, paddingLeft: Number(e.target.value) }))}
                className="studio-slider w-44"
              />
            </label>
            <label className="flex items-center justify-between gap-2">
              <span className="opacity-80">Right Padding ({selectedLayer.paddingRight || 0}px)</span>
              <input
                type="range"
                min={0}
                max={160}
                value={selectedLayer.paddingRight || 0}
                onChange={(e) => onUpdateSelected((l) => ({ ...l, paddingRight: Number(e.target.value) }))}
                className="studio-slider w-44"
              />
            </label>
          </div>
        )}

        {activeTool === 'color' && (
          <div className="flex flex-col gap-2.5">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => onUpdateSelected((l) => ({ ...l, fillType: 'solid' }))}
                className={`min-h-[34px] px-3 py-1 rounded-[9px] border font-medium ${
                  selectedLayer.fillType === 'solid' ? tileActiveClass : tileBaseClass
                }`}
              >
                Solid Color
              </button>
              <button
                type="button"
                onClick={() => onUpdateSelected((l) => ({ ...l, fillType: 'gradient' }))}
                className={`min-h-[34px] px-3 py-1 rounded-[9px] border font-medium ${
                  selectedLayer.fillType === 'gradient' ? tileActiveClass : tileBaseClass
                }`}
              >
                Gradient
              </button>
              <button
                type="button"
                onClick={() =>
                  setEyedropperTarget(eyedropperTarget === 'layer-fill' ? null : 'layer-fill')
                }
                className={`ml-auto min-h-[34px] px-2.5 py-1 rounded-[9px] border flex items-center gap-1 ${
                  eyedropperTarget === 'layer-fill' ? tileActiveClass : tileBaseClass
                }`}
                title="Pick Color from Canvas"
              >
                <IconEyedropper size={14} />
                <span>Pick</span>
              </button>
            </div>

            {selectedLayer.fillType === 'gradient' ? (
              <GradientEditor
                gradient={selectedLayer.fillGradient}
                onChange={(g) => onUpdateSelected((l) => ({ ...l, fillGradient: g }))}
                darkDock={darkDock}
              />
            ) : (
              <div className="flex items-center gap-2">
                <label className="relative w-10 h-10 rounded-[10px] border border-current/20 overflow-hidden cursor-pointer shrink-0">
                  <input
                    type="color"
                    value={selectedLayer.fill}
                    onChange={(e) => onUpdateSelected((l) => ({ ...l, fill: e.target.value }))}
                    className="absolute -inset-2 w-14 h-14 cursor-pointer opacity-0"
                  />
                  <span className="block w-full h-full" style={{ backgroundColor: selectedLayer.fill }} />
                </label>
                <input
                  type="text"
                  value={selectedLayer.fill}
                  onChange={(e) => onUpdateSelected((l) => ({ ...l, fill: e.target.value }))}
                  className={`w-28 min-h-[38px] px-2.5 rounded-[10px] border font-mono text-xs ${inputSurfaceClass}`}
                />
              </div>
            )}

            {/* Per-Word Color Styling */}
            {words.length > 1 && (
              <div className="flex flex-col gap-1.5 pt-2 border-t border-current/10">
                <span className="text-[11px] opacity-75">Per-Word Color Override</span>
                <div className="flex flex-wrap items-center gap-1.5">
                  {words.map((w, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setSelectedWordIdx(idx)}
                      className={`min-h-[28px] px-2 py-0.5 rounded-[8px] border text-[11px] ${
                        selectedWordIdx === idx ? tileActiveClass : tileBaseClass
                      }`}
                    >
                      {w}
                    </button>
                  ))}
                  <label className="relative w-7 h-7 rounded-[8px] border border-current/20 overflow-hidden cursor-pointer ml-auto">
                    <input
                      type="color"
                      value={
                        selectedLayer.wordStyles?.find((ws) => ws.wordIndex === selectedWordIdx)?.color ||
                        selectedLayer.fill
                      }
                      onChange={(e) => {
                        const val = e.target.value;
                        onUpdateSelected((l) => {
                          const existing = l.wordStyles || [];
                          const filtered = existing.filter((ws) => ws.wordIndex !== selectedWordIdx);
                          return {
                            ...l,
                            wordStyles: [...filtered, { wordIndex: selectedWordIdx, color: val }],
                          };
                        });
                      }}
                      className="absolute -inset-2 w-12 h-12 cursor-pointer opacity-0"
                    />
                    <span
                      className="block w-full h-full"
                      style={{
                        backgroundColor:
                          selectedLayer.wordStyles?.find((ws) => ws.wordIndex === selectedWordIdx)?.color ||
                          selectedLayer.fill,
                      }}
                    />
                  </label>
                </div>
              </div>
            )}
          </div>
        )}

        {activeTool === 'texture' && (
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <label className="min-h-[36px] px-3 py-1.5 rounded-[10px] bg-blue-600 text-white font-semibold cursor-pointer flex items-center gap-1.5">
                <IconUpload size={14} />
                <span>Upload Image Texture</span>
                <input type="file" accept="image/*" className="hidden" onChange={handleTextureUpload} />
              </label>
              {selectedLayer.fillType === 'texture' && (
                <button
                  type="button"
                  onClick={() => onUpdateSelected((l) => ({ ...l, fillType: 'solid' }), true)}
                  className={`min-h-[36px] px-2.5 rounded-[10px] border ${tileBaseClass}`}
                >
                  Clear Texture
                </button>
              )}
            </div>
            <label className="flex items-center justify-between gap-2">
              <span className="opacity-80">Texture Scale ({selectedLayer.textureScale || 100}%)</span>
              <input
                type="range"
                min={20}
                max={300}
                value={selectedLayer.textureScale || 100}
                onChange={(e) => onUpdateSelected((l) => ({ ...l, textureScale: Number(e.target.value) }))}
                className="studio-slider w-40"
              />
            </label>
          </div>
        )}

        {activeTool === 'opacity' && (
          <label className="flex items-center justify-between gap-2">
            <span className="opacity-80">Opacity ({Math.round(selectedLayer.opacity * 100)}%)</span>
            <input
              type="range"
              min={0.05}
              max={1}
              step={0.02}
              value={selectedLayer.opacity}
              onChange={(e) => onUpdateSelected((l) => ({ ...l, opacity: Number(e.target.value) }))}
              className="studio-slider w-44"
            />
          </label>
        )}

        {activeTool === 'rotate' && (
          <div className="flex items-center justify-between gap-2">
            <span className="opacity-80">Angle ({selectedLayer.rotation}°)</span>
            <input
              type="range"
              min={-180}
              max={180}
              value={selectedLayer.rotation}
              onChange={(e) => onUpdateSelected((l) => ({ ...l, rotation: Number(e.target.value) }))}
              className="studio-slider w-40"
            />
            <button
              type="button"
              onClick={() => onUpdateSelected((l) => ({ ...l, rotation: 0 }))}
              className={`min-h-[30px] px-2 rounded-[8px] border text-[11px] ${tileBaseClass}`}
            >
              0°
            </button>
          </div>
        )}

        {activeTool === 'mask' && (
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <span className="font-medium">Bezier Clipping Mask</span>
              <input
                type="checkbox"
                checked={selectedLayer.maskEnabled}
                onChange={(e) => onUpdateSelected((l) => ({ ...l, maskEnabled: e.target.checked }), true)}
                className="w-4 h-4 accent-blue-600"
              />
            </div>
            {selectedLayer.maskEnabled && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onUpdateSelected((l) => ({ ...l, maskMode: 'in' }))}
                  className={`min-h-[34px] px-3 rounded-[9px] border ${
                    selectedLayer.maskMode === 'in' ? tileActiveClass : tileBaseClass
                  }`}
                >
                  Mask In (Clip Inside)
                </button>
                <button
                  type="button"
                  onClick={() => onUpdateSelected((l) => ({ ...l, maskMode: 'out' }))}
                  className={`min-h-[34px] px-3 rounded-[9px] border ${
                    selectedLayer.maskMode === 'out' ? tileActiveClass : tileBaseClass
                  }`}
                >
                  Mask Out (Cut Center)
                </button>
              </div>
            )}
          </div>
        )}

        {activeTool === 'font' && (
          <div className="flex flex-col gap-2">
            <div className="flex flex-wrap items-center gap-1">
              {(['All', 'Malayalam', 'Arabic', 'Latin', 'Recent', 'My Fonts'] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFontFilter(cat)}
                  className={`min-h-[30px] px-2 py-0.5 rounded-[9px] border text-[11px] font-medium transition ${
                    fontFilter === cat ? tileActiveClass : tileBaseClass
                  }`}
                >
                  {cat}
                </button>
              ))}
              <label className="ml-auto min-h-[30px] px-2.5 py-0.5 rounded-[9px] text-[11px] font-semibold bg-cyan-500/15 text-cyan-400 border border-cyan-500/35 cursor-pointer flex items-center gap-1 shrink-0">
                <IconUpload size={12} />
                <span>.ttf/.otf</span>
                <input type="file" accept=".ttf,.otf,.woff,.woff2" className="hidden" onChange={onImportFont} />
              </label>
            </div>
            <div className="grid grid-cols-2 gap-1.5 max-h-36 overflow-y-auto studio-scroll pr-1">
              {visibleFonts.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => onSelectFont(f.family)}
                  style={{ fontFamily: `"${f.family}", sans-serif` }}
                  className={`min-h-[38px] px-2.5 py-1.5 rounded-[10px] text-xs truncate border text-left transition ${
                    selectedLayer.fontFamily === f.family ? tileActiveClass : tileBaseClass
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {activeTool === 'style' && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onUpdateSelected((l) => ({ ...l, bold: !l.bold }))}
              className={`min-h-[38px] px-3.5 rounded-[10px] border flex items-center gap-1.5 ${
                selectedLayer.bold ? tileActiveClass : tileBaseClass
              }`}
            >
              <IconBoldStyle size={15} />
              <span>Bold</span>
            </button>
            <button
              type="button"
              onClick={() => onUpdateSelected((l) => ({ ...l, italic: !l.italic }))}
              className={`min-h-[38px] px-3.5 rounded-[10px] border flex items-center gap-1.5 ${
                selectedLayer.italic ? tileActiveClass : tileBaseClass
              }`}
            >
              <IconItalicStyle size={15} />
              <span>Italic</span>
            </button>
            <button
              type="button"
              onClick={() => onUpdateSelected((l) => ({ ...l, underline: !l.underline }))}
              className={`min-h-[38px] px-3.5 rounded-[10px] border flex items-center gap-1.5 ${
                selectedLayer.underline ? tileActiveClass : tileBaseClass
              }`}
            >
              <IconUnderlineStyle size={15} />
              <span>Underline</span>
            </button>
          </div>
        )}

        {activeTool === 'curve' && (
          <div className="flex items-center justify-between gap-2">
            <span className="opacity-80">Bend ({selectedLayer.curveAngle || 0}%)</span>
            <input
              type="range"
              min={-100}
              max={100}
              value={selectedLayer.curveAngle || 0}
              onChange={(e) => onUpdateSelected((l) => ({ ...l, curveAngle: Number(e.target.value) }))}
              className="studio-slider w-40"
            />
            <button
              type="button"
              onClick={() => onUpdateSelected((l) => ({ ...l, curveAngle: 0 }))}
              className={`min-h-[30px] px-2 rounded-[8px] border text-[11px] ${tileBaseClass}`}
            >
              Reset
            </button>
          </div>
        )}

        {activeTool === 'bgbox' && (
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <span className="font-medium">Enable Background Box</span>
              <input
                type="checkbox"
                checked={Boolean(selectedLayer.bgEnabled)}
                onChange={(e) => onUpdateSelected((l) => ({ ...l, bgEnabled: e.target.checked }), true)}
                className="w-4 h-4 accent-blue-600"
              />
            </div>
            {selectedLayer.bgEnabled && (
              <>
                <div className="flex items-center gap-2">
                  <label className="relative w-9 h-9 rounded-[9px] border border-current/20 overflow-hidden cursor-pointer">
                    <input
                      type="color"
                      value={selectedLayer.bgColor || '#2563EB'}
                      onChange={(e) => onUpdateSelected((l) => ({ ...l, bgColor: e.target.value }))}
                      className="absolute -inset-2 w-12 h-12 cursor-pointer opacity-0"
                    />
                    <span
                      className="block w-full h-full"
                      style={{ backgroundColor: selectedLayer.bgColor || '#2563EB' }}
                    />
                  </label>
                  <label className="flex items-center gap-2 flex-1">
                    <span className="opacity-75">Radius ({selectedLayer.bgRadius ?? 16})</span>
                    <input
                      type="range"
                      min={0}
                      max={80}
                      value={selectedLayer.bgRadius ?? 16}
                      onChange={(e) => onUpdateSelected((l) => ({ ...l, bgRadius: Number(e.target.value) }))}
                      className="studio-slider flex-1"
                    />
                  </label>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <label className="flex items-center justify-between gap-1">
                    <span className="opacity-75">Pad X</span>
                    <input
                      type="range"
                      min={0}
                      max={120}
                      value={selectedLayer.bgPadLeft ?? 24}
                      onChange={(e) => {
                        const v = Number(e.target.value);
                        onUpdateSelected((l) => ({ ...l, bgPadLeft: v, bgPadRight: v }));
                      }}
                      className="studio-slider w-24"
                    />
                  </label>
                  <label className="flex items-center justify-between gap-1">
                    <span className="opacity-75">Pad Y</span>
                    <input
                      type="range"
                      min={0}
                      max={120}
                      value={selectedLayer.bgPadTop ?? 16}
                      onChange={(e) => {
                        const v = Number(e.target.value);
                        onUpdateSelected((l) => ({ ...l, bgPadTop: v, bgPadBottom: v }));
                      }}
                      className="studio-slider w-24"
                    />
                  </label>
                </div>
              </>
            )}
          </div>
        )}

        {activeTool === 'align' && (
          <div className="grid grid-cols-4 gap-1.5">
            {(
              [
                ['left', 'Left', <IconAlignLeft size={15} />],
                ['center', 'Center', <IconAlignCenter size={15} />],
                ['right', 'Right', <IconAlignRight size={15} />],
                ['justify', 'Justify', <IconAlignJustify size={15} />],
              ] as ['left' | 'center' | 'right' | 'justify', string, React.ReactNode][]
            ).map(([al, lbl, ic]) => (
              <button
                key={al}
                type="button"
                onClick={() => onUpdateSelected((l) => ({ ...l, align: al }))}
                className={`min-h-[38px] rounded-[10px] border flex items-center justify-center gap-1 ${
                  selectedLayer.align === al ? tileActiveClass : tileBaseClass
                }`}
              >
                {ic}
                <span>{lbl}</span>
              </button>
            ))}
          </div>
        )}

        {activeTool === 'spacing' && (
          <div className="flex flex-col gap-2">
            <label className="flex items-center justify-between gap-2">
              <span className="opacity-80">Letter Spacing ({selectedLayer.letterSpacing || 0}px)</span>
              <input
                type="range"
                min={-10}
                max={60}
                value={selectedLayer.letterSpacing || 0}
                onChange={(e) => onUpdateSelected((l) => ({ ...l, letterSpacing: Number(e.target.value) }))}
                className="studio-slider w-40"
              />
            </label>
            <label className="flex items-center justify-between gap-2">
              <span className="opacity-80">Word Spacing ({selectedLayer.wordSpacing || 0}px)</span>
              <input
                type="range"
                min={-10}
                max={80}
                value={selectedLayer.wordSpacing || 0}
                onChange={(e) => onUpdateSelected((l) => ({ ...l, wordSpacing: Number(e.target.value) }))}
                className="studio-slider w-40"
              />
            </label>
            <label className="flex items-center justify-between gap-2">
              <span className="opacity-80">Line Spacing ({(selectedLayer.lineSpacing || 1.2).toFixed(2)})</span>
              <input
                type="range"
                min={0.7}
                max={2.5}
                step={0.05}
                value={selectedLayer.lineSpacing || 1.2}
                onChange={(e) => onUpdateSelected((l) => ({ ...l, lineSpacing: Number(e.target.value) }))}
                className="studio-slider w-40"
              />
            </label>
          </div>
        )}

        {activeTool === 'stroke' && (
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <label className="relative w-9 h-9 rounded-[9px] border border-current/20 overflow-hidden cursor-pointer">
                <input
                  type="color"
                  value={selectedLayer.strokeColor}
                  onChange={(e) => onUpdateSelected((l) => ({ ...l, strokeColor: e.target.value }))}
                  className="absolute -inset-2 w-12 h-12 cursor-pointer opacity-0"
                />
                <span className="block w-full h-full" style={{ backgroundColor: selectedLayer.strokeColor }} />
              </label>
              <label className="flex items-center justify-between gap-2 flex-1">
                <span className="opacity-80">Width ({selectedLayer.strokeWidth}px)</span>
                <input
                  type="range"
                  min={0}
                  max={30}
                  value={selectedLayer.strokeWidth}
                  onChange={(e) => onUpdateSelected((l) => ({ ...l, strokeWidth: Number(e.target.value) }))}
                  className="studio-slider flex-1"
                />
              </label>
            </div>
          </div>
        )}

        {activeTool === 'shadow' && (
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <span className="font-medium">Drop Shadow & Outer Glow</span>
              <input
                type="checkbox"
                checked={selectedLayer.shadowEnabled}
                onChange={(e) => onUpdateSelected((l) => ({ ...l, shadowEnabled: e.target.checked }), true)}
                className="w-4 h-4 accent-blue-600"
              />
            </div>
            {selectedLayer.shadowEnabled && (
              <>
                <div className="flex items-center gap-2">
                  <label className="relative w-9 h-9 rounded-[9px] border border-current/20 overflow-hidden cursor-pointer">
                    <input
                      type="color"
                      value={selectedLayer.shadowColor.startsWith('#') ? selectedLayer.shadowColor : '#000000'}
                      onChange={(e) => onUpdateSelected((l) => ({ ...l, shadowColor: e.target.value }))}
                      className="absolute -inset-2 w-12 h-12 cursor-pointer opacity-0"
                    />
                    <span className="block w-full h-full" style={{ backgroundColor: selectedLayer.shadowColor }} />
                  </label>
                  <label className="flex items-center gap-2 flex-1">
                    <span className="opacity-80">Blur ({selectedLayer.shadowBlur})</span>
                    <input
                      type="range"
                      min={0}
                      max={60}
                      value={selectedLayer.shadowBlur}
                      onChange={(e) => onUpdateSelected((l) => ({ ...l, shadowBlur: Number(e.target.value) }))}
                      className="studio-slider flex-1"
                    />
                  </label>
                  <button
                    type="button"
                    onClick={() => onUpdateSelected((l) => ({ ...l, shadowGlow: !l.shadowGlow }))}
                    className={`min-h-[34px] px-2.5 rounded-[9px] border ${
                      selectedLayer.shadowGlow ? tileActiveClass : tileBaseClass
                    }`}
                  >
                    Outer Glow
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <label className="flex items-center justify-between gap-1">
                    <span className="opacity-75">Offset X</span>
                    <input
                      type="range"
                      min={-50}
                      max={50}
                      value={selectedLayer.shadowOffsetX}
                      onChange={(e) => onUpdateSelected((l) => ({ ...l, shadowOffsetX: Number(e.target.value) }))}
                      className="studio-slider w-24"
                    />
                  </label>
                  <label className="flex items-center justify-between gap-1">
                    <span className="opacity-75">Offset Y</span>
                    <input
                      type="range"
                      min={-50}
                      max={50}
                      value={selectedLayer.shadowOffsetY}
                      onChange={(e) => onUpdateSelected((l) => ({ ...l, shadowOffsetY: Number(e.target.value) }))}
                      className="studio-slider w-24"
                    />
                  </label>
                </div>
              </>
            )}
          </div>
        )}

        {activeTool === 'innershadow' && (
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <span className="font-medium">Inner Shadow</span>
              <input
                type="checkbox"
                checked={selectedLayer.innerShadowEnabled}
                onChange={(e) => onUpdateSelected((l) => ({ ...l, innerShadowEnabled: e.target.checked }), true)}
                className="w-4 h-4 accent-blue-600"
              />
            </div>
            {selectedLayer.innerShadowEnabled && (
              <div className="grid grid-cols-2 gap-2">
                <label className="flex items-center justify-between gap-1">
                  <span className="opacity-75">Offset X</span>
                  <input
                    type="range"
                    min={-20}
                    max={20}
                    value={selectedLayer.innerShadowOffsetX}
                    onChange={(e) => onUpdateSelected((l) => ({ ...l, innerShadowOffsetX: Number(e.target.value) }))}
                    className="studio-slider w-24"
                  />
                </label>
                <label className="flex items-center justify-between gap-1">
                  <span className="opacity-75">Offset Y</span>
                  <input
                    type="range"
                    min={-20}
                    max={20}
                    value={selectedLayer.innerShadowOffsetY}
                    onChange={(e) => onUpdateSelected((l) => ({ ...l, innerShadowOffsetY: Number(e.target.value) }))}
                    className="studio-slider w-24"
                  />
                </label>
              </div>
            )}
          </div>
        )}

        {activeTool === 'emboss' && (
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <span className="font-medium">3D Bevel Emboss</span>
              <input
                type="checkbox"
                checked={selectedLayer.embossEnabled}
                onChange={(e) => onUpdateSelected((l) => ({ ...l, embossEnabled: e.target.checked }), true)}
                className="w-4 h-4 accent-blue-600"
              />
            </div>
            {selectedLayer.embossEnabled && (
              <>
                <label className="flex items-center justify-between gap-2">
                  <span className="opacity-80">Light Angle ({selectedLayer.embossAngle}°)</span>
                  <input
                    type="range"
                    min={0}
                    max={360}
                    value={selectedLayer.embossAngle}
                    onChange={(e) => onUpdateSelected((l) => ({ ...l, embossAngle: Number(e.target.value) }))}
                    className="studio-slider w-40"
                  />
                </label>
                <label className="flex items-center justify-between gap-2">
                  <span className="opacity-80">Intensity ({selectedLayer.embossIntensity}%)</span>
                  <input
                    type="range"
                    min={10}
                    max={100}
                    value={selectedLayer.embossIntensity}
                    onChange={(e) => onUpdateSelected((l) => ({ ...l, embossIntensity: Number(e.target.value) }))}
                    className="studio-slider w-40"
                  />
                </label>
                <label className="flex items-center justify-between gap-2">
                  <span className="opacity-80">Bevel Depth ({selectedLayer.embossBevel})</span>
                  <input
                    type="range"
                    min={1}
                    max={20}
                    value={selectedLayer.embossBevel}
                    onChange={(e) => onUpdateSelected((l) => ({ ...l, embossBevel: Number(e.target.value) }))}
                    className="studio-slider w-40"
                  />
                </label>
              </>
            )}
          </div>
        )}

        {activeTool === 'perspective' && (
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <span className="font-medium">4-Corner Perspective Warp (Drag pink handles on canvas)</span>
              <input
                type="checkbox"
                checked={selectedLayer.perspectiveEnabled}
                onChange={(e) => onUpdateSelected((l) => ({ ...l, perspectiveEnabled: e.target.checked }), true)}
                className="w-4 h-4 accent-blue-600"
              />
            </div>
            {selectedLayer.perspectiveEnabled && (
              <button
                type="button"
                onClick={() =>
                  onUpdateSelected((l) => ({
                    ...l,
                    perspectiveQuad: {
                      tl: { x: 0, y: 0 },
                      tr: { x: 0, y: 0 },
                      br: { x: 0, y: 0 },
                      bl: { x: 0, y: 0 },
                    },
                  }))
                }
                className={`min-h-[34px] px-3 rounded-[9px] border self-start ${tileBaseClass}`}
              >
                Reset 4 Corners
              </button>
            )}
          </div>
        )}

        {activeTool === '3drotate' && (
          <div className="flex flex-col gap-2">
            <label className="flex items-center justify-between gap-2">
              <span className="opacity-80">3D Tilt X ({selectedLayer.rotateX || 0}°)</span>
              <input
                type="range"
                min={-75}
                max={75}
                value={selectedLayer.rotateX || 0}
                onChange={(e) => onUpdateSelected((l) => ({ ...l, rotateX: Number(e.target.value) }))}
                className="studio-slider w-40"
              />
            </label>
            <label className="flex items-center justify-between gap-2">
              <span className="opacity-80">3D Tilt Y ({selectedLayer.rotateY || 0}°)</span>
              <input
                type="range"
                min={-75}
                max={75}
                value={selectedLayer.rotateY || 0}
                onChange={(e) => onUpdateSelected((l) => ({ ...l, rotateY: Number(e.target.value) }))}
                className="studio-slider w-40"
              />
            </label>
            <label className="flex items-center justify-between gap-2">
              <span className="opacity-80">3D Roll Z ({selectedLayer.rotateZ || 0}°)</span>
              <input
                type="range"
                min={-180}
                max={180}
                value={selectedLayer.rotateZ || 0}
                onChange={(e) => onUpdateSelected((l) => ({ ...l, rotateZ: Number(e.target.value) }))}
                className="studio-slider w-40"
              />
            </label>
          </div>
        )}

        {activeTool === '3d' && (
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onUpdateSelected((l) => ({ ...l, depthMode: 'oblique' }))}
                className={`min-h-[32px] px-2.5 rounded-[9px] border ${
                  selectedLayer.depthMode !== 'perspective' ? tileActiveClass : tileBaseClass
                }`}
              >
                Oblique 3D
              </button>
              <button
                type="button"
                onClick={() => onUpdateSelected((l) => ({ ...l, depthMode: 'perspective' }))}
                className={`min-h-[32px] px-2.5 rounded-[9px] border ${
                  selectedLayer.depthMode === 'perspective' ? tileActiveClass : tileBaseClass
                }`}
              >
                Perspective 3D
              </button>
              <label className="relative w-8 h-8 rounded-[8px] border border-current/20 overflow-hidden cursor-pointer ml-auto">
                <input
                  type="color"
                  value={selectedLayer.depthColor || '#1E3A8A'}
                  onChange={(e) => onUpdateSelected((l) => ({ ...l, depthColor: e.target.value }))}
                  className="absolute -inset-2 w-12 h-12 cursor-pointer opacity-0"
                />
                <span className="block w-full h-full" style={{ backgroundColor: selectedLayer.depthColor || '#1E3A8A' }} />
              </label>
            </div>
            <label className="flex items-center justify-between gap-2">
              <span className="opacity-80">3D Depth ({selectedLayer.depth3d || 0})</span>
              <input
                type="range"
                min={0}
                max={45}
                value={selectedLayer.depth3d || 0}
                onChange={(e) => onUpdateSelected((l) => ({ ...l, depth3d: Number(e.target.value) }))}
                className="studio-slider w-40"
              />
            </label>
            <label className="flex items-center justify-between gap-2">
              <span className="opacity-80">Extrude Angle ({selectedLayer.depthAngle || 135}°)</span>
              <input
                type="range"
                min={0}
                max={360}
                value={selectedLayer.depthAngle || 135}
                onChange={(e) => onUpdateSelected((l) => ({ ...l, depthAngle: Number(e.target.value) }))}
                className="studio-slider w-40"
              />
            </label>
            <label className="flex items-center justify-between gap-2">
              <span className="opacity-80">Darken ({selectedLayer.depthDarken || 30}%)</span>
              <input
                type="range"
                min={0}
                max={85}
                value={selectedLayer.depthDarken || 30}
                onChange={(e) => onUpdateSelected((l) => ({ ...l, depthDarken: Number(e.target.value) }))}
                className="studio-slider w-40"
              />
            </label>
          </div>
        )}

        {activeTool === '3dshadow' && (
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <span className="font-medium">3D Floor Shadow</span>
              <input
                type="checkbox"
                checked={Boolean(selectedLayer.floorShadowEnabled)}
                onChange={(e) => onUpdateSelected((l) => ({ ...l, floorShadowEnabled: e.target.checked }), true)}
                className="w-4 h-4 accent-blue-600"
              />
            </div>
            {selectedLayer.floorShadowEnabled && (
              <label className="flex items-center justify-between gap-2">
                <span className="opacity-80">Blur ({selectedLayer.floorShadowBlur || 18})</span>
                <input
                  type="range"
                  min={4}
                  max={50}
                  value={selectedLayer.floorShadowBlur || 18}
                  onChange={(e) => onUpdateSelected((l) => ({ ...l, floorShadowBlur: Number(e.target.value) }))}
                  className="studio-slider w-40"
                />
              </label>
            )}
          </div>
        )}

        {activeTool === 'reflection' && (
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <span className="font-medium">Mirror Floor Reflection</span>
              <input
                type="checkbox"
                checked={Boolean(selectedLayer.reflectionEnabled)}
                onChange={(e) => onUpdateSelected((l) => ({ ...l, reflectionEnabled: e.target.checked }), true)}
                className="w-4 h-4 accent-blue-600"
              />
            </div>
            {selectedLayer.reflectionEnabled && (
              <>
                <label className="flex items-center justify-between gap-2">
                  <span className="opacity-80">Vertical Offset ({selectedLayer.reflectionOffset ?? 8}px)</span>
                  <input
                    type="range"
                    min={-30}
                    max={80}
                    value={selectedLayer.reflectionOffset ?? 8}
                    onChange={(e) => onUpdateSelected((l) => ({ ...l, reflectionOffset: Number(e.target.value) }))}
                    className="studio-slider w-40"
                  />
                </label>
                <label className="flex items-center justify-between gap-2">
                  <span className="opacity-80">Fade Strength ({Math.round((selectedLayer.reflectionAlpha ?? 0.45) * 100)}%)</span>
                  <input
                    type="range"
                    min={0.1}
                    max={0.95}
                    step={0.05}
                    value={selectedLayer.reflectionAlpha ?? 0.45}
                    onChange={(e) => onUpdateSelected((l) => ({ ...l, reflectionAlpha: Number(e.target.value) }))}
                    className="studio-slider w-40"
                  />
                </label>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
