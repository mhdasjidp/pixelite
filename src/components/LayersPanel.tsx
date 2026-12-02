import React, { useState } from 'react';
import { BLEND_MODES, BlendMode, LayerItem } from '../types';
import {
  IconBringFront,
  IconClose,
  IconCopy,
  IconEdit,
  IconEye,
  IconEyeOff,
  IconGroup,
  IconImage,
  IconLayers,
  IconLock,
  IconMerge,
  IconPenTool,
  IconSendBack,
  IconShapes,
  IconTrash,
  IconType,
  IconUnlock,
} from '../Icons';

interface LayersPanelProps {
  layers: LayerItem[];
  selectedId: string | null;
  multiSelectedIds: string[];
  darkDock: boolean;
  onSelect: (id: string) => void;
  onToggleMultiSelect: (id: string) => void;
  onClose: () => void;
  onToggleVisible: (id: string) => void;
  onToggleLocked: (id: string) => void;
  onDuplicate: (id: string) => void;
  onDelete: (id: string) => void;
  onReorder: (fromIndex: number, toIndex: number) => void;
  onChangeBlendMode: (id: string, mode: BlendMode) => void;
  onMergeSelected: () => void;
  onGroupSelected: () => void;
  onQuickEdit: (layer: LayerItem) => void;
}

