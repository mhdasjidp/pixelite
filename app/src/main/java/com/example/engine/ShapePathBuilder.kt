package com.example.engine

import android.graphics.*
import com.example.model.*
import kotlin.math.*

object ShapePathBuilder {

    fun buildShapePath(kind: ShapeKind, w: Float, h: Float, cornerRadius: Float = 20f): Path {
        val path = Path()
        val cx = w / 2f
        val cy = h / 2f
        val rx = w / 2f
        val ry = h / 2f
        val r = min(rx, ry)

        when (kind) {
            ShapeKind.RECTANGLE -> path.addRect(0f, 0f, w, h, Path.Direction.CW)
            ShapeKind.ROUNDED_RECT -> {
                val cr = cornerRadius.coerceIn(0f, r)
                path.addRoundRect(RectF(0f, 0f, w, h), cr, cr, Path.Direction.CW)
            }
            ShapeKind.CIRCLE -> path.addOval(RectF(0f, 0f, w, h), Path.Direction.CW)
            ShapeKind.TRIANGLE -> {
                path.moveTo(cx, 0f)
                path.lineTo(w, h)
                path.lineTo(0f, h)
                path.close()
            }
            ShapeKind.RIGHT_TRIANGLE -> {
                path.moveTo(0f, 0f)
                path.lineTo(w, h)
                path.lineTo(0f, h)
                path.close()
            }
            ShapeKind.STAR_5 -> addStarPath(path, cx, cy, rx, ry, 5, 0.42f)
            ShapeKind.STAR_6 -> addStarPath(path, cx, cy, rx, ry, 6, 0.52f)
            ShapeKind.BURST -> addStarPath(path, cx, cy, rx, ry, 14, 0.72f)
            ShapeKind.PENTAGON -> addPolygonPath(path, cx, cy, rx, ry, 5)
            ShapeKind.HEXAGON -> addPolygonPath(path, cx, cy, rx, ry, 6)
            ShapeKind.OCTAGON -> addPolygonPath(path, cx, cy, rx, ry, 8)
            ShapeKind.DIAMOND -> {
                path.moveTo(cx, 0f)
                path.lineTo(w, cy)
                path.lineTo(cx, h)
                path.lineTo(0f, cy)
                path.close()
            }
            ShapeKind.HEART -> {
                path.moveTo(cx, h * 0.28f)
                path.cubicTo(cx, h * 0.08f, w * 0.14f, 0f, 0f, h * 0.30f)
                path.cubicTo(0f, h * 0.62f, cx * 0.7f, h * 0.80f, cx, h)
                path.cubicTo(cx * 1.3f, h * 0.80f, w, h * 0.62f, w, h * 0.30f)
                path.cubicTo(w * 0.86f, 0f, cx, h * 0.08f, cx, h * 0.28f)
                path.close()
            }
            ShapeKind.SPEECH_BUBBLE -> {
                val bubbleBottom = h * 0.78f
                val cr = min(w, bubbleBottom) * 0.18f
                path.addRoundRect(RectF(0f, 0f, w, bubbleBottom), cr, cr, Path.Direction.CW)
                path.moveTo(w * 0.22f, bubbleBottom - 2f)
                path.lineTo(w * 0.14f, h)
                path.lineTo(w * 0.40f, bubbleBottom - 2f)
                path.close()
            }
            ShapeKind.SHIELD -> {
                path.moveTo(cx, 0f)
                path.lineTo(w, h * 0.18f)
                path.lineTo(w * 0.90f, h * 0.62f)
                path.quadTo(w * 0.75f, h * 0.86f, cx, h)
                path.quadTo(w * 0.25f, h * 0.86f, w * 0.10f, h * 0.62f)
                path.lineTo(0f, h * 0.18f)
                path.close()
            }
            ShapeKind.PLUS -> {
                val t = 0.34f
                path.moveTo(w * t, 0f)
                path.lineTo(w * (1 - t), 0f)
                path.lineTo(w * (1 - t), h * t)
                path.lineTo(w, h * t)
                path.lineTo(w, h * (1 - t))
                path.lineTo(w * (1 - t), h * (1 - t))
                path.lineTo(w * (1 - t), h)
                path.lineTo(w * t, h)
                path.lineTo(w * t, h * (1 - t))
                path.lineTo(0f, h * (1 - t))
                path.lineTo(0f, h * t)
                path.lineTo(w * t, h * t)
                path.close()
            }
            ShapeKind.CRESCENT -> {
                val outer = Path().apply { addOval(RectF(0f, 0f, w, h), Path.Direction.CW) }
                val inner = Path().apply { addOval(RectF(w * 0.28f, -h * 0.05f, w * 1.1f, h * 0.92f), Path.Direction.CW) }
                outer.op(inner, Path.Op.DIFFERENCE)
                path.addPath(outer)
            }
            ShapeKind.PARALLELOGRAM -> {
                val skew = w * 0.22f
                path.moveTo(skew, 0f)
                path.lineTo(w, 0f)
                path.lineTo(w - skew, h)
                path.lineTo(0f, h)
                path.close()
            }
            ShapeKind.TRAPEZOID -> {
                val inset = w * 0.20f
                path.moveTo(inset, 0f)
                path.lineTo(w - inset, 0f)
                path.lineTo(w, h)
                path.lineTo(0f, h)
                path.close()
            }
            ShapeKind.ARCH -> {
                path.moveTo(0f, h)
                path.lineTo(0f, h * 0.45f)
                path.arcTo(RectF(0f, 0f, w, h * 0.9f), 180f, 180f, false)
                path.lineTo(w, h)
                path.close()
            }
            ShapeKind.RING -> {
                path.fillType = Path.FillType.EVEN_ODD
                path.addOval(RectF(0f, 0f, w, h), Path.Direction.CW)
                val pad = min(w, h) * 0.22f
                path.addOval(RectF(pad, pad, w - pad, h - pad), Path.Direction.CW)
            }
        }
        return path
    }

