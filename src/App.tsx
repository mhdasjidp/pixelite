import React, { useEffect, useRef, useState, useCallback } from 'react';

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
      bgColor: '#1976D2',
      bgRadius: 16,
      depth3d: 0,
      depthColor: '#0D47A1',
    },
  ]);

  const [selectedId, setSelectedId] = useState<string | null>('layer-1');
  const [activeTab, setActiveTab] = useState<DockTab>('text');
  const [activeTool, setActiveTool] = useState<string>('edit');
  const [darkDock, setDarkDock] = useState(true);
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

  // --- Auto-fit and center canvas whenever pasteboard or inspector panel resizes ---
  const recomputeCanvasFit = useCallback(() => {
    const el = pasteboardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pad = 28;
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
    const el = pasteboardRef.current;
    if (!el || typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', recomputeCanvasFit);
      return () => window.removeEventListener('resize', recomputeCanvasFit);
    }
    const ro = new ResizeObserver(() => recomputeCanvasFit());
    ro.observe(el);
    window.addEventListener('orientationchange', recomputeCanvasFit);
    return () => {
      ro.disconnect();
      window.removeEventListener('orientationchange', recomputeCanvasFit);
    };
  }, [recomputeCanvasFit]);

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
            ctx.fillStyle = layer.bgColor || '#1976D2';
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
              ctx.fillStyle = layer.depthColor || '#0D47A1';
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
        ctx.strokeStyle = 'rgba(0, 229, 255, 0.45)';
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
        const innerRadius = 11 * invScale;

        ctx.save();
        ctx.translate(selectedLayer.x, selectedLayer.y);
        ctx.rotate((selectedLayer.rotation * Math.PI) / 180);

        const hw = selectedLayer.width / 2;
        const hh = selectedLayer.height / 2;

        ctx.strokeStyle = selectedLayer.locked ? '#FFB300' : '#00E5FF';
        ctx.lineWidth = 2.5 * invScale;
        ctx.setLineDash([10 * invScale, 7 * invScale]);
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
          ctx.fillStyle = '#1976D2';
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
            ctx.fillStyle = '#1976D2';
            ctx.fill();
          }

          // Bottom-center Rotate Handle
          const rotDist = 42 * invScale;
          ctx.beginPath();
          ctx.moveTo(0, hh);
          ctx.lineTo(0, hh + rotDist);
          ctx.strokeStyle = '#00E5FF';
          ctx.lineWidth = 2.5 * invScale;
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(0, hh + rotDist, handleRadius, 0, Math.PI * 2);
          ctx.fillStyle = '#FFFFFF';
          ctx.fill();
          ctx.beginPath();
          ctx.arc(0, hh + rotDist, innerRadius, 0, Math.PI * 2);
          ctx.fillStyle = '#00E5FF';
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
      fill: '#1976D2',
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
      if (Math.abs(cx - l.x) <= l.width / 2 + hitRadiusCanvas * 0.35 && Math.abs(cy - l.y) <= l.height / 2 + hitRadiusCanvas * 0.35) {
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
        prev.map((l) => (l.id === st.layerId ? { ...l, x: Math.round(st.origX + dx), y: Math.round(st.origY + dy) } : l))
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

  return (
    <div className="studio-root flex flex-col w-full bg-[#1E1E1E] select-none overflow-hidden">
      {/* 1. Primary Flat Studio Blue Header (#1976D2) — 44px+ touch targets */}
      <header className="flex items-center justify-between min-h-[52px] px-2.5 bg-[#1976D2] text-white shrink-0 shadow z-30">
        <div className="flex items-center gap-1.5 overflow-x-auto">
          <button
            onClick={() => addText('New Text')}
            className="min-h-[44px] min-w-[44px] px-3 py-1.5 rounded-lg bg-white/15 active:bg-white/30 text-xs sm:text-sm font-semibold shrink-0"
            title="Add Text"
          >
            + Text
          </button>
          <button
            onClick={() => addShape('rounded')}
            className="min-h-[44px] min-w-[44px] px-3 py-1.5 rounded-lg bg-white/15 active:bg-white/30 text-xs sm:text-sm font-semibold shrink-0"
            title="Add Shape"
          >
            + Shape
          </button>
          <label className="min-h-[44px] min-w-[44px] px-3 py-1.5 rounded-lg bg-white/15 active:bg-white/30 text-xs sm:text-sm font-semibold cursor-pointer flex items-center shrink-0">
            + Image
            <input type="file" accept="image/*" className="hidden" onChange={(e) => handleImportImage(e, false)} />
          </label>
          <button
            onClick={() => {
              setCustomWInput(String(canvasW));
              setCustomHInput(String(canvasH));
              setShowExportModal(true);
            }}
            className="min-h-[44px] min-w-[44px] px-3 py-1.5 rounded-lg bg-white/15 active:bg-white/30 text-xs sm:text-sm font-semibold shrink-0"
          >
            Save / Export
          </button>
          <button
            onClick={() => setShowQuotesModal(true)}
            className="min-h-[44px] min-w-[44px] px-3 py-1.5 rounded-lg bg-white/15 active:bg-white/30 text-xs sm:text-sm font-semibold hidden sm:inline-flex items-center shrink-0"
          >
            Quotes
          </button>
        </div>

        <div className="flex items-center gap-1.5 shrink-0 ml-2">
          {/* Compact Update Button with notification dot / badge */}
          <button
            onClick={handleUpdateClick}
            data-testid="top_update_btn"
            className={`relative flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 py-1.5 rounded-full text-xs font-semibold transition ${
              updateAvailable
                ? 'bg-amber-400/30 border border-amber-300 text-white'
                : 'bg-white/15 active:bg-white/30 text-white'
            }`}
            title="Check & reload latest build"
          >
            <span>↻</span>
            <span>Update</span>
            {updateAvailable && (
              <span
                className="inline-block w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse"
                title="New update available"
              />
            )}
          </button>

          <button
            onClick={() => setDarkDock((d) => !d)}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg bg-white/15 active:bg-white/30 text-sm"
            title="Toggle Dock Theme"
          >
            {darkDock ? '☀️' : '🌙'}
          </button>
        </div>
      </header>

      {/* 2. Secondary Contextual Utility Bar — 44px+ touch targets */}
      <div
        className={`flex items-center justify-between min-h-[48px] px-2.5 shrink-0 border-b z-20 ${
          darkDock ? 'bg-[#25282E] text-white border-white/10' : 'bg-[#F3F5F8] text-slate-800 border-slate-300'
        }`}
      >
        <div className="flex items-center gap-1.5 overflow-x-auto">
          <button
            disabled={!selectedLayer}
            onClick={() => {
              if (!selectedId) return;
              pushUndo(layers);
              setLayers((prev) => prev.filter((l) => l.id !== selectedId));
              setSelectedId(null);
            }}
            className="min-h-[44px] min-w-[44px] px-2.5 py-1 rounded-lg text-xs font-medium bg-red-500/20 text-red-300 disabled:opacity-30 shrink-0"
          >
            🗑️ Delete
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
            className="min-h-[44px] min-w-[44px] px-2.5 py-1 rounded-lg text-xs font-medium bg-white/10 disabled:opacity-30 shrink-0"
          >
            📋 Copy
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
            className="min-h-[44px] min-w-[44px] px-2.5 py-1 rounded-lg text-xs bg-white/10 disabled:opacity-30 shrink-0"
          >
            ↶ Undo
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
            className="min-h-[44px] min-w-[44px] px-2.5 py-1 rounded-lg text-xs bg-white/10 disabled:opacity-30 shrink-0"
          >
            ↷ Redo
          </button>
        </div>

        <div className="flex items-center gap-1.5 shrink-0 ml-2">
          <div className="flex items-center rounded-lg overflow-hidden bg-white/10">
            <button
              onClick={() => setZoomLock((z) => !z)}
              className={`min-h-[44px] px-2.5 py-1 text-xs font-mono ${
                zoomLock ? 'bg-[#1976D2] text-white' : ''
              }`}
              title="Toggle Zoom Lock"
            >
              🔍
            </button>
            <button
              onClick={() => {
                setZoomScale(1);
                setPanOffset({ x: 0, y: 0 });
              }}
              className="min-h-[44px] px-2 py-1 text-xs font-mono"
              title="Reset Zoom to 100%"
            >
              {Math.round(zoomScale * 100)}%
            </button>
          </div>
          <button
            onClick={() => setShowGrid((g) => !g)}
            className={`min-h-[44px] min-w-[44px] px-2.5 py-1 rounded-lg text-xs ${
              showGrid ? 'bg-cyan-500 text-black font-semibold' : 'bg-white/10'
            }`}
          >
            # Grid
          </button>
          <button
            onClick={() => setShowLayers((s) => !s)}
            className={`min-h-[44px] px-3 py-1 rounded-lg text-xs font-semibold ${
              showLayers ? 'bg-[#1976D2] text-white' : 'bg-white/10'
            }`}
          >
            📚 {layers.length}
          </button>
        </div>
      </div>

      {/* 3. Adaptive Body: Portrait = Canvas Top / Dock Bottom; Landscape Tablet (>=768px) = Canvas Left / Inspector Right (340-380px) */}
      <div className="studio-body">
        {/* Pasteboard Workspace with touch-action: none and automatic ResizeObserver fit */}
        <div
          ref={pasteboardRef}
          className="canvas-pasteboard relative flex-1 flex items-center justify-center overflow-hidden bg-[#1E1E1E] p-3"
        >
          <div
            className="relative shadow-2xl overflow-hidden flex items-center justify-center"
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

          {showLayers && (
            <div className="absolute right-0 top-0 bottom-0 w-72 max-w-[85vw] bg-[#25282E] border-l border-white/15 p-3 overflow-y-auto z-30 shadow-2xl">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-bold">Layers ({layers.length})</h3>
                <button
                  onClick={() => setShowLayers(false)}
                  className="min-h-[44px] min-w-[44px] flex items-center justify-center text-xs rounded-lg bg-white/10"
                >
                  ✕
                </button>
              </div>
              <div className="flex flex-col gap-2">
                {[...layers].reverse().map((l) => (
                  <div
                    key={l.id}
                    onClick={() => setSelectedId(l.id)}
                    className={`flex items-center justify-between p-2 min-h-[48px] rounded-lg cursor-pointer border ${
                      l.id === selectedId ? 'border-[#1976D2] bg-[#1976D2]/20' : 'border-white/10 bg-white/5'
                    }`}
                  >
                    <span className="text-xs font-medium truncate max-w-[130px]">{l.name}</span>
                    <div className="flex items-center gap-1">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setLayers((prev) => prev.map((x) => (x.id === l.id ? { ...x, visible: !x.visible } : x)));
                        }}
                        className="min-h-[40px] min-w-[40px] flex items-center justify-center text-xs rounded bg-white/5"
                      >
                        {l.visible ? '👁️' : '🙈'}
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setLayers((prev) => prev.map((x) => (x.id === l.id ? { ...x, locked: !x.locked } : x)));
                        }}
                        className="min-h-[40px] min-w-[40px] flex items-center justify-center text-xs rounded bg-white/5"
                      >
                        {l.locked ? '🔒' : '🔓'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* 4. Adaptive Inspector Panel & 5 Persistent Tabs */}
        <aside
          className={`studio-inspector border-t ${
            darkDock ? 'bg-[#25282E] text-white border-white/10' : 'bg-white text-slate-800 border-slate-200'
          }`}
        >
          <div className="studio-inspector-scroll p-3">
            {activeTab === 'presets' && (
              <div className="grid grid-cols-2 gap-2">
                {[
                  { name: 'Default White', bg1: '#FFFFFF', bg2: '#FFFFFF', txt: 'New Text', color: '#212121', mode: 'color' as const },
                  { name: 'Classic Studio', bg1: '#1A237E', bg2: '#0D47A1', txt: 'PIXEL STUDIO', color: '#FFFFFF', mode: 'gradient' as const },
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
                    className="min-h-[44px] px-3 py-2 rounded-lg text-xs font-semibold bg-[#1976D2] text-white active:opacity-80"
                  >
                    {tpl.name}
                  </button>
                ))}
              </div>
            )}

            {activeTab === 'text' && (
              <div className="flex flex-col gap-3">
                {selectedLayer && selectedLayer.type === 'text' ? (
                  <>
                    {/* Responsive Wrapping Tool Grid — Prevents Horizontal Clipping */}
                    <div className="tool-grid">
                      {[
                        { id: 'styles', icon: '🎨', label: 'Styles', action: () => setActiveTool('styles') },
                        { id: 'edit', icon: '✏️', label: 'Edit', action: () => setActiveTool('edit') },
                        {
                          id: 'delete',
                          icon: '🗑️',
                          label: 'Delete',
                          action: () => {
                            pushUndo(layers);
                            setLayers((prev) => prev.filter((l) => l.id !== selectedId));
                            setSelectedId(null);
                          },
                        },
                        {
                          id: 'copy',
                          icon: '📋',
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
                        { id: 'front', icon: '⬆️', label: 'To Front', action: bringToFront },
                        { id: 'back', icon: '⬇️', label: 'To Back', action: sendToBack },
                        { id: 'size', icon: '🔠', label: 'Size', action: () => setActiveTool('size') },
                        { id: 'color', icon: '🌈', label: 'Color', action: () => setActiveTool('color') },
                        { id: 'font', icon: '🔤', label: 'Font', action: () => setActiveTool('font') },
                        { id: 'style', icon: '𝐁', label: 'Style', action: () => setActiveTool('style') },
                        { id: 'stroke', icon: '✒️', label: 'Stroke', action: () => setActiveTool('stroke') },
                        { id: '3d', icon: '🧊', label: '3D Text', action: () => setActiveTool('3d') },
                      ].map((t) => (
                        <button
                          key={t.id}
                          onClick={t.action}
                          className={`flex flex-col items-center justify-center min-h-[56px] p-1.5 rounded-lg text-[11px] font-medium border transition ${
                            activeTool === t.id
                              ? 'bg-[#1976D2]/20 border-[#1976D2] text-[#1976D2]'
                              : 'bg-white/5 border-white/10'
                          }`}
                        >
                          <span className="text-base leading-none mb-1">{t.icon}</span>
                          <span className="truncate max-w-full">{t.label}</span>
                        </button>
                      ))}
                    </div>

                    {/* Sub-tool Inspector Controls */}
                    <div className="flex flex-col gap-2.5 pt-2 border-t border-white/10">
                      <div className="flex flex-wrap items-center gap-2">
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
                          className="flex-1 min-w-[180px] min-h-[44px] px-3 py-1.5 rounded-lg bg-black/25 border border-white/15 text-sm"
                        />
                        <input
                          type="color"
                          value={selectedLayer.fill}
                          onChange={(e) => updateSelected((l) => ({ ...l, fill: e.target.value }))}
                          className="w-11 h-11 rounded-lg cursor-pointer shrink-0"
                          title="Text Color"
                        />
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <label className="flex items-center gap-2 text-xs flex-1 min-w-[140px]">
                          <span className="shrink-0">Size ({selectedLayer.fontSize || 80}px)</span>
                          <input
                            type="range"
                            min={16}
                            max={260}
                            value={selectedLayer.fontSize || 80}
                            onChange={(e) => updateSelected((l) => ({ ...l, fontSize: Number(e.target.value) }))}
                            className="flex-1"
                          />
                        </label>
                        <button
                          onClick={() => updateSelected((l) => ({ ...l, bold: !l.bold }))}
                          className={`min-h-[44px] min-w-[44px] px-3 rounded-lg text-xs font-bold ${
                            selectedLayer.bold ? 'bg-[#1976D2] text-white' : 'bg-white/10'
                          }`}
                        >
                          B
                        </button>
                        <button
                          onClick={() => updateSelected((l) => ({ ...l, italic: !l.italic }))}
                          className={`min-h-[44px] min-w-[44px] px-3 rounded-lg text-xs italic ${
                            selectedLayer.italic ? 'bg-[#1976D2] text-white' : 'bg-white/10'
                          }`}
                        >
                          I
                        </button>
                        <label className="flex items-center gap-1.5 text-xs">
                          <span>3D</span>
                          <input
                            type="range"
                            min={0}
                            max={30}
                            value={selectedLayer.depth3d || 0}
                            onChange={(e) => updateSelected((l) => ({ ...l, depth3d: Number(e.target.value) }))}
                            className="w-20"
                          />
                        </label>
                      </div>

                      {/* Font Script Filters + Custom .ttf/.otf Font Upload */}
                      <div className="flex flex-wrap items-center gap-1.5 py-1">
                        {(['All', 'Malayalam', 'Arabic', 'Latin'] as const).map((cat) => (
                          <button
                            key={cat}
                            onClick={() => setFontFilter(cat)}
                            className={`min-h-[38px] px-3 py-1 rounded-lg text-xs ${
                              fontFilter === cat ? 'bg-[#1976D2] text-white font-semibold' : 'bg-white/10'
                            }`}
                          >
                            {cat}
                          </button>
                        ))}
                        <label className="ml-auto min-h-[38px] px-3 py-1 rounded-lg text-xs font-semibold bg-cyan-500/20 text-cyan-300 border border-cyan-400/40 cursor-pointer flex items-center shrink-0">
                          + .ttf/.otf
                          <input type="file" accept=".ttf,.otf,.woff,.woff2" className="hidden" onChange={handleImportFont} />
                        </label>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 max-h-36 overflow-y-auto pr-1">
                        {visibleFonts.map((f) => (
                          <button
                            key={f.id}
                            onClick={() => updateSelected((l) => ({ ...l, fontFamily: f.family }))}
                            style={{ fontFamily: `"${f.family}", sans-serif` }}
                            className={`min-h-[42px] px-2.5 py-1.5 rounded-lg text-xs truncate border ${
                              selectedLayer.fontFamily === f.family
                                ? 'bg-[#1976D2] text-white border-[#1976D2]'
                                : 'bg-white/5 border-white/10'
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
                      className="flex flex-col items-center justify-center min-h-[60px] p-2 rounded-lg bg-[#1976D2] text-white text-xs font-semibold"
                    >
                      <span className="text-base mb-1">＋</span>
                      <span>+ Text</span>
                    </button>
                    <button
                      onClick={() => setShowQuotesModal(true)}
                      className="flex flex-col items-center justify-center min-h-[60px] p-2 rounded-lg bg-white/10 text-xs font-semibold"
                    >
                      <span className="text-base mb-1">❝</span>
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
                    className="flex flex-col items-center justify-center min-h-[58px] p-1.5 rounded-lg bg-[#1976D2] text-white text-[11px] font-semibold"
                  >
                    <span className="text-base mb-1">▢</span>
                    <span>Rect</span>
                  </button>
                  <button
                    onClick={() => addShape('circle')}
                    className="flex flex-col items-center justify-center min-h-[58px] p-1.5 rounded-lg bg-[#1976D2] text-white text-[11px] font-semibold"
                  >
                    <span className="text-base mb-1">◯</span>
                    <span>Circle</span>
                  </button>
                  <button
                    onClick={() => addShape('triangle')}
                    className="flex flex-col items-center justify-center min-h-[58px] p-1.5 rounded-lg bg-[#1976D2] text-white text-[11px] font-semibold"
                  >
                    <span className="text-base mb-1">△</span>
                    <span>Triangle</span>
                  </button>
                  <label className="flex flex-col items-center justify-center min-h-[58px] p-1.5 rounded-lg bg-white/10 text-[11px] font-semibold cursor-pointer">
                    <span className="text-base mb-1">🖼️</span>
                    <span>Import</span>
                    <input type="file" accept="image/*" className="hidden" onChange={(e) => handleImportImage(e, false)} />
                  </label>
                  <button
                    disabled={!selectedLayer}
                    onClick={bringToFront}
                    className="flex flex-col items-center justify-center min-h-[58px] p-1.5 rounded-lg bg-white/10 text-[11px] font-semibold disabled:opacity-30"
                  >
                    <span className="text-base mb-1">⬆️</span>
                    <span>To Front</span>
                  </button>
                  <button
                    disabled={!selectedLayer}
                    onClick={sendToBack}
                    className="flex flex-col items-center justify-center min-h-[58px] p-1.5 rounded-lg bg-white/10 text-[11px] font-semibold disabled:opacity-30"
                  >
                    <span className="text-base mb-1">⬇️</span>
                    <span>To Back</span>
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-white/10">
                  {['⭐', '🔥', '👑', '🚀', '💎', '🎨'].map((emo) => (
                    <button
                      key={emo}
                      onClick={() => addText(emo)}
                      className="min-h-[44px] min-w-[44px] rounded-lg bg-white/10 text-lg flex items-center justify-center"
                    >
                      {emo}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'canvas' && (
              <div className="flex flex-col gap-3">
                <div className="tool-grid">
                  <button
                    onClick={() => setBgMode('color')}
                    className={`flex flex-col items-center justify-center min-h-[56px] p-1.5 rounded-lg text-[11px] font-semibold ${
                      bgMode === 'color' ? 'bg-[#1976D2] text-white' : 'bg-white/10'
                    }`}
                  >
                    <span className="text-base mb-1">🎨</span>
                    <span>Color</span>
                  </button>
                  <button
                    onClick={() => setBgMode('transparent')}
                    className={`flex flex-col items-center justify-center min-h-[56px] p-1.5 rounded-lg text-[11px] font-semibold ${
                      bgMode === 'transparent' ? 'bg-[#1976D2] text-white' : 'bg-white/10'
                    }`}
                  >
                    <span className="text-base mb-1">🏁</span>
                    <span>Transp.</span>
                  </button>
                  <button
                    onClick={() => setBgMode('gradient')}
                    className={`flex flex-col items-center justify-center min-h-[56px] p-1.5 rounded-lg text-[11px] font-semibold ${
                      bgMode === 'gradient' ? 'bg-[#1976D2] text-white' : 'bg-white/10'
                    }`}
                  >
                    <span className="text-base mb-1">🌈</span>
                    <span>Gradient</span>
                  </button>
                  <label className="flex flex-col items-center justify-center min-h-[56px] p-1.5 rounded-lg bg-white/10 text-[11px] font-semibold cursor-pointer">
                    <span className="text-base mb-1">🖼️</span>
                    <span>Gallery</span>
                    <input type="file" accept="image/*" className="hidden" onChange={(e) => handleImportImage(e, true)} />
                  </label>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-white/10">
                  <input
                    type="color"
                    value={bgColor}
                    onChange={(e) => setBgColor(e.target.value)}
                    className="w-11 h-11 rounded-lg cursor-pointer"
                  />
                  {bgMode === 'gradient' && (
                    <input
                      type="color"
                      value={bgColor2}
                      onChange={(e) => setBgColor2(e.target.value)}
                      className="w-11 h-11 rounded-lg cursor-pointer"
                    />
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
                      className="w-24 min-h-[44px] px-2.5 py-1 rounded-lg bg-black/25 border border-white/15 text-xs font-mono"
                      placeholder="Width"
                    />
                    <span className="text-xs">×</span>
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
                      className="w-24 min-h-[44px] px-2.5 py-1 rounded-lg bg-black/25 border border-white/15 text-xs font-mono"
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
                    <label className="flex items-center justify-between gap-2 min-h-[40px]">
                      <span>Opacity ({Math.round(selectedLayer.opacity * 100)}%)</span>
                      <input
                        type="range"
                        min={0.05}
                        max={1}
                        step={0.05}
                        value={selectedLayer.opacity}
                        onChange={(e) => updateSelected((l) => ({ ...l, opacity: Number(e.target.value) }))}
                        className="w-44"
                      />
                    </label>
                    <label className="flex items-center justify-between gap-2 min-h-[40px]">
                      <span>Rotate ({selectedLayer.rotation}°)</span>
                      <input
                        type="range"
                        min={-180}
                        max={180}
                        value={selectedLayer.rotation}
                        onChange={(e) => updateSelected((l) => ({ ...l, rotation: Number(e.target.value) }))}
                        className="w-44"
                      />
                    </label>
                    <label className="flex items-center justify-between gap-2 min-h-[40px]">
                      <span>Stroke ({selectedLayer.strokeWidth}px)</span>
                      <input
                        type="range"
                        min={0}
                        max={24}
                        value={selectedLayer.strokeWidth}
                        onChange={(e) => updateSelected((l) => ({ ...l, strokeWidth: Number(e.target.value) }))}
                        className="w-44"
                      />
                    </label>
                  </>
                ) : (
                  <span className="opacity-70 py-2">Select a layer on canvas to adjust opacity, stroke, or rotation.</span>
                )}
              </div>
            )}
          </div>

          {/* 5 Persistent Bottom Navigation Tabs (min-height: 52px >= 48px) */}
          <nav className="grid grid-cols-5 min-h-[52px] border-t border-white/10 text-xs font-semibold mt-auto">
            {(
              [
                ['presets', 'Presets'],
                ['text', 'A Text'],
                ['objects', '⬡ Objects'],
                ['canvas', '▢ Canvas'],
                ['filters', '✨ Filters'],
              ] as [DockTab, string][]
            ).map(([tab, label]) => (
              <button
                key={tab}
                onClick={() => {
                  setActiveTab(tab);
                }}
                className={`min-h-[52px] flex items-center justify-center transition ${
                  activeTab === tab
                    ? 'text-[#1976D2] border-t-2 border-[#1976D2] bg-[#1976D2]/10'
                    : 'opacity-75 active:opacity-100'
                }`}
              >
                {label}
              </button>
            ))}
          </nav>
        </aside>
      </div>

      {/* Export High-Resolution Modal (Supports 5+ digit custom resolutions) */}
      {showExportModal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-[#25282E] text-white rounded-xl p-5 w-full max-w-sm border border-white/15 shadow-2xl">
            <h3 className="text-base font-bold mb-3">Export High-Res Image</h3>
            <div className="grid grid-cols-2 gap-2 mb-3">
              <label className="text-xs">
                Width (px)
                <input
                  type="number"
                  min={64}
                  max={16384}
                  value={customWInput}
                  onChange={(e) => setCustomWInput(e.target.value)}
                  className="w-full min-h-[44px] mt-1 px-2.5 py-1.5 rounded-lg bg-black/30 border border-white/20 text-sm font-mono"
                />
              </label>
              <label className="text-xs">
                Height (px)
                <input
                  type="number"
                  min={64}
                  max={16384}
                  value={customHInput}
                  onChange={(e) => setCustomHInput(e.target.value)}
                  className="w-full min-h-[44px] mt-1 px-2.5 py-1.5 rounded-lg bg-black/30 border border-white/20 text-sm font-mono"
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
                  className="min-h-[38px] px-2.5 py-1 rounded-lg bg-white/10 active:bg-white/25 text-xs"
                >
                  {lbl}
                </button>
              ))}
            </div>
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setShowExportModal(false)}
                className="min-h-[44px] px-3.5 py-1.5 rounded-lg bg-white/10 text-xs"
              >
                Cancel
              </button>
              <button
                onClick={() => handleExportImage('jpeg')}
                className="min-h-[44px] px-3.5 py-1.5 rounded-lg bg-white/15 text-xs font-semibold"
              >
                Save JPG
              </button>
              <button
                onClick={() => handleExportImage('png')}
                className="min-h-[44px] px-3.5 py-1.5 rounded-lg bg-[#1976D2] text-white text-xs font-semibold"
              >
                Save PNG
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Quotes Modal */}
      {showQuotesModal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-[#25282E] text-white rounded-xl p-5 w-full max-w-sm border border-white/15 shadow-2xl">
            <h3 className="text-base font-bold mb-3">Quotes Library</h3>
            <div className="flex flex-col gap-2 max-h-60 overflow-y-auto mb-3">
              {QUOTES.map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    addText(q.text);
                    setShowQuotesModal(false);
                  }}
                  className="text-left p-3 min-h-[48px] rounded-lg bg-white/5 active:bg-white/15 border border-white/10"
                >
                  <p className="text-xs font-medium">"{q.text}"</p>
                  <p className="text-[10px] opacity-60 mt-1">— {q.author}</p>
                </button>
              ))}
            </div>
            <div className="flex justify-end">
              <button
                onClick={() => setShowQuotesModal(false)}
                className="min-h-[44px] px-4 py-1.5 rounded-lg bg-white/10 text-xs"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {toastMsg && (
        <div className="fixed bottom-16 left-1/2 -translate-x-1/2 px-4 py-2 rounded-full bg-black/85 text-white text-xs font-medium shadow-lg z-50">
          {toastMsg}
        </div>
      )}
    </div>
  );
}
