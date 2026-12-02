import React, { useEffect, useRef, useState, useCallback } from 'react';
import {
  IconPlus,
  IconType,
  IconShapes,
  IconImage,
  IconDownload,
  IconQuote,
  IconRefreshCw,
  IconSun,
  IconMoon,
  IconTrash,
  IconCopy,
  IconUndo,
  IconRedo,
  IconZoom,
  IconGrid,
  IconLayers,
  IconEdit,
  IconPalette,
  IconBringFront,
  IconSendBack,
  IconTextSize,
  IconDroplet,
  IconFontFamily,
  IconBoldStyle,
  IconItalicStyle,
  IconStroke,
  IconCube3D,
  IconSquare,
  IconCircle,
  IconTriangle,
  IconStar,
  IconHeart,
  IconTransparency,
  IconGradient,
  IconSparkles,
  IconSliders,
  IconCanvasFrame,
  IconEye,
  IconEyeOff,
  IconLock,
  IconUnlock,
  IconClose,
  IconChevronDown,
  IconChevronUp,
  IconUpload,
  IconAlignLeft,
  IconAlignCenter,
  IconAlignRight,
} from './Icons';

declare const __APP_BUILD_ID__: string;

type LayerType = 'text' | 'shape' | 'image' | 'sticker';
type DockTab = 'presets' | 'text' | 'objects' | 'canvas' | 'filters';

interface LayerItem {
  id: string;
  name: string;
  type: LayerType;
  visible: boolean;
  locked: boolean;
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
  opacity: number;
  fill: string;
  strokeColor: string;
  strokeWidth: number;
  shadowEnabled: boolean;
  shadowColor: string;
  shadowBlur: number;
  shadowOffsetX: number;
  shadowOffsetY: number;
  // Text specific
  text?: string;
  fontFamily?: string;
  fontSize?: number;
  bold?: boolean;
  italic?: boolean;
  underline?: boolean;
  align?: 'left' | 'center' | 'right';
  letterSpacing?: number;
  lineSpacing?: number;
  bgEnabled?: boolean;
  bgColor?: string;
  bgRadius?: number;
  depth3d?: number;
  depthColor?: string;
  // Shape specific
  shapeKind?: 'rect' | 'rounded' | 'circle' | 'star' | 'triangle' | 'heart';
  // Image specific
  imageDataUrl?: string;
}

interface BuiltInFont {
  id: string;
  label: string;
  family: string;
  category: 'Latin' | 'Malayalam' | 'Arabic';
}

const BUILT_IN_FONTS: BuiltInFont[] = [
  { id: 'montserrat', label: 'Montserrat', family: 'Montserrat', category: 'Latin' },
  { id: 'inter', label: 'Inter', family: 'Inter', category: 'Latin' },
  { id: 'roboto', label: 'Roboto', family: 'Roboto', category: 'Latin' },
  { id: 'oswald', label: 'Oswald', family: 'Oswald', category: 'Latin' },
  { id: 'bebas_neue', label: 'Bebas Neue', family: 'Bebas Neue', category: 'Latin' },
  { id: 'anton', label: 'Anton', family: 'Anton', category: 'Latin' },
  { id: 'bangers', label: 'Bangers', family: 'Bangers', category: 'Latin' },
  { id: 'playfair', label: 'Playfair Display', family: 'Playfair Display', category: 'Latin' },
  { id: 'pacifico', label: 'Pacifico', family: 'Pacifico', category: 'Latin' },
  { id: 'lobster', label: 'Lobster', family: 'Lobster', category: 'Latin' },
  { id: 'dancing', label: 'Dancing Script', family: 'Dancing Script', category: 'Latin' },
  { id: 'jetbrains', label: 'JetBrains Mono', family: 'JetBrains Mono', category: 'Latin' },
  { id: 'noto_sans_ml', label: 'Noto Sans Malayalam', family: 'Noto Sans Malayalam', category: 'Malayalam' },
  { id: 'noto_serif_ml', label: 'Noto Serif Malayalam', family: 'Noto Serif Malayalam', category: 'Malayalam' },
  { id: 'gayathri', label: 'Gayathri', family: 'Gayathri', category: 'Malayalam' },
  { id: 'chilanka', label: 'Chilanka', family: 'Chilanka', category: 'Malayalam' },
  { id: 'cairo', label: 'Cairo', family: 'Cairo', category: 'Arabic' },
  { id: 'amiri', label: 'Amiri', family: 'Amiri', category: 'Arabic' },
  { id: 'reem_kufi', label: 'Reem Kufi', family: 'Reem Kufi', category: 'Arabic' },
  { id: 'aref_ruqaa', label: 'Aref Ruqaa', family: 'Aref Ruqaa', category: 'Arabic' },
];

const QUOTES = [
  { text: 'Creativity takes courage.', author: 'Henri Matisse' },
  { text: 'Design is intelligence made visible.', author: 'Alina Wheeler' },
  { text: 'Simplicity is the ultimate sophistication.', author: 'Leonardo da Vinci' },
  { text: 'La créativité demande du courage.', author: 'Henri Matisse' },
];

const RTL_REGEX = /[\u0591-\u07FF\uFB1D-\uFDFD\uFE70-\uFEFC]/;

type DragMode = 'none' | 'move' | 'scale' | 'width' | 'rotate';

