import React, { useEffect, useRef, useState, useCallback } from 'react';
import {
  BUILT_IN_FONTS,
  BuiltInFont,
  CATEGORIZED_QUOTES,
  createDefaultLayer,
  DEFAULT_GLOBAL_FILTERS,
  DEFAULT_GRADIENT,
  DockTab,
  GlobalFilterConfig,
  GradientConfig,
  LayerItem,
  PerspectiveQuad,
  ProjectFile,
  SavedTextStyle,
  ShapeKind,
  VECTOR_STICKERS,
} from './types';
import { renderLayerContent, renderStudioScene } from './engine/canvasRenderer';
import {
  deleteProjectFromDb,
  loadCustomFontsFromDb,
  loadDraftFromDb,
  loadProjectsFromDb,
  loadTextStylesFromDb,
  saveCustomFontToDb,
  saveDraftToDb,
  saveProjectToDb,
  saveTextStyleToDb,
} from './engine/storage';
import { LayersPanel } from './components/LayersPanel';
import { ExportFormat, ExportModal } from './components/ExportModal';
import { TextToolsPanel } from './tools/textTools';
import { DrawConfig, ObjectToolsPanel } from './tools/objectTools';
import { CanvasToolsPanel } from './tools/canvasTools';
import { FilterToolsPanel } from './tools/filterTools';
import {
  IconCanvasFrame,
  IconChevronDown,
  IconChevronUp,
  IconClose,
  IconCopy,
  IconDownload,
  IconFolder,
  IconFullscreen,
  IconGrid,
  IconImage,
  IconLayers,
  IconMagnet,
  IconMinus,
  IconMoon,
  IconPlus,
  IconQuote,
  IconRedo,
  IconRefreshCw,
  IconShapes,
  IconSliders,
  IconSparkles,
  IconSun,
  IconTrash,
  IconType,
  IconUndo,
  IconUpload,
  IconZoom,
} from './Icons';

declare const __APP_BUILD_ID__: string;

type DragMode =
  | 'none'
  | 'move'
  | 'scale'
  | 'width'
  | 'rotate'
  | 'persp-tl'
  | 'persp-tr'
  | 'persp-br'
  | 'persp-bl'
  | 'bezier-pt'
  | 'freehand';

const POSTER_PRESETS: {
  name: string;
  badge: string;
  bgMode: 'color' | 'gradient';
  bg1: string;
  bg2: string;
  txt: string;
  color: string;
  font: string;
  depth3d: number;
  depthColor: string;
  strokeWidth: number;
  strokeColor: string;
  reflection: boolean;
  shadowGlow: boolean;
}[] = [
  {
    name: 'Default White',
    badge: 'Minimal',
    bgMode: 'color',
    bg1: '#FFFFFF',
    bg2: '#FFFFFF',
    txt: 'New Text',
    color: '#212121',
    font: 'Montserrat',
    depth3d: 0,
    depthColor: '#1E3A8A',
    strokeWidth: 0,
    strokeColor: '#000000',
    reflection: false,
    shadowGlow: false,
  },
  {
    name: '3D Gold Studio',
    badge: '3D Extrude',
    bgMode: 'gradient',
    bg1: '#0F172A',
    bg2: '#1E1B4B',
    txt: '3D STUDIO',
    color: '#FACC15',
    font: 'Anton',
    depth3d: 16,
    depthColor: '#78350F',
    strokeWidth: 3,
    strokeColor: '#451A03',
    reflection: false,
    shadowGlow: false,
  },
  {
    name: 'Cyber Neon Glow',
    badge: 'Neon',
    bgMode: 'gradient',
    bg1: '#140024',
    bg2: '#090D16',
    txt: 'NEON VIVID',
    color: '#E0F2FE',
    font: 'Montserrat',
    depth3d: 0,
    depthColor: '#06B6D4',
    strokeWidth: 4,
    strokeColor: '#06B6D4',
    reflection: true,
    shadowGlow: true,
  },
  {
    name: 'Reflective Chrome',
    badge: 'Reflective',
    bgMode: 'gradient',
    bg1: '#111827',
    bg2: '#1F2937',
    txt: 'REFLECT',
    color: '#F8FAFC',
    font: 'Bebas Neue',
    depth3d: 8,
    depthColor: '#334155',
    strokeWidth: 2,
    strokeColor: '#0F172A',
    reflection: true,
    shadowGlow: false,
  },
  {
    name: 'Retro Sunset 80s',
    badge: 'Retro',
    bgMode: 'gradient',
    bg1: '#4C1D95',
    bg2: '#BE185D',
    txt: 'RETRO WAVE',
    color: '#FDE047',
    font: 'Bangers',
    depth3d: 12,
    depthColor: '#311042',
    strokeWidth: 3,
    strokeColor: '#EC4899',
    reflection: false,
    shadowGlow: true,
  },
  {
    name: 'Classic Impact Meme',
    badge: 'Meme',
    bgMode: 'gradient',
    bg1: '#1E293B',
    bg2: '#0F172A',
    txt: 'WHEN DESIGN HITS',
    color: '#FFFFFF',
    font: 'Anton',
    depth3d: 0,
    depthColor: '#000000',
    strokeWidth: 7,
    strokeColor: '#000000',
    reflection: false,
    shadowGlow: false,
  },
  {
    name: 'Malayalam Poster',
    badge: 'Malayalam',
    bgMode: 'gradient',
    bg1: '#064E3B',
    bg2: '#022C22',
    txt: 'നമസ്കാരം',
    color: '#FDE68A',
    font: 'Noto Sans Malayalam',
    depth3d: 8,
    depthColor: '#022C22',
    strokeWidth: 2,
    strokeColor: '#047857',
    reflection: false,
    shadowGlow: false,
  },
  {
    name: 'Arabic Calligraphy',
    badge: 'Arabic',
    bgMode: 'gradient',
    bg1: '#1E1B4B',
    bg2: '#0F172A',
    txt: 'مرحبا بكم',
    color: '#FCD34D',
    font: 'Cairo',
    depth3d: 10,
    depthColor: '#1E1B4B',
    strokeWidth: 2,
    strokeColor: '#B45309',
    reflection: true,
    shadowGlow: false,
  },
];

