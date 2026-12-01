package com.example.engine

import android.graphics.*
import android.graphics.text.LineBreaker
import android.os.Build
import android.text.Layout
import android.text.SpannableStringBuilder
import android.text.Spanned
import android.text.StaticLayout
import android.text.TextDirectionHeuristics
import android.text.TextPaint
import android.text.style.MetricAffectingSpan
import android.text.style.ScaleXSpan
import com.example.model.*
import kotlin.math.*
import kotlin.random.Random

class CanvasRenderer(private val cache: ResourceCache) {

    fun renderProjectToBitmap(
        project: PixelProject,
        outWidth: Int = project.canvasWidth,
        outHeight: Int = project.canvasHeight,
        showTransparentChecker: Boolean = false
    ): Bitmap {
        val safeW = outWidth.coerceIn(64, 4096)
        val safeH = outHeight.coerceIn(64, 4096)
        val result = Bitmap.createBitmap(safeW, safeH, Bitmap.Config.ARGB_8888)
        val canvas = Canvas(result)
        val sx = safeW.toFloat() / project.canvasWidth.coerceAtLeast(1)
        val sy = safeH.toFloat() / project.canvasHeight.coerceAtLeast(1)

        val gf = project.globalFilters
        val hasPostFilters = gf.rotateDeg != 0f || gf.brightness != 0f || gf.contrast != 0f ||
            gf.hue != 0f || gf.saturation != 0f || gf.vignetteEnabled || gf.noiseEnabled || gf.stripesEnabled

        val sceneBmp = if (hasPostFilters) Bitmap.createBitmap(safeW, safeH, Bitmap.Config.ARGB_8888) else result
        val sceneCanvas = if (hasPostFilters) Canvas(sceneBmp) else canvas

        sceneCanvas.save()
        sceneCanvas.scale(sx, sy)
        renderBackground(sceneCanvas, project.canvasWidth.toFloat(), project.canvasHeight.toFloat(), project.background, showTransparentChecker)
        val outScale = max(sx, sy).coerceAtLeast(1f)
        for (layer in project.layers) {
            if (layer.visible) {
                renderLayer(sceneCanvas, layer, canvasScale = outScale, maxBufferDim = 3072)
            }
        }
        sceneCanvas.restore()

        if (hasPostFilters) {
            applyGlobalFilters(canvas, sceneBmp, gf, safeW.toFloat(), safeH.toFloat())
            sceneBmp.recycle()
        }
        return result
    }

    fun renderLayerSubsetToBitmap(
        project: PixelProject,
        layerIds: Set<String>
    ): Pair<Bitmap, RectF>? {
        val selected = project.layers.filter { it.id in layerIds && it.visible }
        if (selected.isEmpty()) return null

        val fullW = project.canvasWidth.coerceIn(64, 3072)
        val fullH = project.canvasHeight.coerceIn(64, 3072)
        val full = Bitmap.createBitmap(fullW, fullH, Bitmap.Config.ARGB_8888)
        val c = Canvas(full)
        val sx = fullW.toFloat() / project.canvasWidth.coerceAtLeast(1)
        val sy = fullH.toFloat() / project.canvasHeight.coerceAtLeast(1)
        c.scale(sx, sy)
        val mergeScale = max(sx, sy).coerceAtLeast(1f)
        for (layer in selected) {
            renderLayer(c, layer, canvasScale = mergeScale, maxBufferDim = 3072)
        }

        // Tight alpha bounding box crop
        val pixels = IntArray(fullW * fullH)
        full.getPixels(pixels, 0, fullW, 0, 0, fullW, fullH)
        var minX = fullW
        var minY = fullH
        var maxX = 0
        var maxY = 0
        var found = false
        for (y in 0 until fullH) {
            val row = y * fullW
            for (x in 0 until fullW) {
                if ((pixels[row + x] ushr 24) > 4) {
                    if (x < minX) minX = x
                    if (x > maxX) maxX = x
                    if (y < minY) minY = y
                    if (y > maxY) maxY = y
                    found = true
                }
            }
        }
        if (!found) {
            full.recycle()
            return null
        }
        val pad = 8
        minX = (minX - pad).coerceAtLeast(0)
        minY = (minY - pad).coerceAtLeast(0)
        maxX = (maxX + pad).coerceAtMost(fullW - 1)
        maxY = (maxY + pad).coerceAtMost(fullH - 1)
        val cw = (maxX - minX + 1).coerceAtLeast(16)
        val ch = (maxY - minY + 1).coerceAtLeast(16)
        val cropped = Bitmap.createBitmap(full, minX, minY, cw, ch)
        full.recycle()

        val canvasRect = RectF(
            minX / sx, minY / sy,
            (minX + cw) / sx, (minY + ch) / sy
        )
        return cropped to canvasRect
    }

    fun renderBackground(
        canvas: Canvas,
        w: Float,
        h: Float,
        bg: BackgroundConfig,
        showTransparentChecker: Boolean
    ) {
        when (bg.mode) {
            BackgroundMode.TRANSPARENT -> {
                if (showTransparentChecker) {
                    drawCheckerboard(canvas, w, h, 28f)
                }
            }
            BackgroundMode.COLOR -> {
                val p = Paint(Paint.ANTI_ALIAS_FLAG)
                ShapePathBuilder.applyColorSpec(p, bg.colorSpec, w, h)
                canvas.drawRect(0f, 0f, w, h, p)
            }
            BackgroundMode.TEXTURE -> {
                val bmp = cache.getBitmap(bg.textureResName)
                if (bmp != null) {
                    drawCenterCropBitmap(canvas, bmp, RectF(0f, 0f, w, h), bg.crop)
                } else {
                    canvas.drawColor(0xFF263238.toInt())
                }
            }
            BackgroundMode.IMAGE -> {
                val bmp = cache.getBitmap(bg.imagePath)
                if (bmp != null) {
                    drawCenterCropBitmap(canvas, bmp, RectF(0f, 0f, w, h), bg.crop)
                } else {
                    canvas.drawColor(0xFF263238.toInt())
                }
            }
        }
    }

    fun drawCheckerboard(canvas: Canvas, w: Float, h: Float, tile: Float) {
        val pLight = Paint().apply { color = 0xFFE6E9EE.toInt() }
        val pDark = Paint().apply { color = 0xFFCBD2DC.toInt() }
        canvas.drawRect(0f, 0f, w, h, pLight)
        var row = 0
        var y = 0f
        while (y < h) {
            var col = row % 2
            var x = 0f
            while (x < w) {
                if (col % 2 == 1) {
                    canvas.drawRect(x, y, min(x + tile, w), min(y + tile, h), pDark)
                }
                x += tile
                col++
            }
            y += tile
            row++
        }
    }

