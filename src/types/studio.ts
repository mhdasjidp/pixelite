export type LayerType = 'text' | 'shape' | 'image' | 'sticker' | 'drawing' | 'bezier' | 'arrow';
export type DockTab = 'presets' | 'text' | 'objects' | 'canvas' | 'filters';

export type BlendMode =
  | 'source-over'
  | 'multiply'
  | 'screen'
  | 'overlay'
  | 'darken'
  | 'lighten'
  | 'soft-light'
  | 'hard-light'
  | 'color-dodge'
  | 'difference';

export const BLEND_MODES: { value: BlendMode; label: string }[] = [
  { value: 'source-over', label: 'Normal' },
  { value: 'multiply', label: 'Multiply' },
  { value: 'screen', label: 'Screen' },
  { value: 'overlay', label: 'Overlay' },
  { value: 'darken', label: 'Darken' },
  { value: 'lighten', label: 'Lighten' },
  { value: 'soft-light', label: 'Soft Light' },
  { value: 'hard-light', label: 'Hard Light' },
  { value: 'color-dodge', label: 'Color Dodge' },
  { value: 'difference', label: 'Difference' },
];

export interface GradientStop {
  id: string;
  offset: number; // 0 to 1
  color: string;
}

export interface GradientConfig {
  type: 'linear' | 'radial';
  angle: number; // 0 to 360
  stops: GradientStop[];
}

export interface WordSpanStyle {
  wordIndex: number;
  color?: string;
  fontFamily?: string;
}

export interface PerspectiveQuad {
  tl: { x: number; y: number };
  tr: { x: number; y: number };
  br: { x: number; y: number };
  bl: { x: number; y: number };
}

export interface BezierPoint {
  x: number;
  y: number;
  cp1x: number;
  cp1y: number;
  cp2x: number;
  cp2y: number;
}

export interface FreehandStroke {
  points: { x: number; y: number }[];
  color: string;
  size: number;
  smoothness: number;
  dashed: boolean;
  neonGlow: boolean;
  fillInside: boolean;
  isEraser?: boolean;
}

export interface LayerAdjustments {
  brightness: number; // -100 to 100
  contrast: number; // -100 to 100
  exposure: number; // -100 to 100
  highlights: number; // -100 to 100
  shadows: number; // -100 to 100
  hue: number; // -180 to 180
  saturation: number; // -100 to 100
  warmth: number; // -100 to 100
  blur: number; // 0 to 40
  sharpen: number; // 0 to 100
  chromaKeyEnabled: boolean;
  chromaColor: string;
  chromaTolerance: number; // 0 to 100
  chromaSmooth: number; // 0 to 30
}

export type ShapeKind =
  | 'rect'
  | 'rounded'
  | 'circle'
  | 'oval'
  | 'triangle'
  | 'right-triangle'
  | 'star'
  | 'star-6'
  | 'heart'
  | 'pentagon'
  | 'hexagon'
  | 'octagon'
  | 'diamond'
  | 'cross'
  | 'shield'
  | 'speech';

export type ArrowHeadKind = 'none' | 'triangle' | 'circle' | 'diamond' | 'bar';

export interface LayerItem {
  id: string;
  name: string;
  type: LayerType;
  groupId?: string;
  visible: boolean;
  locked: boolean;
  blendMode: BlendMode;
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
  rotateX: number;
  rotateY: number;
  rotateZ: number;
  flipH: boolean;
  flipV: boolean;
  opacity: number;

  // Fill
  fillType: 'solid' | 'gradient' | 'texture';
  fill: string;
  fillGradient: GradientConfig;
  textureDataUrl?: string;
  textureScale: number;

  // Stroke
  strokeType: 'solid' | 'gradient';
  strokeColor: string;
  strokeGradient: GradientConfig;
  strokeWidth: number;

  // Outer Shadow / Glow
  shadowEnabled: boolean;
  shadowColor: string;
  shadowBlur: number;
  shadowOffsetX: number;
  shadowOffsetY: number;
  shadowGlow: boolean;

  // Inner Shadow
  innerShadowEnabled: boolean;
  innerShadowColor: string;
  innerShadowBlur: number;
  innerShadowOffsetX: number;
  innerShadowOffsetY: number;

  // Emboss
  embossEnabled: boolean;
  embossAngle: number;
  embossIntensity: number;
  embossAmbient: number;
  embossHardness: number;
  embossBevel: number;

