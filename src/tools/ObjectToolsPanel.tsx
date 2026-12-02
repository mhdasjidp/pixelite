import React, { useState } from 'react';
import {
  ArrowHeadKind,
  BLEND_MODES,
  BlendMode,
  LayerItem,
  ShapeKind,
  VECTOR_STICKERS,
} from '../types';
import { GradientEditor } from '../components/GradientEditor';
import {
  IconArrowRight,
  IconBringFront,
  IconBrush,
  IconCircle,
  IconCopy,
  IconCrop,
  IconCube3D,
  IconDroplet,
  IconEmboss,
  IconEraser,
  IconEyedropper,
  IconFlipH,
  IconFlipV,
  IconImage,
  IconLayers,
  IconMask,
  IconMove,
  IconPenTool,
  IconPerspective,
  IconPlus,
  IconRotate,
  IconSendBack,
  IconShadow,
  IconShapes,
  IconSliders,
  IconSticker,
  IconStroke,
  IconTarget,
  IconTextSize,
  IconTrash,
  IconUpload,
} from '../Icons';

export interface DrawConfig {
  active: boolean;
  mode: 'draw' | 'eraser';
  color: string;
  size: number;
  smoothness: number;
  dashed: boolean;
  neonGlow: boolean;
  fillInside: boolean;
}

interface ObjectToolsPanelProps {
  selectedLayer: LayerItem | null;
  activeTool: string;
  setActiveTool: (tool: string) => void;
  darkDock: boolean;
  canvasW: number;
  canvasH: number;
  drawConfig: DrawConfig;
  setDrawConfig: React.Dispatch<React.SetStateAction<DrawConfig>>;
  eyedropperTarget: string | null;
  setEyedropperTarget: (target: string | null) => void;
  onAddShape: (kind: ShapeKind) => void;
  onAddSticker: (stk: (typeof VECTOR_STICKERS)[number]) => void;
  onAddBezier: () => void;
  onAddArrow: () => void;
  onImportImage: (e: React.ChangeEvent<HTMLInputElement>, asBg?: boolean, replaceSelected?: boolean) => void;
  onUpdateSelected: (updater: (l: LayerItem) => LayerItem, recordUndo?: boolean) => void;
  onDeleteSelected: () => void;
  onDuplicateSelected: () => void;
  onBringToFront: () => void;
  onSendToBack: () => void;
}

const ALL_SHAPES: { kind: ShapeKind; label: string }[] = [
  { kind: 'rounded', label: 'Rounded' },
  { kind: 'rect', label: 'Rectangle' },
  { kind: 'circle', label: 'Circle' },
  { kind: 'oval', label: 'Oval' },
  { kind: 'triangle', label: 'Triangle' },
  { kind: 'right-triangle', label: 'Right Tri' },
  { kind: 'star', label: '5-Pt Star' },
  { kind: 'star-6', label: '6-Pt Star' },
  { kind: 'heart', label: 'Heart' },
  { kind: 'pentagon', label: 'Pentagon' },
  { kind: 'hexagon', label: 'Hexagon' },
  { kind: 'octagon', label: 'Octagon' },
  { kind: 'diamond', label: 'Diamond' },
  { kind: 'cross', label: 'Cross' },
  { kind: 'shield', label: 'Shield' },
  { kind: 'speech', label: 'Speech' },
];

const ARROW_HEADS: { value: ArrowHeadKind; label: string }[] = [
  { value: 'none', label: 'None' },
  { value: 'triangle', label: 'Arrow' },
  { value: 'circle', label: 'Circle' },
  { value: 'diamond', label: 'Diamond' },
  { value: 'bar', label: 'Bar' },
];