    fun renderLayer(
        canvas: Canvas,
        layer: LayerItem,
        canvasScale: Float = 1f,
        maxBufferDim: Int = 2400
    ) {
        if (!layer.visible || layer.opacity <= 0.005f) return

        val baseW = layer.width.coerceIn(24f, 4096f)
        val baseH = layer.height.coerceIn(24f, 4096f)

        val colorFilterCfg = when (layer.type) {
            LayerType.IMAGE -> layer.imageConfig?.colorFilters
            LayerType.STICKER -> layer.stickerConfig?.colorFilters
            LayerType.DRAW -> layer.drawConfig?.colorFilters
            LayerType.BEZIER -> layer.bezierConfig?.colorFilters
            LayerType.ARROW -> layer.arrowConfig?.colorFilters
            else -> null
        }
        val colorMatrix = colorFilterCfg?.let {
            ShapePathBuilder.buildColorFilterMatrix(it.hue, it.saturation, it.brightness, it.contrast)
        }

        val tintEnabled = (layer.type == LayerType.IMAGE && layer.imageConfig?.tintEnabled == true) ||
            (layer.type == LayerType.STICKER && layer.stickerConfig?.tintEnabled == true)
        val chromaKeys = when (layer.type) {
            LayerType.IMAGE -> layer.imageConfig?.chromaKeys.orEmpty()
            LayerType.STICKER -> layer.stickerConfig?.chromaKeys.orEmpty()
            else -> emptyList()
        }
        val eraserOps = when (layer.type) {
            LayerType.IMAGE -> layer.imageConfig?.eraserOps.orEmpty()
            LayerType.STICKER -> layer.stickerConfig?.eraserOps.orEmpty()
            LayerType.DRAW -> layer.drawConfig?.eraserOps.orEmpty()
            else -> emptyList()
        }
        val hasAlphaStroke = layer.stroke.enabled && layer.stroke.width > 0.5f &&
            (layer.type == LayerType.IMAGE || layer.type == LayerType.STICKER || layer.type == LayerType.DRAW)
        val hasDrawEraser = layer.type == LayerType.DRAW &&
            layer.drawConfig?.strokes?.any { it.isEraser } == true

        val needsOffscreenBuffer =
            (layer.texture.enabled && !layer.texture.sourcePath.isNullOrBlank()) ||
            tintEnabled ||
            chromaKeys.isNotEmpty() ||
            eraserOps.isNotEmpty() ||
            (layer.mask.enabled && layer.mask.nodes.size >= 3) ||
            hasAlphaStroke ||
            layer.innerShadow.enabled ||
            layer.emboss.enabled ||
            layer.shadow.enabled ||
            (layer.effect3d.enabled && layer.effect3d.depth > 0.5f) ||
            layer.reflection.enabled ||
            hasDrawEraser

        // Fast Path: Draw directly onto the target canvas at full native vector / source bitmap resolution!
        if (!needsOffscreenBuffer) {
            canvas.save()
            applyLayerTransforms(canvas, layer, baseW, baseH)
            drawGroundShadow3DIfEnabled(canvas, layer, baseW, baseH)

            val needsSaveLayer = layer.opacity < 0.999f || colorMatrix != null
            val saveCount = if (needsSaveLayer) {
                val p = Paint(Paint.ANTI_ALIAS_FLAG or Paint.FILTER_BITMAP_FLAG or Paint.DITHER_FLAG).apply {
                    alpha = (layer.opacity * 255f).roundToInt().coerceIn(0, 255)
                    if (colorMatrix != null) colorFilter = ColorMatrixColorFilter(colorMatrix)
                }
                val pad = computeEffectMargin(layer)
                canvas.saveLayer(
                    -baseW / 2f - pad, -baseH / 2f - pad,
                    baseW / 2f + pad, baseH / 2f + pad,
                    p
                )
            } else -1

            canvas.translate(-baseW / 2f, -baseH / 2f)
            drawBaseLayerContent(canvas, layer, baseW, baseH)

            if (saveCount >= 0) canvas.restoreToCount(saveCount)
            canvas.restore()
            return
        }

        // High-DPI Supersampled Offscreen Buffer Path for pixel-level effects
        val pad = computeEffectMargin(layer)
        val logicalBufW = baseW + pad * 2f
        val logicalBufH = baseH + pad * 2f

        // Supersample buffer to match actual displayed/exported pixel scale so images & vectors stay crisp
        val effectiveLayerScale = (max(abs(layer.scaleX), abs(layer.scaleY)) * canvasScale).coerceAtLeast(1f)
        val maxScaleAllowed = maxBufferDim.toFloat() / max(logicalBufW, logicalBufH).coerceAtLeast(1f)
        val renderScale = min(effectiveLayerScale, maxScaleAllowed).coerceIn(0.5f, 4f)

        val bufW = (logicalBufW * renderScale).roundToInt().coerceIn(32, maxBufferDim)
        val bufH = (logicalBufH * renderScale).roundToInt().coerceIn(32, maxBufferDim)
        val scaledPad = pad * renderScale
        val scaledBaseW = baseW * renderScale
        val scaledBaseH = baseH * renderScale

        // Step 1: Rasterize base content at high-DPI renderScale
        val contentBmp = Bitmap.createBitmap(bufW, bufH, Bitmap.Config.ARGB_8888)
        val contentCanvas = Canvas(contentBmp)
        contentCanvas.save()
        contentCanvas.scale(renderScale, renderScale)
        contentCanvas.translate(pad, pad)
        drawBaseLayerContent(contentCanvas, layer, baseW, baseH)
        contentCanvas.restore()

        // Step 2: Apply Texture overlay
        if (layer.texture.enabled && !layer.texture.sourcePath.isNullOrBlank()) {
            applyTextureOverlay(contentBmp, layer.texture, scaledPad, scaledBaseW, scaledBaseH)
        }

        // Step 3: Apply Color Filters / Tint / Chroma Key / Pixel Eraser
        if (colorMatrix != null) {
            val filtered = Bitmap.createBitmap(bufW, bufH, Bitmap.Config.ARGB_8888)
            val fc = Canvas(filtered)
            val fp = Paint(Paint.ANTI_ALIAS_FLAG or Paint.FILTER_BITMAP_FLAG).apply {
                colorFilter = ColorMatrixColorFilter(colorMatrix)
            }
            fc.drawBitmap(contentBmp, 0f, 0f, fp)
            contentCanvas.drawColor(Color.TRANSPARENT, PorterDuff.Mode.CLEAR)
            contentCanvas.drawBitmap(filtered, 0f, 0f, null)
            filtered.recycle()
        }

        if (tintEnabled) {
            val tintSpec = if (layer.type == LayerType.IMAGE) layer.imageConfig!!.tintFill else layer.stickerConfig!!.fill
            val tp = Paint(Paint.ANTI_ALIAS_FLAG).apply {
                xfermode = PorterDuffXfermode(PorterDuff.Mode.SRC_IN)
            }
            ShapePathBuilder.applyColorSpec(tp, tintSpec, bufW.toFloat(), bufH.toFloat())
            contentCanvas.drawRect(0f, 0f, bufW.toFloat(), bufH.toFloat(), tp)
        }

        if (chromaKeys.isNotEmpty()) {
            applyChromaKeys(contentBmp, chromaKeys)
        }

        if (eraserOps.isNotEmpty()) {
            applyEraserOps(contentBmp, eraserOps, scaledPad, scaledBaseW, scaledBaseH, renderScale)
        }

        if (layer.mask.enabled && layer.mask.nodes.size >= 3) {
            applyBezierMask(contentBmp, layer.mask, scaledPad, scaledBaseW, scaledBaseH)
        }

        if (hasAlphaStroke) {
            applyAlphaStroke(contentBmp, layer.stroke, bufW, bufH, renderScale)
        }

        if (layer.innerShadow.enabled) {
            applyInnerShadow(contentBmp, layer.innerShadow, bufW, bufH, renderScale)
        }

        if (layer.emboss.enabled) {
            applyEmbossBevel(contentBmp, layer.emboss, bufW, bufH, renderScale)
        }

        // Step 4: Composite Shadow3D, Reflection, 3D Extrusion, Outer Shadow, and crisp supersampled Layer
        canvas.save()
        applyLayerTransforms(canvas, layer, baseW, baseH)
        drawGroundShadow3DIfEnabled(canvas, layer, baseW, baseH)

        val drawLeft = -logicalBufW / 2f
        val drawTop = -logicalBufH / 2f
        val dstRect = RectF(drawLeft, drawTop, drawLeft + logicalBufW, drawTop + logicalBufH)

        if (layer.reflection.enabled) {
            drawReflection(canvas, contentBmp, dstRect, baseH, scaledPad, scaledBaseH, layer.reflection.verticalOffset, layer.opacity)
        }

        if (layer.shadow.enabled) {
            drawOuterShadow(canvas, contentBmp, dstRect, layer.shadow, layer.opacity)
        }

        val layerPaint = Paint(Paint.ANTI_ALIAS_FLAG or Paint.FILTER_BITMAP_FLAG or Paint.DITHER_FLAG).apply {
            alpha = (layer.opacity * 255f).roundToInt().coerceIn(0, 255)
        }

        if (layer.effect3d.enabled && layer.effect3d.depth > 0.5f) {
            draw3DExtrusion(canvas, contentBmp, dstRect, layer.effect3d, layer.opacity)
        }

        canvas.drawBitmap(contentBmp, null, dstRect, layerPaint)
        canvas.restore()
        contentBmp.recycle()
    }