  // 4-Corner Perspective Warp
  perspectiveEnabled: boolean;
  perspectiveQuad: PerspectiveQuad;

  // Bezier Clipping Mask
  maskEnabled: boolean;
  maskMode: 'in' | 'out';
  maskPoints: BezierPoint[];

  // 3D Extrusion
  depth3d: number;
  depthMode: 'oblique' | 'perspective';
  depthAngle: number;
  depthDarken: number;
  depthColor: string;
  depthLightAngle: number;
  depthLightIntensity: number;
  floorShadowEnabled: boolean;
  floorShadowBlur: number;

  // Reflection
  reflectionEnabled: boolean;
  reflectionOffset: number;
  reflectionAlpha: number;

  // Text specific
  text?: string;
  fontFamily?: string;
  fontSize?: number;
  bold?: boolean;
  italic?: boolean;
  underline?: boolean;
  align?: 'left' | 'center' | 'right' | 'justify';
  paddingLeft?: number;
  paddingRight?: number;
  letterSpacing?: number;
  wordSpacing?: number;
  lineSpacing?: number;
  curveAngle?: number; // -100 to +100
  wordStyles?: WordSpanStyle[];
  bgEnabled?: boolean;
  bgFillType?: 'solid' | 'gradient';
  bgColor?: string;
  bgGradient?: GradientConfig;
  bgPadLeft?: number;
  bgPadRight?: number;
  bgPadTop?: number;
  bgPadBottom?: number;
  bgRadius?: number;

  // Shape specific
  shapeKind?: ShapeKind;
  shapeRadius?: number;

  // Arrow specific
  arrowStartHead?: ArrowHeadKind;
  arrowEndHead?: ArrowHeadKind;
  arrowShaftWidth?: number;

  // Bezier Pen specific
  bezierPoints?: BezierPoint[];
  bezierClosed?: boolean;

  // Freehand Drawing / Manual Eraser specific
  drawingStrokes?: FreehandStroke[];
  eraserStrokes?: FreehandStroke[];

  // Image / Sticker specific
  imageDataUrl?: string;
  stickerId?: string;
  cropShape?: 'none' | 'circle' | 'square' | '4:5' | '16:9';
  colorTint?: string;
  colorTintAlpha?: number;
  adjustments: LayerAdjustments;
}

export interface GlobalFilterConfig {
  canvasRotation: number;
  vignetteEnabled: boolean;
  vignetteColor: string;
  vignetteAlpha: number;
  noiseAlpha: number;
  stripesEnabled: boolean;
  stripesRepeat: number;
  stripesAlpha: number;
  brightness: number;
  contrast: number;
  exposure: number;
  highlights: number;
  shadows: number;
  hue: number;
  saturation: number;
  warmth: number;
  sharpen: number;
  activeLut: 'none' | 'cinematic' | 'vintage' | 'bw' | 'matte' | 'warm-gold' | 'cool-studio';
}

export interface ProjectFile {
  id: string;
  name: string;
  updatedAt: number;
  canvasW: number;
  canvasH: number;
  bgMode: 'color' | 'transparent' | 'gradient' | 'image' | 'gallery';
  bgColor: string;
  bgGradient: GradientConfig;
  bgImage: string | null;
  bgBlur: number;
  bgGalleryId?: string;
  layers: LayerItem[];
  globalFilters: GlobalFilterConfig;
}

export interface SavedTextStyle {
  id: string;
  name: string;
  previewText: string;
  fillType: 'solid' | 'gradient';
  fill: string;
  fillGradient: GradientConfig;
  strokeColor: string;
  strokeWidth: number;
  fontFamily: string;
  bold: boolean;
  italic: boolean;
  depth3d: number;
  depthColor: string;
  shadowEnabled: boolean;
  shadowColor: string;
  shadowBlur: number;
  reflectionEnabled: boolean;
  embossEnabled: boolean;
}

export interface BuiltInFont {
  id: string;
  label: string;
  family: string;
  category: 'Latin' | 'Malayalam' | 'Arabic' | 'Custom';
}

export const DEFAULT_GRADIENT: GradientConfig = {
  type: 'linear',
  angle: 135,
  stops: [
    { id: 's1', offset: 0, color: '#3B82F6' },
    { id: 's2', offset: 1, color: '#06B6D4' },
  ],
};