export const LayersPanel: React.FC<LayersPanelProps> = ({
  layers,
  selectedId,
  multiSelectedIds,
  darkDock,
  onSelect,
  onToggleMultiSelect,
  onClose,
  onToggleVisible,
  onToggleLocked,
  onDuplicate,
  onDelete,
  onReorder,
  onChangeBlendMode,
  onMergeSelected,
  onGroupSelected,
  onQuickEdit,
}) => {
  const [dragIdx, setDragIdx] = useState<number | null>(null);
  const selectedLayer = layers.find((l) => l.id === selectedId) || null;

  const glassClass = darkDock ? 'glass-dark text-slate-100' : 'glass-light text-slate-800';
  const tileBaseClass = darkDock
    ? 'bg-white/[0.04] hover:bg-white/[0.08] border-white/[0.08] text-slate-200'
    : 'bg-slate-900/[0.03] hover:bg-slate-900/[0.07] border-black/[0.08] text-slate-700';
  const tileActiveClass = darkDock
    ? 'bg-blue-600/20 border-blue-500/70 text-blue-300 ring-1 ring-blue-500/40'
    : 'bg-blue-600/12 border-blue-600/70 text-blue-700 ring-1 ring-blue-600/30';

  return (
    <div
      className={`absolute right-2.5 top-2.5 bottom-2.5 w-80 max-w-[90vw] rounded-2xl border p-3.5 flex flex-col z-30 shadow-2xl ${glassClass}`}
    >
      {/* Header */}
      <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-current/10">
        <div className="flex items-center gap-2">
          <IconLayers size={16} className="text-blue-400" />
          <h3 className="text-xs font-bold tracking-wide uppercase">Pro Layers ({layers.length})</h3>
        </div>
        <button
          type="button"
          onClick={onClose}
          className={`min-h-[34px] min-w-[34px] flex items-center justify-center rounded-[10px] border transition ${tileBaseClass}`}
          title="Close Layers Panel"
        >
          <IconClose size={15} />
        </button>
      </div>

      {/* Multi-Select & Merge / Group Toolbar */}
      <div className="flex items-center justify-between gap-1.5 mb-2.5">
        <button
          type="button"
          disabled={multiSelectedIds.length < 2}
          onClick={onMergeSelected}
          className={`flex-1 min-h-[36px] px-2.5 py-1 rounded-[10px] border text-[11px] font-semibold flex items-center justify-center gap-1.5 disabled:opacity-35 transition ${tileBaseClass}`}
          title="Flatten & Merge Checked Layers into One Raster Layer"
        >
          <IconMerge size={14} />
          <span>Merge ({multiSelectedIds.length})</span>
        </button>
        <button
          type="button"
          disabled={multiSelectedIds.length < 2}
          onClick={onGroupSelected}
          className={`flex-1 min-h-[36px] px-2.5 py-1 rounded-[10px] border text-[11px] font-semibold flex items-center justify-center gap-1.5 disabled:opacity-35 transition ${tileBaseClass}`}
          title="Group / Ungroup Checked Layers"
        >
          <IconGroup size={14} />
          <span>Group</span>
        </button>
      </div>

      {/* Active Layer Blend Mode Selector */}
      {selectedLayer && (
        <div className="flex items-center justify-between gap-2 mb-2.5 px-2.5 py-1.5 rounded-[10px] border border-current/10 bg-current/[0.03]">
          <span className="text-[11px] font-medium opacity-75">Blend Mode</span>
          <select
            value={selectedLayer.blendMode || 'source-over'}
            onChange={(e) => onChangeBlendMode(selectedLayer.id, e.target.value as BlendMode)}
            className={`min-h-[30px] px-2 py-0.5 rounded-[8px] border text-xs font-medium outline-none ${
              darkDock ? 'bg-slate-900 border-white/15 text-white' : 'bg-white border-black/15 text-slate-800'
            }`}
          >
            {BLEND_MODES.map((bm) => (
              <option key={bm.value} value={bm.value}>
                {bm.label}
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Draggable Layer Stack List (Top of stack = highest index) */}
      <div className="flex-1 overflow-y-auto studio-scroll flex flex-col gap-2 pr-0.5">
        {[...layers].reverse().map((l, revIdx) => {
          const actualIdx = layers.length - 1 - revIdx;
          const isChecked = multiSelectedIds.includes(l.id);
          return (
            <div
              key={l.id}
              draggable
              onDragStart={() => setDragIdx(actualIdx)}
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => {
                if (dragIdx !== null && dragIdx !== actualIdx) {
                  onReorder(dragIdx, actualIdx);
                }
                setDragIdx(null);
              }}
              onClick={() => onSelect(l.id)}
              className={`flex flex-col gap-1.5 p-2 rounded-[12px] cursor-pointer border transition ${
                l.id === selectedId ? tileActiveClass : tileBaseClass
              }`}
            >
              <div className="flex items-center justify-between gap-1.5">
                <div className="flex items-center gap-2 min-w-0">
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={(e) => {
                      e.stopPropagation();
                      onToggleMultiSelect(l.id);
                    }}
                    onClick={(e) => e.stopPropagation()}
                    className="w-3.5 h-3.5 rounded accent-blue-600 cursor-pointer shrink-0"
                    title="Select for Merge or Group"
                  />
                  {l.type === 'text' ? (
                    <IconType size={14} className="opacity-75" />
                  ) : l.type === 'shape' || l.type === 'sticker' ? (
                    <IconShapes size={14} className="opacity-75" />
                  ) : l.type === 'bezier' || l.type === 'drawing' ? (
                    <IconPenTool size={14} className="opacity-75" />
                  ) : (
                    <IconImage size={14} className="opacity-75" />
                  )}
                  <span className="text-xs font-medium truncate max-w-[115px]">{l.name}</span>
                  {l.groupId && (
                    <span className="px-1.5 py-0.5 rounded bg-blue-500/20 text-blue-400 text-[9px] font-semibold">
                      GRP
                    </span>
                  )}
                </div>

                {/* Visibility & Lock */}
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleVisible(l.id);
                    }}
                    className={`min-h-[30px] min-w-[30px] flex items-center justify-center rounded-lg border transition ${tileBaseClass}`}
                    title={l.visible ? 'Hide Layer' : 'Show Layer'}
                  >
                    {l.visible ? <IconEye size={13} /> : <IconEyeOff size={13} className="opacity-45" />}
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleLocked(l.id);
                    }}
                    className={`min-h-[30px] min-w-[30px] flex items-center justify-center rounded-lg border transition ${tileBaseClass}`}
                    title={l.locked ? 'Unlock Layer' : 'Lock Layer'}
                  >
                    {l.locked ? (
                      <IconLock size={13} className="text-amber-400" />
                    ) : (
                      <IconUnlock size={13} className="opacity-55" />
                    )}
                  </button>
                </div>
              </div>

              {/* Layer Quick Actions Row (Reorder Up/Down, Quick Edit, Duplicate, Delete) */}
              <div className="flex items-center justify-between pt-1 border-t border-current/10 text-[10px]">
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    disabled={actualIdx === layers.length - 1}
                    onClick={(e) => {
                      e.stopPropagation();
                      onReorder(actualIdx, actualIdx + 1);
                    }}
                    className={`min-h-[26px] px-1.5 rounded border disabled:opacity-30 flex items-center gap-0.5 ${tileBaseClass}`}
                    title="Move Up"
                  >
                    <IconBringFront size={12} />
                  </button>
                  <button
                    type="button"
                    disabled={actualIdx === 0}
                    onClick={(e) => {
                      e.stopPropagation();
                      onReorder(actualIdx, actualIdx - 1);
                    }}
                    className={`min-h-[26px] px-1.5 rounded border disabled:opacity-30 flex items-center gap-0.5 ${tileBaseClass}`}
                    title="Move Down"
                  >
                    <IconSendBack size={12} />
                  </button>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onQuickEdit(l);
                    }}
                    className={`min-h-[26px] px-2 rounded border flex items-center gap-1 ${tileBaseClass}`}
                    title="Quick Edit Layer"
                  >
                    <IconEdit size={11} />
                    <span>Edit</span>
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onDuplicate(l.id);
                    }}
                    className={`min-h-[26px] px-1.5 rounded border flex items-center ${tileBaseClass}`}
                    title="Duplicate Layer"
                  >
                    <IconCopy size={11} />
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onDelete(l.id);
                    }}
                    className="min-h-[26px] px-1.5 rounded border border-red-500/30 bg-red-500/10 text-red-400 flex items-center"
                    title="Delete Layer"
                  >
                    <IconTrash size={11} />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
