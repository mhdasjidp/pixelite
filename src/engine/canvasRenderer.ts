import {
  BUILT_IN_BACKGROUNDS,
  GradientConfig,
  GlobalFilterConfig,
  LayerItem,
  ShapeKind,
} from '../types';

export const RTL_REGEX = /[\u0591-\u07FF\uFB1D-\uFDFD\uFE70-\uFEFC]/;

export interface RenderSceneOptions {
  canvasW: number;
  canvasH: number;
  bgMode: 'color' | 'transparent' | 'gradient' | 'image' | 'gallery';
  bgColor: string;
  bgGradient: GradientConfig;
  bgImage: string | null;
  bgBlur: number;
  bgGalleryId?: string;
  layers: LayerItem[];
  selectedId: string | null;
  multiSelectedIds?: string[];
  activeTool?: string;
  showGrid: boolean;
  gridRows: number;
  gridCols: number;
  showSafeMargins: boolean;
  snapGuides?: { x?: number; y?: number };
  globalFilters: GlobalFilterConfig;
  fitWidth: number;
  includeSelectionOverlay: boolean;
  imageCache: Record<string, HTMLImageElement>;
  chromaCache: Record<string, HTMLCanvasElement>;
  onAsyncAssetLoaded: () => void;
}

export function createCanvasGradient(
  ctx: CanvasRenderingContext2D,
  grad: GradientConfig,
  x: number,
  y: number,
  w: number,
  h: number
): CanvasGradient {
  let g: CanvasGradient;
  if (grad.type === 'radial') {
    const cx = x + w / 2;
    const cy = y + h / 2;
    const r = Math.max(w, h) * 0.6;
    g = ctx.createRadialGradient(cx, cy, 4, cx, cy, Math.max(10, r));
  } else {
    const rad = ((grad.angle || 0) * Math.PI) / 180;
    const cx = x + w / 2;
    const cy = y + h / 2;
    const halfDiag = Math.hypot(w, h) / 2;
    const dx = Math.cos(rad) * halfDiag;
    const dy = Math.sin(rad) * halfDiag;
    g = ctx.createLinearGradient(cx - dx, cy - dy, cx + dx, cy + dy);
  }
  const stops = grad.stops && grad.stops.length > 0 ? grad.stops : [
    { id: '1', offset: 0, color: '#3B82F6' },
    { id: '2', offset: 1, color: '#06B6D4' },
  ];
  for (const s of stops) {
    g.addColorStop(Math.min(1, Math.max(0, s.offset)), s.color);
  }
  return g;
}

function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const clean = hex.replace('#', '').trim();
  if (clean.length === 3) {
    return {
      r: parseInt(clean[0] + clean[0], 16) || 0,
      g: parseInt(clean[1] + clean[1], 16) || 0,
      b: parseInt(clean[2] + clean[2], 16) || 0,
    };
  }
  return {
    r: parseInt(clean.slice(0, 2), 16) || 0,
    g: parseInt(clean.slice(2, 4), 16) || 0,
    b: parseInt(clean.slice(4, 6), 16) || 0,
  };
}

function darkenHex(hex: string, percent: number): string {
  const { r, g, b } = hexToRgb(hex.startsWith('#') ? hex : '#1E3A8A');
  const factor = Math.max(0, 1 - percent / 100);
  const nr = Math.round(r * factor);
  const ng = Math.round(g * factor);
  const nb = Math.round(b * factor);
  return `rgb(${nr}, ${ng}, ${nb})`;
}