    private fun addPolygonPath(path: Path, cx: Float, cy: Float, rx: Float, ry: Float, sides: Int) {
        val startAngle = -PI / 2.0
        for (i in 0 until sides) {
            val a = startAngle + i * (2.0 * PI / sides)
            val px = cx + (rx * cos(a)).toFloat()
            val py = cy + (ry * sin(a)).toFloat()
            if (i == 0) path.moveTo(px, py) else path.lineTo(px, py)
        }
        path.close()
    }

    private fun addStarPath(path: Path, cx: Float, cy: Float, rx: Float, ry: Float, points: Int, innerRatio: Float) {
        val total = points * 2
        val startAngle = -PI / 2.0
        for (i in 0 until total) {
            val a = startAngle + i * (PI / points)
            val mult = if (i % 2 == 0) 1f else innerRatio
            val px = cx + (rx * mult * cos(a)).toFloat()
            val py = cy + (ry * mult * sin(a)).toFloat()
            if (i == 0) path.moveTo(px, py) else path.lineTo(px, py)
        }
        path.close()
    }

    fun buildBezierPath(nodes: List<BezierNode>, w: Float, h: Float, closed: Boolean): Path {
        val path = Path()
        if (nodes.isEmpty()) return path
        val first = nodes.first()
        path.moveTo(first.x * w, first.y * h)
        for (i in 0 until nodes.size - 1) {
            val a = nodes[i]
            val b = nodes[i + 1]
            path.cubicTo(
                (a.x + a.outDx) * w, (a.y + a.outDy) * h,
                (b.x + b.inDx) * w, (b.y + b.inDy) * h,
                b.x * w, b.y * h
            )
        }
        if (closed && nodes.size > 1) {
            val last = nodes.last()
            path.cubicTo(
                (last.x + last.outDx) * w, (last.y + last.outDy) * h,
                (first.x + first.inDx) * w, (first.y + first.inDy) * h,
                first.x * w, first.y * h
            )
            path.close()
        }
        return path
    }