export const DEFAULT_ADJUSTMENTS: LayerAdjustments = {
  brightness: 0,
  contrast: 0,
  exposure: 0,
  highlights: 0,
  shadows: 0,
  hue: 0,
  saturation: 0,
  warmth: 0,
  blur: 0,
  sharpen: 0,
  chromaKeyEnabled: false,
  chromaColor: '#00FF00',
  chromaTolerance: 28,
  chromaSmooth: 8,
};

export const DEFAULT_GLOBAL_FILTERS: GlobalFilterConfig = {
  canvasRotation: 0,
  vignetteEnabled: false,
  vignetteColor: '#000000',
  vignetteAlpha: 0.45,
  noiseAlpha: 0,
  stripesEnabled: false,
  stripesRepeat: 24,
  stripesAlpha: 0.15,
  brightness: 0,
  contrast: 0,
  exposure: 0,
  highlights: 0,
  shadows: 0,
  hue: 0,
  saturation: 0,
  warmth: 0,
  sharpen: 0,
  activeLut: 'none',
};

export function createDefaultLayer(partial: Partial<LayerItem> & { id: string; name: string; type: LayerType }): LayerItem {
  return {
    visible: true,
    locked: false,
    blendMode: 'source-over',
    x: 540,
    y: 540,
    width: 600,
    height: 180,
    rotation: 0,
    rotateX: 0,
    rotateY: 0,
    rotateZ: 0,
    flipH: false,
    flipV: false,
    opacity: 1,
    fillType: 'solid',
    fill: '#212121',
    fillGradient: { ...DEFAULT_GRADIENT, stops: DEFAULT_GRADIENT.stops.map((s) => ({ ...s })) },
    textureScale: 100,
    strokeType: 'solid',
    strokeColor: '#000000',
    strokeGradient: { ...DEFAULT_GRADIENT, stops: DEFAULT_GRADIENT.stops.map((s) => ({ ...s })) },
    strokeWidth: 0,
    shadowEnabled: false,
    shadowColor: 'rgba(0,0,0,0.65)',
    shadowBlur: 14,
    shadowOffsetX: 4,
    shadowOffsetY: 6,
    shadowGlow: false,
    innerShadowEnabled: false,
    innerShadowColor: 'rgba(0,0,0,0.6)',
    innerShadowBlur: 8,
    innerShadowOffsetX: 2,
    innerShadowOffsetY: 3,
    embossEnabled: false,
    embossAngle: 90,
    embossIntensity: 65,
    embossAmbient: 45,
    embossHardness: 50,
    embossBevel: 5,
    perspectiveEnabled: false,
    perspectiveQuad: {
      tl: { x: 0, y: 0 },
      tr: { x: 0, y: 0 },
      br: { x: 0, y: 0 },
      bl: { x: 0, y: 0 },
    },
    maskEnabled: false,
    maskMode: 'in',
    maskPoints: [
      { x: -180, y: -60, cp1x: -180, cp1y: -60, cp2x: -120, cp2y: -80 },
      { x: 180, y: -60, cp1x: 120, cp1y: -80, cp2x: 180, cp2y: -60 },
      { x: 180, y: 60, cp1x: 180, cp1y: 60, cp2x: 120, cp2y: 80 },
      { x: -180, y: 60, cp1x: -120, cp1y: 80, cp2x: -180, cp2y: 60 },
    ],
    depth3d: 0,
    depthMode: 'oblique',
    depthAngle: 135,
    depthDarken: 35,
    depthColor: '#1E3A8A',
    depthLightAngle: 45,
    depthLightIntensity: 60,
    floorShadowEnabled: false,
    floorShadowBlur: 18,
    reflectionEnabled: false,
    reflectionOffset: 8,
    reflectionAlpha: 0.45,
    text: 'New Text',
    fontFamily: 'Montserrat',
    fontSize: 92,
    bold: false,
    italic: false,
    underline: false,
    align: 'center',
    paddingLeft: 12,
    paddingRight: 12,
    letterSpacing: 0,
    wordSpacing: 0,
    lineSpacing: 1.2,
    curveAngle: 0,
    wordStyles: [],
    bgEnabled: false,
    bgFillType: 'solid',
    bgColor: '#2563EB',
    bgGradient: { ...DEFAULT_GRADIENT },
    bgPadLeft: 24,
    bgPadRight: 24,
    bgPadTop: 16,
    bgPadBottom: 16,
    bgRadius: 16,
    shapeKind: 'rounded',
    shapeRadius: 28,
    arrowStartHead: 'none',
    arrowEndHead: 'triangle',
    arrowShaftWidth: 18,
    bezierPoints: [
      { x: -160, y: 40, cp1x: -160, cp1y: 40, cp2x: -80, cp2y: -90 },
      { x: 0, y: -40, cp1x: -40, cp1y: -90, cp2x: 40, cp2y: 60 },
      { x: 160, y: 40, cp1x: 80, cp1y: 90, cp2x: 160, cp2y: 40 },
    ],
    bezierClosed: false,
    drawingStrokes: [],
    eraserStrokes: [],
    cropShape: 'none',
    colorTint: '#3B82F6',
    colorTintAlpha: 0,
    adjustments: { ...DEFAULT_ADJUSTMENTS },
    ...partial,
  };
}