    private fun applyLayerTransforms(canvas: Canvas, layer: LayerItem, baseW: Float, baseH: Float) {
        canvas.translate(layer.x, layer.y)
        canvas.rotate(layer.rotation)
        val sx = layer.scaleX * if (layer.flipH) -1f else 1f
        val sy = layer.scaleY * if (layer.flipV) -1f else 1f
        canvas.scale(sx, sy)

        val rx = layer.rot3dX + if (layer.effect3d.enabled) layer.effect3d.rotX else 0f
        val ry = layer.rot3dY + if (layer.effect3d.enabled) layer.effect3d.rotY else 0f
        val rz = if (layer.effect3d.enabled) layer.effect3d.rotZ else 0f
        if (rx != 0f || ry != 0f || rz != 0f) {
            val cam = Camera()
            val camMatrix = Matrix()
            cam.save()
            cam.rotateX(rx)
            cam.rotateY(ry)
            cam.rotateZ(rz)
            cam.getMatrix(camMatrix)
            cam.restore()
            canvas.concat(camMatrix)
        }

        if (layer.perspective.enabled) {
            val p = layer.perspective
            val hw = baseW / 2f
            val hh = baseH / 2f
            val src = floatArrayOf(-hw, -hh, hw, -hh, hw, hh, -hw, hh)
            val dst = floatArrayOf(
                -hw + p.tlX * baseW, -hh + p.tlY * baseH,
                -hw + p.trX * baseW, -hh + p.trY * baseH,
                -hw + p.brX * baseW, -hh + p.brY * baseH,
                -hw + p.blX * baseW, -hh + p.blY * baseH
            )
            val poly = Matrix()
            if (poly.setPolyToPoly(src, 0, dst, 0, 4)) {
                canvas.concat(poly)
            }
        }
    }

    private fun drawGroundShadow3DIfEnabled(canvas: Canvas, layer: LayerItem, baseW: Float, baseH: Float) {
        if (!layer.shadow3d.enabled) return
        val s3 = layer.shadow3d
        val sp = Paint(Paint.ANTI_ALIAS_FLAG).apply {
            color = ShapePathBuilder.multiplyAlpha(s3.color, s3.opacity * layer.opacity)
            if (s3.blur > 0.5f) {
                maskFilter = BlurMaskFilter(s3.blur.coerceIn(1f, 80f), BlurMaskFilter.Blur.NORMAL)
            }
        }
        val ew = (baseW * 0.45f * s3.expand).coerceAtLeast(16f)
        val eh = (baseH * 0.14f * s3.expand).coerceAtLeast(8f)
        val cy = baseH / 2f + eh * 0.8f
        canvas.drawOval(RectF(-ew, cy - eh, ew, cy + eh), sp)
    }

    private fun computeEffectMargin(layer: LayerItem): Float {
        var m = if (layer.type == LayerType.TEXT) 36f else 24f
        if (layer.stroke.enabled) m += layer.stroke.width + 8f
        if (layer.shadow.enabled) m += layer.shadow.blurRadius + max(abs(layer.shadow.offsetX), abs(layer.shadow.offsetY))
        if (layer.emboss.enabled) m += layer.emboss.bevel * 2f
        if (layer.effect3d.enabled) m += layer.effect3d.depth * 1.5f
        return m.coerceIn(20f, 180f)
    }

    private fun drawBaseLayerContent(canvas: Canvas, layer: LayerItem, w: Float, h: Float) {
        when (layer.type) {
            LayerType.TEXT -> {
                val cfg = layer.textConfig ?: return
                drawTextLayer(canvas, cfg, layer.stroke, w, h)
            }
            LayerType.SHAPE -> {
                val cfg = layer.shapeConfig ?: return
                val path = ShapePathBuilder.buildShapePath(cfg.shapeKind, w, h, cfg.cornerRadius)
                val fillPaint = Paint(Paint.ANTI_ALIAS_FLAG).apply {
                    style = Paint.Style.FILL
                    if (cfg.blurEdge > 0.5f) {
                        maskFilter = BlurMaskFilter(cfg.blurEdge.coerceIn(1f, 60f), BlurMaskFilter.Blur.NORMAL)
                    }
                }
                ShapePathBuilder.applyColorSpec(fillPaint, cfg.fill, w, h)
                canvas.drawPath(path, fillPaint)

                if (layer.stroke.enabled && layer.stroke.width > 0.5f) {
                    val sp = Paint(Paint.ANTI_ALIAS_FLAG).apply {
                        style = Paint.Style.STROKE
                        strokeWidth = layer.stroke.width
                        strokeJoin = Paint.Join.ROUND
                    }
                    ShapePathBuilder.applyColorSpec(sp, layer.stroke.fill, w, h, layer.stroke.opacity)
                    canvas.drawPath(path, sp)
                }
            }
            LayerType.IMAGE -> {
                val cfg = layer.imageConfig ?: return
                val bmp = cache.getBitmap(cfg.imagePath) ?: return
                drawCroppedImage(canvas, bmp, cfg.crop, w, h)
            }
            LayerType.STICKER -> {
                val cfg = layer.stickerConfig ?: return
                val p = Paint(Paint.ANTI_ALIAS_FLAG).apply {
                    textSize = min(w, h) * 0.78f
                    textAlign = Paint.Align.CENTER
                }
                val fm = p.fontMetrics
                val baseline = h / 2f - (fm.ascent + fm.descent) / 2f
                canvas.drawText(cfg.symbol, w / 2f, baseline, p)
            }
            LayerType.DRAW -> {
                val cfg = layer.drawConfig ?: return
                val p = Paint(Paint.ANTI_ALIAS_FLAG).apply {
                    strokeCap = Paint.Cap.ROUND
                    strokeJoin = Paint.Join.ROUND
                }
                for (stroke in cfg.strokes) {
                    if (stroke.points.isEmpty()) continue
                    val path = buildSmoothStrokePath(stroke.points, stroke.smoothness, w, h)
                    p.reset()
                    p.isAntiAlias = true
                    p.strokeCap = Paint.Cap.ROUND
                    p.strokeJoin = Paint.Join.ROUND
                    if (stroke.isEraser) {
                        p.xfermode = PorterDuffXfermode(PorterDuff.Mode.CLEAR)
                        p.style = Paint.Style.STROKE
                        p.strokeWidth = stroke.penSize
                        canvas.drawPath(path, p)
                    } else {
                        p.color = stroke.color
                        p.strokeWidth = stroke.penSize
                        if (stroke.dashed) {
                            p.pathEffect = DashPathEffect(floatArrayOf(stroke.penSize * 2.2f, stroke.penSize * 1.5f), 0f)
                        }
                        if (stroke.neonGlow) {
                            val glow = Paint(p).apply {
                                style = Paint.Style.STROKE
                                strokeWidth = stroke.penSize * 2.1f
                                maskFilter = BlurMaskFilter((stroke.penSize * 1.2f).coerceIn(4f, 50f), BlurMaskFilter.Blur.NORMAL)
                            }
                            canvas.drawPath(path, glow)
                            p.color = Color.WHITE
                            p.strokeWidth = (stroke.penSize * 0.6f).coerceAtLeast(2f)
                        } else if (stroke.blurRadius > 0.5f) {
                            p.maskFilter = BlurMaskFilter(stroke.blurRadius.coerceIn(1f, 40f), BlurMaskFilter.Blur.NORMAL)
                        }
                        if (stroke.fillInside && stroke.points.size >= 3) {
                            p.style = Paint.Style.FILL
                            path.close()
                            canvas.drawPath(path, p)
                        } else {
                            p.style = Paint.Style.STROKE
                            canvas.drawPath(path, p)
                        }
                    }
                }
            }
            LayerType.BEZIER -> {
                val cfg = layer.bezierConfig ?: return
                val path = ShapePathBuilder.buildBezierPath(cfg.nodes, w, h, cfg.closed)
                if (cfg.fillEnabled && cfg.closed) {
                    val fp = Paint(Paint.ANTI_ALIAS_FLAG).apply { style = Paint.Style.FILL }
                    ShapePathBuilder.applyColorSpec(fp, cfg.fill, w, h)
                    canvas.drawPath(path, fp)
                }
                val strokeW = if (layer.stroke.enabled) layer.stroke.width else if (!cfg.fillEnabled) 8f else 0f
                if (strokeW > 0.5f) {
                    val sp = Paint(Paint.ANTI_ALIAS_FLAG).apply {
                        style = Paint.Style.STROKE
                        strokeWidth = strokeW
                        strokeCap = Paint.Cap.ROUND
                        strokeJoin = Paint.Join.ROUND
                    }
                    ShapePathBuilder.applyColorSpec(sp, layer.stroke.fill, w, h, layer.stroke.opacity)
                    canvas.drawPath(path, sp)
                }
            }
            LayerType.ARROW -> {
                val cfg = layer.arrowConfig ?: return
                val path = ShapePathBuilder.buildArrowPath(cfg, w, h)
                val fp = Paint(Paint.ANTI_ALIAS_FLAG).apply { style = Paint.Style.FILL }
                ShapePathBuilder.applyColorSpec(fp, cfg.fill, w, h)
                canvas.drawPath(path, fp)
                if (layer.stroke.enabled && layer.stroke.width > 0.5f) {
                    val sp = Paint(Paint.ANTI_ALIAS_FLAG).apply {
                        style = Paint.Style.STROKE
                        strokeWidth = layer.stroke.width
                        strokeJoin = Paint.Join.ROUND
                    }
                    ShapePathBuilder.applyColorSpec(sp, layer.stroke.fill, w, h, layer.stroke.opacity)
                    canvas.drawPath(path, sp)
                }
            }
        }
    }