export function buildShapePath(
  ctx: CanvasRenderingContext2D,
  kind: ShapeKind,
  w: number,
  h: number,
  radius = 28
) {
  const hw = w / 2;
  const hh = h / 2;
  ctx.beginPath();
  switch (kind) {
    case 'circle': {
      const r = Math.min(hw, hh);
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      break;
    }
    case 'oval':
      ctx.ellipse(0, 0, hw, hh, 0, 0, Math.PI * 2);
      break;
    case 'triangle':
      ctx.moveTo(0, -hh);
      ctx.lineTo(hw, hh);
      ctx.lineTo(-hw, hh);
      ctx.closePath();
      break;
    case 'right-triangle':
      ctx.moveTo(-hw, -hh);
      ctx.lineTo(hw, hh);
      ctx.lineTo(-hw, hh);
      ctx.closePath();
      break;
    case 'diamond':
      ctx.moveTo(0, -hh);
      ctx.lineTo(hw, 0);
      ctx.lineTo(0, hh);
      ctx.lineTo(-hw, 0);
      ctx.closePath();
      break;
    case 'pentagon':
    case 'hexagon':
    case 'octagon': {
      const sides = kind === 'pentagon' ? 5 : kind === 'hexagon' ? 6 : 8;
      for (let i = 0; i < sides; i++) {
        const ang = (i * 2 * Math.PI) / sides - Math.PI / 2;
        const px = Math.cos(ang) * hw;
        const py = Math.sin(ang) * hh;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      break;
    }
    case 'star':
    case 'star-6': {
      const spikes = kind === 'star-6' ? 6 : 5;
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
      break;
    }
    case 'heart': {
      const topCurveHeight = hh * 0.6;
      ctx.moveTo(0, -hh * 0.35);
      ctx.bezierCurveTo(0, -hh, -hw, -hh, -hw, -hh * 0.35);
      ctx.bezierCurveTo(-hw, topCurveHeight * 0.5, 0, hh * 0.65, 0, hh);
      ctx.bezierCurveTo(0, hh * 0.65, hw, topCurveHeight * 0.5, hw, -hh * 0.35);
      ctx.bezierCurveTo(hw, -hh, 0, -hh, 0, -hh * 0.35);
      ctx.closePath();
      break;
    }
    case 'cross': {
      const t = Math.min(hw, hh) * 0.36;
      ctx.moveTo(-t, -hh);
      ctx.lineTo(t, -hh);
      ctx.lineTo(t, -t);
      ctx.lineTo(hw, -t);
      ctx.lineTo(hw, t);
      ctx.lineTo(t, t);
      ctx.lineTo(t, hh);
      ctx.lineTo(-t, hh);
      ctx.lineTo(-t, t);
      ctx.lineTo(-hw, t);
      ctx.lineTo(-hw, -t);
      ctx.lineTo(-t, -t);
      ctx.closePath();
      break;
    }
    case 'shield':
      ctx.moveTo(0, -hh);
      ctx.lineTo(hw, -hh * 0.62);
      ctx.quadraticCurveTo(hw, hh * 0.45, 0, hh);
      ctx.quadraticCurveTo(-hw, hh * 0.45, -hw, -hh * 0.62);
      ctx.closePath();
      break;
    case 'speech': {
      const bh = hh * 0.72;
      ctx.roundRect(-hw, -hh, w, bh * 2, Math.min(24, radius));
      ctx.moveTo(-hw * 0.3, bh);
      ctx.lineTo(-hw * 0.5, hh);
      ctx.lineTo(hw * 0.05, bh);
      ctx.closePath();
      break;
    }
    case 'rounded':
      ctx.roundRect(-hw, -hh, w, h, Math.max(0, radius));
      break;
    case 'rect':
    default:
      ctx.roundRect(-hw, -hh, w, h, 0);
      break;
  }
}

function getLayerFillStyle(
  ctx: CanvasRenderingContext2D,
  layer: LayerItem,
  imageCache: Record<string, HTMLImageElement>,
  onAsyncAssetLoaded: () => void
): string | CanvasGradient | CanvasPattern {
  if (layer.fillType === 'gradient' && layer.fillGradient) {
    return createCanvasGradient(
      ctx,
      layer.fillGradient,
      -layer.width / 2,
      -layer.height / 2,
      layer.width,
      layer.height
    );
  }
  if (layer.fillType === 'texture' && layer.textureDataUrl) {
    const img = imageCache[layer.textureDataUrl];
    if (img && img.complete) {
      const pat = ctx.createPattern(img, 'repeat');
      if (pat) {
        const s = Math.max(0.1, (layer.textureScale || 100) / 100);
        if (typeof DOMMatrix !== 'undefined' && pat.setTransform) {
          pat.setTransform(new DOMMatrix().scale(s, s));
        }
        return pat;
      }
    } else {
      const newImg = new Image();
      newImg.crossOrigin = 'anonymous';
      newImg.onload = () => {
        imageCache[layer.textureDataUrl!] = newImg;
        onAsyncAssetLoaded();
      };
      newImg.src = layer.textureDataUrl;
    }
  }
  return layer.fill || '#212121';
}

function getLayerStrokeStyle(
  ctx: CanvasRenderingContext2D,
  layer: LayerItem
): string | CanvasGradient {
  if (layer.strokeType === 'gradient' && layer.strokeGradient) {
    return createCanvasGradient(
      ctx,
      layer.strokeGradient,
      -layer.width / 2,
      -layer.height / 2,
      layer.width,
      layer.height
    );
  }
  return layer.strokeColor || '#000000';
}

function buildLayerFilterCss(layer: LayerItem): string {
  const a = layer.adjustments;
  if (!a) return 'none';
  const parts: string[] = [];
  const br = 100 + (a.brightness || 0) + (a.exposure || 0) * 0.6;
  if (br !== 100) parts.push(`brightness(${Math.max(10, br)}%)`);
  const ct = 100 + (a.contrast || 0) + (a.highlights || 0) * 0.25 - (a.shadows || 0) * 0.2;
  if (ct !== 100) parts.push(`contrast(${Math.max(10, ct)}%)`);
  const sat = 100 + (a.saturation || 0);
  if (sat !== 100) parts.push(`saturate(${Math.max(0, sat)}%)`);
  const hue = (a.hue || 0) + (a.warmth || 0) * 0.25;
  if (hue !== 0) parts.push(`hue-rotate(${Math.round(hue)}deg)`);
  if ((a.warmth || 0) > 10) parts.push(`sepia(${Math.min(60, Math.round(a.warmth * 0.45))}%)`);
  if ((a.blur || 0) > 0) parts.push(`blur(${a.blur}px)`);
  return parts.length > 0 ? parts.join(' ') : 'none';
}

function buildGlobalFilterCss(gf: GlobalFilterConfig): string {
  const parts: string[] = [];
  let br = 100 + (gf.brightness || 0) + (gf.exposure || 0) * 0.6;
  let ct = 100 + (gf.contrast || 0) + (gf.highlights || 0) * 0.25 - (gf.shadows || 0) * 0.2 + (gf.sharpen || 0) * 0.25;
  let sat = 100 + (gf.saturation || 0);
  let hue = (gf.hue || 0) + (gf.warmth || 0) * 0.25;
  let sepia = (gf.warmth || 0) > 10 ? Math.min(60, Math.round(gf.warmth * 0.45)) : 0;

  if (gf.activeLut === 'cinematic') {
    ct += 16;
    sat -= 12;
    hue -= 8;
  } else if (gf.activeLut === 'vintage') {
    sepia = Math.max(sepia, 38);
    ct -= 6;
    br += 4;
  } else if (gf.activeLut === 'bw') {
    sat = 0;
    ct += 18;
  } else if (gf.activeLut === 'matte') {
    ct -= 14;
    br += 8;
    sat -= 15;
  } else if (gf.activeLut === 'warm-gold') {
    sepia = Math.max(sepia, 26);
    sat += 18;
    br += 4;
  } else if (gf.activeLut === 'cool-studio') {
    hue -= 16;
    ct += 10;
    sat += 8;
  }

  if (br !== 100) parts.push(`brightness(${Math.max(10, Math.round(br))}%)`);
  if (ct !== 100) parts.push(`contrast(${Math.max(10, Math.round(ct))}%)`);
  if (sat !== 100) parts.push(`saturate(${Math.max(0, Math.round(sat))}%)`);
  if (hue !== 0) parts.push(`hue-rotate(${Math.round(hue)}deg)`);
  if (sepia > 0) parts.push(`sepia(${sepia}%)`);
  return parts.length > 0 ? parts.join(' ') : 'none';
}

function getChromaKeyedImage(
  img: HTMLImageElement,
  layer: LayerItem,
  chromaCache: Record<string, HTMLCanvasElement>
): HTMLImageElement | HTMLCanvasElement {
  const adj = layer.adjustments;
  if (!adj || !adj.chromaKeyEnabled) return img;
  const cacheKey = `${layer.id}_${adj.chromaColor}_${adj.chromaTolerance}_${adj.chromaSmooth}`;
  if (chromaCache[cacheKey]) return chromaCache[cacheKey];

  const off = document.createElement('canvas');
  const w = Math.min(1024, Math.max(1, img.naturalWidth || img.width || 512));
  const h = Math.min(1024, Math.max(1, img.naturalHeight || img.height || 512));
  off.width = w;
  off.height = h;
  const octx = off.getContext('2d');
  if (!octx) return img;
  octx.drawImage(img, 0, 0, w, h);
  try {
    const imgData = octx.getImageData(0, 0, w, h);
    const data = imgData.data;
    const target = hexToRgb(adj.chromaColor || '#00FF00');
    const tol = (adj.chromaTolerance || 28) * 2.55;
    const smooth = Math.max(1, (adj.chromaSmooth || 8) * 2.55);

    for (let i = 0; i < data.length; i += 4) {
      const dr = data[i] - target.r;
      const dg = data[i + 1] - target.g;
      const db = data[i + 2] - target.b;
      const dist = Math.sqrt(dr * dr + dg * dg + db * db);
      if (dist <= tol) {
        data[i + 3] = 0;
      } else if (dist <= tol + smooth) {
        const factor = (dist - tol) / smooth;
        data[i + 3] = Math.round(data[i + 3] * factor);
      }
    }
    octx.putImageData(imgData, 0, 0);
    chromaCache[cacheKey] = off;
    return off;
  } catch {
    return img;
  }
}

export function renderLayerContent(
  ctx: CanvasRenderingContext2D,
  layer: LayerItem,
  imageCache: Record<string, HTMLImageElement>,
  chromaCache: Record<string, HTMLCanvasElement>,
  onAsyncAssetLoaded: () => void,
  isReflectionPass = false
) {
  const fillStyle = getLayerFillStyle(ctx, layer, imageCache, onAsyncAssetLoaded);
  const strokeStyle = getLayerStrokeStyle(ctx, layer);

  // Bezier Clipping Mask
  if (layer.maskEnabled && layer.maskPoints && layer.maskPoints.length >= 3) {
    ctx.beginPath();
    if (layer.maskMode === 'out') {
      ctx.rect(-layer.width * 2, -layer.height * 2, layer.width * 4, layer.height * 4);
    }
    const pts = layer.maskPoints;
    ctx.moveTo(pts[0].x, pts[0].y);
    for (let i = 0; i < pts.length; i++) {
      const curr = pts[i];
      const next = pts[(i + 1) % pts.length];
      ctx.bezierCurveTo(curr.cp2x, curr.cp2y, next.cp1x, next.cp1y, next.x, next.y);
    }
    ctx.closePath();
    ctx.clip(layer.maskMode === 'out' ? 'evenodd' : 'nonzero');
  }

  if (layer.type === 'text') {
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
    if ('letterSpacing' in ctx) {
      (ctx as unknown as { letterSpacing: string }).letterSpacing = `${layer.letterSpacing || 0}px`;
    }
    if ('wordSpacing' in ctx) {
      (ctx as unknown as { wordSpacing: string }).wordSpacing = `${layer.wordSpacing || 0}px`;
    }

    const lineH = fontSize * (layer.lineSpacing || 1.2);
    const totalH = lines.length * lineH;

    // 3D Floor Shadow
    if (!isReflectionPass && layer.floorShadowEnabled) {
      ctx.save();
      ctx.fillStyle = 'rgba(0,0,0,0.45)';
      ctx.filter = `blur(${Math.max(4, layer.floorShadowBlur || 16)}px)`;
      ctx.beginPath();
      ctx.ellipse(0, totalH / 2 + fontSize * 0.35, layer.width * 0.42, Math.max(8, fontSize * 0.16), 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Background Box
    if (layer.bgEnabled && !isReflectionPass) {
      ctx.save();
      const padL = layer.bgPadLeft ?? 24;
      const padR = layer.bgPadRight ?? 24;
      const padT = layer.bgPadTop ?? 16;
      const padB = layer.bgPadBottom ?? 16;
      const bw = layer.width + padL + padR;
      const bh = Math.max(layer.height, totalH) + padT + padB;
      if (layer.bgFillType === 'gradient' && layer.bgGradient) {
        ctx.fillStyle = createCanvasGradient(ctx, layer.bgGradient, -bw / 2, -bh / 2, bw, bh);
      } else {
        ctx.fillStyle = layer.bgColor || '#2563EB';
      }
      ctx.beginPath();
      ctx.roundRect(-bw / 2, -bh / 2, bw, bh, layer.bgRadius ?? 16);
      ctx.fill();
      ctx.restore();
    }

    const curve = layer.curveAngle || 0;

    if (Math.abs(curve) >= 2 && rawText.trim().length > 0) {
      // Curved Circular/Arc Text Rendering
      const cleanLine = lines.join(' ');
      const chars = Array.from(cleanLine);
      const totalArcRad = (curve / 100) * Math.PI * 1.65;
      const textWidth = Math.max(60, ctx.measureText(cleanLine).width + chars.length * (layer.letterSpacing || 0));
      const radius = textWidth / Math.max(0.08, Math.abs(totalArcRad));
      const startAngle = -totalArcRad / 2;

      const drawCurvedPass = (dxOffset: number, dyOffset: number, overrideFill?: string | CanvasGradient | CanvasPattern, isStroke = false) => {
        ctx.save();
        ctx.translate(dxOffset, dyOffset);
        const dir = curve > 0 ? 1 : -1;
        ctx.translate(0, dir * radius);

        let accumW = 0;
        for (const ch of chars) {
          const cw = ctx.measureText(ch).width + (layer.letterSpacing || 0);
          const frac = (accumW + cw / 2) / textWidth;
          const theta = startAngle + frac * totalArcRad;
          ctx.save();
          ctx.rotate(theta);
          ctx.translate(0, -dir * radius);
          ctx.textAlign = 'center';
          if (isStroke && layer.strokeWidth > 0) {
            ctx.lineWidth = layer.strokeWidth * 2;
            ctx.lineJoin = 'round';
            ctx.strokeStyle = strokeStyle;
            ctx.strokeText(ch, 0, 0);
          } else {
            ctx.fillStyle = overrideFill || fillStyle;
            ctx.fillText(ch, 0, 0);
          }
          ctx.restore();
          accumW += cw;
        }
        ctx.restore();
      };

      if (layer.depth3d > 0) {
        const rad = ((layer.depthAngle || 135) * Math.PI) / 180;
        const extrudeColor = darkenHex(layer.depthColor || '#1E3A8A', layer.depthDarken || 30);
        for (let d = layer.depth3d; d >= 1; d--) {
          drawCurvedPass(Math.cos(rad) * d * 0.85, Math.sin(rad) * d * 0.85, extrudeColor, false);
        }
      }
      if (layer.strokeWidth > 0) {
        drawCurvedPass(0, 0, undefined, true);
      }
      drawCurvedPass(0, 0, fillStyle, false);
    } else {
      // Multi-line Text with Padding, Alignment, 3D Extrusion, Per-Word Styles & Emboss
      const padL = layer.paddingLeft || 0;
      const padR = layer.paddingRight || 0;
      let wordGlobalCounter = 0;

      lines.forEach((line, idx) => {
        const ly = -totalH / 2 + idx * lineH + lineH / 2;
        const align = layer.align === 'justify' ? 'center' : layer.align || 'center';
        ctx.textAlign = align;
        const lx =
          align === 'left'
            ? -layer.width / 2 + 16 + padL
            : align === 'right'
            ? layer.width / 2 - 16 - padR
            : (padL - padR) * 0.5;

        // 3D Extrusion
        if (layer.depth3d && layer.depth3d > 0) {
          ctx.save();
          const rad = ((layer.depthAngle || 135) * Math.PI) / 180;
          const extrudeColor = darkenHex(layer.depthColor || '#1E3A8A', layer.depthDarken || 30);
          ctx.fillStyle = extrudeColor;
          for (let d = layer.depth3d; d >= 1; d--) {
            const pScale = layer.depthMode === 'perspective' ? 1 - d * 0.006 : 1;
            ctx.save();
            ctx.scale(pScale, pScale);
            ctx.fillText(line, lx + Math.cos(rad) * d * 0.85, ly + Math.sin(rad) * d * 0.85);
            ctx.restore();
          }
          ctx.restore();
        }

        // Stroke
        if (layer.strokeWidth > 0) {
          ctx.lineWidth = layer.strokeWidth * 2;
          ctx.lineJoin = 'round';
          ctx.strokeStyle = strokeStyle;
          ctx.strokeText(line, lx, ly);
        }

        // Per-Word Styling or Uniform Line Fill
        const hasWordStyles = layer.wordStyles && layer.wordStyles.length > 0;
        if (hasWordStyles && !isRtl) {
          const words = line.split(' ');
          const fullW = ctx.measureText(line).width;
          let cursorX = align === 'left' ? lx : align === 'right' ? lx - fullW : lx - fullW / 2;
          ctx.save();
          ctx.textAlign = 'left';
          words.forEach((w, wIdx) => {
            const currentWordIdx = wordGlobalCounter + wIdx;
            const override = layer.wordStyles?.find((ws) => ws.wordIndex === currentWordIdx);
            ctx.save();
            if (override?.fontFamily) {
              ctx.font = `${layer.italic ? 'italic ' : ''}${layer.bold ? '700 ' : '400 '}${fontSize}px "${override.fontFamily}", sans-serif`;
            }
            ctx.fillStyle = override?.color || fillStyle;
            ctx.fillText(w, cursorX, ly);
            const ww = ctx.measureText(w + ' ').width;
            cursorX += ww;
            ctx.restore();
          });
          ctx.restore();
          wordGlobalCounter += words.length;
        } else {
          ctx.fillStyle = fillStyle;
          ctx.fillText(line, lx, ly);
        }

        // Underline
        if (layer.underline) {
          const measuredW = ctx.measureText(line).width;
          const ux = align === 'left' ? lx : align === 'right' ? lx - measuredW : lx - measuredW / 2;
          ctx.save();
          ctx.strokeStyle = fillStyle;
          ctx.lineWidth = Math.max(2, fontSize * 0.06);
          ctx.beginPath();
          ctx.moveTo(ux, ly + fontSize * 0.45);
          ctx.lineTo(ux + measuredW, ly + fontSize * 0.45);
          ctx.stroke();
          ctx.restore();
        }

        // Inner Shadow simulation pass
        if (layer.innerShadowEnabled) {
          ctx.save();
          ctx.globalAlpha = 0.55;
          ctx.fillStyle = layer.innerShadowColor || 'rgba(0,0,0,0.65)';
          ctx.fillText(line, lx + (layer.innerShadowOffsetX || 2) * 0.5, ly + (layer.innerShadowOffsetY || 2) * 0.5);
          ctx.restore();
        }

        // Emboss bevel highlight & shadow pass
        if (layer.embossEnabled) {
          const eRad = ((layer.embossAngle || 90) * Math.PI) / 180;
          const bevel = Math.max(1, (layer.embossBevel || 4) * 0.35);
          const alpha = Math.min(0.85, (layer.embossIntensity || 65) / 100);
          ctx.save();
          ctx.globalAlpha = alpha * 0.7;
          ctx.fillStyle = '#FFFFFF';
          ctx.fillText(line, lx - Math.cos(eRad) * bevel, ly - Math.sin(eRad) * bevel);
          ctx.fillStyle = 'rgba(0,0,0,0.75)';
          ctx.fillText(line, lx + Math.cos(eRad) * bevel, ly + Math.sin(eRad) * bevel);
          ctx.restore();
        }
      });
    }
  } else if (layer.type === 'shape' || layer.type === 'sticker') {
    const kind = layer.shapeKind || 'rounded';
    const radius = layer.shapeRadius ?? 28;

    // 3D Shape Extrusion
    if (layer.depth3d && layer.depth3d > 0) {
      const rad = ((layer.depthAngle || 135) * Math.PI) / 180;
      const extrudeColor = darkenHex(layer.depthColor || layer.fill, layer.depthDarken || 35);
      for (let d = layer.depth3d; d >= 1; d--) {
        ctx.save();
        ctx.translate(Math.cos(rad) * d * 0.85, Math.sin(rad) * d * 0.85);
        buildShapePath(ctx, kind, layer.width, layer.height, radius);
        ctx.fillStyle = extrudeColor;
        ctx.fill();
        ctx.restore();
      }
    }

    buildShapePath(ctx, kind, layer.width, layer.height, radius);
    ctx.fillStyle = fillStyle;
    ctx.fill();

    if (layer.strokeWidth > 0) {
      ctx.lineWidth = layer.strokeWidth;
      ctx.strokeStyle = strokeStyle;
      ctx.stroke();
    }

    if (layer.embossEnabled) {
      const bevel = Math.max(1.5, (layer.embossBevel || 4) * 0.5);
      ctx.save();
      ctx.strokeStyle = 'rgba(255,255,255,0.55)';
      ctx.lineWidth = bevel;
      ctx.stroke();
      ctx.restore();
    }
  } else if (layer.type === 'arrow') {
    const hw = layer.width / 2;
    const shaft = Math.max(4, layer.arrowShaftWidth || 18);
    const headLen = Math.min(hw * 0.55, shaft * 2.4);
    const startHead = layer.arrowStartHead || 'none';
    const endHead = layer.arrowEndHead || 'triangle';

    const leftX = -hw + (startHead !== 'none' ? headLen * 0.7 : 0);
    const rightX = hw - (endHead !== 'none' ? headLen * 0.7 : 0);

    ctx.save();
    ctx.fillStyle = fillStyle;
    ctx.strokeStyle = strokeStyle;

    // Shaft
    ctx.beginPath();
    ctx.roundRect(leftX, -shaft / 2, Math.max(8, rightX - leftX), shaft, shaft / 3);
    ctx.fill();
    if (layer.strokeWidth > 0) {
      ctx.lineWidth = layer.strokeWidth;
      ctx.stroke();
    }

    // End Head
    if (endHead === 'triangle') {
      ctx.beginPath();
      ctx.moveTo(hw, 0);
      ctx.lineTo(hw - headLen, -headLen * 0.8);
      ctx.lineTo(hw - headLen, headLen * 0.8);
      ctx.closePath();
      ctx.fill();
    } else if (endHead === 'circle') {
      ctx.beginPath();
      ctx.arc(hw - headLen * 0.4, 0, headLen * 0.45, 0, Math.PI * 2);
      ctx.fill();
    } else if (endHead === 'diamond') {
      ctx.beginPath();
      ctx.moveTo(hw, 0);
      ctx.lineTo(hw - headLen * 0.5, -headLen * 0.6);
      ctx.lineTo(hw - headLen, 0);
      ctx.lineTo(hw - headLen * 0.5, headLen * 0.6);
      ctx.closePath();
      ctx.fill();
    } else if (endHead === 'bar') {
      ctx.fillRect(hw - shaft * 0.6, -headLen * 0.8, shaft * 0.6, headLen * 1.6);
    }

    // Start Head
    if (startHead === 'triangle') {
      ctx.beginPath();
      ctx.moveTo(-hw, 0);
      ctx.lineTo(-hw + headLen, -headLen * 0.8);
      ctx.lineTo(-hw + headLen, headLen * 0.8);
      ctx.closePath();
      ctx.fill();
    } else if (startHead === 'circle') {
      ctx.beginPath();
      ctx.arc(-hw + headLen * 0.4, 0, headLen * 0.45, 0, Math.PI * 2);
      ctx.fill();
    } else if (startHead === 'diamond') {
      ctx.beginPath();
      ctx.moveTo(-hw, 0);
      ctx.lineTo(-hw + headLen * 0.5, -headLen * 0.6);
      ctx.lineTo(-hw + headLen, 0);
      ctx.lineTo(-hw + headLen * 0.5, headLen * 0.6);
      ctx.closePath();
      ctx.fill();
    } else if (startHead === 'bar') {
      ctx.fillRect(-hw, -headLen * 0.8, shaft * 0.6, headLen * 1.6);
    }
    ctx.restore();
  } else if (layer.type === 'bezier' && layer.bezierPoints && layer.bezierPoints.length >= 2) {
    const pts = layer.bezierPoints;
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for (let i = 0; i < pts.length - 1; i++) {
      const curr = pts[i];
      const next = pts[i + 1];
      ctx.bezierCurveTo(curr.cp2x, curr.cp2y, next.cp1x, next.cp1y, next.x, next.y);
    }
    if (layer.bezierClosed && pts.length > 2) {
      const last = pts[pts.length - 1];
      const first = pts[0];
      ctx.bezierCurveTo(last.cp2x, last.cp2y, first.cp1x, first.cp1y, first.x, first.y);
      ctx.closePath();
      ctx.fillStyle = fillStyle;
      ctx.fill();
    }
    ctx.lineWidth = Math.max(2, layer.strokeWidth || 6);
    ctx.strokeStyle = layer.strokeWidth > 0 ? strokeStyle : fillStyle;
    ctx.stroke();
  } else if (layer.type === 'drawing' && layer.drawingStrokes) {
    for (const st of layer.drawingStrokes) {
      if (st.points.length === 0) continue;
      ctx.save();
      if (st.isEraser) {
        ctx.globalCompositeOperation = 'destination-out';
      }
      if (st.neonGlow && !st.isEraser) {
        ctx.shadowColor = st.color;
        ctx.shadowBlur = st.size * 1.8;
      }
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.lineWidth = st.size;
      ctx.strokeStyle = st.color;
      if (st.dashed) {
        ctx.setLineDash([st.size * 2, st.size * 1.4]);
      }
      ctx.beginPath();
      ctx.moveTo(st.points[0].x, st.points[0].y);
      for (let i = 1; i < st.points.length; i++) {
        const prev = st.points[i - 1];
        const curr = st.points[i];
        const mx = (prev.x + curr.x) / 2;
        const my = (prev.y + curr.y) / 2;
        ctx.quadraticCurveTo(prev.x, prev.y, mx, my);
      }
      ctx.stroke();
      if (st.fillInside && st.points.length > 2 && !st.isEraser) {
        ctx.closePath();
        ctx.fillStyle = st.color;
        ctx.globalAlpha = 0.35;
        ctx.fill();
      }
      ctx.restore();
    }
  } else if (layer.type === 'image' && layer.imageDataUrl) {
    const img = imageCache[layer.imageDataUrl];
    if (img && img.complete) {
      ctx.save();
      const hw = layer.width / 2;
      const hh = layer.height / 2;

      // Crop Shape Clipping
      if (layer.cropShape === 'circle') {
        ctx.beginPath();
        ctx.arc(0, 0, Math.min(hw, hh), 0, Math.PI * 2);
        ctx.clip();
      } else if (layer.cropShape === 'square') {
        const s = Math.min(layer.width, layer.height);
        ctx.beginPath();
        ctx.rect(-s / 2, -s / 2, s, s);
        ctx.clip();
      } else if (layer.cropShape === '4:5') {
        const cw = Math.min(layer.width, layer.height * 0.8);
        const ch = cw * 1.25;
        ctx.beginPath();
        ctx.rect(-cw / 2, -ch / 2, cw, ch);
        ctx.clip();
      } else if (layer.cropShape === '16:9') {
        const cw = layer.width;
        const ch = Math.min(layer.height, (cw * 9) / 16);
        ctx.beginPath();
        ctx.rect(-cw / 2, -ch / 2, cw, ch);
        ctx.clip();
      }

      const sourceDrawable = getChromaKeyedImage(img, layer, chromaCache);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(sourceDrawable, -hw, -hh, layer.width, layer.height);

      // Color Tint Overlay
      if (layer.colorTintAlpha && layer.colorTintAlpha > 0 && layer.colorTint) {
        ctx.save();
        ctx.globalAlpha = layer.colorTintAlpha;
        ctx.globalCompositeOperation = 'source-atop';
        ctx.fillStyle = layer.colorTint;
        ctx.fillRect(-hw, -hh, layer.width, layer.height);
        ctx.restore();
      }

      // Stroke border on image
      if (layer.strokeWidth > 0) {
        ctx.lineWidth = layer.strokeWidth * 2;
        ctx.strokeStyle = strokeStyle;
        if (layer.cropShape === 'circle') {
          ctx.beginPath();
          ctx.arc(0, 0, Math.min(hw, hh), 0, Math.PI * 2);
          ctx.stroke();
        } else {
          ctx.strokeRect(-hw, -hh, layer.width, layer.height);
        }
      }
      ctx.restore();
    } else {
      const newImg = new Image();
      newImg.crossOrigin = 'anonymous';
      newImg.onload = () => {
        imageCache[layer.imageDataUrl!] = newImg;
        onAsyncAssetLoaded();
      };
      newImg.src = layer.imageDataUrl;
    }
  }

  // Apply Manual Brush Eraser strokes if present on this layer
  if (layer.eraserStrokes && layer.eraserStrokes.length > 0) {
    ctx.save();
    ctx.globalCompositeOperation = 'destination-out';
    for (const st of layer.eraserStrokes) {
      if (st.points.length === 0) continue;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.lineWidth = st.size;
      ctx.beginPath();
      ctx.moveTo(st.points[0].x, st.points[0].y);
      for (let i = 1; i < st.points.length; i++) {
        ctx.lineTo(st.points[i].x, st.points[i].y);
      }
      ctx.stroke();
    }
    ctx.restore();
  }
}

export function renderStudioScene(ctx: CanvasRenderingContext2D, opts: RenderSceneOptions) {
  const {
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
    multiSelectedIds = [],
    activeTool,
    showGrid,
    gridRows,
    gridCols,
    showSafeMargins,
    snapGuides,
    globalFilters,
    fitWidth,
    includeSelectionOverlay,
    imageCache,
    chromaCache,
    onAsyncAssetLoaded,
  } = opts;

  const outW = ctx.canvas.width;
  const outH = ctx.canvas.height;
  const sx = outW / Math.max(1, canvasW);
  const sy = outH / Math.max(1, canvasH);

  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 0, outW, outH);
  ctx.clip();
  ctx.scale(sx, sy);

  // Global Canvas Rotation & Color Grading Filter
  const globalCssFilter = buildGlobalFilterCss(globalFilters);
  if (globalCssFilter !== 'none') {
    ctx.filter = globalCssFilter;
  }
  if (globalFilters.canvasRotation) {
    ctx.translate(canvasW / 2, canvasH / 2);
    ctx.rotate((globalFilters.canvasRotation * Math.PI) / 180);
    ctx.translate(-canvasW / 2, -canvasH / 2);
  }

  // 1. Background Rendering
  if (bgMode === 'transparent') {
    if (includeSelectionOverlay) {
      const tile = 28;
      for (let y = 0; y < canvasH; y += tile) {
        for (let x = 0; x < canvasW; x += tile) {
          ctx.fillStyle = (Math.floor(x / tile) + Math.floor(y / tile)) % 2 === 0 ? '#E6E9EE' : '#CBD2DC';
          ctx.fillRect(x, y, tile, tile);
        }
      }
    }
  } else if (bgMode === 'color') {
    ctx.fillStyle = bgColor || '#FFFFFF';
    ctx.fillRect(0, 0, canvasW, canvasH);
  } else if (bgMode === 'gradient') {
    ctx.fillStyle = createCanvasGradient(ctx, bgGradient, 0, 0, canvasW, canvasH);
    ctx.fillRect(0, 0, canvasW, canvasH);
  } else if (bgMode === 'gallery') {
    const preset = BUILT_IN_BACKGROUNDS.find((b) => b.id === bgGalleryId) || BUILT_IN_BACKGROUNDS[0];
    const grad = ctx.createLinearGradient(0, 0, canvasW, canvasH);
    grad.addColorStop(0, preset.c1);
    grad.addColorStop(1, preset.c2);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvasW, canvasH);
  } else if (bgMode === 'image' && bgImage) {
    const img = imageCache[bgImage];
    if (img && img.complete) {
      ctx.save();
      if (bgBlur > 0) {
        ctx.filter = `${globalCssFilter !== 'none' ? globalCssFilter + ' ' : ''}blur(${bgBlur}px)`;
      }
      ctx.drawImage(img, 0, 0, canvasW, canvasH);
      ctx.restore();
    } else {
      const newImg = new Image();
      newImg.crossOrigin = 'anonymous';
      newImg.onload = () => {
        imageCache[bgImage] = newImg;
        onAsyncAssetLoaded();
      };
      newImg.src = bgImage;
    }
  }

  // 2. Layers Stack Rendering
  for (const layer of layers) {
    if (!layer.visible) continue;
    ctx.save();
    ctx.globalAlpha = layer.opacity;
    ctx.globalCompositeOperation = layer.blendMode || 'source-over';

    const layerFilter = buildLayerFilterCss(layer);
    if (layerFilter !== 'none') {
      ctx.filter = `${globalCssFilter !== 'none' ? globalCssFilter + ' ' : ''}${layerFilter}`;
    }

    ctx.translate(layer.x, layer.y);
    const totalRotDeg = (layer.rotation || 0) + (layer.rotateZ || 0);
    ctx.rotate((totalRotDeg * Math.PI) / 180);

    // 3D X/Y Tilt Matrix + Flip H/V
    const cosY = Math.cos(((layer.rotateY || 0) * Math.PI) / 180);
    const cosX = Math.cos(((layer.rotateX || 0) * Math.PI) / 180);
    const skewX = Math.sin(((layer.rotateY || 0) * Math.PI) / 180) * 0.35;
    const skewY = Math.sin(((layer.rotateX || 0) * Math.PI) / 180) * 0.35;
    const scaleX = (layer.flipH ? -1 : 1) * Math.max(0.18, Math.abs(cosY));
    const scaleY = (layer.flipV ? -1 : 1) * Math.max(0.18, Math.abs(cosX));
    ctx.transform(scaleX, skewY, skewX, scaleY, 0, 0);

    // 4-Corner Perspective Warp affine approximation
    if (layer.perspectiveEnabled && layer.perspectiveQuad) {
      const q = layer.perspectiveQuad;
      const w = Math.max(1, layer.width);
      const h = Math.max(1, layer.height);
      const pSkewX = (q.bl.x - q.tl.x) / h;
      const pSkewY = (q.tr.y - q.tl.y) / w;
      const pScaleX = Math.max(0.25, 1 + (q.tr.x - q.tl.x) / w);
      const pScaleY = Math.max(0.25, 1 + (q.bl.y - q.tl.y) / h);
      ctx.transform(pScaleX, pSkewY, pSkewX, pScaleY, (q.tl.x + q.br.x) * 0.25, (q.tl.y + q.br.y) * 0.25);
    }

    if (layer.shadowEnabled) {
      ctx.shadowColor = layer.shadowColor;
      ctx.shadowBlur = layer.shadowGlow ? Math.max(20, layer.shadowBlur * 1.6) : layer.shadowBlur;
      ctx.shadowOffsetX = layer.shadowGlow ? 0 : layer.shadowOffsetX;
      ctx.shadowOffsetY = layer.shadowGlow ? 0 : layer.shadowOffsetY;
    }

    renderLayerContent(ctx, layer, imageCache, chromaCache, onAsyncAssetLoaded, false);

    // Vertical Reflection Pass
    if (layer.reflectionEnabled) {
      ctx.save();
      ctx.shadowColor = 'transparent';
      ctx.shadowBlur = 0;
      ctx.translate(0, layer.height + (layer.reflectionOffset ?? 8));
      ctx.scale(1, -1);
      ctx.globalAlpha = layer.opacity * (layer.reflectionAlpha ?? 0.4);
      renderLayerContent(ctx, layer, imageCache, chromaCache, onAsyncAssetLoaded, true);
      ctx.restore();
    }

    ctx.restore();
  }

  // 3. Global Post-Processing Overlays (Stripes, Vignette, Noise/Grain)
  ctx.filter = 'none';

  if (globalFilters.stripesEnabled && globalFilters.stripesAlpha > 0) {
    ctx.save();
    ctx.globalAlpha = globalFilters.stripesAlpha;
    ctx.fillStyle = '#000000';
    const step = Math.max(6, Math.round(canvasH / Math.max(4, globalFilters.stripesRepeat || 24)));
    for (let y = 0; y < canvasH; y += step) {
      ctx.fillRect(0, y, canvasW, Math.max(2, step * 0.35));
    }
    ctx.restore();
  }

  if (globalFilters.vignetteEnabled && globalFilters.vignetteAlpha > 0) {
    ctx.save();
    const cx = canvasW / 2;
    const cy = canvasH / 2;
    const r = Math.hypot(cx, cy);
    const vGrad = ctx.createRadialGradient(cx, cy, r * 0.35, cx, cy, r);
    vGrad.addColorStop(0, 'rgba(0,0,0,0)');
    const { r: vr, g: vg, b: vb } = hexToRgb(globalFilters.vignetteColor || '#000000');
    vGrad.addColorStop(1, `rgba(${vr},${vg},${vb},${globalFilters.vignetteAlpha})`);
    ctx.fillStyle = vGrad;
    ctx.fillRect(0, 0, canvasW, canvasH);
    ctx.restore();
  }

  if (globalFilters.noiseAlpha > 0) {
    ctx.save();
    ctx.globalAlpha = Math.min(0.45, globalFilters.noiseAlpha);
    const step = Math.max(4, Math.round(Math.min(canvasW, canvasH) / 140));
    for (let y = 0; y < canvasH; y += step * 2) {
      for (let x = 0; x < canvasW; x += step * 2) {
        const hash = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
        const v = (hash - Math.floor(hash)) > 0.5 ? 255 : 0;
        ctx.fillStyle = `rgb(${v},${v},${v})`;
        ctx.fillRect(x, y, step, step);
      }
    }
    ctx.restore();
  }

  // 4. Interactive Workspace Overlays (Grid, Safe Margins, Auto-Snap Guides, Selection Handles)
  if (includeSelectionOverlay) {
    const displayScale = fitWidth / Math.max(1, canvasW);
    const invScale = 1 / Math.max(0.15, displayScale);

    // Customizable Grid
    if (showGrid) {
      ctx.save();
      ctx.strokeStyle = 'rgba(59, 130, 246, 0.45)';
      ctx.lineWidth = 1.75 * invScale;
      const cols = Math.max(2, gridCols || 3);
      const rows = Math.max(2, gridRows || 3);
      for (let c = 1; c < cols; c++) {
        ctx.beginPath();
        ctx.moveTo((canvasW * c) / cols, 0);
        ctx.lineTo((canvasW * c) / cols, canvasH);
        ctx.stroke();
      }
      for (let r = 1; r < rows; r++) {
        ctx.beginPath();
        ctx.moveTo(0, (canvasH * r) / rows);
        ctx.lineTo(canvasW, (canvasH * r) / rows);
        ctx.stroke();
      }
      ctx.restore();
    }

    // Print Safe Margins
    if (showSafeMargins) {
      ctx.save();
      ctx.strokeStyle = 'rgba(244, 63, 94, 0.65)';
      ctx.lineWidth = 1.75 * invScale;
      ctx.setLineDash([8 * invScale, 6 * invScale]);
      const mx = canvasW * 0.06;
      const my = canvasH * 0.06;
      ctx.strokeRect(mx, my, canvasW - mx * 2, canvasH - my * 2);
      ctx.restore();
    }

    // Smart Auto-Alignment Snap Guides
    if (snapGuides && (snapGuides.x !== undefined || snapGuides.y !== undefined)) {
      ctx.save();
      ctx.strokeStyle = '#06B6D4';
      ctx.lineWidth = 2 * invScale;
      if (snapGuides.x !== undefined) {
        ctx.beginPath();
        ctx.moveTo(snapGuides.x, 0);
        ctx.lineTo(snapGuides.x, canvasH);
        ctx.stroke();
      }
      if (snapGuides.y !== undefined) {
        ctx.beginPath();
        ctx.moveTo(0, snapGuides.y);
        ctx.lineTo(canvasW, snapGuides.y);
        ctx.stroke();
      }
      ctx.restore();
    }

    // Multi-selected Layer Outlines
    for (const mId of multiSelectedIds) {
      if (mId === selectedId) continue;
      const ml = layers.find((l) => l.id === mId);
      if (!ml || !ml.visible) continue;
      ctx.save();
      ctx.translate(ml.x, ml.y);
      ctx.rotate(((ml.rotation + (ml.rotateZ || 0)) * Math.PI) / 180);
      ctx.strokeStyle = '#8B5CF6';
      ctx.lineWidth = 2 * invScale;
      ctx.setLineDash([6 * invScale, 4 * invScale]);
      ctx.strokeRect(-ml.width / 2, -ml.height / 2, ml.width, ml.height);
      ctx.restore();
    }

    // Selected Layer 28px+ Touch Selection Box & Handles
    const selectedLayer = layers.find((l) => l.id === selectedId);
    if (selectedLayer && selectedLayer.visible) {
      const handleRadius = 15 * invScale; // >= 30px diameter on screen
      const innerRadius = 10.5 * invScale;

      ctx.save();
      ctx.translate(selectedLayer.x, selectedLayer.y);
      ctx.rotate(((selectedLayer.rotation + (selectedLayer.rotateZ || 0)) * Math.PI) / 180);

      const hw = selectedLayer.width / 2;
      const hh = selectedLayer.height / 2;

      ctx.strokeStyle = selectedLayer.locked ? '#F59E0B' : '#3B82F6';
      ctx.lineWidth = 2.25 * invScale;
      ctx.setLineDash([10 * invScale, 6 * invScale]);
      ctx.strokeRect(-hw, -hh, selectedLayer.width, selectedLayer.height);
      ctx.setLineDash([]);

      if (!selectedLayer.locked) {
        if (activeTool === 'perspective' && selectedLayer.perspectiveQuad) {
          // 4-Corner Perspective Warp Handles
          const q = selectedLayer.perspectiveQuad;
          const corners = [
            { x: -hw + q.tl.x, y: -hh + q.tl.y },
            { x: hw + q.tr.x, y: -hh + q.tr.y },
            { x: hw + q.br.x, y: hh + q.br.y },
            { x: -hw + q.bl.x, y: hh + q.bl.y },
          ];
          ctx.beginPath();
          ctx.moveTo(corners[0].x, corners[0].y);
          corners.forEach((c) => ctx.lineTo(c.x, c.y));
          ctx.closePath();
          ctx.strokeStyle = '#EC4899';
          ctx.lineWidth = 2 * invScale;
          ctx.stroke();

          for (const c of corners) {
            ctx.beginPath();
            ctx.arc(c.x, c.y, handleRadius, 0, Math.PI * 2);
            ctx.fillStyle = '#FFFFFF';
            ctx.fill();
            ctx.beginPath();
            ctx.arc(c.x, c.y, innerRadius, 0, Math.PI * 2);
            ctx.fillStyle = '#EC4899';
            ctx.fill();
          }
        } else {
          // Bottom-left Scale Handle
          ctx.beginPath();
          ctx.arc(-hw, hh, handleRadius, 0, Math.PI * 2);
          ctx.fillStyle = '#FFFFFF';
          ctx.fill();
          ctx.beginPath();
          ctx.arc(-hw, hh, innerRadius, 0, Math.PI * 2);
          ctx.fillStyle = '#2563EB';
          ctx.fill();

          // Bottom-right Scale Handle
          ctx.beginPath();
          ctx.arc(hw, hh, handleRadius, 0, Math.PI * 2);
          ctx.fillStyle = '#FFFFFF';
          ctx.fill();
          ctx.beginPath();
          ctx.arc(hw, hh, innerRadius, 0, Math.PI * 2);
          ctx.fillStyle = '#2563EB';
          ctx.fill();

          // Right-middle Width Wrap Handle (for Text & Arrows)
          if (selectedLayer.type === 'text' || selectedLayer.type === 'arrow') {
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

        // Bezier Anchor Point & Handle Overlay when editing Bezier layer or Bezier Mask
        if (selectedLayer.type === 'bezier' && selectedLayer.bezierPoints) {
          for (const pt of selectedLayer.bezierPoints) {
            ctx.beginPath();
            ctx.moveTo(pt.cp1x, pt.cp1y);
            ctx.lineTo(pt.x, pt.y);
            ctx.lineTo(pt.cp2x, pt.cp2y);
            ctx.strokeStyle = '#38BDF8';
            ctx.lineWidth = 1.5 * invScale;
            ctx.stroke();

            ctx.beginPath();
            ctx.arc(pt.x, pt.y, 7 * invScale, 0, Math.PI * 2);
            ctx.fillStyle = '#2563EB';
            ctx.fill();
          }
        }
      }
      ctx.restore();
    }
  }

  ctx.restore();
}