    fun buildArrowPath(config: ArrowLayerConfig, w: Float, h: Float): Path {
        val path = Path()
        val cy = h / 2f
        val shaftHalf = (config.shaftSize / 2f).coerceIn(2f, h * 0.4f)
        val beginHeadW = if (config.beginStyle == ArrowHeadStyle.NONE) 0f else config.beginSize.coerceIn(10f, w * 0.42f)
        val endHeadW = if (config.endStyle == ArrowHeadStyle.NONE) 0f else config.endSize.coerceIn(10f, w * 0.42f)

        val shaftLeft = beginHeadW * 0.65f
        val shaftRight = (w - endHeadW * 0.65f).coerceAtLeast(shaftLeft + 8f)
        path.addRect(shaftLeft, cy - shaftHalf, shaftRight, cy + shaftHalf, Path.Direction.CW)

        addArrowHead(path, config.beginStyle, 0f, cy, config.beginSize.coerceAtMost(h), isLeft = true)
        addArrowHead(path, config.endStyle, w, cy, config.endSize.coerceAtMost(h), isLeft = false)
        return path
    }

    private fun addArrowHead(path: Path, style: ArrowHeadStyle, tipX: Float, cy: Float, size: Float, isLeft: Boolean) {
        if (style == ArrowHeadStyle.NONE) return
        val dir = if (isLeft) 1f else -1f
        val half = size / 2f
        when (style) {
            ArrowHeadStyle.TRIANGLE -> {
                path.moveTo(tipX, cy)
                path.lineTo(tipX + dir * size, cy - half)
                path.lineTo(tipX + dir * size, cy + half)
                path.close()
            }
            ArrowHeadStyle.BARBED -> {
                path.moveTo(tipX, cy)
                path.lineTo(tipX + dir * size, cy - half)
                path.lineTo(tipX + dir * size * 0.72f, cy)
                path.lineTo(tipX + dir * size, cy + half)
                path.close()
            }
            ArrowHeadStyle.OPEN_CHEVRON -> {
                val thick = (size * 0.22f).coerceAtLeast(5f)
                path.moveTo(tipX, cy)
                path.lineTo(tipX + dir * size, cy - half)
                path.lineTo(tipX + dir * (size + thick), cy - half)
                path.lineTo(tipX + dir * thick, cy)
                path.lineTo(tipX + dir * (size + thick), cy + half)
                path.lineTo(tipX + dir * size, cy + half)
                path.close()
            }
            ArrowHeadStyle.DIAMOND -> {
                val midX = tipX + dir * half
                path.moveTo(tipX, cy)
                path.lineTo(midX, cy - half * 0.75f)
                path.lineTo(tipX + dir * size, cy)
                path.lineTo(midX, cy + half * 0.75f)
                path.close()
            }
            ArrowHeadStyle.CIRCLE -> {
                val cx = tipX + dir * half
                path.addCircle(cx, cy, half * 0.75f, Path.Direction.CW)
            }
            ArrowHeadStyle.SQUARE -> {
                val left = if (isLeft) tipX else tipX - size * 0.8f
                val right = if (isLeft) tipX + size * 0.8f else tipX
                path.addRect(left, cy - half * 0.7f, right, cy + half * 0.7f, Path.Direction.CW)
            }
            ArrowHeadStyle.NONE -> Unit
        }
    }