export default function App() {
  const [canvasW, setCanvasW] = useState(1080);
  const [canvasH, setCanvasH] = useState(1080);
  const [bgMode, setBgMode] = useState<'color' | 'transparent' | 'gradient' | 'image'>('color');
  const [bgColor, setBgColor] = useState('#FFFFFF');
  const [bgColor2, setBgColor2] = useState('#FFFFFF');
  const [bgImage, setBgImage] = useState<string | null>(null);

  const [layers, setLayers] = useState<LayerItem[]>([
    {
      id: 'layer-1',
      name: 'New Text',
      type: 'text',
      visible: true,
      locked: false,
      x: 540,
      y: 540,
      width: 720,
      height: 180,
      rotation: 0,
      opacity: 1,
      fill: '#212121',
      strokeColor: '#000000',
      strokeWidth: 0,
      shadowEnabled: false,
      shadowColor: 'rgba(0,0,0,0.65)',
      shadowBlur: 14,
      shadowOffsetX: 4,
      shadowOffsetY: 6,
      text: 'New Text',
      fontFamily: 'Montserrat',
      fontSize: 92,
      bold: false,
      italic: false,
      underline: false,
      align: 'center',
      letterSpacing: 0,
      lineSpacing: 1.2,
      bgEnabled: false,
      bgColor: '#2563EB',
      bgRadius: 16,
      depth3d: 0,
      depthColor: '#1E3A8A',
    },
  ]);

  const [selectedId, setSelectedId] = useState<string | null>('layer-1');
  const [activeTab, setActiveTab] = useState<DockTab>('text');
  const [activeTool, setActiveTool] = useState<string>('edit');
  const [darkDock, setDarkDock] = useState(true);
  const [drawerCollapsed, setDrawerCollapsed] = useState(false);
  const [zoomLock, setZoomLock] = useState(false);
  const [zoomScale, setZoomScale] = useState(1);
  const [panOffset, setPanOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [showGrid, setShowGrid] = useState(false);
  const [showLayers, setShowLayers] = useState(false);
  const [showExportModal, setShowExportModal] = useState(false);
  const [showQuotesModal, setShowQuotesModal] = useState(false);
  const [customWInput, setCustomWInput] = useState('1080');
  const [customHInput, setCustomHInput] = useState('1080');
  const [customFonts, setCustomFonts] = useState<BuiltInFont[]>([]);
  const [fontFilter, setFontFilter] = useState<'All' | 'Malayalam' | 'Arabic' | 'Latin'>('All');

  const [undoStack, setUndoStack] = useState<LayerItem[][]>([]);
  const [redoStack, setRedoStack] = useState<LayerItem[][]>([]);
  const [updateAvailable, setUpdateAvailable] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const pasteboardRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [fitSize, setFitSize] = useState<{ w: number; h: number }>({ w: 360, h: 360 });

  const imageCacheRef = useRef<Record<string, HTMLImageElement>>({});
  const dragStateRef = useRef<{
    mode: DragMode;
    layerId: string | null;
    startX: number;
    startY: number;
    origX: number;
    origY: number;
    origW: number;
    origH: number;
    origFontSize: number;
    origRot: number;
  }>({
    mode: 'none',
    layerId: null,
    startX: 0,
    startY: 0,
    origX: 0,
    origY: 0,
    origW: 0,
    origH: 0,
    origFontSize: 80,
    origRot: 0,
  });

  const selectedLayer = layers.find((l) => l.id === selectedId) || null;

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 2600);
  };

  // --- Auto-fit and center canvas whenever pasteboard or inspector drawer resizes ---
  const recomputeCanvasFit = useCallback(() => {
    const el = pasteboardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pad = rect.width < 640 ? 18 : 28;
    const availW = Math.max(120, rect.width - pad * 2);
    const availH = Math.max(120, rect.height - pad * 2);
    const scale = Math.min(availW / Math.max(1, canvasW), availH / Math.max(1, canvasH));
    setFitSize({
      w: Math.round(canvasW * scale),
      h: Math.round(canvasH * scale),
    });
  }, [canvasW, canvasH]);

  useEffect(() => {
    recomputeCanvasFit();
    const timer = setTimeout(recomputeCanvasFit, 240);
    const el = pasteboardRef.current;
    if (!el || typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', recomputeCanvasFit);
      return () => {
        clearTimeout(timer);
        window.removeEventListener('resize', recomputeCanvasFit);
      };
    }
    const ro = new ResizeObserver(() => recomputeCanvasFit());
    ro.observe(el);
    window.addEventListener('orientationchange', recomputeCanvasFit);
    return () => {
      clearTimeout(timer);
      ro.disconnect();
      window.removeEventListener('orientationchange', recomputeCanvasFit);
    };
  }, [recomputeCanvasFit, drawerCollapsed]);

  // --- Version Check on Load & Visibility Change ---
  const checkForUpdate = useCallback(async () => {
    try {
      const currentBuildId = typeof __APP_BUILD_ID__ !== 'undefined' ? __APP_BUILD_ID__ : '';
      const res = await fetch('./version.json?t=' + Date.now(), { cache: 'no-store' });
      if (!res.ok) return;
      const data = await res.json();
      if (data && data.buildId && currentBuildId && String(data.buildId) !== String(currentBuildId)) {
        setUpdateAvailable(true);
      }
    } catch {
      // Ignore offline fetch failure
    }
  }, []);

  useEffect(() => {
    checkForUpdate();
    const onVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        checkForUpdate();
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);
    window.addEventListener('focus', checkForUpdate);
    return () => {
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('focus', checkForUpdate);
    };
  }, [checkForUpdate]);

  const handleUpdateClick = async () => {
    try {
      if ('serviceWorker' in navigator) {
        const registrations = await navigator.serviceWorker.getRegistrations();
        await Promise.all(registrations.map((reg) => reg.unregister()));
      }
      if ('caches' in window) {
        const keys = await caches.keys();
        await Promise.all(keys.map((key) => caches.delete(key)));
      }
    } catch {
      // Proceed to reload even if cache clear throws
    }
    window.location.reload();
  };

  const pushUndo = (prevLayers: LayerItem[]) => {
    setUndoStack((s) => [...s.slice(-30), prevLayers]);
    setRedoStack([]);
  };

  const updateSelected = (updater: (l: LayerItem) => LayerItem, recordUndo = false) => {
    if (!selectedId) return;
    if (recordUndo) pushUndo(layers);
    setLayers((prev) => prev.map((l) => (l.id === selectedId ? updater(l) : l)));
  };

  const bringToFront = () => {
    if (!selectedId) return;
    pushUndo(layers);
    setLayers((prev) => {
      const target = prev.find((l) => l.id === selectedId);
      if (!target) return prev;
      return [...prev.filter((l) => l.id !== selectedId), target];
    });
  };

  const sendToBack = () => {
    if (!selectedId) return;
    pushUndo(layers);
    setLayers((prev) => {
      const target = prev.find((l) => l.id === selectedId);
      if (!target) return prev;
      return [target, ...prev.filter((l) => l.id !== selectedId)];
    });
  };

  // --- High-DPI Canvas Render Loop (Strictly clipped to artboard) ---
  const renderSceneToContext = useCallback(
    (ctx: CanvasRenderingContext2D, w: number, h: number, includeSelectionOverlay: boolean) => {
      const sx = w / Math.max(1, canvasW);
      const sy = h / Math.max(1, canvasH);

      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, w, h);
      ctx.clip();
      ctx.scale(sx, sy);

      // 1. Background
      if (bgMode === 'transparent') {
        const tile = 28;
        for (let y = 0; y < canvasH; y += tile) {
          for (let x = 0; x < canvasW; x += tile) {
            ctx.fillStyle = (Math.floor(x / tile) + Math.floor(y / tile)) % 2 === 0 ? '#E6E9EE' : '#CBD2DC';
            ctx.fillRect(x, y, tile, tile);
          }
        }
      } else if (bgMode === 'color') {
        ctx.fillStyle = bgColor;
        ctx.fillRect(0, 0, canvasW, canvasH);
      } else if (bgMode === 'gradient') {
        const grad = ctx.createLinearGradient(0, 0, canvasW, canvasH);
        grad.addColorStop(0, bgColor);
        grad.addColorStop(1, bgColor2);
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, canvasW, canvasH);
      } else if (bgMode === 'image' && bgImage) {
        const img = imageCacheRef.current[bgImage];
        if (img && img.complete) {
          ctx.drawImage(img, 0, 0, canvasW, canvasH);
        } else {
          const newImg = new Image();
          newImg.onload = () => {
            imageCacheRef.current[bgImage] = newImg;
            setLayers((l) => [...l]);
          };
          newImg.src = bgImage;
        }
      }

      // 2. Layers
      for (const layer of layers) {
        if (!layer.visible) continue;
        ctx.save();
        ctx.globalAlpha = layer.opacity;
        ctx.translate(layer.x, layer.y);
        ctx.rotate((layer.rotation * Math.PI) / 180);

        if (layer.shadowEnabled) {
          ctx.shadowColor = layer.shadowColor;
          ctx.shadowBlur = layer.shadowBlur;
          ctx.shadowOffsetX = layer.shadowOffsetX;
          ctx.shadowOffsetY = layer.shadowOffsetY;
        }

        if (layer.type === 'text' || layer.type === 'sticker') {
          const rawText = layer.text || '';
          const lines = rawText.split('\n');
          const fontSize = layer.fontSize || 80;
          const fontStyle = `${layer.italic ? 'italic ' : ''}${layer.bold ? '700 ' : '400 '}${fontSize}px "${
            layer.fontFamily || 'Montserrat'
          }", sans-serif`;
          ctx.font = fontStyle;
          ctx.textBaseline = 'middle';
          const isRtl = RTL_REGEX.test(rawText);
          ctx.direction = isRtl ? 'rtl' : 'ltr';
          ctx.textAlign = layer.align || 'center';

          const lineH = fontSize * (layer.lineSpacing || 1.2);
          const totalH = lines.length * lineH;

          if (layer.bgEnabled) {
            ctx.save();
            ctx.fillStyle = layer.bgColor || '#2563EB';
            const bw = layer.width;
            const bh = Math.max(layer.height, totalH + 32);
            ctx.beginPath();
            ctx.roundRect(-bw / 2, -bh / 2, bw, bh, layer.bgRadius || 16);
            ctx.fill();
            ctx.restore();
          }

          lines.forEach((line, idx) => {
            const ly = -totalH / 2 + idx * lineH + lineH / 2;
            const lx =
              layer.align === 'left' ? -layer.width / 2 + 16 : layer.align === 'right' ? layer.width / 2 - 16 : 0;

            if (layer.depth3d && layer.depth3d > 0) {
              ctx.save();
              ctx.fillStyle = layer.depthColor || '#1E3A8A';
              for (let d = layer.depth3d; d >= 1; d--) {
                ctx.fillText(line, lx + d * 0.7, ly + d * 0.7);
              }
              ctx.restore();
            }

            if (layer.strokeWidth > 0) {
              ctx.lineWidth = layer.strokeWidth * 2;
              ctx.lineJoin = 'round';
              ctx.strokeStyle = layer.strokeColor;
              ctx.strokeText(line, lx, ly);
            }

            ctx.fillStyle = layer.fill;
            ctx.fillText(line, lx, ly);
          });
        } else if (layer.type === 'shape') {
          const hw = layer.width / 2;
          const hh = layer.height / 2;
          ctx.beginPath();
          if (layer.shapeKind === 'circle') {
            ctx.ellipse(0, 0, hw, hh, 0, 0, Math.PI * 2);
          } else if (layer.shapeKind === 'triangle') {
            ctx.moveTo(0, -hh);
            ctx.lineTo(hw, hh);
            ctx.lineTo(-hw, hh);
            ctx.closePath();
          } else if (layer.shapeKind === 'star') {
            const spikes = 5;
            const outerR = Math.min(hw, hh);
            const innerR = outerR * 0.45;
            for (let i = 0; i < spikes * 2; i++) {
              const r = i % 2 === 0 ? outerR : innerR;
              const angle = (i * Math.PI) / spikes - Math.PI / 2;
              const px = Math.cos(angle) * r;
              const py = Math.sin(angle) * r;
              if (i === 0) ctx.moveTo(px, py);
              else ctx.lineTo(px, py);
            }
            ctx.closePath();
          } else if (layer.shapeKind === 'heart') {
            const topCurveHeight = hh * 0.6;
            ctx.moveTo(0, -hh * 0.35);
            ctx.bezierCurveTo(0, -hh, -hw, -hh, -hw, -hh * 0.35);
            ctx.bezierCurveTo(-hw, topCurveHeight * 0.5, 0, hh * 0.65, 0, hh);
            ctx.bezierCurveTo(0, hh * 0.65, hw, topCurveHeight * 0.5, hw, -hh * 0.35);
            ctx.bezierCurveTo(hw, -hh, 0, -hh, 0, -hh * 0.35);
            ctx.closePath();
          } else {
            ctx.roundRect(-hw, -hh, layer.width, layer.height, layer.shapeKind === 'rounded' ? 28 : 0);
          }
          ctx.fillStyle = layer.fill;
          ctx.fill();
          if (layer.strokeWidth > 0) {
            ctx.lineWidth = layer.strokeWidth;
            ctx.strokeStyle = layer.strokeColor;
            ctx.stroke();
          }
        } else if (layer.type === 'image' && layer.imageDataUrl) {
          const img = imageCacheRef.current[layer.imageDataUrl];
          if (img && img.complete) {
            ctx.imageSmoothingEnabled = true;
            ctx.imageSmoothingQuality = 'high';
            ctx.drawImage(img, -layer.width / 2, -layer.height / 2, layer.width, layer.height);
          } else {
            const newImg = new Image();
            newImg.onload = () => {
              imageCacheRef.current[layer.imageDataUrl!] = newImg;
              setLayers((l) => [...l]);
            };
            newImg.src = layer.imageDataUrl;
          }
        }
        ctx.restore();
      }

      // 3. Grid overlay
      if (showGrid && includeSelectionOverlay) {
        ctx.save();
        ctx.strokeStyle = 'rgba(59, 130, 246, 0.45)';
        ctx.lineWidth = 2;
        for (let i = 1; i < 3; i++) {
          ctx.beginPath();
          ctx.moveTo((canvasW * i) / 3, 0);
          ctx.lineTo((canvasW * i) / 3, canvasH);
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(0, (canvasH * i) / 3);
          ctx.lineTo(canvasW, (canvasH * i) / 3);
          ctx.stroke();
        }
        ctx.restore();
      }

      // 4. Enlarged Touch & Stylus Selection Handles (minimum 28px screen equivalent hit area)
      if (includeSelectionOverlay && selectedLayer && selectedLayer.visible) {
        const displayScale = fitSize.w / Math.max(1, canvasW);
        const invScale = 1 / Math.max(0.15, displayScale);
        const handleRadius = 15 * invScale; // >= 30px diameter on screen
        const innerRadius = 10.5 * invScale;

        ctx.save();
        ctx.translate(selectedLayer.x, selectedLayer.y);
        ctx.rotate((selectedLayer.rotation * Math.PI) / 180);

        const hw = selectedLayer.width / 2;
        const hh = selectedLayer.height / 2;

        ctx.strokeStyle = selectedLayer.locked ? '#F59E0B' : '#3B82F6';
        ctx.lineWidth = 2.25 * invScale;
        ctx.setLineDash([10 * invScale, 6 * invScale]);
        ctx.strokeRect(-hw, -hh, selectedLayer.width, selectedLayer.height);
        ctx.setLineDash([]);

        if (!selectedLayer.locked) {
          // Bottom-left Scale Handle
          ctx.beginPath();
          ctx.arc(-hw, hh, handleRadius, 0, Math.PI * 2);
          ctx.fillStyle = '#FFFFFF';
          ctx.fill();
          ctx.beginPath();
          ctx.arc(-hw, hh, innerRadius, 0, Math.PI * 2);
          ctx.fillStyle = '#2563EB';
          ctx.fill();

          // Right-middle Width Handle (for Text)
          if (selectedLayer.type === 'text') {
            const pw = 14 * invScale;
            const ph = 36 * invScale;
            ctx.beginPath();
            ctx.roundRect(hw - pw / 2, -ph / 2, pw, ph, 7 * invScale);
            ctx.fillStyle = '#FFFFFF';
            ctx.fill();
            ctx.beginPath();
            ctx.roundRect(hw - (pw * 0.65) / 2, -(ph * 0.78) / 2, pw * 0.65, ph * 0.78, 5 * invScale);
            ctx.fillStyle = '#2563EB';
            ctx.fill();
          }

          // Bottom-center Rotate Handle
          const rotDist = 42 * invScale;
          ctx.beginPath();
          ctx.moveTo(0, hh);
          ctx.lineTo(0, hh + rotDist);
          ctx.strokeStyle = '#3B82F6';
          ctx.lineWidth = 2.25 * invScale;
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(0, hh + rotDist, handleRadius, 0, Math.PI * 2);
          ctx.fillStyle = '#FFFFFF';
          ctx.fill();
          ctx.beginPath();
          ctx.arc(0, hh + rotDist, innerRadius, 0, Math.PI * 2);
          ctx.fillStyle = '#06B6D4';
          ctx.fill();
        }
        ctx.restore();
      }

      ctx.restore();
    },
    [layers, canvasW, canvasH, bgMode, bgColor, bgColor2, bgImage, showGrid, selectedLayer, fitSize.w]
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    canvas.width = canvasW;
    canvas.height = canvasH;
    renderSceneToContext(ctx, canvasW, canvasH, true);
  }, [canvasW, canvasH, renderSceneToContext]);

  // --- Adding Elements ---
  const addText = (txt = 'New Text') => {
    pushUndo(layers);
    const id = 'layer-' + Date.now();
    const newLayer: LayerItem = {
      id,
      name: txt.slice(0, 18),
      type: 'text',
      visible: true,
      locked: false,
      x: canvasW / 2,
      y: canvasH / 2,
      width: Math.round(canvasW * 0.7),
      height: 160,
      rotation: 0,
      opacity: 1,
      fill: '#212121',
      strokeColor: '#000000',
      strokeWidth: 0,
      shadowEnabled: false,
      shadowColor: 'rgba(0,0,0,0.6)',
      shadowBlur: 10,
      shadowOffsetX: 3,
      shadowOffsetY: 5,
      text: txt,
      fontFamily: 'Montserrat',
      fontSize: 84,
      bold: false,
      italic: false,
      underline: false,
      align: 'center',
      letterSpacing: 0,
      lineSpacing: 1.2,
    };
    setLayers((prev) => [...prev, newLayer]);
    setSelectedId(id);
    setActiveTab('text');
    setDrawerCollapsed(false);
  };

  const addShape = (kind: LayerItem['shapeKind'] = 'rounded') => {
    pushUndo(layers);
    const id = 'layer-' + Date.now();
    const sz = Math.round(Math.min(canvasW, canvasH) * 0.34);
    const newLayer: LayerItem = {
      id,
      name: `Shape (${kind})`,
      type: 'shape',
      visible: true,
      locked: false,
      x: canvasW / 2,
      y: canvasH / 2,
      width: sz,
      height: sz,
      rotation: 0,
      opacity: 1,
      fill: '#2563EB',
      strokeColor: '#FFFFFF',
      strokeWidth: 0,
      shadowEnabled: false,
      shadowColor: 'rgba(0,0,0,0.5)',
      shadowBlur: 10,
      shadowOffsetX: 0,
      shadowOffsetY: 4,
      shapeKind: kind,
    };
    setLayers((prev) => [...prev, newLayer]);
    setSelectedId(id);
    setActiveTab('objects');
    setDrawerCollapsed(false);
  };

  const handleImportImage = (e: React.ChangeEvent<HTMLInputElement>, asBg = false) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result as string;
      const img = new Image();
      img.onload = () => {
        imageCacheRef.current[dataUrl] = img;
        if (asBg) {
          setBgImage(dataUrl);
          setBgMode('image');
          showToast('Background image updated');
        } else {
          pushUndo(layers);
          const id = 'layer-' + Date.now();
          const ratio = img.width / Math.max(1, img.height);
          const maxSide = Math.min(canvasW, canvasH) * 0.56;
          const w = ratio >= 1 ? maxSide : maxSide * ratio;
          const h = ratio >= 1 ? maxSide / ratio : maxSide;
          const newLayer: LayerItem = {
            id,
            name: file.name.slice(0, 18),
            type: 'image',
            visible: true,
            locked: false,
            x: canvasW / 2,
            y: canvasH / 2,
            width: Math.round(w),
            height: Math.round(h),
            rotation: 0,
            opacity: 1,
            fill: '#FFFFFF',
            strokeColor: '#FFFFFF',
            strokeWidth: 0,
            shadowEnabled: false,
            shadowColor: 'rgba(0,0,0,0.5)',
            shadowBlur: 8,
            shadowOffsetX: 0,
            shadowOffsetY: 4,
            imageDataUrl: dataUrl,
          };
          setLayers((prev) => [...prev, newLayer]);
          setSelectedId(id);
          setActiveTab('objects');
          setDrawerCollapsed(false);
          showToast('High-resolution image imported');
        }
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleImportFont = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const buffer = await file.arrayBuffer();
      const cleanName = file.name.replace(/\.(ttf|otf|woff2?)$/i, '');
      const familyName = `Custom_${cleanName}_${Date.now().toString().slice(-4)}`;
      const fontFace = new FontFace(familyName, buffer);
      await fontFace.load();
      document.fonts.add(fontFace);
      const entry: BuiltInFont = {
        id: familyName,
        label: cleanName,
        family: familyName,
        category: 'Latin',
      };
      setCustomFonts((prev) => [entry, ...prev]);
      if (selectedLayer && selectedLayer.type === 'text') {
        updateSelected((l) => ({ ...l, fontFamily: familyName }), true);
      }
      showToast(`Font '${cleanName}' loaded & applied`);
    } catch {
      showToast('Invalid font file (.ttf/.otf required)');
    }
    e.target.value = '';
  };

  const handleExportImage = (format: 'png' | 'jpeg') => {
    const outW = Math.max(64, parseInt(customWInput, 10) || canvasW);
    const outH = Math.max(64, parseInt(customHInput, 10) || canvasH);

    const outCanvas = document.createElement('canvas');
    outCanvas.width = outW;
    outCanvas.height = outH;
    const octx = outCanvas.getContext('2d');
    if (!octx) return;
    octx.imageSmoothingEnabled = true;
    octx.imageSmoothingQuality = 'high';
    if (format === 'jpeg' && bgMode === 'transparent') {
      octx.fillStyle = '#FFFFFF';
      octx.fillRect(0, 0, outW, outH);
    }
    renderSceneToContext(octx, outW, outH, false);
    const url = outCanvas.toDataURL(`image/${format}`, 0.98);
    const a = document.createElement('a');
    a.href = url;
    a.download = `PixelStudio_${outW}x${outH}.${format === 'png' ? 'png' : 'jpg'}`;
    a.click();
    setShowExportModal(false);
    showToast(`Exported ${outW}×${outH} ${format.toUpperCase()}`);
  };

  // --- Pointer Drag / Scale / Rotate on Canvas with >= 28px Screen Hit Radius ---
  const handleCanvasPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const cx = ((e.clientX - rect.left) / rect.width) * canvasW;
    const cy = ((e.clientY - rect.top) / rect.height) * canvasH;

    if (zoomLock) {
      dragStateRef.current = {
        mode: 'move',
        layerId: '__pan__',
        startX: e.clientX,
        startY: e.clientY,
        origX: panOffset.x,
        origY: panOffset.y,
        origW: 0,
        origH: 0,
        origFontSize: 80,
        origRot: 0,
      };
      e.currentTarget.setPointerCapture(e.pointerId);
      return;
    }

    const displayScale = rect.width / Math.max(1, canvasW);
    const hitRadiusCanvas = 28 / Math.max(0.15, displayScale); // 28px minimum screen touch target

    if (selectedLayer && selectedLayer.visible && !selectedLayer.locked) {
      const rad = (-selectedLayer.rotation * Math.PI) / 180;
      const dx = cx - selectedLayer.x;
      const dy = cy - selectedLayer.y;
      const lx = dx * Math.cos(rad) - dy * Math.sin(rad);
      const ly = dx * Math.sin(rad) + dy * Math.cos(rad);
      const hw = selectedLayer.width / 2;
      const hh = selectedLayer.height / 2;
      const rotDist = 42 / Math.max(0.15, displayScale);

      // Check bottom-left scale handle
      if (Math.hypot(lx - -hw, ly - hh) <= hitRadiusCanvas) {
        pushUndo(layers);
        dragStateRef.current = {
          mode: 'scale',
          layerId: selectedLayer.id,
          startX: cx,
          startY: cy,
          origX: selectedLayer.x,
          origY: selectedLayer.y,
          origW: selectedLayer.width,
          origH: selectedLayer.height,
          origFontSize: selectedLayer.fontSize || 80,
          origRot: selectedLayer.rotation,
        };
        e.currentTarget.setPointerCapture(e.pointerId);
        return;
      }

      // Check bottom-center rotate handle
      if (Math.hypot(lx - 0, ly - (hh + rotDist)) <= hitRadiusCanvas) {
        pushUndo(layers);
        dragStateRef.current = {
          mode: 'rotate',
          layerId: selectedLayer.id,
          startX: cx,
          startY: cy,
          origX: selectedLayer.x,
          origY: selectedLayer.y,
          origW: selectedLayer.width,
          origH: selectedLayer.height,
          origFontSize: selectedLayer.fontSize || 80,
          origRot: selectedLayer.rotation,
        };
        e.currentTarget.setPointerCapture(e.pointerId);
        return;
      }

      // Check right-side width wrap handle
      if (selectedLayer.type === 'text' && Math.hypot(lx - hw, ly - 0) <= hitRadiusCanvas) {
        pushUndo(layers);
        dragStateRef.current = {
          mode: 'width',
          layerId: selectedLayer.id,
          startX: cx,
          startY: cy,
          origX: selectedLayer.x,
          origY: selectedLayer.y,
          origW: selectedLayer.width,
          origH: selectedLayer.height,
          origFontSize: selectedLayer.fontSize || 80,
          origRot: selectedLayer.rotation,
        };
        e.currentTarget.setPointerCapture(e.pointerId);
        return;
      }
    }

    for (let i = layers.length - 1; i >= 0; i--) {
      const l = layers[i];
      if (!l.visible || l.locked) continue;
      if (
        Math.abs(cx - l.x) <= l.width / 2 + hitRadiusCanvas * 0.35 &&
        Math.abs(cy - l.y) <= l.height / 2 + hitRadiusCanvas * 0.35
      ) {
        setSelectedId(l.id);
        dragStateRef.current = {
          mode: 'move',
          layerId: l.id,
          startX: cx,
          startY: cy,
          origX: l.x,
          origY: l.y,
          origW: l.width,
          origH: l.height,
          origFontSize: l.fontSize || 80,
          origRot: l.rotation,
        };
        e.currentTarget.setPointerCapture(e.pointerId);
        return;
      }
    }
    setSelectedId(null);
  };

  const handleCanvasPointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const st = dragStateRef.current;
    if (st.mode === 'none' || !st.layerId) return;

    if (st.layerId === '__pan__') {
      setPanOffset({
        x: st.origX + (e.clientX - st.startX),
        y: st.origY + (e.clientY - st.startY),
      });
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const cx = ((e.clientX - rect.left) / rect.width) * canvasW;
    const cy = ((e.clientY - rect.top) / rect.height) * canvasH;

    if (st.mode === 'move') {
      const dx = cx - st.startX;
      const dy = cy - st.startY;
      setLayers((prev) =>
        prev.map((l) =>
          l.id === st.layerId ? { ...l, x: Math.round(st.origX + dx), y: Math.round(st.origY + dy) } : l
        )
      );
    } else if (st.mode === 'scale') {
      const origDist = Math.max(20, Math.hypot(st.startX - st.origX, st.startY - st.origY));
      const newDist = Math.max(20, Math.hypot(cx - st.origX, cy - st.origY));
      const factor = Math.min(4, Math.max(0.25, newDist / origDist));
      setLayers((prev) =>
        prev.map((l) =>
          l.id === st.layerId
            ? {
                ...l,
                width: Math.round(st.origW * factor),
                height: Math.round(st.origH * factor),
                fontSize: l.type === 'text' ? Math.round(st.origFontSize * factor) : l.fontSize,
              }
            : l
        )
      );
    } else if (st.mode === 'width') {
      const dx = cx - st.startX;
      setLayers((prev) =>
        prev.map((l) => (l.id === st.layerId ? { ...l, width: Math.max(120, Math.round(st.origW + dx * 2)) } : l))
      );
    } else if (st.mode === 'rotate') {
      const deg = (Math.atan2(cy - st.origY, cx - st.origX) * 180) / Math.PI - 90;
      let wrapped = deg % 360;
      if (wrapped > 180) wrapped -= 360;
      if (wrapped < -180) wrapped += 360;
      setLayers((prev) => prev.map((l) => (l.id === st.layerId ? { ...l, rotation: Math.round(wrapped) } : l)));
    }
  };

  const handleCanvasPointerUp = () => {
    dragStateRef.current.mode = 'none';
    dragStateRef.current.layerId = null;
  };

  const allFonts = [...customFonts, ...BUILT_IN_FONTS];
  const visibleFonts = fontFilter === 'All' ? allFonts : allFonts.filter((f) => f.category === fontFilter);

  const glassClass = darkDock ? 'glass-dark text-slate-100' : 'glass-light text-slate-800';
  const tileBaseClass = darkDock
    ? 'bg-white/[0.04] hover:bg-white/[0.08] border-white/[0.08] text-slate-200'
    : 'bg-slate-900/[0.03] hover:bg-slate-900/[0.07] border-black/[0.08] text-slate-700';
  const tileActiveClass = darkDock
    ? 'bg-blue-600/20 border-blue-500/70 text-blue-300 ring-1 ring-blue-500/40'
    : 'bg-blue-600/12 border-blue-600/70 text-blue-700 ring-1 ring-blue-600/30';
  const inputSurfaceClass = darkDock
    ? 'bg-black/35 border-white/[0.1] text-white placeholder-slate-400'
    : 'bg-white border-black/[0.12] text-slate-900 placeholder-slate-400';

  return (
    <div
      className={`studio-root flex flex-col w-full select-none overflow-hidden transition-colors duration-200 ${
        darkDock ? 'bg-[#0B0E14] text-slate-100' : 'bg-[#EEF2F6] text-slate-800'
      }`}
    >
      {/* 1. Primary Frosted Glass Studio Header — Compact single-row on phones & tablets */}
      <header
        className={`flex items-center justify-between min-h-[50px] px-2.5 border-b shrink-0 z-30 shadow-sm ${glassClass}`}
      >
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1">
          <button
            onClick={() => addText('New Text')}
            className="min-h-[40px] sm:min-h-[44px] px-2.5 sm:px-3.5 py-1.5 rounded-[11px] bg-blue-600 hover:bg-blue-500 active:scale-[0.98] text-white text-xs font-semibold flex items-center gap-1.5 shrink-0 shadow-sm transition"
            title="Add Text Layer"
          >
            <IconType size={16} />
            <span>Text</span>
          </button>

          <button
            onClick={() => addShape('rounded')}
            className={`min-h-[40px] sm:min-h-[44px] px-2.5 sm:px-3 py-1.5 rounded-[11px] border text-xs font-medium flex items-center gap-1.5 shrink-0 active:scale-[0.98] transition ${tileBaseClass}`}
            title="Add Shape Layer"
          >
            <IconShapes size={16} />
            <span>Shape</span>
          </button>

          <label
            className={`min-h-[40px] sm:min-h-[44px] px-2.5 sm:px-3 py-1.5 rounded-[11px] border text-xs font-medium cursor-pointer flex items-center gap-1.5 shrink-0 active:scale-[0.98] transition ${tileBaseClass}`}
            title="Import Image Layer"
          >
            <IconImage size={16} />
            <span>Image</span>
            <input type="file" accept="image/*" className="hidden" onChange={(e) => handleImportImage(e, false)} />
          </label>

          <button
            onClick={() => {
              setCustomWInput(String(canvasW));
              setCustomHInput(String(canvasH));
              setShowExportModal(true);
            }}
            className={`min-h-[40px] sm:min-h-[44px] px-2.5 sm:px-3 py-1.5 rounded-[11px] border text-xs font-medium flex items-center gap-1.5 shrink-0 active:scale-[0.98] transition ${tileBaseClass}`}
            title="Save or Export High-Res Image"
          >
            <IconDownload size={16} />
            <span className="hidden xs:inline">Save /</span>
            <span>Export</span>
          </button>

          <button
            onClick={() => setShowQuotesModal(true)}
            className={`min-h-[40px] sm:min-h-[44px] px-2.5 sm:px-3 py-1.5 rounded-[11px] border text-xs font-medium flex items-center gap-1.5 shrink-0 active:scale-[0.98] transition ${tileBaseClass}`}
            title="Insert Quote"
          >
            <IconQuote size={15} />
            <span>Quotes</span>
          </button>
        </div>

        <div className="flex items-center gap-1.5 shrink-0 ml-2">
          {/* Compact Update Button with notification dot / badge */}
          <button
            onClick={handleUpdateClick}
            data-testid="top_update_btn"
            className={`relative flex items-center justify-center gap-1.5 min-h-[40px] sm:min-h-[44px] px-3 py-1.5 rounded-[11px] border text-xs font-semibold active:scale-[0.98] transition ${
              updateAvailable
                ? 'bg-amber-500/20 border-amber-400/70 text-amber-300 ring-1 ring-amber-400/40'
                : tileBaseClass
            }`}
            title="Check & reload latest build"
          >
            <IconRefreshCw size={15} />
            <span>Update</span>
            {updateAvailable && (
              <span
                className="inline-block w-2 h-2 rounded-full bg-amber-400 animate-pulse"
                title="New update available"
              />
            )}
          </button>

          <button
            onClick={() => setDarkDock((d) => !d)}
            className={`min-h-[40px] min-w-[40px] sm:min-h-[44px] sm:min-w-[44px] flex items-center justify-center rounded-[11px] border active:scale-[0.98] transition ${tileBaseClass}`}
            title={darkDock ? 'Switch to Light Studio Theme' : 'Switch to Dark Studio Theme'}
          >
            {darkDock ? <IconSun size={17} /> : <IconMoon size={17} />}
          </button>
        </div>
      </header>

      {/* 2. Secondary Frosted Quick Bar — Single horizontal row with vector SVGs */}
      <div
        className={`flex items-center justify-between min-h-[46px] px-2.5 shrink-0 border-b z-20 ${glassClass}`}
      >
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1">
          <button
            disabled={!selectedLayer}
            onClick={() => {
              if (!selectedId) return;
              pushUndo(layers);
              setLayers((prev) => prev.filter((l) => l.id !== selectedId));
              setSelectedId(null);
            }}
            className="min-h-[38px] sm:min-h-[42px] px-2.5 py-1 rounded-[10px] text-xs font-medium border border-red-500/25 bg-red-500/10 text-red-400 hover:bg-red-500/20 disabled:opacity-30 flex items-center gap-1.5 shrink-0 transition"
            title="Delete Selected Layer"
          >
            <IconTrash size={15} />
            <span className="hidden sm:inline">Delete</span>
          </button>

          <button
            disabled={!selectedLayer}
            onClick={() => {
              if (!selectedLayer) return;
              pushUndo(layers);
              const copy: LayerItem = {
                ...selectedLayer,
                id: 'layer-' + Date.now(),
                name: selectedLayer.name + ' Copy',
                x: selectedLayer.x + 36,
                y: selectedLayer.y + 36,
              };
              setLayers((prev) => [...prev, copy]);
              setSelectedId(copy.id);
            }}
            className={`min-h-[38px] sm:min-h-[42px] px-2.5 py-1 rounded-[10px] text-xs font-medium border disabled:opacity-30 flex items-center gap-1.5 shrink-0 transition ${tileBaseClass}`}
            title="Duplicate Selected Layer"
          >
            <IconCopy size={15} />
            <span className="hidden sm:inline">Copy</span>
          </button>

          <button
            disabled={undoStack.length === 0}
            onClick={() => {
              const last = undoStack[undoStack.length - 1];
              if (!last) return;
              setRedoStack((r) => [...r, layers]);
              setLayers(last);
              setUndoStack((u) => u.slice(0, -1));
            }}
            className={`min-h-[38px] sm:min-h-[42px] px-2.5 py-1 rounded-[10px] text-xs font-medium border disabled:opacity-30 flex items-center gap-1.5 shrink-0 transition ${tileBaseClass}`}
            title="Undo"
          >
            <IconUndo size={15} />
            <span className="hidden md:inline">Undo</span>
          </button>

          <button
            disabled={redoStack.length === 0}
            onClick={() => {
              const next = redoStack[redoStack.length - 1];
              if (!next) return;
              setUndoStack((u) => [...u, layers]);
              setLayers(next);
              setRedoStack((r) => r.slice(0, -1));
            }}
            className={`min-h-[38px] sm:min-h-[42px] px-2.5 py-1 rounded-[10px] text-xs font-medium border disabled:opacity-30 flex items-center gap-1.5 shrink-0 transition ${tileBaseClass}`}
            title="Redo"
          >
            <IconRedo size={15} />
            <span className="hidden md:inline">Redo</span>
          </button>
        </div>

        <div className="flex items-center gap-1.5 shrink-0 ml-2">
          <div className={`flex items-center rounded-[10px] border overflow-hidden ${tileBaseClass}`}>
            <button
              onClick={() => setZoomLock((z) => !z)}
              className={`min-h-[38px] sm:min-h-[42px] px-2.5 py-1 text-xs flex items-center justify-center transition ${
                zoomLock ? 'bg-blue-600 text-white' : ''
              }`}
              title="Toggle Pan / Zoom Mode"
            >
              <IconZoom size={15} />
            </button>
            <button
              onClick={() => {
                setZoomScale(1);
                setPanOffset({ x: 0, y: 0 });
              }}
              className="min-h-[38px] sm:min-h-[42px] px-2 py-1 text-[11px] font-mono"
              title="Reset Zoom to 100%"
            >
              {Math.round(zoomScale * 100)}%
            </button>
          </div>

          <button
            onClick={() => setShowGrid((g) => !g)}
            className={`min-h-[38px] sm:min-h-[42px] px-2.5 py-1 rounded-[10px] border text-xs font-medium flex items-center gap-1.5 transition ${
              showGrid ? tileActiveClass : tileBaseClass
            }`}
            title="Toggle Alignment Grid"
          >
            <IconGrid size={15} />
            <span className="hidden sm:inline">Grid</span>
          </button>

          <button
            onClick={() => setShowLayers((s) => !s)}
            className={`min-h-[38px] sm:min-h-[42px] px-2.5 py-1 rounded-[10px] border text-xs font-semibold flex items-center gap-1.5 transition ${
              showLayers ? tileActiveClass : tileBaseClass
            }`}
            title="Toggle Layers Panel"
          >
            <IconLayers size={15} />
            <span>{layers.length}</span>
          </button>
        </div>
      </div>

      {/* 3. Adaptive Workspace: Mobile = Canvas Top + Collapsible Bottom Drawer; Tablet/Desktop (>=768px) = Canvas Left + 350px Right Inspector */}
      <div className="studio-body">
        {/* Pasteboard Workspace with touch-action: none and automatic ResizeObserver fit */}
        <div
          ref={pasteboardRef}
          className={`canvas-pasteboard relative flex-1 flex items-center justify-center overflow-hidden p-2.5 sm:p-4 ${
            darkDock
              ? 'bg-[radial-gradient(circle_at_center,#171C28_0%,#0B0E14_100%)]'
              : 'bg-[radial-gradient(circle_at_center,#F8FAFC_0%,#E2E8F0_100%)]'
          }`}
        >
          <div
            className="relative shadow-[0_20px_50px_rgba(0,0,0,0.45)] ring-1 ring-black/10 overflow-hidden flex items-center justify-center transition-transform duration-75"
            style={{
              width: `${Math.round(fitSize.w * zoomScale)}px`,
              height: `${Math.round(fitSize.h * zoomScale)}px`,
              transform: `translate(${panOffset.x}px, ${panOffset.y}px)`,
            }}
          >
            <canvas
              ref={canvasRef}
              onPointerDown={handleCanvasPointerDown}
              onPointerMove={handleCanvasPointerMove}
              onPointerUp={handleCanvasPointerUp}
              onPointerCancel={handleCanvasPointerUp}
              className="canvas-pasteboard w-full h-full block cursor-move"
            />
          </div>

          {/* Floating Frosted Glass Layers Drawer */}
          {showLayers && (
            <div
              className={`absolute right-2.5 top-2.5 bottom-2.5 w-72 max-w-[86vw] rounded-2xl border p-3.5 overflow-y-auto studio-scroll z-30 shadow-2xl ${glassClass}`}
            >
              <div className="flex items-center justify-between mb-3 pb-2 border-b border-current/10">
                <div className="flex items-center gap-2">
                  <IconLayers size={16} className="text-blue-400" />
                  <h3 className="text-xs font-bold tracking-wide uppercase">Layers ({layers.length})</h3>
                </div>
                <button
                  onClick={() => setShowLayers(false)}
                  className={`min-h-[36px] min-w-[36px] flex items-center justify-center rounded-[10px] border transition ${tileBaseClass}`}
                  title="Close Layers"
                >
                  <IconClose size={15} />
                </button>
              </div>
              <div className="flex flex-col gap-2">
                {[...layers].reverse().map((l) => (
                  <div
                    key={l.id}
                    onClick={() => setSelectedId(l.id)}
                    className={`flex items-center justify-between px-2.5 py-2 min-h-[46px] rounded-[12px] cursor-pointer border transition ${
                      l.id === selectedId ? tileActiveClass : tileBaseClass
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      {l.type === 'text' ? (
                        <IconType size={14} className="opacity-70" />
                      ) : l.type === 'shape' ? (
                        <IconShapes size={14} className="opacity-70" />
                      ) : (
                        <IconImage size={14} className="opacity-70" />
                      )}
                      <span className="text-xs font-medium truncate max-w-[125px]">{l.name}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setLayers((prev) => prev.map((x) => (x.id === l.id ? { ...x, visible: !x.visible } : x)));
                        }}
                        className={`min-h-[34px] min-w-[34px] flex items-center justify-center rounded-lg border transition ${tileBaseClass}`}
                        title={l.visible ? 'Hide Layer' : 'Show Layer'}
                      >
                        {l.visible ? <IconEye size={14} /> : <IconEyeOff size={14} className="opacity-50" />}
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setLayers((prev) => prev.map((x) => (x.id === l.id ? { ...x, locked: !x.locked } : x)));
                        }}
                        className={`min-h-[34px] min-w-[34px] flex items-center justify-center rounded-lg border transition ${tileBaseClass}`}
                        title={l.locked ? 'Unlock Layer' : 'Lock Layer'}
                      >
                        {l.locked ? <IconLock size={14} className="text-amber-400" /> : <IconUnlock size={14} className="opacity-60" />}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* 4. Adaptive Frosted Glass Inspector Panel (Collapsible Bottom Drawer on Mobile, 350px Right Panel on Tablet/Desktop) */}
        <aside className={`studio-inspector border-t md:border-t-0 md:border-l z-20 ${glassClass}`}>
          {/* Mobile Collapsible Drawer Handle Bar */}
          <button
            type="button"
            onClick={() => setDrawerCollapsed((c) => !c)}
            className="mobile-drawer-handle flex items-center justify-between w-full px-3.5 py-1.5 border-b border-current/10 text-[11px] font-semibold tracking-wide uppercase opacity-80 hover:opacity-100 transition"
            title={drawerCollapsed ? 'Expand Tool Drawer' : 'Minimize Tool Drawer'}
          >
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-blue-500" />
              <span>{activeTab} Inspector</span>
            </span>
            <span className="w-9 h-1 rounded-full bg-current/25 mx-auto" />
            <span className="flex items-center gap-1 text-[10px] opacity-75">
              <span>{drawerCollapsed ? 'Expand' : 'Hide'}</span>
              {drawerCollapsed ? <IconChevronUp size={14} /> : <IconChevronDown size={14} />}
            </span>
          </button>

          {/* Scrollable Sub-Tool Drawer Content */}
          <div
            className={`studio-inspector-drawer studio-scroll p-3 ${drawerCollapsed ? 'is-collapsed' : ''}`}
          >
            {activeTab === 'presets' && (
              <div className="grid grid-cols-2 gap-2">
                {[
                  { name: 'Default White', bg1: '#FFFFFF', bg2: '#FFFFFF', txt: 'New Text', color: '#212121', mode: 'color' as const },
                  { name: 'Classic Studio', bg1: '#1E3A8A', bg2: '#0F172A', txt: 'PIXEL STUDIO', color: '#FFFFFF', mode: 'gradient' as const },
                  { name: 'Cyber Neon', bg1: '#140024', bg2: '#310055', txt: 'NEON VIVID', color: '#00E5FF', mode: 'gradient' as const },
                  { name: 'Malayalam Greeting', bg1: '#004D40', bg2: '#00796B', txt: 'നമസ്കാരം', color: '#FFE082', font: 'Noto Sans Malayalam', mode: 'gradient' as const },
                  { name: 'Arabic Calligraphy', bg1: '#1B1B1B', bg2: '#37474F', txt: 'مرحبا بكم', color: '#FFD54F', font: 'Cairo', mode: 'gradient' as const },
                ].map((tpl) => (
                  <button
                    key={tpl.name}
                    onClick={() => {
                      setBgMode(tpl.mode);
                      setBgColor(tpl.bg1);
                      setBgColor2(tpl.bg2);
                      if (selectedLayer && selectedLayer.type === 'text') {
                        updateSelected((l) => ({
                          ...l,
                          text: tpl.txt,
                          fill: tpl.color,
                          fontFamily: tpl.font || l.fontFamily,
                        }));
                      }
                    }}
                    className={`min-h-[48px] px-3 py-2 rounded-[12px] border text-xs font-semibold flex items-center justify-between active:scale-[0.98] transition ${tileBaseClass}`}
                  >
                    <span className="truncate">{tpl.name}</span>
                    <span
                      className="w-5 h-5 rounded-full border border-white/30 shrink-0 ml-2 shadow-inner"
                      style={{
                        background: tpl.mode === 'gradient' ? `linear-gradient(135deg, ${tpl.bg1}, ${tpl.bg2})` : tpl.bg1,
                      }}
                    />
                  </button>
                ))}
              </div>
            )}

            {activeTab === 'text' && (
              <div className="flex flex-col gap-3">
                {selectedLayer && selectedLayer.type === 'text' ? (
                  <>
                    {/* Responsive 4-Column Vector Tool Grid — Zero Text Clipping */}
                    <div className="tool-grid">
                      {[
                        { id: 'styles', icon: <IconPalette size={17} />, label: 'Styles', action: () => setActiveTool('styles') },
                        { id: 'edit', icon: <IconEdit size={17} />, label: 'Edit', action: () => setActiveTool('edit') },
                        {
                          id: 'delete',
                          icon: <IconTrash size={17} />,
                          label: 'Delete',
                          action: () => {
                            pushUndo(layers);
                            setLayers((prev) => prev.filter((l) => l.id !== selectedId));
                            setSelectedId(null);
                          },
                        },
                        {
                          id: 'copy',
                          icon: <IconCopy size={17} />,
                          label: 'Copy',
                          action: () => {
                            pushUndo(layers);
                            const copy: LayerItem = {
                              ...selectedLayer,
                              id: 'layer-' + Date.now(),
                              name: selectedLayer.name + ' Copy',
                              x: selectedLayer.x + 36,
                              y: selectedLayer.y + 36,
                            };
                            setLayers((prev) => [...prev, copy]);
                            setSelectedId(copy.id);
                          },
                        },
                        { id: 'front', icon: <IconBringFront size={17} />, label: 'To Front', action: bringToFront },
                        { id: 'back', icon: <IconSendBack size={17} />, label: 'To Back', action: sendToBack },
                        { id: 'size', icon: <IconTextSize size={17} />, label: 'Size', action: () => setActiveTool('size') },
                        { id: 'color', icon: <IconDroplet size={17} />, label: 'Color', action: () => setActiveTool('color') },
                        { id: 'font', icon: <IconFontFamily size={17} />, label: 'Font', action: () => setActiveTool('font') },
                        { id: 'style', icon: <IconBoldStyle size={17} />, label: 'Style', action: () => setActiveTool('style') },
                        { id: 'stroke', icon: <IconStroke size={17} />, label: 'Stroke', action: () => setActiveTool('stroke') },
                        { id: '3d', icon: <IconCube3D size={17} />, label: '3D Text', action: () => setActiveTool('3d') },
                      ].map((t) => (
                        <button
                          key={t.id}
                          onClick={t.action}
                          className={`flex flex-col items-center justify-center gap-1 min-h-[54px] px-1.5 py-1.5 rounded-[12px] text-[11px] font-medium border active:scale-[0.97] transition ${
                            activeTool === t.id ? tileActiveClass : tileBaseClass
                          }`}
                        >
                          {t.icon}
                          <span className="leading-tight text-center">{t.label}</span>
                        </button>
                      ))}
                    </div>

                    {/* Sub-tool Inspector Controls */}
                    <div className="flex flex-col gap-2.5 pt-2.5 border-t border-current/10">
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          value={selectedLayer.text || ''}
                          onChange={(e) =>
                            updateSelected((l) => ({
                              ...l,
                              text: e.target.value,
                              name: e.target.value.slice(0, 18) || 'Text',
                            }))
                          }
                          placeholder="Enter Latin, Malayalam, or Arabic text..."
                          className={`flex-1 min-w-0 min-h-[42px] px-3 py-1.5 rounded-[11px] border text-xs sm:text-sm outline-none focus:ring-2 focus:ring-blue-500/50 transition ${inputSurfaceClass}`}
                        />
                        <label
                          className="relative w-10 h-10 rounded-[11px] border border-current/20 overflow-hidden cursor-pointer shrink-0 shadow-sm"
                          title="Text Color"
                        >
                          <input
                            type="color"
                            value={selectedLayer.fill}
                            onChange={(e) => updateSelected((l) => ({ ...l, fill: e.target.value }))}
                            className="absolute -inset-2 w-14 h-14 cursor-pointer opacity-0"
                          />
                          <span className="block w-full h-full" style={{ backgroundColor: selectedLayer.fill }} />
                        </label>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <label className="flex items-center gap-2 text-xs flex-1 min-w-[140px]">
                          <span className="shrink-0 font-medium opacity-80">Size ({selectedLayer.fontSize || 80})</span>
                          <input
                            type="range"
                            min={16}
                            max={260}
                            value={selectedLayer.fontSize || 80}
                            onChange={(e) => updateSelected((l) => ({ ...l, fontSize: Number(e.target.value) }))}
                            className="studio-slider flex-1"
                          />
                        </label>

                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => updateSelected((l) => ({ ...l, bold: !l.bold }))}
                            className={`min-h-[38px] min-w-[38px] rounded-[10px] border flex items-center justify-center transition ${
                              selectedLayer.bold ? tileActiveClass : tileBaseClass
                            }`}
                            title="Bold"
                          >
                            <IconBoldStyle size={15} />
                          </button>
                          <button
                            onClick={() => updateSelected((l) => ({ ...l, italic: !l.italic }))}
                            className={`min-h-[38px] min-w-[38px] rounded-[10px] border flex items-center justify-center transition ${
                              selectedLayer.italic ? tileActiveClass : tileBaseClass
                            }`}
                            title="Italic"
                          >
                            <IconItalicStyle size={15} />
                          </button>
                          <button
                            onClick={() =>
                              updateSelected((l) => ({
                                ...l,
                                align: l.align === 'left' ? 'center' : l.align === 'center' ? 'right' : 'left',
                              }))
                            }
                            className={`min-h-[38px] min-w-[38px] rounded-[10px] border flex items-center justify-center transition ${tileBaseClass}`}
                            title="Cycle Text Alignment"
                          >
                            {selectedLayer.align === 'left' ? (
                              <IconAlignLeft size={15} />
                            ) : selectedLayer.align === 'right' ? (
                              <IconAlignRight size={15} />
                            ) : (
                              <IconAlignCenter size={15} />
                            )}
                          </button>
                        </div>

                        <label className="flex items-center gap-1.5 text-xs">
                          <span className="font-medium opacity-80">3D</span>
                          <input
                            type="range"
                            min={0}
                            max={30}
                            value={selectedLayer.depth3d || 0}
                            onChange={(e) => updateSelected((l) => ({ ...l, depth3d: Number(e.target.value) }))}
                            className="studio-slider w-16"
                          />
                        </label>
                      </div>

                      {/* Font Script Filter Pills + Custom .ttf/.otf Font Upload */}
                      <div className="flex flex-wrap items-center gap-1.5 pt-1">
                        {(['All', 'Malayalam', 'Arabic', 'Latin'] as const).map((cat) => (
                          <button
                            key={cat}
                            onClick={() => setFontFilter(cat)}
                            className={`min-h-[34px] px-2.5 py-1 rounded-[10px] border text-xs font-medium transition ${
                              fontFilter === cat ? tileActiveClass : tileBaseClass
                            }`}
                          >
                            {cat}
                          </button>
                        ))}
                        <label className="ml-auto min-h-[34px] px-2.5 py-1 rounded-[10px] text-xs font-semibold bg-cyan-500/15 text-cyan-400 border border-cyan-500/35 hover:bg-cyan-500/25 cursor-pointer flex items-center gap-1 shrink-0 transition">
                          <IconUpload size={13} />
                          <span>.ttf/.otf</span>
                          <input type="file" accept=".ttf,.otf,.woff,.woff2" className="hidden" onChange={handleImportFont} />
                        </label>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-2 gap-1.5 max-h-36 overflow-y-auto studio-scroll pr-1">
                        {visibleFonts.map((f) => (
                          <button
                            key={f.id}
                            onClick={() => updateSelected((l) => ({ ...l, fontFamily: f.family }))}
                            style={{ fontFamily: `"${f.family}", sans-serif` }}
                            className={`min-h-[40px] px-2.5 py-1.5 rounded-[11px] text-xs truncate border text-left transition ${
                              selectedLayer.fontFamily === f.family ? tileActiveClass : tileBaseClass
                            }`}
                          >
                            {f.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="tool-grid">
                    <button
                      onClick={() => addText('New Text')}
                      className="flex flex-col items-center justify-center gap-1.5 min-h-[60px] p-2 rounded-[12px] bg-blue-600 text-white text-xs font-semibold shadow-sm active:scale-[0.98] transition"
                    >
                      <IconPlus size={18} />
                      <span>Add Text</span>
                    </button>
                    <button
                      onClick={() => setShowQuotesModal(true)}
                      className={`flex flex-col items-center justify-center gap-1.5 min-h-[60px] p-2 rounded-[12px] border text-xs font-semibold active:scale-[0.98] transition ${tileBaseClass}`}
                    >
                      <IconQuote size={18} />
                      <span>Quotes</span>
                    </button>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'objects' && (
              <div className="flex flex-col gap-3">
                <div className="tool-grid">
                  <button
                    onClick={() => addShape('rounded')}
                    className={`flex flex-col items-center justify-center gap-1 min-h-[56px] p-1.5 rounded-[12px] border text-[11px] font-medium active:scale-[0.97] transition ${tileBaseClass}`}
                  >
                    <IconSquare size={17} />
                    <span>Rect</span>
                  </button>
                  <button
                    onClick={() => addShape('circle')}
                    className={`flex flex-col items-center justify-center gap-1 min-h-[56px] p-1.5 rounded-[12px] border text-[11px] font-medium active:scale-[0.97] transition ${tileBaseClass}`}
                  >
                    <IconCircle size={17} />
                    <span>Circle</span>
                  </button>
                  <button
                    onClick={() => addShape('triangle')}
                    className={`flex flex-col items-center justify-center gap-1 min-h-[56px] p-1.5 rounded-[12px] border text-[11px] font-medium active:scale-[0.97] transition ${tileBaseClass}`}
                  >
                    <IconTriangle size={17} />
                    <span>Triangle</span>
                  </button>
                  <button
                    onClick={() => addShape('star')}
                    className={`flex flex-col items-center justify-center gap-1 min-h-[56px] p-1.5 rounded-[12px] border text-[11px] font-medium active:scale-[0.97] transition ${tileBaseClass}`}
                  >
                    <IconStar size={17} />
                    <span>Star</span>
                  </button>
                  <button
                    onClick={() => addShape('heart')}
                    className={`flex flex-col items-center justify-center gap-1 min-h-[56px] p-1.5 rounded-[12px] border text-[11px] font-medium active:scale-[0.97] transition ${tileBaseClass}`}
                  >
                    <IconHeart size={17} />
                    <span>Heart</span>
                  </button>
                  <label
                    className={`flex flex-col items-center justify-center gap-1 min-h-[56px] p-1.5 rounded-[12px] border text-[11px] font-medium cursor-pointer active:scale-[0.97] transition ${tileBaseClass}`}
                  >
                    <IconImage size={17} />
                    <span>Import</span>
                    <input type="file" accept="image/*" className="hidden" onChange={(e) => handleImportImage(e, false)} />
                  </label>
                  <button
                    disabled={!selectedLayer}
                    onClick={bringToFront}
                    className={`flex flex-col items-center justify-center gap-1 min-h-[56px] p-1.5 rounded-[12px] border text-[11px] font-medium disabled:opacity-30 active:scale-[0.97] transition ${tileBaseClass}`}
                  >
                    <IconBringFront size={17} />
                    <span>To Front</span>
                  </button>
                  <button
                    disabled={!selectedLayer}
                    onClick={sendToBack}
                    className={`flex flex-col items-center justify-center gap-1 min-h-[56px] p-1.5 rounded-[12px] border text-[11px] font-medium disabled:opacity-30 active:scale-[0.97] transition ${tileBaseClass}`}
                  >
                    <IconSendBack size={17} />
                    <span>To Back</span>
                  </button>
                </div>

                {selectedLayer && selectedLayer.type === 'shape' && (
                  <div className="flex items-center gap-3 pt-2 border-t border-current/10">
                    <span className="text-xs font-medium opacity-80">Shape Fill</span>
                    <label className="relative w-9 h-9 rounded-[10px] border border-current/20 overflow-hidden cursor-pointer shadow-sm">
                      <input
                        type="color"
                        value={selectedLayer.fill}
                        onChange={(e) => updateSelected((l) => ({ ...l, fill: e.target.value }))}
                        className="absolute -inset-2 w-12 h-12 cursor-pointer opacity-0"
                      />
                      <span className="block w-full h-full" style={{ backgroundColor: selectedLayer.fill }} />
                    </label>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'canvas' && (
              <div className="flex flex-col gap-3">
                <div className="tool-grid">
                  <button
                    onClick={() => setBgMode('color')}
                    className={`flex flex-col items-center justify-center gap-1 min-h-[56px] p-1.5 rounded-[12px] border text-[11px] font-medium transition ${
                      bgMode === 'color' ? tileActiveClass : tileBaseClass
                    }`}
                  >
                    <IconPalette size={17} />
                    <span>Color</span>
                  </button>
                  <button
                    onClick={() => setBgMode('transparent')}
                    className={`flex flex-col items-center justify-center gap-1 min-h-[56px] p-1.5 rounded-[12px] border text-[11px] font-medium transition ${
                      bgMode === 'transparent' ? tileActiveClass : tileBaseClass
                    }`}
                  >
                    <IconTransparency size={17} />
                    <span>Transp.</span>
                  </button>
                  <button
                    onClick={() => setBgMode('gradient')}
                    className={`flex flex-col items-center justify-center gap-1 min-h-[56px] p-1.5 rounded-[12px] border text-[11px] font-medium transition ${
                      bgMode === 'gradient' ? tileActiveClass : tileBaseClass
                    }`}
                  >
                    <IconGradient size={17} />
                    <span>Gradient</span>
                  </button>
                  <label
                    className={`flex flex-col items-center justify-center gap-1 min-h-[56px] p-1.5 rounded-[12px] border text-[11px] font-medium cursor-pointer transition ${tileBaseClass}`}
                  >
                    <IconImage size={17} />
                    <span>Gallery</span>
                    <input type="file" accept="image/*" className="hidden" onChange={(e) => handleImportImage(e, true)} />
                  </label>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-2.5 border-t border-current/10">
                  <label
                    className="relative w-10 h-10 rounded-[11px] border border-current/20 overflow-hidden cursor-pointer shadow-sm"
                    title="Primary Background Color"
                  >
                    <input
                      type="color"
                      value={bgColor}
                      onChange={(e) => setBgColor(e.target.value)}
                      className="absolute -inset-2 w-14 h-14 cursor-pointer opacity-0"
                    />
                    <span className="block w-full h-full" style={{ backgroundColor: bgColor }} />
                  </label>
                  {bgMode === 'gradient' && (
                    <label
                      className="relative w-10 h-10 rounded-[11px] border border-current/20 overflow-hidden cursor-pointer shadow-sm"
                      title="Secondary Gradient Color"
                    >
                      <input
                        type="color"
                        value={bgColor2}
                        onChange={(e) => setBgColor2(e.target.value)}
                        className="absolute -inset-2 w-14 h-14 cursor-pointer opacity-0"
                      />
                      <span className="block w-full h-full" style={{ backgroundColor: bgColor2 }} />
                    </label>
                  )}
                  <div className="flex items-center gap-1.5 ml-auto">
                    <input
                      type="number"
                      min={64}
                      max={16384}
                      value={customWInput}
                      onChange={(e) => {
                        setCustomWInput(e.target.value);
                        const v = parseInt(e.target.value, 10);
                        if (v >= 64) setCanvasW(v);
                      }}
                      className={`w-24 min-h-[40px] px-2.5 py-1 rounded-[10px] border text-xs font-mono ${inputSurfaceClass}`}
                      placeholder="Width"
                    />
                    <span className="text-xs opacity-60">×</span>
                    <input
                      type="number"
                      min={64}
                      max={16384}
                      value={customHInput}
                      onChange={(e) => {
                        setCustomHInput(e.target.value);
                        const v = parseInt(e.target.value, 10);
                        if (v >= 64) setCanvasH(v);
                      }}
                      className={`w-24 min-h-[40px] px-2.5 py-1 rounded-[10px] border text-xs font-mono ${inputSurfaceClass}`}
                      placeholder="Height"
                    />
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'filters' && (
              <div className="flex flex-col gap-3 text-xs">
                {selectedLayer ? (
                  <>
                    <label className="flex items-center justify-between gap-3 min-h-[38px]">
                      <span className="font-medium opacity-85">Opacity ({Math.round(selectedLayer.opacity * 100)}%)</span>
                      <input
                        type="range"
                        min={0.05}
                        max={1}
                        step={0.05}
                        value={selectedLayer.opacity}
                        onChange={(e) => updateSelected((l) => ({ ...l, opacity: Number(e.target.value) }))}
                        className="studio-slider w-44"
                      />
                    </label>
                    <label className="flex items-center justify-between gap-3 min-h-[38px]">
                      <span className="font-medium opacity-85">Rotate ({selectedLayer.rotation}°)</span>
                      <input
                        type="range"
                        min={-180}
                        max={180}
                        value={selectedLayer.rotation}
                        onChange={(e) => updateSelected((l) => ({ ...l, rotation: Number(e.target.value) }))}
                        className="studio-slider w-44"
                      />
                    </label>
                    <label className="flex items-center justify-between gap-3 min-h-[38px]">
                      <span className="font-medium opacity-85">Stroke ({selectedLayer.strokeWidth}px)</span>
                      <input
                        type="range"
                        min={0}
                        max={24}
                        value={selectedLayer.strokeWidth}
                        onChange={(e) => updateSelected((l) => ({ ...l, strokeWidth: Number(e.target.value) }))}
                        className="studio-slider w-44"
                      />
                    </label>
                  </>
                ) : (
                  <span className="opacity-70 py-2">Select a layer on canvas to adjust opacity, stroke, or rotation.</span>
                )}
              </div>
            )}
          </div>

          {/* 5 Persistent Bottom Navigation Tabs (min-height: 52px >= 48px) with Vector SVGs */}
          <nav className="grid grid-cols-5 min-h-[52px] border-t border-current/10 text-[11px] font-semibold mt-auto">
            {(
              [
                { tab: 'presets', label: 'Presets', icon: <IconSparkles size={17} /> },
                { tab: 'text', label: 'Text', icon: <IconType size={17} /> },
                { tab: 'objects', label: 'Objects', icon: <IconShapes size={17} /> },
                { tab: 'canvas', label: 'Canvas', icon: <IconCanvasFrame size={17} /> },
                { tab: 'filters', label: 'Filters', icon: <IconSliders size={17} /> },
              ] as { tab: DockTab; label: string; icon: React.ReactNode }[]
            ).map(({ tab, label, icon }) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  onClick={() => {
                    if (activeTab === tab && window.innerWidth < 768) {
                      setDrawerCollapsed((c) => !c);
                    } else {
                      setActiveTab(tab);
                      setDrawerCollapsed(false);
                    }
                  }}
                  className={`min-h-[52px] flex flex-col items-center justify-center gap-0.5 transition ${
                    isActive
                      ? 'text-blue-500 border-t-2 border-blue-500 bg-blue-500/10'
                      : 'opacity-70 hover:opacity-100'
                  }`}
                >
                  {icon}
                  <span>{label}</span>
                </button>
              );
            })}
          </nav>
        </aside>
      </div>

      {/* Export High-Resolution Modal (Supports 5+ digit custom resolutions) */}
      {showExportModal && (
        <div className="fixed inset-0 bg-black/65 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className={`rounded-2xl p-5 w-full max-w-sm border shadow-2xl ${glassClass}`}>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold tracking-wide uppercase">Export High-Res Image</h3>
              <button
                onClick={() => setShowExportModal(false)}
                className={`min-h-[34px] min-w-[34px] flex items-center justify-center rounded-[10px] border ${tileBaseClass}`}
              >
                <IconClose size={15} />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2.5 mb-3">
              <label className="text-xs font-medium">
                Width (px)
                <input
                  type="number"
                  min={64}
                  max={16384}
                  value={customWInput}
                  onChange={(e) => setCustomWInput(e.target.value)}
                  className={`w-full min-h-[42px] mt-1 px-2.5 py-1.5 rounded-[10px] border text-sm font-mono ${inputSurfaceClass}`}
                />
              </label>
              <label className="text-xs font-medium">
                Height (px)
                <input
                  type="number"
                  min={64}
                  max={16384}
                  value={customHInput}
                  onChange={(e) => setCustomHInput(e.target.value)}
                  className={`w-full min-h-[42px] mt-1 px-2.5 py-1.5 rounded-[10px] border text-sm font-mono ${inputSurfaceClass}`}
                />
              </label>
            </div>
            <div className="flex flex-wrap gap-1.5 mb-4">
              {[
                ['HD 1080p', 1080, 1080],
                ['2K QHD', 2560, 2560],
                ['4K UHD', 3840, 3840],
                ['8K Ultra', 7680, 7680],
                ['10000px', 10000, 10000],
              ].map(([lbl, w, h]) => (
                <button
                  key={String(lbl)}
                  onClick={() => {
                    setCustomWInput(String(w));
                    setCustomHInput(String(h));
                  }}
                  className={`min-h-[34px] px-2.5 py-1 rounded-[10px] border text-xs font-medium transition ${tileBaseClass}`}
                >
                  {lbl}
                </button>
              ))}
            </div>
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setShowExportModal(false)}
                className={`min-h-[42px] px-3.5 py-1.5 rounded-[11px] border text-xs font-medium ${tileBaseClass}`}
              >
                Cancel
              </button>
              <button
                onClick={() => handleExportImage('jpeg')}
                className={`min-h-[42px] px-3.5 py-1.5 rounded-[11px] border text-xs font-semibold ${tileBaseClass}`}
              >
                Save JPG
              </button>
              <button
                onClick={() => handleExportImage('png')}
                className="min-h-[42px] px-3.5 py-1.5 rounded-[11px] bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-sm"
              >
                Save PNG
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Quotes Modal */}
      {showQuotesModal && (
        <div className="fixed inset-0 bg-black/65 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className={`rounded-2xl p-5 w-full max-w-sm border shadow-2xl ${glassClass}`}>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold tracking-wide uppercase">Quotes Library</h3>
              <button
                onClick={() => setShowQuotesModal(false)}
                className={`min-h-[34px] min-w-[34px] flex items-center justify-center rounded-[10px] border ${tileBaseClass}`}
              >
                <IconClose size={15} />
              </button>
            </div>
            <div className="flex flex-col gap-2 max-h-60 overflow-y-auto studio-scroll mb-3">
              {QUOTES.map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    addText(q.text);
                    setShowQuotesModal(false);
                  }}
                  className={`text-left p-3 min-h-[48px] rounded-[12px] border transition ${tileBaseClass}`}
                >
                  <p className="text-xs font-medium">"{q.text}"</p>
                  <p className="text-[10px] opacity-60 mt-1">— {q.author}</p>
                </button>
              ))}
            </div>
            <div className="flex justify-end">
              <button
                onClick={() => setShowQuotesModal(false)}
                className={`min-h-[42px] px-4 py-1.5 rounded-[11px] border text-xs font-medium ${tileBaseClass}`}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {toastMsg && (
        <div className="fixed bottom-16 left-1/2 -translate-x-1/2 px-4 py-2 rounded-full bg-slate-900/90 border border-white/15 backdrop-blur-md text-white text-xs font-medium shadow-xl z-50">
          {toastMsg}
        </div>
      )}
    </div>
  );
}