    private fun buildSmoothStrokePath(points: List<PathPoint>, smoothness: Float, w: Float, h: Float): Path {
        val path = Path()
        if (points.isEmpty()) return path
        path.moveTo(points[0].x * w, points[0].y * h)
        if (points.size == 1) {
            path.lineTo(points[0].x * w + 0.5f, points[0].y * h + 0.5f)
            return path
        }
        if (smoothness <= 0.1f || points.size == 2) {
            for (i in 1 until points.size) {
                path.lineTo(points[i].x * w, points[i].y * h)
            }
        } else {
            for (i in 1 until points.size - 1) {
                val cx = points[i].x * w
                val cy = points[i].y * h
                val nx = (cx + points[i + 1].x * w) / 2f
                val ny = (cy + points[i + 1].y * h) / 2f
                path.quadTo(cx, cy, nx, ny)
            }
            val last = points.last()
            path.lineTo(last.x * w, last.y * h)
        }
        return path
    }

    private class TextRunStyleSpan(
        private val typeface: Typeface?,
        private val fakeBold: Boolean?,
        private val skewX: Float?,
        private val underline: Boolean?,
        private val overrideColor: Int?
    ) : MetricAffectingSpan() {
        override fun updateMeasureState(tp: TextPaint) {
            typeface?.let { tp.typeface = it }
            fakeBold?.let { tp.isFakeBoldText = it }
            skewX?.let { tp.textSkewX = it }
            underline?.let { tp.isUnderlineText = it }
        }

        override fun updateDrawState(tp: TextPaint) {
            updateMeasureState(tp)
            if (overrideColor != null) {
                tp.shader = null
                tp.color = overrideColor
            }
        }
    }

    private fun drawTextLayer(
        canvas: Canvas,
        cfg: TextLayerConfig,
        stroke: StrokeConfig,
        w: Float,
        h: Float
    ) {
        val text = cfg.text.ifEmpty { " " }
        val innerW = (w - cfg.padLeft - cfg.padRight).coerceAtLeast(24f)

        // Optional Text Background pill/box
        if (cfg.background.enabled) {
            val bg = cfg.background
            val bgPaint = Paint(Paint.ANTI_ALIAS_FLAG).apply { style = Paint.Style.FILL }
            val rect = RectF(
                -bg.padLeft,
                -bg.padTop,
                w + bg.padRight,
                h + bg.padBottom
            )
            ShapePathBuilder.applyColorSpec(bgPaint, bg.fill, rect.width(), rect.height())
            canvas.drawRoundRect(rect, bg.cornerRadius, bg.cornerRadius, bgPaint)
        }

        // Curved Text Mode (-100..100)
        if (abs(cfg.curve) > 1f) {
            drawCurvedText(canvas, cfg, stroke, w, h)
            return
        }

        // Native HarfBuzz + ICU BiDi StaticLayout rendering:
        // Properly shapes Arabic (RTL, cursive joining, ligatures, tashkeel),
        // Malayalam & Indic scripts (conjuncts, chillu, reordered matras),
        // emoji, kerning, and custom .ttf/.otf fonts without reversing or breaking glyphs.
        val layoutWidth = innerW.roundToInt().coerceAtLeast(24)
        val isRtl = TextDirectionHeuristics.FIRSTSTRONG_LTR.isRtl(text, 0, text.length)
        val layoutAlign = when (cfg.align) {
            TextAlignMode.CENTER -> Layout.Alignment.ALIGN_CENTER
            TextAlignMode.LEFT -> if (isRtl) Layout.Alignment.ALIGN_OPPOSITE else Layout.Alignment.ALIGN_NORMAL
            TextAlignMode.RIGHT -> if (isRtl) Layout.Alignment.ALIGN_NORMAL else Layout.Alignment.ALIGN_OPPOSITE
            TextAlignMode.JUSTIFY -> Layout.Alignment.ALIGN_NORMAL
        }

        val fillPaint = createBaseTextPaint(cfg, innerW, h, isStroke = false)
        val fillSpannable = buildStyledSpannable(text, cfg, fillPaint, isStroke = false)
        val fillLayout = buildStaticLayout(fillSpannable, fillPaint, layoutWidth, layoutAlign, cfg)

        // Fit gradient shader neatly to the actual shaped text block
        val totalTextH = fillLayout.height.toFloat().coerceAtLeast(cfg.fontSize)
        ShapePathBuilder.applyColorSpec(fillPaint, cfg.fill, innerW, totalTextH)

        val topY = (h - fillLayout.height.toFloat()) / 2f
        canvas.save()
        canvas.translate(cfg.padLeft, topY)

        // First pass: Stroke behind fill
        if (stroke.enabled && stroke.width > 0.5f) {
            val strokePaint = createBaseTextPaint(cfg, innerW, totalTextH, isStroke = true, strokeCfg = stroke)
            val strokeSpannable = buildStyledSpannable(text, cfg, strokePaint, isStroke = true)
            val strokeLayout = buildStaticLayout(strokeSpannable, strokePaint, layoutWidth, layoutAlign, cfg)
            strokeLayout.draw(canvas)
        }

        // Second pass: Fill on top
        fillLayout.draw(canvas)
        canvas.restore()
    }