export const ObjectToolsPanel: React.FC<ObjectToolsPanelProps> = ({
  selectedLayer,
  activeTool,
  setActiveTool,
  darkDock,
  canvasW,
  canvasH,
  drawConfig,
  setDrawConfig,
  eyedropperTarget,
  setEyedropperTarget,
  onAddShape,
  onAddSticker,
  onAddBezier,
  onAddArrow,
  onImportImage,
  onUpdateSelected,
  onDeleteSelected,
  onDuplicateSelected,
  onBringToFront,
  onSendToBack,
}) => {
  const [nudgeStep, setNudgeStep] = useState(8);

  const tileBaseClass = darkDock
    ? 'bg-white/[0.04] hover:bg-white/[0.08] border-white/[0.08] text-slate-200'
    : 'bg-slate-900/[0.03] hover:bg-slate-900/[0.07] border-black/[0.08] text-slate-700';
  const tileActiveClass = darkDock
    ? 'bg-blue-600/20 border-blue-500/70 text-blue-300 ring-1 ring-blue-500/40'
    : 'bg-blue-600/12 border-blue-600/70 text-blue-700 ring-1 ring-blue-600/30';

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

  return (
    <div className="flex flex-col gap-3">
      {/* 1. Primary Object Creation Strip (Stickers, Import, Draw, Shapes, Bezier, Arrow) */}
      <div className="tool-grid">
        <button
          type="button"
          onClick={() => {
            setDrawConfig((d) => ({ ...d, active: false }));
            setActiveTool('create-shapes');
          }}
          className={`flex flex-col items-center justify-center gap-1 min-h-[54px] p-1.5 rounded-[12px] border text-[10.5px] font-semibold active:scale-[0.97] transition ${
            activeTool === 'create-shapes' ? tileActiveClass : tileBaseClass
          }`}
        >
          <IconShapes size={17} />
          <span>Shapes (16)</span>
        </button>

        <button
          type="button"
          onClick={() => {
            setDrawConfig((d) => ({ ...d, active: false }));
            setActiveTool('create-stickers');
          }}
          className={`flex flex-col items-center justify-center gap-1 min-h-[54px] p-1.5 rounded-[12px] border text-[10.5px] font-semibold active:scale-[0.97] transition ${
            activeTool === 'create-stickers' ? tileActiveClass : tileBaseClass
          }`}
        >
          <IconSticker size={17} />
          <span>Stickers</span>
        </button>

        <label
          className={`flex flex-col items-center justify-center gap-1 min-h-[54px] p-1.5 rounded-[12px] border text-[10.5px] font-semibold cursor-pointer active:scale-[0.97] transition ${tileBaseClass}`}
        >
          <IconImage size={17} />
          <span>Import Img</span>
          <input type="file" accept="image/*" className="hidden" onChange={(e) => onImportImage(e, false, false)} />
        </label>

        <button
          type="button"
          onClick={() => {
            setDrawConfig((d) => ({ ...d, active: !d.active, mode: 'draw' }));
            setActiveTool('freehand-draw');
          }}
          className={`flex flex-col items-center justify-center gap-1 min-h-[54px] p-1.5 rounded-[12px] border text-[10.5px] font-semibold active:scale-[0.97] transition ${
            drawConfig.active && drawConfig.mode === 'draw' ? tileActiveClass : tileBaseClass
          }`}
        >
          <IconBrush size={17} />
          <span>Draw Pen</span>
        </button>

        <button
          type="button"
          onClick={() => {
            setDrawConfig((d) => ({ ...d, active: false }));
            onAddBezier();
            setActiveTool('bezier-edit');
          }}
          className={`flex flex-col items-center justify-center gap-1 min-h-[54px] p-1.5 rounded-[12px] border text-[10.5px] font-semibold active:scale-[0.97] transition ${
            activeTool === 'bezier-edit' ? tileActiveClass : tileBaseClass
          }`}
        >
          <IconPenTool size={17} />
          <span>Bezier Pen</span>
        </button>

        <button
          type="button"
          onClick={() => {
            setDrawConfig((d) => ({ ...d, active: false }));
            onAddArrow();
            setActiveTool('arrow-edit');
          }}
          className={`flex flex-col items-center justify-center gap-1 min-h-[54px] p-1.5 rounded-[12px] border text-[10.5px] font-semibold active:scale-[0.97] transition ${
            activeTool === 'arrow-edit' ? tileActiveClass : tileBaseClass
          }`}
        >
          <IconArrowRight size={17} />
          <span>Arrow</span>
        </button>

        <button
          type="button"
          disabled={!selectedLayer}
          onClick={onBringToFront}
          className={`flex flex-col items-center justify-center gap-1 min-h-[54px] p-1.5 rounded-[12px] border text-[10.5px] font-medium disabled:opacity-30 active:scale-[0.97] transition ${tileBaseClass}`}
        >
          <IconBringFront size={17} />
          <span>To Front</span>
        </button>

        <button
          type="button"
          disabled={!selectedLayer}
          onClick={onSendToBack}
          className={`flex flex-col items-center justify-center gap-1 min-h-[54px] p-1.5 rounded-[12px] border text-[10.5px] font-medium disabled:opacity-30 active:scale-[0.97] transition ${tileBaseClass}`}
        >
          <IconSendBack size={17} />
          <span>To Back</span>
        </button>
      </div>

      {/* 2. Creation Sub-Panels (16 Parametric Shapes, Vector Stickers, Freehand Draw) */}
      {activeTool === 'create-shapes' && (
        <div className="grid grid-cols-4 gap-1.5 pt-2 border-t border-current/10">
          {ALL_SHAPES.map((s) => (
            <button
              key={s.kind}
              type="button"
              onClick={() => onAddShape(s.kind)}
              className={`min-h-[36px] px-1.5 py-1 rounded-[9px] border text-[11px] font-medium truncate transition ${tileBaseClass}`}
            >
              {s.label}
            </button>
          ))}
        </div>
      )}

      {activeTool === 'create-stickers' && (
        <div className="grid grid-cols-3 gap-1.5 pt-2 border-t border-current/10">
          {VECTOR_STICKERS.map((stk) => (
            <button
              key={stk.id}
              type="button"
              onClick={() => onAddSticker(stk)}
              className={`min-h-[42px] px-2.5 py-1.5 rounded-[10px] border text-xs font-semibold flex items-center justify-between transition ${tileBaseClass}`}
            >
              <span className="truncate">{stk.label}</span>
              <span
                className="w-4 h-4 rounded-full shrink-0 ml-1"
                style={{ background: `linear-gradient(135deg, ${stk.color1}, ${stk.color2})` }}
              />
            </button>
          ))}
        </div>
      )}

      {(activeTool === 'freehand-draw' || drawConfig.active) && (
        <div className="flex flex-col gap-2 pt-2 border-t border-current/10 text-xs">
          <div className="flex items-center justify-between">
            <span className="font-semibold text-blue-400">
              {drawConfig.active ? 'Freehand Drawing Active (Draw on Canvas)' : 'Freehand Brush Settings'}
            </span>
            <button
              type="button"
              onClick={() => setDrawConfig((d) => ({ ...d, active: !d.active }))}
              className={`min-h-[30px] px-2.5 rounded-[8px] border text-[11px] font-semibold ${
                drawConfig.active ? tileActiveClass : tileBaseClass
              }`}
            >
              {drawConfig.active ? 'Done Drawing' : 'Start Drawing'}
            </button>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <label className="relative w-8 h-8 rounded-[8px] border border-current/20 overflow-hidden cursor-pointer">
              <input
                type="color"
                value={drawConfig.color}
                onChange={(e) => setDrawConfig((d) => ({ ...d, color: e.target.value }))}
                className="absolute -inset-2 w-12 h-12 cursor-pointer opacity-0"
              />
              <span className="block w-full h-full" style={{ backgroundColor: drawConfig.color }} />
            </label>
            <label className="flex items-center gap-1.5 flex-1">
              <span className="opacity-75">Size ({drawConfig.size}px)</span>
              <input
                type="range"
                min={2}
                max={64}
                value={drawConfig.size}
                onChange={(e) => setDrawConfig((d) => ({ ...d, size: Number(e.target.value) }))}
                className="studio-slider flex-1"
              />
            </label>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setDrawConfig((d) => ({ ...d, neonGlow: !d.neonGlow }))}
              className={`min-h-[30px] px-2.5 rounded-[8px] border text-[11px] ${
                drawConfig.neonGlow ? tileActiveClass : tileBaseClass
              }`}
            >
              Neon Glow
            </button>
            <button
              type="button"
              onClick={() => setDrawConfig((d) => ({ ...d, dashed: !d.dashed }))}
              className={`min-h-[30px] px-2.5 rounded-[8px] border text-[11px] ${
                drawConfig.dashed ? tileActiveClass : tileBaseClass
              }`}
            >
              Dashed Line
            </button>
            <button
              type="button"
              onClick={() => setDrawConfig((d) => ({ ...d, fillInside: !d.fillInside }))}
              className={`min-h-[30px] px-2.5 rounded-[8px] border text-[11px] ${
                drawConfig.fillInside ? tileActiveClass : tileBaseClass
              }`}
            >
              Fill Inside
            </button>
          </div>
        </div>
      )}

      {/* 3. Selected Object / Image / Vector Inspector Tools */}
      {selectedLayer && selectedLayer.type !== 'text' && (
        <>
          <div className="pt-2 border-t border-current/10">
            <div className="tool-grid">
              {selectedLayer.type === 'image' && (
                <label
                  className={`flex flex-col items-center justify-center gap-1 min-h-[50px] p-1 rounded-[11px] border text-[10px] font-medium cursor-pointer ${tileBaseClass}`}
                >
                  <IconUpload size={15} />
                  <span>Replace</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => onImportImage(e, false, true)}
                  />
                </label>
              )}
              <button
                type="button"
                onClick={() => setActiveTool('obj-crop')}
                className={`flex flex-col items-center justify-center gap-1 min-h-[50px] p-1 rounded-[11px] border text-[10px] font-medium ${
                  activeTool === 'obj-crop' ? tileActiveClass : tileBaseClass
                }`}
              >
                <IconCrop size={15} />
                <span>Crop / Flip</span>
              </button>
              <button
                type="button"
                onClick={onDuplicateSelected}
                className={`flex flex-col items-center justify-center gap-1 min-h-[50px] p-1 rounded-[11px] border text-[10px] font-medium ${tileBaseClass}`}
              >
                <IconCopy size={15} />
                <span>Copy</span>
              </button>
              <button
                type="button"
                onClick={onDeleteSelected}
                className={`flex flex-col items-center justify-center gap-1 min-h-[50px] p-1 rounded-[11px] border text-[10px] font-medium text-red-400 ${tileBaseClass}`}
              >
                <IconTrash size={15} />
                <span>Delete</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTool('obj-pos')}
                className={`flex flex-col items-center justify-center gap-1 min-h-[50px] p-1 rounded-[11px] border text-[10px] font-medium ${
                  activeTool === 'obj-pos' ? tileActiveClass : tileBaseClass
                }`}
              >
                <IconMove size={15} />
                <span>Position</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTool('obj-align')}
                className={`flex flex-col items-center justify-center gap-1 min-h-[50px] p-1 rounded-[11px] border text-[10px] font-medium ${
                  activeTool === 'obj-align' ? tileActiveClass : tileBaseClass
                }`}
              >
                <IconTarget size={15} />
                <span>Align</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTool('obj-size')}
                className={`flex flex-col items-center justify-center gap-1 min-h-[50px] p-1 rounded-[11px] border text-[10px] font-medium ${
                  activeTool === 'obj-size' ? tileActiveClass : tileBaseClass
                }`}
              >
                <IconTextSize size={15} />
                <span>Rel. Size</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTool('obj-color')}
                className={`flex flex-col items-center justify-center gap-1 min-h-[50px] p-1 rounded-[11px] border text-[10px] font-medium ${
                  activeTool === 'obj-color' ? tileActiveClass : tileBaseClass
                }`}
              >
                <IconDroplet size={15} />
                <span>Color/Tint</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTool('obj-texture')}
                className={`flex flex-col items-center justify-center gap-1 min-h-[50px] p-1 rounded-[11px] border text-[10px] font-medium ${
                  activeTool === 'obj-texture' ? tileActiveClass : tileBaseClass
                }`}
              >
                <IconImage size={15} />
                <span>Texture</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTool('obj-filters')}
                className={`flex flex-col items-center justify-center gap-1 min-h-[50px] p-1 rounded-[11px] border text-[10px] font-medium ${
                  activeTool === 'obj-filters' ? tileActiveClass : tileBaseClass
                }`}
              >
                <IconSliders size={15} />
                <span>Color Adj</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTool('obj-stroke')}
                className={`flex flex-col items-center justify-center gap-1 min-h-[50px] p-1 rounded-[11px] border text-[10px] font-medium ${
                  activeTool === 'obj-stroke' ? tileActiveClass : tileBaseClass
                }`}
              >
                <IconStroke size={15} />
                <span>Stroke</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setDrawConfig((d) => ({ ...d, active: !d.active, mode: 'eraser' }));
                  setActiveTool('obj-eraser');
                }}
                className={`flex flex-col items-center justify-center gap-1 min-h-[50px] p-1 rounded-[11px] border text-[10px] font-medium ${
                  activeTool === 'obj-eraser' ? tileActiveClass : tileBaseClass
                }`}
              >
                <IconEraser size={15} />
                <span>Eraser</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTool('obj-chroma')}
                className={`flex flex-col items-center justify-center gap-1 min-h-[50px] p-1 rounded-[11px] border text-[10px] font-medium ${
                  activeTool === 'obj-chroma' ? tileActiveClass : tileBaseClass
                }`}
              >
                <IconEyedropper size={15} />
                <span>Erase Color</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTool('obj-mask')}
                className={`flex flex-col items-center justify-center gap-1 min-h-[50px] p-1 rounded-[11px] border text-[10px] font-medium ${
                  activeTool === 'obj-mask' ? tileActiveClass : tileBaseClass
                }`}
              >
                <IconMask size={15} />
                <span>Mask</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTool('obj-shadow')}
                className={`flex flex-col items-center justify-center gap-1 min-h-[50px] p-1 rounded-[11px] border text-[10px] font-medium ${
                  activeTool === 'obj-shadow' ? tileActiveClass : tileBaseClass
                }`}
              >
                <IconShadow size={15} />
                <span>Shadow</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTool('obj-emboss')}
                className={`flex flex-col items-center justify-center gap-1 min-h-[50px] p-1 rounded-[11px] border text-[10px] font-medium ${
                  activeTool === 'obj-emboss' ? tileActiveClass : tileBaseClass
                }`}
              >
                <IconEmboss size={15} />
                <span>Emboss</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTool('perspective')}
                className={`flex flex-col items-center justify-center gap-1 min-h-[50px] p-1 rounded-[11px] border text-[10px] font-medium ${
                  activeTool === 'perspective' ? tileActiveClass : tileBaseClass
                }`}
              >
                <IconPerspective size={15} />
                <span>Perspect.</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTool('obj-3d')}
                className={`flex flex-col items-center justify-center gap-1 min-h-[50px] p-1 rounded-[11px] border text-[10px] font-medium ${
                  activeTool === 'obj-3d' ? tileActiveClass : tileBaseClass
                }`}
              >
                <IconCube3D size={15} />
                <span>3D Shape</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTool('obj-blend')}
                className={`flex flex-col items-center justify-center gap-1 min-h-[50px] p-1 rounded-[11px] border text-[10px] font-medium ${
                  activeTool === 'obj-blend' ? tileActiveClass : tileBaseClass
                }`}
              >
                <IconLayers size={15} />
                <span>Blend</span>
              </button>
            </div>
          </div>

          {/* Sub-tool Controls for Active Object Tool */}
          <div className="flex flex-col gap-2 pt-2 border-t border-current/10 text-xs">
            {activeTool === 'bezier-edit' && selectedLayer.type === 'bezier' && (
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    onUpdateSelected((l) => {
                      const pts = l.bezierPoints || [];
                      const last = pts[pts.length - 1] || { x: 0, y: 0 };
                      return {
                        ...l,
                        bezierPoints: [
                          ...pts,
                          {
                            x: last.x + 60,
                            y: last.y - 40,
                            cp1x: last.x + 20,
                            cp1y: last.y - 60,
                            cp2x: last.x + 80,
                            cp2y: last.y - 20,
                          },
                        ],
                      };
                    }, true)
                  }
                  className={`min-h-[34px] px-2.5 rounded-[9px] border flex items-center gap-1 ${tileBaseClass}`}
                >
                  <IconPlus size={13} />
                  <span>Add Node</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onUpdateSelected((l) => ({
                      ...l,
                      bezierClosed: !l.bezierClosed,
                    }))
                  }
                  className={`min-h-[34px] px-2.5 rounded-[9px] border ${
                    selectedLayer.bezierClosed ? tileActiveClass : tileBaseClass
                  }`}
                >
                  {selectedLayer.bezierClosed ? 'Closed Path (Filled)' : 'Open Curve'}
                </button>
              </div>
            )}

            {activeTool === 'arrow-edit' && selectedLayer.type === 'arrow' && (
              <div className="flex flex-col gap-2">
                <div className="grid grid-cols-2 gap-2">
                  <label className="flex flex-col gap-1">
                    <span className="opacity-75">Start Head</span>
                    <select
                      value={selectedLayer.arrowStartHead || 'none'}
                      onChange={(e) =>
                        onUpdateSelected((l) => ({ ...l, arrowStartHead: e.target.value as ArrowHeadKind }))
                      }
                      className={`min-h-[34px] px-2 rounded-[9px] border ${tileBaseClass}`}
                    >
                      {ARROW_HEADS.map((ah) => (
                        <option key={ah.value} value={ah.value} className="text-slate-900">
                          {ah.label}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="flex flex-col gap-1">
                    <span className="opacity-75">End Head</span>
                    <select
                      value={selectedLayer.arrowEndHead || 'triangle'}
                      onChange={(e) =>
                        onUpdateSelected((l) => ({ ...l, arrowEndHead: e.target.value as ArrowHeadKind }))
                      }
                      className={`min-h-[34px] px-2 rounded-[9px] border ${tileBaseClass}`}
                    >
                      {ARROW_HEADS.map((ah) => (
                        <option key={ah.value} value={ah.value} className="text-slate-900">
                          {ah.label}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
                <label className="flex items-center justify-between gap-2">
                  <span className="opacity-80">Shaft Thickness ({selectedLayer.arrowShaftWidth || 18}px)</span>
                  <input
                    type="range"
                    min={4}
                    max={64}
                    value={selectedLayer.arrowShaftWidth || 18}
                    onChange={(e) => onUpdateSelected((l) => ({ ...l, arrowShaftWidth: Number(e.target.value) }))}
                    className="studio-slider w-40"
                  />
                </label>
              </div>
            )}

            {activeTool === 'obj-crop' && (
              <div className="flex flex-col gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => onUpdateSelected((l) => ({ ...l, flipH: !l.flipH }), true)}
                    className={`min-h-[34px] px-2.5 rounded-[9px] border flex items-center gap-1 ${
                      selectedLayer.flipH ? tileActiveClass : tileBaseClass
                    }`}
                  >
                    <IconFlipH size={14} />
                    <span>Flip H</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onUpdateSelected((l) => ({ ...l, flipV: !l.flipV }), true)}
                    className={`min-h-[34px] px-2.5 rounded-[9px] border flex items-center gap-1 ${
                      selectedLayer.flipV ? tileActiveClass : tileBaseClass
                    }`}
                  >
                    <IconFlipV size={14} />
                    <span>Flip V</span>
                  </button>
                </div>
                {selectedLayer.type === 'image' && (
                  <div className="flex flex-wrap items-center gap-1.5">
                    {(['none', 'circle', 'square', '4:5', '16:9'] as const).map((cs) => (
                      <button
                        key={cs}
                        type="button"
                        onClick={() => onUpdateSelected((l) => ({ ...l, cropShape: cs }), true)}
                        className={`min-h-[32px] px-2.5 rounded-[9px] border uppercase text-[10px] font-semibold ${
                          (selectedLayer.cropShape || 'none') === cs ? tileActiveClass : tileBaseClass
                        }`}
                      >
                        {cs === 'none' ? 'Full' : cs}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTool === 'obj-pos' && (
              <div className="flex flex-col gap-2">
                <label className="flex items-center justify-between gap-2">
                  <span className="opacity-80">Nudge ({nudgeStep}px)</span>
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
                    className={`min-h-[34px] rounded-[9px] border ${tileBaseClass}`}
                  >
                    Left
                  </button>
                  <button
                    type="button"
                    onClick={() => onUpdateSelected((l) => ({ ...l, x: l.x + nudgeStep }))}
                    className={`min-h-[34px] rounded-[9px] border ${tileBaseClass}`}
                  >
                    Right
                  </button>
                  <button
                    type="button"
                    onClick={() => onUpdateSelected((l) => ({ ...l, y: l.y - nudgeStep }))}
                    className={`min-h-[34px] rounded-[9px] border ${tileBaseClass}`}
                  >
                    Up
                  </button>
                  <button
                    type="button"
                    onClick={() => onUpdateSelected((l) => ({ ...l, y: l.y + nudgeStep }))}
                    className={`min-h-[34px] rounded-[9px] border ${tileBaseClass}`}
                  >
                    Down
                  </button>
                </div>
              </div>
            )}

            {activeTool === 'obj-align' && (
              <div className="grid grid-cols-3 gap-1.5">
                <button
                  type="button"
                  onClick={() => onUpdateSelected((l) => ({ ...l, x: l.width / 2 + 24 }), true)}
                  className={`min-h-[36px] rounded-[9px] border ${tileBaseClass}`}
                >
                  Left
                </button>
                <button
                  type="button"
                  onClick={() => onUpdateSelected((l) => ({ ...l, x: canvasW / 2 }), true)}
                  className={`min-h-[36px] rounded-[9px] border ${tileBaseClass}`}
                >
                  H-Center
                </button>
                <button
                  type="button"
                  onClick={() => onUpdateSelected((l) => ({ ...l, x: canvasW - l.width / 2 - 24 }), true)}
                  className={`min-h-[36px] rounded-[9px] border ${tileBaseClass}`}
                >
                  Right
                </button>
                <button
                  type="button"
                  onClick={() => onUpdateSelected((l) => ({ ...l, y: l.height / 2 + 24 }), true)}
                  className={`min-h-[36px] rounded-[9px] border ${tileBaseClass}`}
                >
                  Top
                </button>
                <button
                  type="button"
                  onClick={() => onUpdateSelected((l) => ({ ...l, y: canvasH / 2 }), true)}
                  className={`min-h-[36px] rounded-[9px] border ${tileBaseClass}`}
                >
                  V-Center
                </button>
                <button
                  type="button"
                  onClick={() => onUpdateSelected((l) => ({ ...l, y: canvasH - l.height / 2 - 24 }), true)}
                  className={`min-h-[36px] rounded-[9px] border ${tileBaseClass}`}
                >
                  Bottom
                </button>
              </div>
            )}

            {activeTool === 'obj-size' && (
              <div className="flex flex-col gap-2">
                <label className="flex items-center justify-between gap-2">
                  <span className="opacity-80">Width ({Math.round((selectedLayer.width / canvasW) * 100)}%)</span>
                  <input
                    type="range"
                    min={40}
                    max={canvasW * 1.2}
                    value={selectedLayer.width}
                    onChange={(e) => onUpdateSelected((l) => ({ ...l, width: Number(e.target.value) }))}
                    className="studio-slider w-40"
                  />
                </label>
                <label className="flex items-center justify-between gap-2">
                  <span className="opacity-80">Height ({Math.round((selectedLayer.height / canvasH) * 100)}%)</span>
                  <input
                    type="range"
                    min={40}
                    max={canvasH * 1.2}
                    value={selectedLayer.height}
                    onChange={(e) => onUpdateSelected((l) => ({ ...l, height: Number(e.target.value) }))}
                    className="studio-slider w-40"
                  />
                </label>
                <label className="flex items-center justify-between gap-2">
                  <span className="opacity-80">Opacity ({Math.round(selectedLayer.opacity * 100)}%)</span>
                  <input
                    type="range"
                    min={0.05}
                    max={1}
                    step={0.05}
                    value={selectedLayer.opacity}
                    onChange={(e) => onUpdateSelected((l) => ({ ...l, opacity: Number(e.target.value) }))}
                    className="studio-slider w-40"
                  />
                </label>
              </div>
            )}

            {activeTool === 'obj-color' && (
              <div className="flex flex-col gap-2">
                {selectedLayer.type === 'image' ? (
                  <div className="flex items-center gap-2">
                    <label className="relative w-9 h-9 rounded-[9px] border border-current/20 overflow-hidden cursor-pointer">
                      <input
                        type="color"
                        value={selectedLayer.colorTint || '#3B82F6'}
                        onChange={(e) => onUpdateSelected((l) => ({ ...l, colorTint: e.target.value }))}
                        className="absolute -inset-2 w-12 h-12 cursor-pointer opacity-0"
                      />
                      <span
                        className="block w-full h-full"
                        style={{ backgroundColor: selectedLayer.colorTint || '#3B82F6' }}
                      />
                    </label>
                    <label className="flex items-center justify-between gap-2 flex-1">
                      <span className="opacity-80">
                        Color Tint ({Math.round((selectedLayer.colorTintAlpha || 0) * 100)}%)
                      </span>
                      <input
                        type="range"
                        min={0}
                        max={1}
                        step={0.05}
                        value={selectedLayer.colorTintAlpha || 0}
                        onChange={(e) => onUpdateSelected((l) => ({ ...l, colorTintAlpha: Number(e.target.value) }))}
                        className="studio-slider flex-1"
                      />
                    </label>
                  </div>
                ) : (
                  <>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => onUpdateSelected((l) => ({ ...l, fillType: 'solid' }))}
                        className={`min-h-[32px] px-2.5 rounded-[9px] border ${
                          selectedLayer.fillType === 'solid' ? tileActiveClass : tileBaseClass
                        }`}
                      >
                        Solid
                      </button>
                      <button
                        type="button"
                        onClick={() => onUpdateSelected((l) => ({ ...l, fillType: 'gradient' }))}
                        className={`min-h-[32px] px-2.5 rounded-[9px] border ${
                          selectedLayer.fillType === 'gradient' ? tileActiveClass : tileBaseClass
                        }`}
                      >
                        Gradient
                      </button>
                      <label className="relative w-8 h-8 rounded-[8px] border border-current/20 overflow-hidden cursor-pointer ml-auto">
                        <input
                          type="color"
                          value={selectedLayer.fill}
                          onChange={(e) => onUpdateSelected((l) => ({ ...l, fill: e.target.value }))}
                          className="absolute -inset-2 w-12 h-12 cursor-pointer opacity-0"
                        />
                        <span className="block w-full h-full" style={{ backgroundColor: selectedLayer.fill }} />
                      </label>
                    </div>
                    {selectedLayer.fillType === 'gradient' && (
                      <GradientEditor
                        gradient={selectedLayer.fillGradient}
                        onChange={(g) => onUpdateSelected((l) => ({ ...l, fillGradient: g }))}
                        darkDock={darkDock}
                      />
                    )}
                  </>
                )}
              </div>
            )}

            {activeTool === 'obj-texture' && (
              <div className="flex flex-col gap-2">
                <label className="min-h-[36px] px-3 py-1.5 rounded-[10px] bg-blue-600 text-white font-semibold cursor-pointer flex items-center gap-1.5 self-start">
                  <IconUpload size={14} />
                  <span>Upload Texture Pattern</span>
                  <input type="file" accept="image/*" className="hidden" onChange={handleTextureUpload} />
                </label>
                <label className="flex items-center justify-between gap-2">
                  <span className="opacity-80">Scale ({selectedLayer.textureScale || 100}%)</span>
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

            {activeTool === 'obj-filters' && (
              <div className="flex flex-col gap-1.5 max-h-44 overflow-y-auto studio-scroll pr-1">
                {(
                  [
                    ['brightness', 'Brightness', -100, 100],
                    ['contrast', 'Contrast', -100, 100],
                    ['exposure', 'Exposure', -100, 100],
                    ['highlights', 'Highlights', -100, 100],
                    ['shadows', 'Shadows', -100, 100],
                    ['hue', 'Hue', -180, 180],
                    ['saturation', 'Saturation', -100, 100],
                    ['warmth', 'Warmth', -100, 100],
                    ['blur', 'Gaussian Blur', 0, 30],
                  ] as [keyof LayerItem['adjustments'], string, number, number][]
                ).map(([key, lbl, min, max]) => (
                  <label key={key} className="flex items-center justify-between gap-2 min-h-[28px]">
                    <span className="opacity-80">
                      {lbl} ({Number(selectedLayer.adjustments?.[key] || 0)})
                    </span>
                    <input
                      type="range"
                      min={min}
                      max={max}
                      value={Number(selectedLayer.adjustments?.[key] || 0)}
                      onChange={(e) =>
                        onUpdateSelected((l) => ({
                          ...l,
                          adjustments: { ...l.adjustments, [key]: Number(e.target.value) },
                        }))
                      }
                      className="studio-slider w-36"
                    />
                  </label>
                ))}
              </div>
            )}

            {activeTool === 'obj-stroke' && (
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
                  <span className="opacity-80">Stroke Width ({selectedLayer.strokeWidth}px)</span>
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
            )}

            {activeTool === 'obj-eraser' && (
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-blue-400">
                    {drawConfig.active && drawConfig.mode === 'eraser'
                      ? 'Brush Eraser Active (Drag on layer)'
                      : 'Manual Brush Eraser'}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setDrawConfig((d) => ({
                        ...d,
                        active: !(d.active && d.mode === 'eraser'),
                        mode: 'eraser',
                      }))
                    }
                    className={`min-h-[30px] px-2.5 rounded-[8px] border font-semibold ${
                      drawConfig.active && drawConfig.mode === 'eraser' ? tileActiveClass : tileBaseClass
                    }`}
                  >
                    {drawConfig.active && drawConfig.mode === 'eraser' ? 'Stop Erasing' : 'Enable Eraser'}
                  </button>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="opacity-80">Eraser Size ({drawConfig.size}px)</span>
                  <input
                    type="range"
                    min={6}
                    max={80}
                    value={drawConfig.size}
                    onChange={(e) => setDrawConfig((d) => ({ ...d, size: Number(e.target.value) }))}
                    className="studio-slider w-36"
                  />
                  <button
                    type="button"
                    onClick={() => onUpdateSelected((l) => ({ ...l, eraserStrokes: [] }), true)}
                    className={`min-h-[30px] px-2 rounded-[8px] border ${tileBaseClass}`}
                  >
                    Restore
                  </button>
                </div>
              </div>
            )}

            {activeTool === 'obj-chroma' && (
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="font-medium">Erase Color / Chroma Key</span>
                  <input
                    type="checkbox"
                    checked={Boolean(selectedLayer.adjustments?.chromaKeyEnabled)}
                    onChange={(e) =>
                      onUpdateSelected(
                        (l) => ({
                          ...l,
                          adjustments: { ...l.adjustments, chromaKeyEnabled: e.target.checked },
                        }),
                        true
                      )
                    }
                    className="w-4 h-4 accent-blue-600"
                  />
                </div>
                {selectedLayer.adjustments?.chromaKeyEnabled && (
                  <>
                    <div className="flex items-center gap-2">
                      <label className="relative w-8 h-8 rounded-[8px] border border-current/20 overflow-hidden cursor-pointer">
                        <input
                          type="color"
                          value={selectedLayer.adjustments.chromaColor || '#00FF00'}
                          onChange={(e) =>
                            onUpdateSelected((l) => ({
                              ...l,
                              adjustments: { ...l.adjustments, chromaColor: e.target.value },
                            }))
                          }
                          className="absolute -inset-2 w-12 h-12 cursor-pointer opacity-0"
                        />
                        <span
                          className="block w-full h-full"
                          style={{ backgroundColor: selectedLayer.adjustments.chromaColor || '#00FF00' }}
                        />
                      </label>
                      <button
                        type="button"
                        onClick={() =>
                          setEyedropperTarget(eyedropperTarget === 'chroma' ? null : 'chroma')
                        }
                        className={`min-h-[32px] px-2.5 rounded-[8px] border flex items-center gap-1 ${
                          eyedropperTarget === 'chroma' ? tileActiveClass : tileBaseClass
                        }`}
                      >
                        <IconEyedropper size={13} />
                        <span>Pick Key Color on Canvas</span>
                      </button>
                    </div>
                    <label className="flex items-center justify-between gap-2">
                      <span className="opacity-80">Tolerance ({selectedLayer.adjustments.chromaTolerance})</span>
                      <input
                        type="range"
                        min={2}
                        max={85}
                        value={selectedLayer.adjustments.chromaTolerance}
                        onChange={(e) =>
                          onUpdateSelected((l) => ({
                            ...l,
                            adjustments: { ...l.adjustments, chromaTolerance: Number(e.target.value) },
                          }))
                        }
                        className="studio-slider w-40"
                      />
                    </label>
                    <label className="flex items-center justify-between gap-2">
                      <span className="opacity-80">Smooth Edges ({selectedLayer.adjustments.chromaSmooth})</span>
                      <input
                        type="range"
                        min={0}
                        max={30}
                        value={selectedLayer.adjustments.chromaSmooth}
                        onChange={(e) =>
                          onUpdateSelected((l) => ({
                            ...l,
                            adjustments: { ...l.adjustments, chromaSmooth: Number(e.target.value) },
                          }))
                        }
                        className="studio-slider w-40"
                      />
                    </label>
                  </>
                )}
              </div>
            )}

            {activeTool === 'obj-mask' && (
              <div className="flex items-center justify-between gap-2">
                <span className="font-medium">Bezier Clipping Mask</span>
                <input
                  type="checkbox"
                  checked={selectedLayer.maskEnabled}
                  onChange={(e) => onUpdateSelected((l) => ({ ...l, maskEnabled: e.target.checked }), true)}
                  className="w-4 h-4 accent-blue-600"
                />
                {selectedLayer.maskEnabled && (
                  <button
                    type="button"
                    onClick={() =>
                      onUpdateSelected((l) => ({ ...l, maskMode: l.maskMode === 'in' ? 'out' : 'in' }))
                    }
                    className={`min-h-[30px] px-2.5 rounded-[8px] border ${tileActiveClass}`}
                  >
                    Mode: {selectedLayer.maskMode.toUpperCase()}
                  </button>
                )}
              </div>
            )}

            {activeTool === 'obj-shadow' && (
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="font-medium">Drop Shadow</span>
                  <input
                    type="checkbox"
                    checked={selectedLayer.shadowEnabled}
                    onChange={(e) => onUpdateSelected((l) => ({ ...l, shadowEnabled: e.target.checked }), true)}
                    className="w-4 h-4 accent-blue-600"
                  />
                </div>
                {selectedLayer.shadowEnabled && (
                  <label className="flex items-center justify-between gap-2">
                    <span className="opacity-80">Blur ({selectedLayer.shadowBlur})</span>
                    <input
                      type="range"
                      min={0}
                      max={60}
                      value={selectedLayer.shadowBlur}
                      onChange={(e) => onUpdateSelected((l) => ({ ...l, shadowBlur: Number(e.target.value) }))}
                      className="studio-slider w-40"
                    />
                  </label>
                )}
              </div>
            )}

            {activeTool === 'obj-emboss' && (
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="font-medium">Bevel Emboss</span>
                  <input
                    type="checkbox"
                    checked={selectedLayer.embossEnabled}
                    onChange={(e) => onUpdateSelected((l) => ({ ...l, embossEnabled: e.target.checked }), true)}
                    className="w-4 h-4 accent-blue-600"
                  />
                </div>
                {selectedLayer.embossEnabled && (
                  <label className="flex items-center justify-between gap-2">
                    <span className="opacity-80">Bevel ({selectedLayer.embossBevel})</span>
                    <input
                      type="range"
                      min={1}
                      max={20}
                      value={selectedLayer.embossBevel}
                      onChange={(e) => onUpdateSelected((l) => ({ ...l, embossBevel: Number(e.target.value) }))}
                      className="studio-slider w-40"
                    />
                  </label>
                )}
              </div>
            )}

            {activeTool === 'obj-3d' && (
              <div className="flex flex-col gap-2">
                <label className="flex items-center justify-between gap-2">
                  <span className="opacity-80">3D Extrude Depth ({selectedLayer.depth3d || 0})</span>
                  <input
                    type="range"
                    min={0}
                    max={40}
                    value={selectedLayer.depth3d || 0}
                    onChange={(e) => onUpdateSelected((l) => ({ ...l, depth3d: Number(e.target.value) }))}
                    className="studio-slider w-40"
                  />
                </label>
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
              </div>
            )}

            {activeTool === 'obj-blend' && (
              <div className="flex items-center justify-between gap-2">
                <span className="opacity-80">Layer Blend Mode</span>
                <select
                  value={selectedLayer.blendMode || 'source-over'}
                  onChange={(e) =>
                    onUpdateSelected((l) => ({ ...l, blendMode: e.target.value as BlendMode }), true)
                  }
                  className={`min-h-[34px] px-2.5 rounded-[9px] border ${tileBaseClass}`}
                >
                  {BLEND_MODES.map((bm) => (
                    <option key={bm.value} value={bm.value} className="text-slate-900">
                      {bm.label}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
};