    fun applyColorSpec(paint: Paint, spec: ColorSpec, w: Float, h: Float, extraOpacity: Float = 1f) {
        paint.shader = null
        if (!spec.isGradient || spec.gradient.stops.size < 2) {
            paint.color = multiplyAlpha(spec.solidColor, extraOpacity)
        } else {
            val sorted = spec.gradient.stops.sortedBy { it.position }
            val colors = sorted.map { multiplyAlpha(it.color, extraOpacity) }.toIntArray()
            val positions = sorted.map { it.position.coerceIn(0f, 1f) }.toFloatArray()
            val safeW = w.coerceAtLeast(1f)
            val safeH = h.coerceAtLeast(1f)
            paint.shader = when (spec.gradient.direction) {
                GradientDirection.HORIZONTAL -> LinearGradient(0f, 0f, safeW, 0f, colors, positions, Shader.TileMode.CLAMP)
                GradientDirection.VERTICAL -> LinearGradient(0f, 0f, 0f, safeH, colors, positions, Shader.TileMode.CLAMP)
                GradientDirection.DIAGONAL_TL_BR -> LinearGradient(0f, 0f, safeW, safeH, colors, positions, Shader.TileMode.CLAMP)
                GradientDirection.DIAGONAL_BL_TR -> LinearGradient(0f, safeH, safeW, 0f, colors, positions, Shader.TileMode.CLAMP)
                GradientDirection.RADIAL_CENTER -> RadialGradient(
                    safeW / 2f, safeH / 2f, (max(safeW, safeH) * 0.65f).coerceAtLeast(1f),
                    colors, positions, Shader.TileMode.CLAMP
                )
                GradientDirection.RADIAL_EDGE -> RadialGradient(
                    safeW * 0.2f, safeH * 0.2f, (max(safeW, safeH) * 1.1f).coerceAtLeast(1f),
                    colors, positions, Shader.TileMode.CLAMP
                )
            }
            paint.color = Color.WHITE
        }
    }

    fun multiplyAlpha(color: Int, opacity: Float): Int {
        val a = (Color.alpha(color) * opacity.coerceIn(0f, 1f)).roundToInt().coerceIn(0, 255)
        return Color.argb(a, Color.red(color), Color.green(color), Color.blue(color))
    }

    fun buildColorFilterMatrix(
        hueDeg: Float,
        saturationPct: Float,
        brightnessPct: Float,
        contrastPct: Float
    ): ColorMatrix? {
        if (hueDeg == 0f && saturationPct == 0f && brightnessPct == 0f && contrastPct == 0f) return null
        val cm = ColorMatrix()

        if (saturationPct != 0f) {
            val sat = ColorMatrix()
            sat.setSaturation((1f + saturationPct / 100f).coerceIn(0f, 3f))
            cm.postConcat(sat)
        }

        if (hueDeg != 0f) {
            val rad = Math.toRadians(hueDeg.toDouble())
            val cosVal = cos(rad).toFloat()
            val sinVal = sin(rad).toFloat()
            val lumR = 0.213f
            val lumG = 0.715f
            val lumB = 0.072f
            val hueMat = ColorMatrix(
                floatArrayOf(
                    lumR + cosVal * (1 - lumR) + sinVal * (-lumR), lumG + cosVal * (-lumG) + sinVal * (-lumG), lumB + cosVal * (-lumB) + sinVal * (1 - lumB), 0f, 0f,
                    lumR + cosVal * (-lumR) + sinVal * 0.143f, lumG + cosVal * (1 - lumG) + sinVal * 0.140f, lumB + cosVal * (-lumB) + sinVal * (-0.283f), 0f, 0f,
                    lumR + cosVal * (-lumR) + sinVal * (-(1 - lumR)), lumG + cosVal * (-lumG) + sinVal * lumG, lumB + cosVal * (1 - lumB) + sinVal * lumB, 0f, 0f,
                    0f, 0f, 0f, 1f, 0f
                )
            )
            cm.postConcat(hueMat)
        }

        if (contrastPct != 0f || brightnessPct != 0f) {
            val scale = (1f + contrastPct / 100f).coerceIn(0.1f, 3f)
            val translate = (-0.5f * scale + 0.5f) * 255f + (brightnessPct * 1.8f)
            val bcMat = ColorMatrix(
                floatArrayOf(
                    scale, 0f, 0f, 0f, translate,
                    0f, scale, 0f, 0f, translate,
                    0f, 0f, scale, 0f, translate,
                    0f, 0f, 0f, 1f, 0f
                )
            )
            cm.postConcat(bcMat)
        }
        return cm
    }
}