    private fun buildStaticLayout(
        source: CharSequence,
        paint: TextPaint,
        width: Int,
        align: Layout.Alignment,
        cfg: TextLayerConfig
    ): StaticLayout {
        val builder = StaticLayout.Builder.obtain(source, 0, source.length, paint, width)
            .setAlignment(align)
            .setTextDirection(TextDirectionHeuristics.FIRSTSTRONG_LTR)
            .setLineSpacing(cfg.lineSpacing, 1.0f)
            .setIncludePad(true)
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q && cfg.align == TextAlignMode.JUSTIFY) {
            builder.setJustificationMode(LineBreaker.JUSTIFICATION_MODE_INTER_WORD)
        }
        return builder.build()
    }

    private fun buildStyledSpannable(
        text: String,
        cfg: TextLayerConfig,
        basePaint: TextPaint,
        isStroke: Boolean
    ): SpannableStringBuilder {
        val sb = SpannableStringBuilder(text)
        val len = text.length

        // Apply per-range font / style / color overrides while preserving contiguous HarfBuzz shaping
        if (cfg.ranges.isNotEmpty() && len > 0) {
            for (r in cfg.ranges) {
                val s = r.start.coerceIn(0, len)
                val e = r.end.coerceIn(s, len)
                if (s >= e) continue

                val hasFontOrStyle = r.fontId != null || r.bold != null || r.italic != null || r.underline != null
                val colorOverride = if (isStroke) null else r.color
                if (!hasFontOrStyle && colorOverride == null) continue

                val effFontId = r.fontId ?: cfg.fontId
                val effBold = r.bold ?: cfg.bold
                val effItalic = r.italic ?: cfg.italic
                val effUnderline = r.underline ?: cfg.underline
                val tf = if (hasFontOrStyle) cache.getBaseTypeface(effFontId) else null

                sb.setSpan(
                    TextRunStyleSpan(
                        typeface = tf,
                        fakeBold = if (hasFontOrStyle && tf != null) (effBold && !tf.isBold) else null,
                        skewX = if (hasFontOrStyle && tf != null) (if (effItalic && !tf.isItalic) -0.22f else 0f) else null,
                        underline = if (r.underline != null) effUnderline else null,
                        overrideColor = colorOverride
                    ),
                    s,
                    e,
                    Spanned.SPAN_EXCLUSIVE_EXCLUSIVE
                )
            }
        }

        // Pre-API-29 fallback for word spacing on space separators only (never breaks Arabic/Malayalam letters)
        if (abs(cfg.wordSpacing) > 0.5f && Build.VERSION.SDK_INT < Build.VERSION_CODES.Q) {
            val spaceW = basePaint.measureText(" ").coerceAtLeast(1f)
            val scale = ((spaceW + cfg.wordSpacing) / spaceW).coerceIn(0.25f, 6f)
            for (i in 0 until len) {
                if (text[i] == ' ') {
                    sb.setSpan(ScaleXSpan(scale), i, i + 1, Spanned.SPAN_EXCLUSIVE_EXCLUSIVE)
                }
            }
        }
        return sb
    }

    private fun drawCurvedText(
        canvas: Canvas,
        cfg: TextLayerConfig,
        stroke: StrokeConfig,
        w: Float,
        h: Float
    ) {
        val cleanText = cfg.text.replace("\n", " ")
        val fillPaint = createBaseTextPaint(cfg, w, h, isStroke = false).apply {
            textAlign = Paint.Align.CENTER
        }
        val textW = fillPaint.measureText(cleanText).coerceAtLeast(40f)
        val fraction = (cfg.curve / 100f).coerceIn(-1f, 1f)
        val sweepDeg = (abs(fraction) * 300f).coerceIn(12f, 340f)
        val sweepRad = Math.toRadians(sweepDeg.toDouble()).toFloat()
        val radius = (textW / sweepRad).coerceIn(48f, 3200f)

        val cx = w / 2f
        val path = Path()
        if (fraction > 0f) {
            // Arch upward (rainbow)
            val cy = h / 2f + radius - cfg.fontSize * 0.2f
            val oval = RectF(cx - radius, cy - radius, cx + radius, cy + radius)
            path.addArc(oval, -90f - sweepDeg / 2f, sweepDeg)
        } else {
            // Smile downward
            val cy = h / 2f - radius + cfg.fontSize * 0.2f
            val oval = RectF(cx - radius, cy - radius, cx + radius, cy + radius)
            path.addArc(oval, 90f + sweepDeg / 2f, -sweepDeg)
        }

        if (stroke.enabled && stroke.width > 0.5f) {
            val sp = createBaseTextPaint(cfg, w, h, isStroke = true, strokeCfg = stroke).apply {
                textAlign = Paint.Align.CENTER
            }
            canvas.drawTextOnPath(cleanText, path, 0f, 0f, sp)
        }
        canvas.drawTextOnPath(cleanText, path, 0f, 0f, fillPaint)
    }

    private fun createBaseTextPaint(
        cfg: TextLayerConfig,
        w: Float,
        h: Float,
        isStroke: Boolean,
        strokeCfg: StrokeConfig? = null
    ): TextPaint {
        val p = TextPaint(Paint.ANTI_ALIAS_FLAG or Paint.SUBPIXEL_TEXT_FLAG or Paint.DEV_KERN_TEXT_FLAG).apply {
            textSize = cfg.fontSize.coerceIn(10f, 420f)
            isUnderlineText = cfg.underline
            // Only apply letterSpacing when non-zero; non-zero tracking breaks Arabic cursive joining
            if (abs(cfg.letterSpacing) > 0.05f) {
                letterSpacing = cfg.letterSpacing / cfg.fontSize.coerceAtLeast(12f)
            }
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q && abs(cfg.wordSpacing) > 0.05f) {
                wordSpacing = cfg.wordSpacing
            }
        }
        cache.applyFontToPaint(p, cfg.fontId, cfg.bold, cfg.italic)

        if (isStroke && strokeCfg != null) {
            p.style = Paint.Style.STROKE
            p.strokeWidth = strokeCfg.width
            p.strokeJoin = Paint.Join.ROUND
            p.strokeCap = Paint.Cap.ROUND
            ShapePathBuilder.applyColorSpec(p, strokeCfg.fill, w, h, strokeCfg.opacity)
        } else {
            p.style = Paint.Style.FILL
            ShapePathBuilder.applyColorSpec(p, cfg.fill, w, h)
        }
        return p
    }

    private fun drawCroppedImage(canvas: Canvas, src: Bitmap, crop: CropRectConfig, w: Float, h: Float) {
        val sx = (crop.left.coerceIn(0f, 0.95f) * src.width).roundToInt()
        val sy = (crop.top.coerceIn(0f, 0.95f) * src.height).roundToInt()
        val ex = (crop.right.coerceIn(crop.left + 0.05f, 1f) * src.width).roundToInt()
        val ey = (crop.bottom.coerceIn(crop.top + 0.05f, 1f) * src.height).roundToInt()
        val srcRect = Rect(sx, sy, ex.coerceAtLeast(sx + 1), ey.coerceAtLeast(sy + 1))

        canvas.save()
        if (crop.circleCrop) {
            val clipPath = Path().apply { addOval(RectF(0f, 0f, w, h), Path.Direction.CW) }
            canvas.clipPath(clipPath)
        }
        if (crop.rotationQuarter % 360 != 0) {
            canvas.rotate(crop.rotationQuarter.toFloat(), w / 2f, h / 2f)
        }
        val paint = Paint(Paint.ANTI_ALIAS_FLAG or Paint.FILTER_BITMAP_FLAG or Paint.DITHER_FLAG)
        canvas.drawBitmap(src, srcRect, RectF(0f, 0f, w, h), paint)
        canvas.restore()
    }

    private fun drawCenterCropBitmap(canvas: Canvas, src: Bitmap, dst: RectF, crop: CropRectConfig) {
        val sx = (crop.left.coerceIn(0f, 0.95f) * src.width).roundToInt()
        val sy = (crop.top.coerceIn(0f, 0.95f) * src.height).roundToInt()
        val ex = (crop.right.coerceIn(crop.left + 0.05f, 1f) * src.width).roundToInt()
        val ey = (crop.bottom.coerceIn(crop.top + 0.05f, 1f) * src.height).roundToInt()
        val sw = (ex - sx).coerceAtLeast(1)
        val sh = (ey - sy).coerceAtLeast(1)

        val dstRatio = dst.width() / dst.height().coerceAtLeast(1f)
        val srcRatio = sw.toFloat() / sh.toFloat()
        val finalSrc = if (srcRatio > dstRatio) {
            val newW = (sh * dstRatio).roundToInt()
            val off = (sw - newW) / 2
            Rect(sx + off, sy, sx + off + newW, ey)
        } else {
            val newH = (sw / dstRatio).roundToInt()
            val off = (sh - newH) / 2
            Rect(sx, sy + off, ex, sy + off + newH)
        }
        canvas.drawBitmap(src, finalSrc, dst, Paint(Paint.ANTI_ALIAS_FLAG or Paint.FILTER_BITMAP_FLAG or Paint.DITHER_FLAG))
    }

    private fun applyTextureOverlay(target: Bitmap, tex: TextureConfig, pad: Float, w: Float, h: Float) {
        val texBmp = cache.getBitmap(tex.sourcePath) ?: return
        val shader = BitmapShader(texBmp, Shader.TileMode.REPEAT, Shader.TileMode.REPEAT)
        val mat = Matrix()
        val scale = tex.scale.coerceIn(0.2f, 4f)
        if (tex.maintainRatio) {
            val baseScale = max(w / texBmp.width.coerceAtLeast(1), h / texBmp.height.coerceAtLeast(1)) * scale
            mat.setScale(baseScale, baseScale)
        } else {
            mat.setScale((w / texBmp.width.coerceAtLeast(1)) * scale, (h / texBmp.height.coerceAtLeast(1)) * scale)
        }
        mat.postTranslate(pad, pad)
        shader.setLocalMatrix(mat)

        val c = Canvas(target)
        val p = Paint(Paint.ANTI_ALIAS_FLAG or Paint.FILTER_BITMAP_FLAG).apply {
            this.shader = shader
            xfermode = PorterDuffXfermode(PorterDuff.Mode.SRC_IN)
        }
        c.drawRect(0f, 0f, target.width.toFloat(), target.height.toFloat(), p)
    }

    private fun applyChromaKeys(bitmap: Bitmap, keys: List<ChromaKeyEntry>) {
        val w = bitmap.width
        val h = bitmap.height
        val pixels = IntArray(w * h)
        bitmap.getPixels(pixels, 0, w, 0, 0, w, h)

        for (key in keys) {
            val kr = Color.red(key.color)
            val kg = Color.green(key.color)
            val kb = Color.blue(key.color)
            val tol = (key.tolerance.coerceIn(0, 70) * 3.6f)
            val smoothBand = (key.smooth.coerceIn(0, 5) * 14f)

            for (i in pixels.indices) {
                val px = pixels[i]
                val a = px ushr 24
                if (a == 0) continue
                val dr = ((px shr 16) and 0xFF) - kr
                val dg = ((px shr 8) and 0xFF) - kg
                val db = (px and 0xFF) - kb
                val dist = sqrt((dr * dr + dg * dg + db * db).toFloat())
                if (dist <= tol) {
                    pixels[i] = px and 0x00FFFFFF
                } else if (smoothBand > 0f && dist < tol + smoothBand) {
                    val factor = (dist - tol) / smoothBand
                    val newA = (a * factor).roundToInt().coerceIn(0, 255)
                    pixels[i] = (newA shl 24) or (px and 0x00FFFFFF)
                }
            }
        }
        bitmap.setPixels(pixels, 0, w, 0, 0, w, h)
    }

    private fun applyEraserOps(target: Bitmap, ops: List<EraserStrokeOp>, pad: Float, w: Float, h: Float, renderScale: Float = 1f) {
        val original = target.copy(Bitmap.Config.ARGB_8888, false)
        val maskBmp = Bitmap.createBitmap(target.width, target.height, Bitmap.Config.ARGB_8888)
        val mc = Canvas(maskBmp)
        mc.drawColor(Color.WHITE) // White = keep, Transparent = erased

        val p = Paint(Paint.ANTI_ALIAS_FLAG).apply {
            strokeCap = Paint.Cap.ROUND
            strokeJoin = Paint.Join.ROUND
        }
        val maxDim = max(w, h)

        for (op in ops) {
            p.reset()
            p.isAntiAlias = true
            p.strokeCap = Paint.Cap.ROUND
            p.strokeJoin = Paint.Join.ROUND
            if (op.blurEdge > 0.5f) {
                p.maskFilter = BlurMaskFilter((op.blurEdge * renderScale).coerceIn(1f, 60f), BlurMaskFilter.Blur.NORMAL)
            }
            when (op.type) {
                EraserOpType.BRUSH_ERASE, EraserOpType.BRUSH_RESTORE -> {
                    if (op.points.isEmpty()) continue
                    val path = Path()
                    path.moveTo(pad + op.points[0].x * w, pad + op.points[0].y * h)
                    for (i in 1 until op.points.size) {
                        path.lineTo(pad + op.points[i].x * w, pad + op.points[i].y * h)
                    }
                    p.style = Paint.Style.STROKE
                    p.strokeWidth = (op.brushSize * maxDim).coerceIn(4f, 440f)
                    if (op.type == EraserOpType.BRUSH_ERASE) {
                        p.xfermode = PorterDuffXfermode(PorterDuff.Mode.CLEAR)
                    } else {
                        p.color = Color.WHITE
                    }
                    mc.drawPath(path, p)
                }
                EraserOpType.RECT_ERASE_IN, EraserOpType.RECT_ERASE_OUT -> {
                    if (op.points.size < 2) continue
                    val a = op.points.first()
                    val b = op.points.last()
                    val rect = RectF(
                        pad + min(a.x, b.x) * w, pad + min(a.y, b.y) * h,
                        pad + max(a.x, b.x) * w, pad + max(a.y, b.y) * h
                    )
                    applyRegionErase(mc, Path().apply { addRect(rect, Path.Direction.CW) }, op.type == EraserOpType.RECT_ERASE_OUT, p)
                }
                EraserOpType.CIRCLE_ERASE_IN, EraserOpType.CIRCLE_ERASE_OUT -> {
                    if (op.points.size < 2) continue
                    val a = op.points.first()
                    val b = op.points.last()
                    val rect = RectF(
                        pad + min(a.x, b.x) * w, pad + min(a.y, b.y) * h,
                        pad + max(a.x, b.x) * w, pad + max(a.y, b.y) * h
                    )
                    applyRegionErase(mc, Path().apply { addOval(rect, Path.Direction.CW) }, op.type == EraserOpType.CIRCLE_ERASE_OUT, p)
                }
                EraserOpType.LASSO_ERASE_IN, EraserOpType.LASSO_ERASE_OUT -> {
                    if (op.points.size < 3) continue
                    val path = Path()
                    path.moveTo(pad + op.points[0].x * w, pad + op.points[0].y * h)
                    for (i in 1 until op.points.size) {
                        path.lineTo(pad + op.points[i].x * w, pad + op.points[i].y * h)
                    }
                    path.close()
                    applyRegionErase(mc, path, op.type == EraserOpType.LASSO_ERASE_OUT, p)
                }
            }
        }

        val tc = Canvas(target)
        tc.drawColor(Color.TRANSPARENT, PorterDuff.Mode.CLEAR)
        tc.drawBitmap(original, 0f, 0f, null)
        val applyPaint = Paint(Paint.ANTI_ALIAS_FLAG).apply {
            xfermode = PorterDuffXfermode(PorterDuff.Mode.DST_IN)
        }
        tc.drawBitmap(maskBmp, 0f, 0f, applyPaint)
        original.recycle()
        maskBmp.recycle()
    }

    private fun applyRegionErase(mc: Canvas, shapePath: Path, eraseOutside: Boolean, paint: Paint) {
        paint.style = Paint.Style.FILL
        if (eraseOutside) {
            paint.xfermode = PorterDuffXfermode(PorterDuff.Mode.DST_IN)
            paint.color = Color.WHITE
            val temp = Bitmap.createBitmap(mc.width, mc.height, Bitmap.Config.ARGB_8888)
            val tc = Canvas(temp)
            tc.drawPath(shapePath, Paint(Paint.ANTI_ALIAS_FLAG).apply { color = Color.WHITE; style = Paint.Style.FILL })
            mc.drawBitmap(temp, 0f, 0f, paint)
            temp.recycle()
        } else {
            paint.xfermode = PorterDuffXfermode(PorterDuff.Mode.CLEAR)
            mc.drawPath(shapePath, paint)
        }
    }

    private fun applyBezierMask(target: Bitmap, mask: MaskConfig, pad: Float, w: Float, h: Float) {
        val path = ShapePathBuilder.buildBezierPath(mask.nodes, w, h, closed = true)
        path.offset(pad, pad)
        val maskBmp = Bitmap.createBitmap(target.width, target.height, Bitmap.Config.ARGB_8888)
        val mc = Canvas(maskBmp)
        mc.drawPath(path, Paint(Paint.ANTI_ALIAS_FLAG).apply { color = Color.WHITE; style = Paint.Style.FILL })

        val tc = Canvas(target)
        val p = Paint(Paint.ANTI_ALIAS_FLAG).apply {
            xfermode = PorterDuffXfermode(if (mask.modeOut) PorterDuff.Mode.DST_OUT else PorterDuff.Mode.DST_IN)
        }
        tc.drawBitmap(maskBmp, 0f, 0f, p)
        maskBmp.recycle()
    }

    private fun applyAlphaStroke(target: Bitmap, stroke: StrokeConfig, w: Int, h: Int, renderScale: Float = 1f) {
        val alphaBmp = target.extractAlpha()
        val halo = Bitmap.createBitmap(w, h, Bitmap.Config.ARGB_8888)
        val hc = Canvas(halo)
        val r = (stroke.width * renderScale).coerceIn(1f, 72f)
        val steps = 16
        val drawP = Paint(Paint.ANTI_ALIAS_FLAG).apply { color = Color.WHITE }
        for (i in 0 until steps) {
            val angle = i * (2.0 * PI / steps)
            hc.drawBitmap(alphaBmp, (cos(angle) * r).toFloat(), (sin(angle) * r).toFloat(), drawP)
        }
        val colorP = Paint(Paint.ANTI_ALIAS_FLAG).apply {
            xfermode = PorterDuffXfermode(PorterDuff.Mode.SRC_IN)
        }
        ShapePathBuilder.applyColorSpec(colorP, stroke.fill, w.toFloat(), h.toFloat(), stroke.opacity)
        hc.drawRect(0f, 0f, w.toFloat(), h.toFloat(), colorP)

        val composed = Bitmap.createBitmap(w, h, Bitmap.Config.ARGB_8888)
        val cc = Canvas(composed)
        cc.drawBitmap(halo, 0f, 0f, null)
        cc.drawBitmap(target, 0f, 0f, null)

        val tc = Canvas(target)
        tc.drawColor(Color.TRANSPARENT, PorterDuff.Mode.CLEAR)
        tc.drawBitmap(composed, 0f, 0f, null)
        alphaBmp.recycle()
        halo.recycle()
        composed.recycle()
    }

    private fun applyInnerShadow(target: Bitmap, cfg: InnerShadowConfig, w: Int, h: Int, renderScale: Float = 1f) {
        val inverted = Bitmap.createBitmap(w, h, Bitmap.Config.ARGB_8888)
        val ic = Canvas(inverted)
        ic.drawColor(cfg.color)
        val cutPaint = Paint(Paint.ANTI_ALIAS_FLAG).apply {
            xfermode = PorterDuffXfermode(PorterDuff.Mode.DST_OUT)
        }
        ic.drawBitmap(target, cfg.offsetX * renderScale, cfg.offsetY * renderScale, cutPaint)

        val blurPaint = Paint(Paint.ANTI_ALIAS_FLAG).apply {
            if (cfg.blurRadius > 0.5f) {
                maskFilter = BlurMaskFilter((cfg.blurRadius * renderScale).coerceIn(1f, 80f), BlurMaskFilter.Blur.NORMAL)
            }
            xfermode = PorterDuffXfermode(PorterDuff.Mode.SRC_ATOP)
        }
        val tc = Canvas(target)
        tc.drawBitmap(inverted, 0f, 0f, blurPaint)
        inverted.recycle()
    }

    private fun applyEmbossBevel(target: Bitmap, cfg: EmbossConfig, w: Int, h: Int, renderScale: Float = 1f) {
        val alpha = target.extractAlpha()
        val rad = Math.toRadians(cfg.lightAngle.toDouble())
        val dx = (cos(rad) * cfg.bevel.coerceIn(1f, 20f) * renderScale).toFloat()
        val dy = (sin(rad) * cfg.bevel.coerceIn(1f, 20f) * renderScale).toFloat()

        val highlight = Bitmap.createBitmap(w, h, Bitmap.Config.ARGB_8888)
        val hc = Canvas(highlight)
        hc.drawBitmap(alpha, 0f, 0f, Paint(Paint.ANTI_ALIAS_FLAG).apply {
            color = Color.argb((cfg.specular * cfg.intensity * 180f).roundToInt().coerceIn(0, 255), 255, 255, 255)
        })
        hc.drawBitmap(alpha, dx, dy, Paint(Paint.ANTI_ALIAS_FLAG).apply {
            xfermode = PorterDuffXfermode(PorterDuff.Mode.DST_OUT)
        })

        val shade = Bitmap.createBitmap(w, h, Bitmap.Config.ARGB_8888)
        val sc = Canvas(shade)
        sc.drawBitmap(alpha, 0f, 0f, Paint(Paint.ANTI_ALIAS_FLAG).apply {
            color = Color.argb(((1f - cfg.ambient * 0.6f) * cfg.intensity * 190f).roundToInt().coerceIn(0, 255), 0, 0, 0)
        })
        sc.drawBitmap(alpha, -dx, -dy, Paint(Paint.ANTI_ALIAS_FLAG).apply {
            xfermode = PorterDuffXfermode(PorterDuff.Mode.DST_OUT)
        })

        val tc = Canvas(target)
        val overlayP = Paint(Paint.ANTI_ALIAS_FLAG).apply {
            xfermode = PorterDuffXfermode(PorterDuff.Mode.SRC_ATOP)
            maskFilter = BlurMaskFilter((cfg.bevel * 0.55f * renderScale).coerceIn(1f, 32f), BlurMaskFilter.Blur.NORMAL)
        }
        tc.drawBitmap(highlight, 0f, 0f, overlayP)
        tc.drawBitmap(shade, 0f, 0f, overlayP)

        alpha.recycle()
        highlight.recycle()
        shade.recycle()
    }

    private fun drawOuterShadow(
        canvas: Canvas,
        content: Bitmap,
        dstRect: RectF,
        cfg: ShadowConfig,
        layerOpacity: Float
    ) {
        val alpha = content.extractAlpha()
        val p = Paint(Paint.ANTI_ALIAS_FLAG or Paint.FILTER_BITMAP_FLAG).apply {
            color = ShapePathBuilder.multiplyAlpha(cfg.color, cfg.opacity * layerOpacity)
            if (cfg.blurRadius > 0.5f) {
                maskFilter = BlurMaskFilter(
                    cfg.blurRadius.coerceIn(1f, 64f),
                    if (cfg.outerGlow) BlurMaskFilter.Blur.OUTER else BlurMaskFilter.Blur.NORMAL
                )
            }
        }
        val ox = if (cfg.outerGlow) 0f else cfg.offsetX
        val oy = if (cfg.outerGlow) 0f else cfg.offsetY
        val shifted = RectF(dstRect).apply { offset(ox, oy) }
        canvas.drawBitmap(alpha, null, shifted, p)
        if (cfg.outerGlow) {
            canvas.drawBitmap(alpha, null, dstRect, p)
        }
        alpha.recycle()
    }

    private fun draw3DExtrusion(
        canvas: Canvas,
        content: Bitmap,
        dstRect: RectF,
        cfg: Effect3DConfig,
        layerOpacity: Float
    ) {
        val steps = cfg.depth.roundToInt().coerceIn(1, 48)
        val sliceBmp: Bitmap = when (cfg.colorMode) {
            ExtrusionColorMode.AUTO -> content
            ExtrusionColorMode.COLOR, ExtrusionColorMode.GRADIENT -> {
                val tinted = content.copy(Bitmap.Config.ARGB_8888, true)
                val tc = Canvas(tinted)
                val tp = Paint(Paint.ANTI_ALIAS_FLAG).apply {
                    xfermode = PorterDuffXfermode(PorterDuff.Mode.SRC_IN)
                }
                val spec = if (cfg.colorMode == ExtrusionColorMode.COLOR) {
                    cfg.customFill.copy(isGradient = false)
                } else {
                    cfg.customFill.copy(isGradient = true)
                }
                ShapePathBuilder.applyColorSpec(tp, spec, tinted.width.toFloat(), tinted.height.toFloat())
                tc.drawRect(0f, 0f, tinted.width.toFloat(), tinted.height.toFloat(), tp)
                tinted
            }
        }

        val rad = Math.toRadians(cfg.obliqueAngle.toDouble())
        val stepDx = cos(rad).toFloat() * 1.4f
        val stepDy = sin(rad).toFloat() * 1.4f
        val lightBias = if (cfg.lightEnabled) {
            val lRad = Math.toRadians(cfg.lightAngle.toDouble())
            ((cos(lRad) + sin(lRad)) * 0.12 * cfg.lightIntensity).toFloat()
        } else 0f

        val p = Paint(Paint.ANTI_ALIAS_FLAG or Paint.FILTER_BITMAP_FLAG or Paint.DITHER_FLAG)
        for (i in steps downTo 1) {
            val t = i.toFloat() / steps.toFloat()
            val darkenMult = (1f - cfg.darken * (0.35f + 0.65f * t) + lightBias).coerceIn(0.12f, 1.15f)
            val cm = ColorMatrix(
                floatArrayOf(
                    darkenMult, 0f, 0f, 0f, 0f,
                    0f, darkenMult, 0f, 0f, 0f,
                    0f, 0f, darkenMult, 0f, 0f,
                    0f, 0f, 0f, layerOpacity, 0f
                )
            )
            p.colorFilter = ColorMatrixColorFilter(cm)

            canvas.save()
            if (cfg.isOblique) {
                canvas.translate(stepDx * i, stepDy * i)
            } else {
                val sc = 1f - i * 0.0055f
                canvas.scale(sc, sc)
                canvas.translate(0f, i * 0.7f)
            }
            canvas.drawBitmap(sliceBmp, null, dstRect, p)
            canvas.restore()
        }
        if (sliceBmp !== content) sliceBmp.recycle()
    }

    private fun drawReflection(
        canvas: Canvas,
        content: Bitmap,
        dstRect: RectF,
        logicalBaseH: Float,
        scaledPad: Float,
        scaledBaseH: Float,
        verticalOffset: Float,
        layerOpacity: Float
    ) {
        val refl = Bitmap.createBitmap(content.width, content.height, Bitmap.Config.ARGB_8888)
        val rc = Canvas(refl)
        val mat = Matrix().apply {
            setScale(1f, -1f)
            postTranslate(0f, content.height.toFloat())
        }
        rc.drawBitmap(content, mat, Paint(Paint.ANTI_ALIAS_FLAG or Paint.FILTER_BITMAP_FLAG))

        val fadePaint = Paint(Paint.ANTI_ALIAS_FLAG).apply {
            shader = LinearGradient(
                0f, scaledPad, 0f, scaledPad + scaledBaseH * 0.78f,
                Color.argb((140 * layerOpacity).roundToInt().coerceIn(0, 255), 255, 255, 255),
                Color.TRANSPARENT,
                Shader.TileMode.CLAMP
            )
            xfermode = PorterDuffXfermode(PorterDuff.Mode.DST_IN)
        }
        rc.drawRect(0f, 0f, refl.width.toFloat(), refl.height.toFloat(), fadePaint)

        val reflDst = RectF(dstRect).apply { offset(0f, logicalBaseH + verticalOffset) }
        canvas.drawBitmap(refl, null, reflDst, Paint(Paint.ANTI_ALIAS_FLAG or Paint.FILTER_BITMAP_FLAG))
        refl.recycle()
    }

    private fun applyGlobalFilters(
        outCanvas: Canvas,
        sceneBmp: Bitmap,
        gf: GlobalFilterConfig,
        w: Float,
        h: Float
    ) {
        val paint = Paint(Paint.ANTI_ALIAS_FLAG or Paint.FILTER_BITMAP_FLAG)
        val cm = ShapePathBuilder.buildColorFilterMatrix(gf.hue, gf.saturation, gf.brightness, gf.contrast)
        if (cm != null) {
            paint.colorFilter = ColorMatrixColorFilter(cm)
        }

        outCanvas.save()
        if (gf.rotateDeg != 0f) {
            outCanvas.rotate(gf.rotateDeg, w / 2f, h / 2f)
        }
        outCanvas.drawBitmap(sceneBmp, 0f, 0f, paint)
        outCanvas.restore()

        // Vignette
        if (gf.vignetteEnabled && gf.vignetteAlpha > 0.01f) {
            val edgeColor = ShapePathBuilder.multiplyAlpha(gf.vignetteColor, gf.vignetteAlpha)
            val vp = Paint(Paint.ANTI_ALIAS_FLAG).apply {
                shader = RadialGradient(
                    w / 2f, h / 2f, max(w, h) * 0.72f,
                    intArrayOf(Color.TRANSPARENT, Color.TRANSPARENT, edgeColor),
                    floatArrayOf(0f, 0.45f, 1f),
                    Shader.TileMode.CLAMP
                )
            }
            outCanvas.drawRect(0f, 0f, w, h, vp)
        }

        // Stripes overlay
        if (gf.stripesEnabled && gf.stripesAlpha > 0.01f) {
            val count = gf.stripesRepeat.coerceIn(4, 90)
            val stripeH = h / count.toFloat()
            val sp = Paint().apply {
                color = Color.argb((gf.stripesAlpha * 160f).roundToInt().coerceIn(0, 255), 0, 0, 0)
            }
            for (i in 0 until count step 2) {
                outCanvas.drawRect(0f, i * stripeH, w, (i + 0.5f) * stripeH, sp)
            }
        }

        // Procedural Noise grain
        if (gf.noiseEnabled && gf.noiseAlpha > 0.01f) {
            val grainDim = if (gf.noiseEnlarge) 128 else 256
            val noiseBmp = Bitmap.createBitmap(grainDim, grainDim, Bitmap.Config.ARGB_8888)
            val px = IntArray(grainDim * grainDim)
            val rng = Random(42)
            val a = (gf.noiseAlpha * 170f).roundToInt().coerceIn(0, 255)
            for (i in px.indices) {
                val v = rng.nextInt(256)
                px[i] = (a shl 24) or (v shl 16) or (v shl 8) or v
            }
            noiseBmp.setPixels(px, 0, grainDim, 0, 0, grainDim, grainDim)
            val np = Paint(Paint.FILTER_BITMAP_FLAG)
            outCanvas.drawBitmap(noiseBmp, null, RectF(0f, 0f, w, h), np)
            noiseBmp.recycle()
        }
    }
}