export default function App() {
  const [canvasW, setCanvasW] = useState(1080);
  const [canvasH, setCanvasH] = useState(1080);
  const [bgMode, setBgMode] = useState<'color' | 'transparent' | 'gradient' | 'image' | 'gallery'>('color');
  const [bgColor, setBgColor] = useState('#FFFFFF');
  const [bgGradient, setBgGradient] = useState<GradientConfig>({ ...DEFAULT_GRADIENT });
  const [bgImage, setBgImage] = useState<string | null>(null);
  const [bgBlur, setBgBlur] = useState(0);
  const [bgGalleryId, setBgGalleryId] = useState('bg-pure-white');

  const [layers, setLayers] = useState<LayerItem[]>([
    createDefaultLayer({
      id: 'layer-1',
      name: 'New Text',
      type: 'text',
      text: 'New Text',
      x: 540,
      y: 540,
      width: 720,
      height: 180,
      fill: '#212121',
      fontFamily: 'Montserrat',
      fontSize: 92,
    }),
  ]);

  const [selectedId, setSelectedId] = useState<string | null>('layer-1');
  const [multiSelectedIds, setMultiSelectedIds] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState<DockTab>('text');
  const [activeTool, setActiveTool] = useState<string>('edit');
  const [darkDock, setDarkDock] = useState(true);
  const [drawerCollapsed, setDrawerCollapsed] = useState(false);

  // Viewport & Guides
  const [zoomLock, setZoomLock] = useState(false);
  const [zoomScale, setZoomScale] = useState(1);
  const [panOffset, setPanOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [showGrid, setShowGrid] = useState(false);
  const [gridRows, setGridRows] = useState(3);
  const [gridCols, setGridCols] = useState(3);
  const [snapToGrid, setSnapToGrid] = useState(true);
  const [showSafeMargins, setShowSafeMargins] = useState(false);
  const [snapGuides, setSnapGuides] = useState<{ x?: number; y?: number }>({});

  // Panels & Modals
  const [showLayers, setShowLayers] = useState(false);
  const [showExportModal, setShowExportModal] = useState(false);
  const [showQuotesModal, setShowQuotesModal] = useState(false);
  const [quoteCategory, setQuoteCategory] = useState<'All' | 'English' | 'Arabic' | 'Malayalam'>('All');
  const [showProjectsModal, setShowProjectsModal] = useState(false);
  const [showCameraModal, setShowCameraModal] = useState(false);

  // Custom Resolution & Assets
  const [customWInput, setCustomWInput] = useState('1080');
  const [customHInput, setCustomHInput] = useState('1080');
  const [customFonts, setCustomFonts] = useState<BuiltInFont[]>([]);
  const [recentFonts, setRecentFonts] = useState<string[]>(['Montserrat', 'Noto Sans Malayalam', 'Cairo']);
  const [savedProjects, setSavedProjects] = useState<ProjectFile[]>([]);
  const [savedStyles, setSavedStyles] = useState<SavedTextStyle[]>([]);
  const [projectNameInput, setProjectNameInput] = useState('My Poster Project');

  // Global Photo Filters & Color Grading
  const [globalFilters, setGlobalFilters] = useState<GlobalFilterConfig>({ ...DEFAULT_GLOBAL_FILTERS });

  // Interactive Canvas Tools (Eyedropper & Freehand Draw/Eraser)
  const [eyedropperTarget, setEyedropperTarget] = useState<string | null>(null);
  const [drawConfig, setDrawConfig] = useState<DrawConfig>({
    active: false,
    mode: 'draw',
    color: '#2563EB',
    size: 12,
    smoothness: 5,
    dashed: false,
    neonGlow: false,
    fillInside: false,
  });

  // 50+ Step Undo/Redo History
  const [undoStack, setUndoStack] = useState<LayerItem[][]>([]);
  const [redoStack, setRedoStack] = useState<LayerItem[][]>([]);
  const [updateAvailable, setUpdateAvailable] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [renderTick, setRenderTick] = useState(0);

  const pasteboardRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [fitSize, setFitSize] = useState<{ w: number; h: number }>({ w: 360, h: 360 });

  const imageCacheRef = useRef<Record<string, HTMLImageElement>>({});
  const chromaCacheRef = useRef<Record<string, HTMLCanvasElement>>({});

  const dragStateRef = useRef<{
    mode: DragMode;
    layerId: string | null;
    bezierIndex?: number;
    startX: number;
    startY: number;
    origX: number;
    origY: number;
    origW: number;
    origH: number;
    origFontSize: number;
    origRot: number;
    origQuad?: PerspectiveQuad;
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

  // --- Load Persisted Custom Fonts, Styles & Projects from IndexedDB on Startup ---
  useEffect(() => {
    loadCustomFontsFromDb().then((fonts) => {
      if (fonts.length > 0) setCustomFonts(fonts);
    });
    loadTextStylesFromDb().then((styles) => {
      if (styles.length > 0) setSavedStyles(styles);
    });
    loadProjectsFromDb().then((projs) => {
      setSavedProjects(projs);
    });
  }, []);

  // --- Automatic Draft Auto-Save to IndexedDB ---
  useEffect(() => {
    const timer = setTimeout(() => {
      const draft: ProjectFile = {
        id: 'autosave_draft',
        name: projectNameInput || 'Autosave Draft',
        updatedAt: Date.now(),
        canvasW,
        canvasH,
        bgMode,
        bgColor,
        bgGradient,
        bgImage,
        bgBlur,
        bgGalleryId,
        layers,
        globalFilters,
      };
      saveDraftToDb(draft);
    }, 1500);
    return () => clearTimeout(timer);
  }, [canvasW, canvasH, bgMode, bgColor, bgGradient, bgImage, bgBlur, bgGalleryId, layers, globalFilters, projectNameInput]);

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

  // --- Version Check on Load & Visibility Change (GitHub Pages Update Button) ---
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
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      showToast('Offline mode — turn on data to check for updates');
      return;
    }
    try {
      const currentBuildId = typeof __APP_BUILD_ID__ !== 'undefined' ? __APP_BUILD_ID__ : '';
      const res = await fetch('./version.json?t=' + Date.now(), { cache: 'no-store' });
      if (!res.ok) {
        showToast('Offline mode — turn on data to check for updates');
        return;
      }
      const data = await res.json();
      const remoteBuildId = data?.buildId ? String(data.buildId) : '';
      if (!remoteBuildId) {
        showToast('Offline mode — turn on data to check for updates');
        return;
      }

      const winWithUpdater = window as unknown as {
        AndroidUpdater?: {
          syncUpdate?: () => void;
        };
      };

      if (String(remoteBuildId) !== String(currentBuildId)) {
        setUpdateAvailable(true);
        if (typeof winWithUpdater.AndroidUpdater?.syncUpdate === 'function') {
          showToast('Downloading update for offline use...');
          winWithUpdater.AndroidUpdater.syncUpdate();
          return;
        }
        if ('serviceWorker' in navigator) {
          const registrations = await navigator.serviceWorker.getRegistrations();
          await Promise.all(registrations.map((reg) => reg.unregister()));
        }
        if ('caches' in window) {
          const keys = await caches.keys();
          await Promise.all(keys.map((key) => caches.delete(key)));
        }
        window.location.replace(window.location.pathname + '?v=' + remoteBuildId);
      } else {
        setUpdateAvailable(false);
        showToast('PixelStudio is already up to date');
      }
    } catch {
      showToast('Offline mode — turn on data to check for updates');
    }
  };

  // --- 50-Step Undo / Redo History ---
  const pushUndo = (prevLayers: LayerItem[]) => {
    setUndoStack((s) => [...s.slice(-55), prevLayers]);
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

  // --- Eagerly Preload Layer & Background Images into Cache for Instant Synchronous Export ---
  useEffect(() => {
    const urls: string[] = [];
    if (bgImage) urls.push(bgImage);
    for (const l of layers) {
      if (l.imageDataUrl) urls.push(l.imageDataUrl);
      if (l.textureDataUrl) urls.push(l.textureDataUrl);
    }
    for (const url of urls) {
      const existing = imageCacheRef.current[url];
      if (!existing) {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => {
          imageCacheRef.current[url] = img;
          setRenderTick((t) => t + 1);
        };
        img.src = url;
      }
    }
  }, [bgImage, layers]);

  // --- Main High-DPI Canvas Render Effect ---
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    canvas.width = canvasW;
    canvas.height = canvasH;
    renderStudioScene(ctx, {
      canvasW,
      canvasH,
      bgMode,
      bgColor,
      bgGradient,
      bgImage,
      bgBlur,
      bgGalleryId,
      layers,
      selectedId,
      multiSelectedIds,
      activeTool,
      showGrid,
      gridRows,
      gridCols,
      showSafeMargins,
      snapGuides,
      globalFilters,
      fitWidth: fitSize.w,
      includeSelectionOverlay: true,
      imageCache: imageCacheRef.current,
      chromaCache: chromaCacheRef.current,
      onAsyncAssetLoaded: () => setRenderTick((t) => t + 1),
    });
  }, [
    canvasW,
    canvasH,
    bgMode,
    bgColor,
    bgGradient,
    bgImage,
    bgBlur,
    bgGalleryId,
    layers,
    selectedId,
    multiSelectedIds,
    activeTool,
    showGrid,
    gridRows,
    gridCols,
    showSafeMargins,
    snapGuides,
    globalFilters,
    fitSize.w,
    renderTick,
  ]);

  // --- Layer Creation Actions ---
  const addText = (txt = 'New Text') => {
    pushUndo(layers);
    const id = 'layer-' + Date.now();
    const newLayer = createDefaultLayer({
      id,
      name: txt.slice(0, 18),
      type: 'text',
      x: canvasW / 2,
      y: canvasH / 2,
      width: Math.round(canvasW * 0.7),
      height: 160,
      text: txt,
      fontFamily: 'Montserrat',
      fontSize: 84,
      fill: '#212121',
    });
    setLayers((prev) => [...prev, newLayer]);
    setSelectedId(id);
    setActiveTab('text');
    setDrawerCollapsed(false);
  };

  const addShape = (kind: ShapeKind = 'rounded') => {
    pushUndo(layers);
    const id = 'layer-' + Date.now();
    const sz = Math.round(Math.min(canvasW, canvasH) * 0.34);
    const newLayer = createDefaultLayer({
      id,
      name: `Shape (${kind})`,
      type: 'shape',
      x: canvasW / 2,
      y: canvasH / 2,
      width: sz,
      height: sz,
      fill: '#2563EB',
      shapeKind: kind,
    });
    setLayers((prev) => [...prev, newLayer]);
    setSelectedId(id);
    setActiveTab('objects');
    setDrawerCollapsed(false);
  };

  const addSticker = (stk: (typeof VECTOR_STICKERS)[number]) => {
    pushUndo(layers);
    const id = 'layer-' + Date.now();
    const sz = Math.round(Math.min(canvasW, canvasH) * 0.32);
    const newLayer = createDefaultLayer({
      id,
      name: stk.label,
      type: 'sticker',
      x: canvasW / 2,
      y: canvasH / 2,
      width: sz,
      height: sz,
      shapeKind: stk.kind,
      fillType: 'gradient',
      fill: stk.color1,
      fillGradient: {
        type: 'linear',
        angle: 135,
        stops: [
          { id: 'st1', offset: 0, color: stk.color1 },
          { id: 'st2', offset: 1, color: stk.color2 },
        ],
      },
      strokeWidth: 4,
      strokeColor: '#FFFFFF',
      shadowEnabled: true,
      shadowBlur: 16,
    });
    setLayers((prev) => [...prev, newLayer]);
    setSelectedId(id);
    setActiveTab('objects');
  };

  const addBezierLayer = () => {
    pushUndo(layers);
    const id = 'layer-' + Date.now();
    const newLayer = createDefaultLayer({
      id,
      name: 'Bezier Path',
      type: 'bezier',
      x: canvasW / 2,
      y: canvasH / 2,
      width: 380,
      height: 240,
      fill: '#3B82F6',
      strokeColor: '#2563EB',
      strokeWidth: 8,
      bezierClosed: false,
    });
    setLayers((prev) => [...prev, newLayer]);
    setSelectedId(id);
  };

  const addArrowLayer = () => {
    pushUndo(layers);
    const id = 'layer-' + Date.now();
    const newLayer = createDefaultLayer({
      id,
      name: 'Custom Arrow',
      type: 'arrow',
      x: canvasW / 2,
      y: canvasH / 2,
      width: 420,
      height: 110,
      fill: '#2563EB',
      arrowStartHead: 'none',
      arrowEndHead: 'triangle',
      arrowShaftWidth: 20,
    });
    setLayers((prev) => [...prev, newLayer]);
    setSelectedId(id);
  };

  const handleImportImage = (
    e: React.ChangeEvent<HTMLInputElement>,
    asBg = false,
    replaceSelected = false
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result as string;
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        imageCacheRef.current[dataUrl] = img;
        if (asBg) {
          setBgImage(dataUrl);
          setBgMode('image');
          showToast('Background image updated');
        } else if (replaceSelected && selectedLayer && selectedLayer.type === 'image') {
          updateSelected((l) => ({ ...l, imageDataUrl: dataUrl, name: file.name.slice(0, 18) }), true);
          showToast('Layer image replaced');
        } else {
          pushUndo(layers);
          const id = 'layer-' + Date.now();
          const ratio = img.width / Math.max(1, img.height);
          const maxSide = Math.min(canvasW, canvasH) * 0.56;
          const w = ratio >= 1 ? maxSide : maxSide * ratio;
          const h = ratio >= 1 ? maxSide / ratio : maxSide;
          const newLayer = createDefaultLayer({
            id,
            name: file.name.slice(0, 18),
            type: 'image',
            x: canvasW / 2,
            y: canvasH / 2,
            width: Math.round(w),
            height: Math.round(h),
            fill: '#FFFFFF',
            imageDataUrl: dataUrl,
          });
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
      const fontFace = new FontFace(familyName, buffer.slice(0));
      await fontFace.load();
      document.fonts.add(fontFace);
      const entry: BuiltInFont = {
        id: familyName,
        label: cleanName,
        family: familyName,
        category: 'Custom',
      };
      await saveCustomFontToDb({
        id: familyName,
        label: cleanName,
        family: familyName,
        buffer,
      });
      setCustomFonts((prev) => [entry, ...prev]);
      if (selectedLayer && selectedLayer.type === 'text') {
        updateSelected((l) => ({ ...l, fontFamily: familyName }), true);
      }
      showToast(`Font '${cleanName}' saved & applied`);
    } catch {
      showToast('Invalid font file (.ttf/.otf required)');
    }
    e.target.value = '';
  };

  const handleSelectFont = async (family: string) => {
    try {
      await document.fonts.load(`700 48px "${family}"`);
      await document.fonts.load(`400 48px "${family}"`);
    } catch {
      // Proceed even if browser font promise rejects
    }
    setRecentFonts((prev) => [family, ...prev.filter((f) => f !== family)].slice(0, 8));
    updateSelected((l) => ({ ...l, fontFamily: family }), true);
    setRenderTick((t) => t + 1);
  };

  // --- Merge Selected Layers into One Raster Layer ---
  const handleMergeSelectedLayers = () => {
    if (multiSelectedIds.length < 2) return;
    pushUndo(layers);
    const toMerge = layers.filter((l) => multiSelectedIds.includes(l.id) && l.visible);
    if (toMerge.length < 2) return;

    const off = document.createElement('canvas');
    off.width = canvasW;
    off.height = canvasH;
    const octx = off.getContext('2d');
    if (!octx) return;

    for (const layer of toMerge) {
      octx.save();
      octx.globalAlpha = layer.opacity;
      octx.globalCompositeOperation = layer.blendMode || 'source-over';
      octx.translate(layer.x, layer.y);
      octx.rotate(((layer.rotation + (layer.rotateZ || 0)) * Math.PI) / 180);
      renderLayerContent(
        octx,
        layer,
        imageCacheRef.current,
        chromaCacheRef.current,
        () => {},
        false
      );
      octx.restore();
    }

    const mergedDataUrl = off.toDataURL('image/png');
    const mergedImg = new Image();
    mergedImg.crossOrigin = 'anonymous';
    mergedImg.onload = () => {
      imageCacheRef.current[mergedDataUrl] = mergedImg;
      setRenderTick((t) => t + 1);
    };
    mergedImg.src = mergedDataUrl;

    const mergedLayer = createDefaultLayer({
      id: 'merged-' + Date.now(),
      name: `Merged (${toMerge.length})`,
      type: 'image',
      x: canvasW / 2,
      y: canvasH / 2,
      width: canvasW,
      height: canvasH,
      imageDataUrl: mergedDataUrl,
    });

    setLayers((prev) => [
      ...prev.filter((l) => !multiSelectedIds.includes(l.id)),
      mergedLayer,
    ]);
    setSelectedId(mergedLayer.id);
    setMultiSelectedIds([]);
    showToast(`Merged ${toMerge.length} layers`);
  };

  // --- Group / Ungroup Selected Layers ---
  const handleGroupSelectedLayers = () => {
    if (multiSelectedIds.length < 2) return;
    pushUndo(layers);
    const first = layers.find((l) => multiSelectedIds.includes(l.id));
    const newGroupId = first?.groupId ? undefined : 'grp-' + Date.now().toString().slice(-4);
    setLayers((prev) =>
      prev.map((l) => (multiSelectedIds.includes(l.id) ? { ...l, groupId: newGroupId } : l))
    );
    showToast(newGroupId ? 'Layers grouped' : 'Layers ungrouped');
  };

  // --- Save / Load / Export / Import Editable Project (.plp / .json) ---
  const buildCurrentProjectFile = (customName?: string): ProjectFile => ({
    id: 'proj-' + Date.now(),
    name: customName || projectNameInput || 'Studio Project',
    updatedAt: Date.now(),
    canvasW,
    canvasH,
    bgMode,
    bgColor,
    bgGradient,
    bgImage,
    bgBlur,
    bgGalleryId,
    layers,
    globalFilters,
  });

  const applyProjectFile = (proj: ProjectFile) => {
    pushUndo(layers);
    setCanvasW(proj.canvasW || 1080);
    setCanvasH(proj.canvasH || 1080);
    setCustomWInput(String(proj.canvasW || 1080));
    setCustomHInput(String(proj.canvasH || 1080));
    setBgMode(proj.bgMode || 'color');
    setBgColor(proj.bgColor || '#FFFFFF');
    if (proj.bgGradient) setBgGradient(proj.bgGradient);
    setBgImage(proj.bgImage || null);
    setBgBlur(proj.bgBlur || 0);
    if (proj.bgGalleryId) setBgGalleryId(proj.bgGalleryId);
    if (proj.layers?.length) {
      setLayers(proj.layers);
      setSelectedId(proj.layers[proj.layers.length - 1].id);
    }
    if (proj.globalFilters) setGlobalFilters(proj.globalFilters);
    setProjectNameInput(proj.name || 'Loaded Project');
    showToast(`Loaded project '${proj.name}'`);
  };

  const handleSaveProject = async () => {
    const proj = buildCurrentProjectFile();
    await saveProjectToDb(proj);
    const updated = await loadProjectsFromDb();
    setSavedProjects(updated);
    showToast(`Project '${proj.name}' saved`);
  };

  const dataUrlToBlobSync = (
    dataUrl: string,
    fallbackMime = 'image/png'
  ): { blob: Blob; bytes: Uint8Array; mimeType: string } => {
    const parts = dataUrl.split(',');
    const header = parts[0] || '';
    const base64Data = parts[1] || '';
    const mimeMatch = header.match(/data:([^;]+)/i);
    const mimeType = mimeMatch ? mimeMatch[1] : fallbackMime;
    const binStr = atob(base64Data);
    const len = binStr.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
      bytes[i] = binStr.charCodeAt(i);
    }
    const blob = new Blob([bytes], { type: mimeType });
    return { blob, bytes, mimeType };
  };

  const triggerBrowserBlobDownload = (blob: Blob, filename: string) => {
    const navWithMsSave = navigator as unknown as {
      msSaveOrOpenBlob?: (b: Blob, name: string) => boolean;
    };
    if (typeof navWithMsSave.msSaveOrOpenBlob === 'function') {
      navWithMsSave.msSaveOrOpenBlob(blob, filename);
      return;
    }

    const blobUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = blobUrl;
    link.download = filename;
    link.rel = 'noopener';
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    setTimeout(() => {
      if (link.parentNode) {
        link.parentNode.removeChild(link);
      }
    }, 350);
    setTimeout(() => {
      URL.revokeObjectURL(blobUrl);
    }, 60000);
  };

  const handleExportPlpFile = async () => {
    try {
      const proj = buildCurrentProjectFile();
      const jsonStr = JSON.stringify(proj, null, 2);
      const filename = `${(proj.name || 'pixelstudio_project').replace(/\s+/g, '_')}.plp.json`;
      const blob = new Blob([jsonStr], { type: 'application/json' });

      const winWithBridge = window as unknown as {
        AndroidDownloader?: {
          saveFile?: (base64Data: string, filename: string, mimeType: string) => void;
        };
      };

      if (typeof winWithBridge.AndroidDownloader?.saveFile === 'function') {
        const b64 = btoa(unescape(encodeURIComponent(jsonStr)));
        winWithBridge.AndroidDownloader.saveFile(
          `data:application/json;base64,${b64}`,
          filename,
          'application/json'
        );
        showToast(`Saved ${filename} to Downloads`);
        return;
      }

      triggerBrowserBlobDownload(blob, filename);

      const isAndroidWebView =
        typeof navigator !== 'undefined' &&
        /; wv\)/i.test(navigator.userAgent) &&
        !winWithBridge.AndroidDownloader;

      if (isAndroidWebView && typeof navigator.share === 'function') {
        const file = new File([blob], filename, { type: 'application/json' });
        if (typeof navigator.canShare !== 'function' || navigator.canShare({ files: [file] })) {
          await navigator.share({ files: [file], title: filename }).catch(() => {});
        }
      }

      showToast('Exported .plp project file');
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unknown error';
      showToast(`Project export failed: ${msg}`);
    }
  };

  const handleImportPlpFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const proj = JSON.parse(reader.result as string) as ProjectFile;
        if (proj && Array.isArray(proj.layers)) {
          applyProjectFile(proj);
          setShowProjectsModal(false);
        } else {
          showToast('Invalid project file format');
        }
      } catch {
        showToast('Could not parse project file');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const [exportPreviewUrl, setExportPreviewUrl] = useState<string | null>(null);

  const generateExportDataUrl = useCallback(
    (format: ExportFormat, targetW?: number, targetH?: number): string | null => {
      const outW = targetW || Math.max(64, parseInt(customWInput, 10) || canvasW);
      const outH = targetH || Math.max(64, parseInt(customHInput, 10) || canvasH);

      const exportCanvas = document.createElement('canvas');
      exportCanvas.width = outW;
      exportCanvas.height = outH;
      const octx = exportCanvas.getContext('2d');
      if (!octx) return null;
      octx.imageSmoothingEnabled = true;
      octx.imageSmoothingQuality = 'high';

      if ((format === 'jpeg' || format === 'pdf') && bgMode === 'transparent') {
        octx.fillStyle = '#FFFFFF';
        octx.fillRect(0, 0, outW, outH);
      }

      renderStudioScene(octx, {
        canvasW,
        canvasH,
        bgMode,
        bgColor,
        bgGradient,
        bgImage,
        bgBlur,
        bgGalleryId,
        layers,
        selectedId: null,
        showGrid: false,
        gridRows,
        gridCols,
        showSafeMargins: false,
        globalFilters,
        fitWidth: outW,
        includeSelectionOverlay: false,
        imageCache: imageCacheRef.current,
        chromaCache: chromaCacheRef.current,
        onAsyncAssetLoaded: () => {},
      });

      const mimeType =
        format === 'png' ? 'image/png' : format === 'webp' ? 'image/webp' : 'image/jpeg';
      return exportCanvas.toDataURL(mimeType, 0.96);
    },
    [
      canvasW,
      canvasH,
      customWInput,
      customHInput,
      bgMode,
      bgColor,
      bgGradient,
      bgImage,
      bgBlur,
      bgGalleryId,
      layers,
      gridRows,
      gridCols,
      globalFilters,
    ]
  );

  const handleGeneratePreview = useCallback(
    (format: ExportFormat) => {
      try {
        const aspect = canvasW / Math.max(1, canvasH);
        const previewW = Math.min(1080, Math.max(64, parseInt(customWInput, 10) || canvasW));
        const previewH = Math.max(64, Math.round(previewW / aspect));
        const url = generateExportDataUrl(format, previewW, previewH);
        if (url) setExportPreviewUrl(url);
      } catch {
        // Ignore preview error
      }
    },
    [canvasW, canvasH, customWInput, generateExportDataUrl]
  );

  // --- Synchronous Data URL + Blob Object URL Export, Native Android Bridge & Web Share API ---
  const handleExportImage = async (format: ExportFormat, share: boolean) => {
    try {
      const outW = Math.max(64, parseInt(customWInput, 10) || canvasW);
      const outH = Math.max(64, parseInt(customHInput, 10) || canvasH);

      const dataUrl = generateExportDataUrl(format, outW, outH);
      if (!dataUrl) {
        showToast('Export failed: could not initialize canvas');
        return;
      }
      setExportPreviewUrl(dataUrl);

      if (format === 'pdf') {
        const printFrame = document.createElement('iframe');
        printFrame.style.position = 'fixed';
        printFrame.style.right = '0';
        printFrame.style.bottom = '0';
        printFrame.style.width = '0';
        printFrame.style.height = '0';
        printFrame.style.border = '0';
        document.body.appendChild(printFrame);
        const frameDoc = printFrame.contentWindow?.document;
        if (frameDoc) {
          frameDoc.open();
          frameDoc.write(`
            <html>
              <head><title>PixelStudio Print PDF (${outW}x${outH})</title></head>
              <body style="margin:0;display:flex;align-items:center;justify-content:center;">
                <img src="${dataUrl}" style="max-width:100%;max-height:100vh;" onload="setTimeout(function(){ window.focus(); window.print(); }, 150);" />
              </body>
            </html>
          `);
          frameDoc.close();
          setTimeout(() => {
            if (printFrame.parentNode) {
              printFrame.parentNode.removeChild(printFrame);
            }
          }, 60000);
          showToast('Opened Print / Save as PDF dialog');
          return;
        }
      }

      const mimeType =
        format === 'png' ? 'image/png' : format === 'webp' ? 'image/webp' : 'image/jpeg';
      const ext = format === 'png' ? 'png' : format === 'webp' ? 'webp' : 'jpg';
      const filename = 'pixelstudio_' + Date.now() + '.' + ext;

      const winWithBridge = window as unknown as {
        AndroidDownloader?: {
          saveImage?: (dataUrl: string, filename: string) => void;
        };
      };

      // 1. Native Android WebView Bridge (saves directly to Pictures/PixelStudio)
      if (typeof winWithBridge.AndroidDownloader?.saveImage === 'function') {
        winWithBridge.AndroidDownloader.saveImage(dataUrl, filename);
        if (!share) {
          showToast('Saved to Pictures/PixelStudio');
          return;
        }
      }

      // Convert dataUrl synchronously to Blob so we never lose user-gesture activation
      // and never hit Chromium's 2MB data: URL download limit
      const { blob } = dataUrlToBlobSync(dataUrl, mimeType);
      const file = new File([blob], filename, { type: mimeType });

      // 2. Explicit Share button OR older Android WebView APK without AndroidDownloader
      const isAndroidWebViewWithoutBridge =
        typeof navigator !== 'undefined' &&
        /; wv\)/i.test(navigator.userAgent) &&
        typeof winWithBridge.AndroidDownloader?.saveImage !== 'function';

      if (
        (share || isAndroidWebViewWithoutBridge) &&
        typeof navigator !== 'undefined' &&
        typeof navigator.share === 'function'
      ) {
        const canShareFiles =
          typeof navigator.canShare === 'function' ? navigator.canShare({ files: [file] }) : true;
        if (canShareFiles) {
          try {
            await navigator.share({
              files: [file],
              title: filename,
            });
            showToast('Saved / Shared image successfully');
            return;
          } catch (err) {
            if (err instanceof Error && err.name === 'AbortError') {
              return;
            }
            // Fall through to browser download if share fails
          }
        }
      }

      // 3. Synchronous Blob Object URL download (works for any resolution/file size in Chrome, Safari, Firefox, Edge, PWA)
      triggerBrowserBlobDownload(blob, filename);

      // If inside an older WebView with DownloadListener that only accepts data:image/ URLs under 1.8MB
      if (isAndroidWebViewWithoutBridge && dataUrl.length < 1800000) {
        const dataLink = document.createElement('a');
        dataLink.href = dataUrl;
        dataLink.download = filename;
        dataLink.style.display = 'none';
        document.body.appendChild(dataLink);
        dataLink.click();
        document.body.removeChild(dataLink);
      }

      showToast(`Downloaded ${filename} (${outW}×${outH})`);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unknown error';
      showToast(`Export failed: ${msg}`);
    }
  };

  // --- Camera Capture Modal ---
  const openCameraModal = async () => {
    setShowCameraModal(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' },
        audio: false,
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
    } catch {
      showToast('Camera permission unavailable — use From Image');
    }
  };

  const closeCameraModal = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach((t) => t.stop());
      videoRef.current.srcObject = null;
    }
    setShowCameraModal(false);
  };

  const captureCameraFrame = () => {
    const video = videoRef.current;
    if (!video || !video.videoWidth) return;
    const off = document.createElement('canvas');
    off.width = video.videoWidth;
    off.height = video.videoHeight;
    const octx = off.getContext('2d');
    if (!octx) return;
    octx.drawImage(video, 0, 0);
    const dataUrl = off.toDataURL('image/png');
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      imageCacheRef.current[dataUrl] = img;
      setBgImage(dataUrl);
      setBgMode('image');
      closeCameraModal();
      showToast('Camera photo captured to background');
    };
    img.src = dataUrl;
  };

  // --- Pointer Drag / Scale / Rotate / Perspective / Freehand / Eyedropper on Canvas ---
  const handleCanvasPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const cx = ((e.clientX - rect.left) / rect.width) * canvasW;
    const cy = ((e.clientY - rect.top) / rect.height) * canvasH;

    // 1. Canvas Eyedropper Mode
    if (eyedropperTarget) {
      const ctx = canvas.getContext('2d');
      if (ctx) {
        const px = Math.min(canvasW - 1, Math.max(0, Math.round(cx)));
        const py = Math.min(canvasH - 1, Math.max(0, Math.round(cy)));
        const pixel = ctx.getImageData(px, py, 1, 1).data;
        const hex =
          '#' +
          [pixel[0], pixel[1], pixel[2]]
            .map((v) => v.toString(16).padStart(2, '0'))
            .join('')
            .toUpperCase();
        if (eyedropperTarget === 'layer-fill') {
          updateSelected((l) => ({ ...l, fillType: 'solid', fill: hex }), true);
        } else if (eyedropperTarget === 'chroma') {
          updateSelected(
            (l) => ({
              ...l,
              adjustments: { ...l.adjustments, chromaKeyEnabled: true, chromaColor: hex },
            }),
            true
          );
        }
        showToast(`Picked ${hex}`);
      }
      setEyedropperTarget(null);
      return;
    }

    // 2. Zoom / Pan Mode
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

    // 3. Freehand Draw or Manual Brush Eraser Mode
    if (drawConfig.active) {
      pushUndo(layers);
      if (drawConfig.mode === 'eraser' && selectedLayer) {
        const rad = (-selectedLayer.rotation * Math.PI) / 180;
        const dx = cx - selectedLayer.x;
        const dy = cy - selectedLayer.y;
        const lx = dx * Math.cos(rad) - dy * Math.sin(rad);
        const ly = dx * Math.sin(rad) + dy * Math.cos(rad);
        const stroke = {
          points: [{ x: lx, y: ly }],
          color: '#000000',
          size: drawConfig.size,
          smoothness: drawConfig.smoothness,
          dashed: false,
          neonGlow: false,
          fillInside: false,
          isEraser: true,
        };
        updateSelected((l) => ({
          ...l,
          eraserStrokes: [...(l.eraserStrokes || []), stroke],
        }));
        dragStateRef.current = {
          mode: 'freehand',
          layerId: selectedLayer.id,
          startX: cx,
          startY: cy,
          origX: 0,
          origY: 0,
          origW: 0,
          origH: 0,
          origFontSize: 80,
          origRot: 0,
        };
      } else {
        let targetId =
          selectedLayer && selectedLayer.type === 'drawing' ? selectedLayer.id : null;
        const pt = { x: cx - canvasW / 2, y: cy - canvasH / 2 };
        const stroke = {
          points: [pt],
          color: drawConfig.color,
          size: drawConfig.size,
          smoothness: drawConfig.smoothness,
          dashed: drawConfig.dashed,
          neonGlow: drawConfig.neonGlow,
          fillInside: drawConfig.fillInside,
        };
        if (!targetId) {
          targetId = 'draw-' + Date.now();
          const newDrawLayer = createDefaultLayer({
            id: targetId,
            name: 'Freehand Sketch',
            type: 'drawing',
            x: canvasW / 2,
            y: canvasH / 2,
            width: canvasW,
            height: canvasH,
            drawingStrokes: [stroke],
          });
          setLayers((prev) => [...prev, newDrawLayer]);
          setSelectedId(targetId);
        } else {
          setLayers((prev) =>
            prev.map((l) =>
              l.id === targetId
                ? { ...l, drawingStrokes: [...(l.drawingStrokes || []), stroke] }
                : l
            )
          );
        }
        dragStateRef.current = {
          mode: 'freehand',
          layerId: targetId,
          startX: cx,
          startY: cy,
          origX: 0,
          origY: 0,
          origW: 0,
          origH: 0,
          origFontSize: 80,
          origRot: 0,
        };
      }
      e.currentTarget.setPointerCapture(e.pointerId);
      return;
    }

    const displayScale = rect.width / Math.max(1, canvasW);
    const hitRadiusCanvas = 28 / Math.max(0.15, displayScale); // 28px minimum screen touch target

    if (selectedLayer && selectedLayer.visible && !selectedLayer.locked) {
      const rad = (-(selectedLayer.rotation + (selectedLayer.rotateZ || 0)) * Math.PI) / 180;
      const dx = cx - selectedLayer.x;
      const dy = cy - selectedLayer.y;
      const lx = dx * Math.cos(rad) - dy * Math.sin(rad);
      const ly = dx * Math.sin(rad) + dy * Math.cos(rad);
      const hw = selectedLayer.width / 2;
      const hh = selectedLayer.height / 2;

      // 4-Corner Perspective Handles
      if (activeTool === 'perspective' && selectedLayer.perspectiveQuad) {
        const q = selectedLayer.perspectiveQuad;
        const corners: { mode: DragMode; x: number; y: number }[] = [
          { mode: 'persp-tl', x: -hw + q.tl.x, y: -hh + q.tl.y },
          { mode: 'persp-tr', x: hw + q.tr.x, y: -hh + q.tr.y },
          { mode: 'persp-br', x: hw + q.br.x, y: hh + q.br.y },
          { mode: 'persp-bl', x: -hw + q.bl.x, y: hh + q.bl.y },
        ];
        for (const c of corners) {
          if (Math.hypot(lx - c.x, ly - c.y) <= hitRadiusCanvas) {
            pushUndo(layers);
            updateSelected((l) => ({ ...l, perspectiveEnabled: true }));
            dragStateRef.current = {
              mode: c.mode,
              layerId: selectedLayer.id,
              startX: lx,
              startY: ly,
              origX: selectedLayer.x,
              origY: selectedLayer.y,
              origW: selectedLayer.width,
              origH: selectedLayer.height,
              origFontSize: selectedLayer.fontSize || 80,
              origRot: selectedLayer.rotation,
              origQuad: JSON.parse(JSON.stringify(q)),
            };
            e.currentTarget.setPointerCapture(e.pointerId);
            return;
          }
        }
      }

      // Bezier Node Dragging
      if (selectedLayer.type === 'bezier' && selectedLayer.bezierPoints) {
        for (let idx = 0; idx < selectedLayer.bezierPoints.length; idx++) {
          const pt = selectedLayer.bezierPoints[idx];
          if (Math.hypot(lx - pt.x, ly - pt.y) <= hitRadiusCanvas) {
            pushUndo(layers);
            dragStateRef.current = {
              mode: 'bezier-pt',
              layerId: selectedLayer.id,
              bezierIndex: idx,
              startX: lx,
              startY: ly,
              origX: pt.x,
              origY: pt.y,
              origW: 0,
              origH: 0,
              origFontSize: 80,
              origRot: 0,
            };
            e.currentTarget.setPointerCapture(e.pointerId);
            return;
          }
        }
      }

      const rotDist = 42 / Math.max(0.15, displayScale);

      // Bottom-left or Bottom-right Scale Handle
      if (
        Math.hypot(lx - -hw, ly - hh) <= hitRadiusCanvas ||
        Math.hypot(lx - hw, ly - hh) <= hitRadiusCanvas
      ) {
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

      // Bottom-center Rotate Handle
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

      // Right-side Width Wrap Handle
      if (
        (selectedLayer.type === 'text' || selectedLayer.type === 'arrow') &&
        Math.hypot(lx - hw, ly - 0) <= hitRadiusCanvas
      ) {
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

    // Hit test layers top-down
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

    if (st.mode === 'freehand') {
      setLayers((prev) =>
        prev.map((l) => {
          if (l.id !== st.layerId) return l;
          if (drawConfig.mode === 'eraser') {
            const rad = (-l.rotation * Math.PI) / 180;
            const dx = cx - l.x;
            const dy = cy - l.y;
            const lx = dx * Math.cos(rad) - dy * Math.sin(rad);
            const ly = dx * Math.sin(rad) + dy * Math.cos(rad);
            const list = [...(l.eraserStrokes || [])];
            if (list.length === 0) return l;
            const last = list[list.length - 1];
            list[list.length - 1] = { ...last, points: [...last.points, { x: lx, y: ly }] };
            return { ...l, eraserStrokes: list };
          } else {
            const pt = { x: cx - l.x, y: cy - l.y };
            const list = [...(l.drawingStrokes || [])];
            if (list.length === 0) return l;
            const last = list[list.length - 1];
            list[list.length - 1] = { ...last, points: [...last.points, pt] };
            return { ...l, drawingStrokes: list };
          }
        })
      );
      return;
    }

    if (st.mode === 'move') {
      let nextX = Math.round(st.origX + (cx - st.startX));
      let nextY = Math.round(st.origY + (cy - st.startY));
      const guides: { x?: number; y?: number } = {};

      // Smart Auto-Alignment Center & Grid Magnet Snap
      const snapTol = 14;
      if (Math.abs(nextX - canvasW / 2) <= snapTol) {
        nextX = canvasW / 2;
        guides.x = canvasW / 2;
      }
      if (Math.abs(nextY - canvasH / 2) <= snapTol) {
        nextY = canvasH / 2;
        guides.y = canvasH / 2;
      }
      if (showGrid && snapToGrid) {
        const colStep = canvasW / Math.max(2, gridCols);
        const rowStep = canvasH / Math.max(2, gridRows);
        const nearCol = Math.round(nextX / colStep) * colStep;
        const nearRow = Math.round(nextY / rowStep) * rowStep;
        if (Math.abs(nextX - nearCol) <= snapTol) {
          nextX = Math.round(nearCol);
          guides.x = nextX;
        }
        if (Math.abs(nextY - nearRow) <= snapTol) {
          nextY = Math.round(nearRow);
          guides.y = nextY;
        }
      }
      setSnapGuides(guides);

      const targetLayer = layers.find((l) => l.id === st.layerId);
      const dX = nextX - (targetLayer?.x ?? nextX);
      const dY = nextY - (targetLayer?.y ?? nextY);
      const grp = targetLayer?.groupId;

      setLayers((prev) =>
        prev.map((l) => {
          if (l.id === st.layerId) return { ...l, x: nextX, y: nextY };
          if (grp && l.groupId === grp) return { ...l, x: l.x + dX, y: l.y + dY };
          return l;
        })
      );
    } else if (st.mode === 'scale') {
      const origDist = Math.max(20, Math.hypot(st.startX - st.origX, st.startY - st.origY));
      const newDist = Math.max(20, Math.hypot(cx - st.origX, cy - st.origY));
      const factor = Math.min(4.5, Math.max(0.2, newDist / origDist));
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
        prev.map((l) =>
          l.id === st.layerId ? { ...l, width: Math.max(100, Math.round(st.origW + dx * 2)) } : l
        )
      );
    } else if (st.mode === 'rotate') {
      const deg = (Math.atan2(cy - st.origY, cx - st.origX) * 180) / Math.PI - 90;
      let wrapped = deg % 360;
      if (wrapped > 180) wrapped -= 360;
      if (wrapped < -180) wrapped += 360;
      setLayers((prev) =>
        prev.map((l) => (l.id === st.layerId ? { ...l, rotation: Math.round(wrapped) } : l))
      );
    } else if (
      (st.mode === 'persp-tl' ||
        st.mode === 'persp-tr' ||
        st.mode === 'persp-br' ||
        st.mode === 'persp-bl') &&
      st.origQuad
    ) {
      const dx = cx - st.origX;
      const dy = cy - st.origY;
      const key =
        st.mode === 'persp-tl'
          ? 'tl'
          : st.mode === 'persp-tr'
          ? 'tr'
          : st.mode === 'persp-br'
          ? 'br'
          : 'bl';
      const deltaX = dx - st.startX;
      const deltaY = dy - st.startY;
      setLayers((prev) =>
        prev.map((l) =>
          l.id === st.layerId
            ? {
                ...l,
                perspectiveEnabled: true,
                perspectiveQuad: {
                  ...l.perspectiveQuad,
                  [key]: {
                    x: Math.round(st.origQuad![key].x + deltaX),
                    y: Math.round(st.origQuad![key].y + deltaY),
                  },
                },
              }
            : l
        )
      );
    } else if (st.mode === 'bezier-pt' && st.bezierIndex !== undefined) {
      const target = layers.find((l) => l.id === st.layerId);
      if (!target) return;
      const lx = cx - target.x;
      const ly = cy - target.y;
      const idx = st.bezierIndex;
      setLayers((prev) =>
        prev.map((l) => {
          if (l.id !== st.layerId || !l.bezierPoints) return l;
          const nextPts = l.bezierPoints.map((p, i) => {
            if (i !== idx) return p;
            const dX = lx - p.x;
            const dY = ly - p.y;
            return {
              x: lx,
              y: ly,
              cp1x: p.cp1x + dX,
              cp1y: p.cp1y + dY,
              cp2x: p.cp2x + dX,
              cp2y: p.cp2y + dY,
            };
          });
          return { ...l, bezierPoints: nextPts };
        })
      );
    }
  };

  const handleCanvasPointerUp = () => {
    dragStateRef.current.mode = 'none';
    dragStateRef.current.layerId = null;
    setSnapGuides({});
  };

  const allFonts = [...customFonts, ...BUILT_IN_FONTS];
  const filteredQuotes =
    quoteCategory === 'All'
      ? CATEGORIZED_QUOTES
      : CATEGORIZED_QUOTES.filter((q) => q.category === quoteCategory);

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
            type="button"
            onClick={() => addText('New Text')}
            className="min-h-[40px] sm:min-h-[44px] px-2.5 sm:px-3.5 py-1.5 rounded-[11px] bg-blue-600 hover:bg-blue-500 active:scale-[0.98] text-white text-xs font-semibold flex items-center gap-1.5 shrink-0 shadow-sm transition"
            title="Add Text Layer"
          >
            <IconType size={16} />
            <span>Text</span>
          </button>

          <button
            type="button"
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
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => handleImportImage(e, false, false)}
            />
          </label>

          <button
            type="button"
            onClick={() => setShowProjectsModal(true)}
            className={`min-h-[40px] sm:min-h-[44px] px-2.5 sm:px-3 py-1.5 rounded-[11px] border text-xs font-medium flex items-center gap-1.5 shrink-0 active:scale-[0.98] transition ${tileBaseClass}`}
            title="My Projects (.plp)"
          >
            <IconFolder size={15} />
            <span>Projects</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setCustomWInput(String(canvasW));
              setCustomHInput(String(canvasH));
              setShowExportModal(true);
            }}
            className={`min-h-[40px] sm:min-h-[44px] px-2.5 sm:px-3 py-1.5 rounded-[11px] border text-xs font-medium flex items-center gap-1.5 shrink-0 active:scale-[0.98] transition ${tileBaseClass}`}
            title="Save or Export High-Res Image"
          >
            <IconDownload size={16} />
            <span>Export</span>
          </button>

          <button
            type="button"
            onClick={() => setShowQuotesModal(true)}
            className={`min-h-[40px] sm:min-h-[44px] px-2.5 sm:px-3 py-1.5 rounded-[11px] border text-xs font-medium flex items-center gap-1.5 shrink-0 active:scale-[0.98] transition ${tileBaseClass}`}
            title="Insert Categorized Quote"
          >
            <IconQuote size={15} />
            <span>Quotes</span>
          </button>
        </div>

        <div className="flex items-center gap-1.5 shrink-0 ml-2">
          {/* Compact Update Button with notification dot / badge */}
          <button
            type="button"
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
            type="button"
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
            type="button"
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
            type="button"
            disabled={!selectedLayer}
            onClick={() => {
              if (!selectedLayer) return;
              pushUndo(layers);
              const copy: LayerItem = {
                ...JSON.parse(JSON.stringify(selectedLayer)),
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
            type="button"
            disabled={undoStack.length === 0}
            onClick={() => {
              const last = undoStack[undoStack.length - 1];
              if (!last) return;
              setRedoStack((r) => [...r, layers]);
              setLayers(last);
              setUndoStack((u) => u.slice(0, -1));
            }}
            className={`min-h-[38px] sm:min-h-[42px] px-2.5 py-1 rounded-[10px] text-xs font-medium border disabled:opacity-30 flex items-center gap-1.5 shrink-0 transition ${tileBaseClass}`}
            title={`Undo (${undoStack.length})`}
          >
            <IconUndo size={15} />
            <span className="hidden md:inline">Undo</span>
          </button>

          <button
            type="button"
            disabled={redoStack.length === 0}
            onClick={() => {
              const next = redoStack[redoStack.length - 1];
              if (!next) return;
              setUndoStack((u) => [...u, layers]);
              setLayers(next);
              setRedoStack((r) => r.slice(0, -1));
            }}
            className={`min-h-[38px] sm:min-h-[42px] px-2.5 py-1 rounded-[10px] text-xs font-medium border disabled:opacity-30 flex items-center gap-1.5 shrink-0 transition ${tileBaseClass}`}
            title={`Redo (${redoStack.length})`}
          >
            <IconRedo size={15} />
            <span className="hidden md:inline">Redo</span>
          </button>
        </div>

        <div className="flex items-center gap-1.5 shrink-0 ml-2">
          {/* Zoom Controls up to 500% + Zoom Lock */}
          <div className={`flex items-center rounded-[10px] border overflow-hidden ${tileBaseClass}`}>
            <button
              type="button"
              onClick={() => setZoomScale((z) => Math.max(0.25, +(z - 0.25).toFixed(2)))}
              className="min-h-[38px] sm:min-h-[42px] px-2 py-1 text-xs flex items-center justify-center"
              title="Zoom Out"
            >
              <IconMinus size={13} />
            </button>
            <button
              type="button"
              onClick={() => setZoomLock((z) => !z)}
              className={`min-h-[38px] sm:min-h-[42px] px-2 py-1 text-xs flex items-center gap-1 transition ${
                zoomLock ? 'bg-blue-600 text-white' : ''
              }`}
              title="Toggle Pan / Zoom Lock"
            >
              <IconZoom size={14} />
              <span className="text-[11px] font-mono">{Math.round(zoomScale * 100)}%</span>
            </button>
            <button
              type="button"
              onClick={() => setZoomScale((z) => Math.min(5, +(z + 0.25).toFixed(2)))}
              className="min-h-[38px] sm:min-h-[42px] px-2 py-1 text-xs flex items-center justify-center"
              title="Zoom In (up to 500%)"
            >
              <IconPlus size={13} />
            </button>
          </div>

          <button
            type="button"
            onClick={() => setShowGrid((g) => !g)}
            className={`min-h-[38px] sm:min-h-[42px] px-2.5 py-1 rounded-[10px] border text-xs font-medium flex items-center gap-1 transition ${
              showGrid ? tileActiveClass : tileBaseClass
            }`}
            title="Toggle Grid Overlay"
          >
            <IconGrid size={15} />
          </button>

          <button
            type="button"
            onClick={() => setSnapToGrid((s) => !s)}
            className={`min-h-[38px] sm:min-h-[42px] px-2.5 py-1 rounded-[10px] border text-xs font-medium hidden sm:flex items-center gap-1 transition ${
              snapToGrid ? tileActiveClass : tileBaseClass
            }`}
            title="Toggle Magnet Snap to Grid"
          >
            <IconMagnet size={15} />
          </button>

          <button
            type="button"
            onClick={() => {
              if (!document.fullscreenElement) {
                document.documentElement.requestFullscreen?.().catch(() => {});
              } else {
                document.exitFullscreen?.().catch(() => {});
              }
            }}
            className={`min-h-[38px] sm:min-h-[42px] px-2.5 py-1 rounded-[10px] border text-xs font-medium hidden sm:flex items-center justify-center transition ${tileBaseClass}`}
            title="Toggle Fullscreen Studio"
          >
            <IconFullscreen size={15} />
          </button>

          <button
            type="button"
            onClick={() => setShowLayers((s) => !s)}
            className={`min-h-[38px] sm:min-h-[42px] px-2.5 py-1 rounded-[10px] border text-xs font-semibold flex items-center gap-1.5 transition ${
              showLayers ? tileActiveClass : tileBaseClass
            }`}
            title="Toggle Pro Layers Panel"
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
          onWheel={(e) => {
            if (e.ctrlKey || e.metaKey || zoomLock) {
              e.preventDefault();
              const delta = e.deltaY < 0 ? 0.15 : -0.15;
              setZoomScale((z) => Math.min(5, Math.max(0.25, +(z + delta).toFixed(2))));
            }
          }}
          className={`canvas-pasteboard relative flex-1 flex items-center justify-center overflow-hidden p-2.5 sm:p-4 ${
            darkDock
              ? 'bg-[radial-gradient(circle_at_center,#171C28_0%,#0B0E14_100%)]'
              : 'bg-[radial-gradient(circle_at_center,#F8FAFC_0%,#E2E8F0_100%)]'
          }`}
        >
          {eyedropperTarget && (
            <div className="absolute top-3 left-1/2 -translate-x-1/2 px-3.5 py-1.5 rounded-full bg-blue-600 text-white text-xs font-semibold shadow-lg z-20">
              Tap anywhere on the canvas to sample a color
            </div>
          )}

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
              className={`canvas-pasteboard w-full h-full block ${
                eyedropperTarget || drawConfig.active ? 'cursor-crosshair' : 'cursor-move'
              }`}
            />
          </div>

          {/* Slide-Over Pro Layers Panel */}
          {showLayers && (
            <LayersPanel
              layers={layers}
              selectedId={selectedId}
              multiSelectedIds={multiSelectedIds}
              darkDock={darkDock}
              onSelect={(id) => setSelectedId(id)}
              onToggleMultiSelect={(id) =>
                setMultiSelectedIds((prev) =>
                  prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
                )
              }
              onClose={() => setShowLayers(false)}
              onToggleVisible={(id) =>
                setLayers((prev) => prev.map((x) => (x.id === id ? { ...x, visible: !x.visible } : x)))
              }
              onToggleLocked={(id) =>
                setLayers((prev) => prev.map((x) => (x.id === id ? { ...x, locked: !x.locked } : x)))
              }
              onDuplicate={(id) => {
                const target = layers.find((l) => l.id === id);
                if (!target) return;
                pushUndo(layers);
                const copy: LayerItem = {
                  ...JSON.parse(JSON.stringify(target)),
                  id: 'layer-' + Date.now(),
                  name: target.name + ' Copy',
                  x: target.x + 36,
                  y: target.y + 36,
                };
                setLayers((prev) => [...prev, copy]);
                setSelectedId(copy.id);
              }}
              onDelete={(id) => {
                pushUndo(layers);
                setLayers((prev) => prev.filter((l) => l.id !== id));
                if (selectedId === id) setSelectedId(null);
              }}
              onReorder={(fromIdx, toIdx) => {
                pushUndo(layers);
                setLayers((prev) => {
                  const copy = [...prev];
                  const [moved] = copy.splice(fromIdx, 1);
                  copy.splice(toIdx, 0, moved);
                  return copy;
                });
              }}
              onChangeBlendMode={(id, mode) =>
                setLayers((prev) => prev.map((l) => (l.id === id ? { ...l, blendMode: mode } : l)))
              }
              onMergeSelected={handleMergeSelectedLayers}
              onGroupSelected={handleGroupSelectedLayers}
              onQuickEdit={(l) => {
                setSelectedId(l.id);
                setActiveTab(l.type === 'text' ? 'text' : 'objects');
                setActiveTool(l.type === 'text' ? 'edit' : 'obj-color');
                setDrawerCollapsed(false);
              }}
            />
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
              <span>{activeTab} Studio</span>
            </span>
            <span className="w-9 h-1 rounded-full bg-current/25 mx-auto" />
            <span className="flex items-center gap-1 text-[10px] opacity-75">
              <span>{drawerCollapsed ? 'Expand' : 'Hide'}</span>
              {drawerCollapsed ? <IconChevronUp size={14} /> : <IconChevronDown size={14} />}
            </span>
          </button>

          {/* Scrollable Sub-Tool Drawer Content */}
          <div className={`studio-inspector-drawer studio-scroll p-3 ${drawerCollapsed ? 'is-collapsed' : ''}`}>
            {activeTab === 'presets' && (
              <div className="flex flex-col gap-3">
                {/* Project Quick Actions Bar */}
                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handleSaveProject}
                    className="min-h-[36px] px-3 py-1 rounded-[10px] bg-blue-600 text-white text-xs font-semibold flex items-center gap-1.5"
                  >
                    <IconFolder size={14} />
                    <span>Save Project</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowProjectsModal(true)}
                    className={`min-h-[36px] px-2.5 py-1 rounded-[10px] border text-xs font-medium flex items-center gap-1.5 ${tileBaseClass}`}
                  >
                    <span>My Projects ({savedProjects.length})</span>
                  </button>
                  <button
                    type="button"
                    onClick={async () => {
                      const draft = await loadDraftFromDb();
                      if (draft) applyProjectFile(draft);
                      else showToast('No recent autosave draft found');
                    }}
                    className={`min-h-[36px] px-2.5 py-1 rounded-[10px] border text-xs font-medium ${tileBaseClass}`}
                  >
                    Recover Draft
                  </button>
                </div>

                {/* Ready-Made Poster & Typography Style Presets */}
                <div className="grid grid-cols-2 gap-2">
                  {POSTER_PRESETS.map((tpl) => (
                    <button
                      key={tpl.name}
                      type="button"
                      onClick={() => {
                        pushUndo(layers);
                        setBgMode(tpl.bgMode);
                        setBgColor(tpl.bg1);
                        setBgGradient({
                          type: 'linear',
                          angle: 135,
                          stops: [
                            { id: 'p1', offset: 0, color: tpl.bg1 },
                            { id: 'p2', offset: 1, color: tpl.bg2 },
                          ],
                        });
                        if (selectedLayer && selectedLayer.type === 'text') {
                          updateSelected((l) => ({
                            ...l,
                            text: tpl.txt,
                            name: tpl.txt.slice(0, 18),
                            fillType: 'solid',
                            fill: tpl.color,
                            fontFamily: tpl.font,
                            depth3d: tpl.depth3d,
                            depthColor: tpl.depthColor,
                            strokeWidth: tpl.strokeWidth,
                            strokeColor: tpl.strokeColor,
                            reflectionEnabled: tpl.reflection,
                            shadowEnabled: tpl.shadowGlow || tpl.depth3d > 0,
                            shadowGlow: tpl.shadowGlow,
                            shadowColor: tpl.shadowGlow ? tpl.strokeColor : 'rgba(0,0,0,0.7)',
                          }));
                        }
                      }}
                      className={`min-h-[52px] px-3 py-2 rounded-[12px] border text-left flex items-center justify-between active:scale-[0.98] transition ${tileBaseClass}`}
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-semibold truncate">{tpl.name}</div>
                        <div className="text-[10px] opacity-60">{tpl.badge}</div>
                      </div>
                      <span
                        className="w-5 h-5 rounded-full border border-white/30 shrink-0 ml-2 shadow-inner"
                        style={{
                          background:
                            tpl.bgMode === 'gradient'
                              ? `linear-gradient(135deg, ${tpl.bg1}, ${tpl.bg2})`
                              : tpl.bg1,
                        }}
                      />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'text' && (
              <TextToolsPanel
                selectedLayer={selectedLayer}
                activeTool={activeTool}
                setActiveTool={setActiveTool}
                darkDock={darkDock}
                canvasW={canvasW}
                canvasH={canvasH}
                allFonts={allFonts}
                recentFonts={recentFonts}
                savedStyles={savedStyles}
                eyedropperTarget={eyedropperTarget}
                setEyedropperTarget={setEyedropperTarget}
                onAddText={addText}
                onOpenQuotes={() => setShowQuotesModal(true)}
                onUpdateSelected={updateSelected}
                onDeleteSelected={() => {
                  if (!selectedId) return;
                  pushUndo(layers);
                  setLayers((prev) => prev.filter((l) => l.id !== selectedId));
                  setSelectedId(null);
                }}
                onDuplicateSelected={() => {
                  if (!selectedLayer) return;
                  pushUndo(layers);
                  const copy: LayerItem = {
                    ...JSON.parse(JSON.stringify(selectedLayer)),
                    id: 'layer-' + Date.now(),
                    name: selectedLayer.name + ' Copy',
                    x: selectedLayer.x + 36,
                    y: selectedLayer.y + 36,
                  };
                  setLayers((prev) => [...prev, copy]);
                  setSelectedId(copy.id);
                }}
                onBringToFront={bringToFront}
                onSendToBack={sendToBack}
                onImportFont={handleImportFont}
                onSaveStyle={async () => {
                  if (!selectedLayer || selectedLayer.type !== 'text') return;
                  const newStyle: SavedTextStyle = {
                    id: 'st-' + Date.now(),
                    name: (selectedLayer.text || 'Custom').slice(0, 14),
                    previewText: selectedLayer.text || 'STYLE',
                    fillType: selectedLayer.fillType === 'gradient' ? 'gradient' : 'solid',
                    fill: selectedLayer.fill,
                    fillGradient: selectedLayer.fillGradient,
                    strokeColor: selectedLayer.strokeColor,
                    strokeWidth: selectedLayer.strokeWidth,
                    fontFamily: selectedLayer.fontFamily || 'Montserrat',
                    bold: Boolean(selectedLayer.bold),
                    italic: Boolean(selectedLayer.italic),
                    depth3d: selectedLayer.depth3d || 0,
                    depthColor: selectedLayer.depthColor || '#1E3A8A',
                    shadowEnabled: selectedLayer.shadowEnabled,
                    shadowColor: selectedLayer.shadowColor,
                    shadowBlur: selectedLayer.shadowBlur,
                    reflectionEnabled: selectedLayer.reflectionEnabled,
                    embossEnabled: selectedLayer.embossEnabled,
                  };
                  await saveTextStyleToDb(newStyle);
                  const list = await loadTextStylesFromDb();
                  setSavedStyles(list);
                  showToast('Saved to My Styles');
                }}
                onApplyStyle={(st) => {
                  updateSelected(
                    (l) => ({
                      ...l,
                      fillType: st.fillType,
                      fill: st.fill,
                      fillGradient: st.fillGradient,
                      strokeColor: st.strokeColor,
                      strokeWidth: st.strokeWidth,
                      fontFamily: st.fontFamily,
                      bold: st.bold,
                      italic: st.italic,
                      depth3d: st.depth3d,
                      depthColor: st.depthColor,
                      shadowEnabled: st.shadowEnabled,
                      shadowColor: st.shadowColor,
                      shadowBlur: st.shadowBlur,
                      reflectionEnabled: st.reflectionEnabled,
                      embossEnabled: st.embossEnabled,
                    }),
                    true
                  );
                }}
                onSelectFont={handleSelectFont}
              />
            )}

            {activeTab === 'objects' && (
              <ObjectToolsPanel
                selectedLayer={selectedLayer}
                activeTool={activeTool}
                setActiveTool={setActiveTool}
                darkDock={darkDock}
                canvasW={canvasW}
                canvasH={canvasH}
                drawConfig={drawConfig}
                setDrawConfig={setDrawConfig}
                eyedropperTarget={eyedropperTarget}
                setEyedropperTarget={setEyedropperTarget}
                onAddShape={addShape}
                onAddSticker={addSticker}
                onAddBezier={addBezierLayer}
                onAddArrow={addArrowLayer}
                onImportImage={handleImportImage}
                onUpdateSelected={updateSelected}
                onDeleteSelected={() => {
                  if (!selectedId) return;
                  pushUndo(layers);
                  setLayers((prev) => prev.filter((l) => l.id !== selectedId));
                  setSelectedId(null);
                }}
                onDuplicateSelected={() => {
                  if (!selectedLayer) return;
                  pushUndo(layers);
                  const copy: LayerItem = {
                    ...JSON.parse(JSON.stringify(selectedLayer)),
                    id: 'layer-' + Date.now(),
                    name: selectedLayer.name + ' Copy',
                    x: selectedLayer.x + 36,
                    y: selectedLayer.y + 36,
                  };
                  setLayers((prev) => [...prev, copy]);
                  setSelectedId(copy.id);
                }}
                onBringToFront={bringToFront}
                onSendToBack={sendToBack}
              />
            )}

            {activeTab === 'canvas' && (
              <CanvasToolsPanel
                bgMode={bgMode}
                setBgMode={setBgMode}
                bgColor={bgColor}
                setBgColor={setBgColor}
                bgGradient={bgGradient}
                setBgGradient={setBgGradient}
                bgBlur={bgBlur}
                setBgBlur={setBgBlur}
                bgGalleryId={bgGalleryId}
                setBgGalleryId={setBgGalleryId}
                canvasW={canvasW}
                canvasH={canvasH}
                customWInput={customWInput}
                customHInput={customHInput}
                onChangeSize={(w, h) => {
                  setCustomWInput(String(w));
                  setCustomHInput(String(h));
                  setCanvasW(w);
                  setCanvasH(h);
                }}
                showGrid={showGrid}
                setShowGrid={setShowGrid}
                gridRows={gridRows}
                setGridRows={setGridRows}
                gridCols={gridCols}
                setGridCols={setGridCols}
                snapToGrid={snapToGrid}
                setSnapToGrid={setSnapToGrid}
                showSafeMargins={showSafeMargins}
                setShowSafeMargins={setShowSafeMargins}
                darkDock={darkDock}
                onImportBgImage={(e) => handleImportImage(e, true, false)}
                onOpenCamera={openCameraModal}
              />
            )}

            {activeTab === 'filters' && (
              <FilterToolsPanel
                globalFilters={globalFilters}
                setGlobalFilters={setGlobalFilters}
                darkDock={darkDock}
              />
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
                  type="button"
                  onClick={() => {
                    if (tab !== 'objects') {
                      setDrawConfig((d) => ({ ...d, active: false }));
                    }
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

      {/* Export High-Resolution Modal (PNG, JPG, WebP, Print PDF, Quick Share) */}
      {showExportModal && (
        <ExportModal
          canvasW={canvasW}
          canvasH={canvasH}
          customWInput={customWInput}
          customHInput={customHInput}
          setCustomWInput={setCustomWInput}
          setCustomHInput={setCustomHInput}
          darkDock={darkDock}
          previewDataUrl={exportPreviewUrl}
          onGeneratePreview={handleGeneratePreview}
          onClose={() => setShowExportModal(false)}
          onExport={handleExportImage}
        />
      )}

      {/* Categorized Quotes Modal (English, Arabic, Malayalam) */}
      {showQuotesModal && (
        <div className="fixed inset-0 bg-black/65 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className={`rounded-2xl p-5 w-full max-w-md border shadow-2xl ${glassClass}`}>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold tracking-wide uppercase">Categorized Quotes Library</h3>
              <button
                type="button"
                onClick={() => setShowQuotesModal(false)}
                className={`min-h-[34px] min-w-[34px] flex items-center justify-center rounded-[10px] border ${tileBaseClass}`}
              >
                <IconClose size={15} />
              </button>
            </div>
            <div className="flex flex-wrap gap-1.5 mb-3">
              {(['All', 'English', 'Arabic', 'Malayalam'] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setQuoteCategory(cat)}
                  className={`min-h-[32px] px-3 py-1 rounded-[9px] border text-xs font-medium ${
                    quoteCategory === cat ? tileActiveClass : tileBaseClass
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="flex flex-col gap-2 max-h-64 overflow-y-auto studio-scroll mb-3">
              {filteredQuotes.map((q, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    addText(q.text);
                    setShowQuotesModal(false);
                  }}
                  className={`text-left p-3 min-h-[48px] rounded-[12px] border transition ${tileBaseClass}`}
                >
                  <p className="text-xs font-medium">"{q.text}"</p>
                  <p className="text-[10px] opacity-60 mt-1">
                    — {q.author} ({q.category})
                  </p>
                </button>
              ))}
            </div>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setShowQuotesModal(false)}
                className={`min-h-[40px] px-4 py-1.5 rounded-[11px] border text-xs font-medium ${tileBaseClass}`}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* My Projects Manager Modal (IndexedDB + .plp / .json Export & Import) */}
      {showProjectsModal && (
        <div className="fixed inset-0 bg-black/65 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className={`rounded-2xl p-5 w-full max-w-md border shadow-2xl ${glassClass}`}>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold tracking-wide uppercase">My Projects (.PLP)</h3>
              <button
                type="button"
                onClick={() => setShowProjectsModal(false)}
                className={`min-h-[34px] min-w-[34px] flex items-center justify-center rounded-[10px] border ${tileBaseClass}`}
              >
                <IconClose size={15} />
              </button>
            </div>

            <div className="flex items-center gap-2 mb-3">
              <input
                type="text"
                value={projectNameInput}
                onChange={(e) => setProjectNameInput(e.target.value)}
                placeholder="Project name..."
                className={`flex-1 min-h-[40px] px-3 rounded-[10px] border text-xs ${inputSurfaceClass}`}
              />
              <button
                type="button"
                onClick={handleSaveProject}
                className="min-h-[40px] px-3.5 rounded-[10px] bg-blue-600 text-white text-xs font-semibold"
              >
                Save
              </button>
            </div>

            <div className="flex items-center gap-2 mb-3">
              <button
                type="button"
                onClick={handleExportPlpFile}
                className={`flex-1 min-h-[38px] px-3 rounded-[10px] border text-xs font-semibold flex items-center justify-center gap-1.5 ${tileBaseClass}`}
              >
                <IconDownload size={14} />
                <span>Export .PLP File</span>
              </button>
              <label
                className={`flex-1 min-h-[38px] px-3 rounded-[10px] border text-xs font-semibold cursor-pointer flex items-center justify-center gap-1.5 ${tileBaseClass}`}
              >
                <IconUpload size={14} />
                <span>Import .PLP File</span>
                <input
                  type="file"
                  accept=".json,.plp"
                  className="hidden"
                  onChange={handleImportPlpFile}
                />
              </label>
            </div>

            <div className="flex flex-col gap-2 max-h-56 overflow-y-auto studio-scroll mb-3">
              {savedProjects.length === 0 ? (
                <div className="text-xs opacity-60 py-4 text-center">
                  No saved projects yet. Save your current canvas above.
                </div>
              ) : (
                savedProjects.map((p) => (
                  <div
                    key={p.id}
                    className={`flex items-center justify-between p-2.5 rounded-[11px] border ${tileBaseClass}`}
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-semibold truncate">{p.name}</div>
                      <div className="text-[10px] opacity-60">
                        {p.canvasW}×{p.canvasH} • {p.layers.length} layers
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          applyProjectFile(p);
                          setShowProjectsModal(false);
                        }}
                        className="min-h-[32px] px-2.5 rounded-[8px] bg-blue-600 text-white text-xs font-semibold"
                      >
                        Load
                      </button>
                      <button
                        type="button"
                        onClick={async () => {
                          await deleteProjectFromDb(p.id);
                          const list = await loadProjectsFromDb();
                          setSavedProjects(list);
                        }}
                        className="min-h-[32px] px-2 rounded-[8px] border border-red-500/30 bg-red-500/10 text-red-400"
                      >
                        <IconTrash size={13} />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* Live Camera Capture Modal */}
      {showCameraModal && (
        <div className="fixed inset-0 bg-black/75 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className={`rounded-2xl p-5 w-full max-w-md border shadow-2xl ${glassClass}`}>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold tracking-wide uppercase">Camera Background Capture</h3>
              <button
                type="button"
                onClick={closeCameraModal}
                className={`min-h-[34px] min-w-[34px] flex items-center justify-center rounded-[10px] border ${tileBaseClass}`}
              >
                <IconClose size={15} />
              </button>
            </div>
            <video
              ref={videoRef}
              playsInline
              muted
              className="w-full h-56 bg-black rounded-xl object-cover mb-3"
            />
            <div className="flex items-center justify-between gap-2">
              <label
                className={`min-h-[40px] px-3 rounded-[10px] border text-xs font-semibold cursor-pointer flex items-center gap-1.5 ${tileBaseClass}`}
              >
                <IconUpload size={14} />
                <span>Device Camera File</span>
                <input
                  type="file"
                  accept="image/*"
                  capture="environment"
                  className="hidden"
                  onChange={(e) => {
                    handleImportImage(e, true, false);
                    closeCameraModal();
                  }}
                />
              </label>
              <button
                type="button"
                onClick={captureCameraFrame}
                className="min-h-[40px] px-4 rounded-[10px] bg-blue-600 text-white text-xs font-semibold"
              >
                Capture Frame
              </button>
            </div>
          </div>
        </div>
      )}

      {toastMsg && (
        <div className="fixed bottom-16 left-1/2 -translate-x-1/2 px-4 py-2 rounded-full bg-slate-900/95 border border-white/20 backdrop-blur-md text-white text-xs font-semibold shadow-2xl z-[100] pointer-events-none">
          {toastMsg}
        </div>
      )}
    </div>
  );
}