export const BUILT_IN_FONTS: BuiltInFont[] = [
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
  { id: 'anek_ml', label: 'Anek Malayalam', family: 'Anek Malayalam', category: 'Malayalam' },
  { id: 'noto_sans_ml', label: 'Noto Sans Malayalam', family: 'Noto Sans Malayalam', category: 'Malayalam' },
  { id: 'manjari', label: 'Manjari', family: 'Manjari', category: 'Malayalam' },
  { id: 'gayathri', label: 'Gayathri', family: 'Gayathri', category: 'Malayalam' },
  { id: 'noto_serif_ml', label: 'Noto Serif Malayalam', family: 'Noto Serif Malayalam', category: 'Malayalam' },
  { id: 'chilanka', label: 'Chilanka', family: 'Chilanka', category: 'Malayalam' },
  { id: 'cairo', label: 'Cairo', family: 'Cairo', category: 'Arabic' },
  { id: 'amiri', label: 'Amiri', family: 'Amiri', category: 'Arabic' },
  { id: 'reem_kufi', label: 'Reem Kufi', family: 'Reem Kufi', category: 'Arabic' },
  { id: 'aref_ruqaa', label: 'Aref Ruqaa', family: 'Aref Ruqaa', category: 'Arabic' },
];

export const CATEGORIZED_QUOTES: { category: 'English' | 'Arabic' | 'Malayalam'; text: string; author: string }[] = [
  { category: 'English', text: 'Creativity takes courage.', author: 'Henri Matisse' },
  { category: 'English', text: 'Design is intelligence made visible.', author: 'Alina Wheeler' },
  { category: 'English', text: 'Simplicity is the ultimate sophistication.', author: 'Leonardo da Vinci' },
  { category: 'English', text: 'Make it simple, but significant.', author: 'Don Draper' },
  { category: 'Arabic', text: 'الجمال في البساطة والإبداع', author: 'حكمة عربية' },
  { category: 'Arabic', text: 'من جد وجد ومن زرع حصد', author: 'مثل عربي' },
  { category: 'Arabic', text: 'الإبداع لا حدود له', author: 'تصميم استوديو' },
  { category: 'Malayalam', text: 'സ്വപ്നങ്ങൾ കാണുക, അത് യാഥാർത്ഥ്യമാക്കുക', author: 'പ്രചോദനം' },
  { category: 'Malayalam', text: 'വിജയം കഠിനാധ്വാനത്തിലൂടെ മാത്രം', author: 'മലയാളം' },
  { category: 'Malayalam', text: 'കലയും സർഗ്ഗാത്മകതയും ജീവിതത്തിന്റെ വെളിച്ചമാണ്', author: 'സാഹിത്യം' },
];

export const BUILT_IN_TEXT_STYLES: SavedTextStyle[] = [
  {
    id: 'style-3d-gold',
    name: '3D Gold Extrude',
    previewText: 'GOLD 3D',
    fillType: 'gradient',
    fill: '#F59E0B',
    fillGradient: {
      type: 'linear',
      angle: 90,
      stops: [
        { id: 'g1', offset: 0, color: '#FEF08A' },
        { id: 'g2', offset: 0.5, color: '#F59E0B' },
        { id: 'g3', offset: 1, color: '#B45309' },
      ],
    },
    strokeColor: '#78350F',
    strokeWidth: 3,
    fontFamily: 'Anton',
    bold: true,
    italic: false,
    depth3d: 14,
    depthColor: '#451A03',
    shadowEnabled: true,
    shadowColor: 'rgba(0,0,0,0.75)',
    shadowBlur: 18,
    reflectionEnabled: false,
    embossEnabled: true,
  },
  {
    id: 'style-cyber-neon',
    name: 'Cyber Neon Glow',
    previewText: 'NEON',
    fillType: 'solid',
    fill: '#E0F2FE',
    fillGradient: DEFAULT_GRADIENT,
    strokeColor: '#06B6D4',
    strokeWidth: 4,
    fontFamily: 'Orbitron, Montserrat',
    bold: true,
    italic: false,
    depth3d: 0,
    depthColor: '#083344',
    shadowEnabled: true,
    shadowColor: '#06B6D4',
    shadowBlur: 28,
    reflectionEnabled: true,
    embossEnabled: false,
  },
  {
    id: 'style-reflective-chrome',
    name: 'Reflective Chrome',
    previewText: 'CHROME',
    fillType: 'gradient',
    fill: '#FFFFFF',
    fillGradient: {
      type: 'linear',
      angle: 90,
      stops: [
        { id: 'c1', offset: 0, color: '#F8FAFC' },
        { id: 'c2', offset: 0.48, color: '#94A3B8' },
        { id: 'c3', offset: 0.52, color: '#1E293B' },
        { id: 'c4', offset: 1, color: '#E2E8F0' },
      ],
    },
    strokeColor: '#0F172A',
    strokeWidth: 2,
    fontFamily: 'Bebas Neue',
    bold: true,
    italic: false,
    depth3d: 8,
    depthColor: '#0F172A',
    shadowEnabled: true,
    shadowColor: 'rgba(0,0,0,0.5)',
    shadowBlur: 12,
    reflectionEnabled: true,
    embossEnabled: true,
  },
  {
    id: 'style-meme-impact',
    name: 'Classic Meme',
    previewText: 'TOP TEXT',
    fillType: 'solid',
    fill: '#FFFFFF',
    fillGradient: DEFAULT_GRADIENT,
    strokeColor: '#000000',
    strokeWidth: 7,
    fontFamily: 'Anton',
    bold: true,
    italic: false,
    depth3d: 0,
    depthColor: '#000000',
    shadowEnabled: true,
    shadowColor: 'rgba(0,0,0,0.85)',
    shadowBlur: 6,
    reflectionEnabled: false,
    embossEnabled: false,
  },
];

export const VECTOR_STICKERS: { id: string; label: string; color1: string; color2: string; kind: ShapeKind }[] = [
  { id: 'stk-badge', label: 'Pro Badge', color1: '#3B82F6', color2: '#1D4ED8', kind: 'shield' },
  { id: 'stk-star', label: 'Gold Star', color1: '#FBBF24', color2: '#D97706', kind: 'star' },
  { id: 'stk-heart', label: 'Ruby Heart', color1: '#F43F5E', color2: '#BE123C', kind: 'heart' },
  { id: 'stk-burst', label: 'Burst 6pt', color1: '#A855F7', color2: '#6B21A8', kind: 'star-6' },
  { id: 'stk-speech', label: 'Speech Tag', color1: '#10B981', color2: '#047857', kind: 'speech' },
  { id: 'stk-hex', label: 'Cyber Hex', color1: '#06B6D4', color2: '#0E7490', kind: 'hexagon' },
];

export const BUILT_IN_BACKGROUNDS: { id: string; name: string; c1: string; c2: string; angle: number }[] = [
  { id: 'bg-pure-white', name: 'Studio White', c1: '#FFFFFF', c2: '#FFFFFF', angle: 135 },
  { id: 'bg-deep-space', name: 'Deep Carbon', c1: '#0F172A', c2: '#020617', angle: 135 },
  { id: 'bg-royal-indigo', name: 'Royal Indigo', c1: '#1E1B4B', c2: '#312E81', angle: 120 },
  { id: 'bg-cyber-violet', name: 'Cyber Violet', c1: '#2E1065', c2: '#090D16', angle: 145 },
  { id: 'bg-emerald-mist', name: 'Emerald Mist', c1: '#064E3B', c2: '#022C22', angle: 160 },
  { id: 'bg-sunset-amber', name: 'Sunset Amber', c1: '#7C2D12', c2: '#451A03', angle: 115 },
  { id: 'bg-ocean-cyan', name: 'Ocean Cyan', c1: '#083344', c2: '#1E3A8A', angle: 135 },
  { id: 'bg-warm-paper', name: 'Editorial Cream', c1: '#FFFBEB', c2: '#FEF3C7', angle: 135 },
];
