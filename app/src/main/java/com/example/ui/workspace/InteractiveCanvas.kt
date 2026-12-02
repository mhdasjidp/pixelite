package com.example.ui.workspace

import android.graphics.Bitmap
import android.graphics.Matrix
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.gestures.awaitEachGesture
import androidx.compose.foundation.gestures.awaitFirstDown
import androidx.compose.foundation.gestures.calculateCentroid
import androidx.compose.foundation.gestures.calculatePan
import androidx.compose.foundation.gestures.calculateRotation
import androidx.compose.foundation.gestures.calculateZoom
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clipToBounds
import androidx.compose.ui.geometry.CornerRadius
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Rect
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.FilterQuality
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.PathEffect
import androidx.compose.ui.graphics.asImageBitmap
import androidx.compose.ui.graphics.drawscope.DrawScope
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.graphics.drawscope.drawIntoCanvas
import androidx.compose.ui.graphics.nativeCanvas
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.input.pointer.positionChanged
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.unit.IntOffset
import androidx.compose.ui.unit.IntSize
import androidx.compose.ui.unit.dp
import com.example.engine.CanvasRenderer
import com.example.model.*
import com.example.ui.theme.*
import com.example.viewmodel.ActiveTool
import com.example.viewmodel.EditorUiState
import com.example.viewmodel.EraserToolMode
import kotlin.math.*

private enum class DragTarget {
    NONE,
    MOVE_LAYER,
    SCALE_HANDLE,
    WIDTH_HANDLE,
    ROTATE_HANDLE,
    PERSPECTIVE_PIN,
    BEZIER_ANCHOR,
    BEZIER_IN_HANDLE,
    BEZIER_OUT_HANDLE,
    GUIDE_H,
    GUIDE_V,
    DRAW_STROKE,
    ERASER_STROKE,
    PAN_VIEWPORT
}

@Composable
fun InteractiveCanvasWorkspace(
    state: EditorUiState,
    renderer: CanvasRenderer,
    modifier: Modifier = Modifier,
    onSelectLayer: (String?) -> Unit,
    onDoubleTapText: () -> Unit,
    onCaptureGestureUndo: () -> Unit,
    onMoveSelectedLayer: (Float, Float) -> Unit,
    onUpdateSelectedLayer: ((LayerItem) -> LayerItem) -> Unit,
    onUpdateZoomPan: (Float, Float, Float) -> Unit,
    onUpdateGrid: ((GridConfig) -> GridConfig) -> Unit,
    onAppendDrawStroke: (List<PathPoint>) -> Unit,
    onAppendEraserOp: (EraserStrokeOp) -> Unit,
    onEyedropperSample: (Float, Float) -> Unit
) {
    val latestState by rememberUpdatedState(state)
    val density = LocalDensity.current

    // Live transient gesture preview state
    var liveStrokeCanvasPts by remember { mutableStateOf<List<Offset>>(emptyList()) }
    var activeLoupePos by remember { mutableStateOf<Offset?>(null) }
    var activeRotateReadout by remember { mutableStateOf<Float?>(null) }
    var lastTapTime by remember { mutableLongStateOf(0L) }
    var lastTapPos by remember { mutableStateOf(Offset.Zero) }

    // Pre-rendered filtered artboard bitmap when global post-filters are active
    val hasGlobalFilters = remember(state.project.globalFilters) {
        val g = state.project.globalFilters
        g.rotateDeg != 0f || g.vignetteEnabled || g.noiseEnabled || g.stripesEnabled ||
            g.brightness != 0f || g.contrast != 0f || g.hue != 0f || g.saturation != 0f
    }

    val filteredArtboardBitmap: Bitmap? = remember(state.project, state.renderVersion, hasGlobalFilters) {
        if (!hasGlobalFilters) null
        else {
            val maxDim = 2048
            val cw = state.project.canvasWidth.coerceAtLeast(1)
            val ch = state.project.canvasHeight.coerceAtLeast(1)
            val scale = min(maxDim.toFloat() / cw, maxDim.toFloat() / ch).coerceAtMost(1f)
            renderer.renderProjectToBitmap(
                state.project,
                (cw * scale).roundToInt().coerceAtLeast(64),
                (ch * scale).roundToInt().coerceAtLeast(64),
                showTransparentChecker = true
            )
        }
    }

    BoxWithConstraints(
        modifier = modifier
            .fillMaxSize()
            .clipToBounds()
            .background(PasteboardDark)
            .testTag("studio_canvas_workspace")
    ) {
        val viewW = constraints.maxWidth.toFloat().coerceAtLeast(1f)
        val viewH = constraints.maxHeight.toFloat().coerceAtLeast(1f)
        val projW = state.project.canvasWidth.toFloat().coerceAtLeast(1f)
        val projH = state.project.canvasHeight.toFloat().coerceAtLeast(1f)

        val paddingPx = with(density) { 28.dp.toPx() }
        val baseFitScale = min(
            (viewW - paddingPx * 2f).coerceAtLeast(64f) / projW,
            (viewH - paddingPx * 2f).coerceAtLeast(64f) / projH
        )
        val effectiveScale = baseFitScale * state.zoomScale
        val artW = projW * effectiveScale
        val artH = projH * effectiveScale
        val artLeft = (viewW - artW) / 2f + state.panX
        val artTop = (viewH - artH) / 2f + state.panY

        fun screenToCanvas(pt: Offset): Offset = Offset(
            (pt.x - artLeft) / effectiveScale,
            (pt.y - artTop) / effectiveScale
        )

        fun canvasToScreen(pt: Offset): Offset = Offset(
            artLeft + pt.x * effectiveScale,
            artTop + pt.y * effectiveScale
        )

        val cursorOffsetPx = with(density) { state.eraserBrush.cursorOffsetY.dp.toPx() }

        Canvas(
            modifier = Modifier
                .fillMaxSize()
                .pointerInput(viewW, viewH, projW, projH, state.zoomScale, state.panX, state.panY) {
                    awaitEachGesture {
                        val down = awaitFirstDown(requireUnconsumed = false)
                        val st = latestState
                        val downPos = down.position
                        val downCanvas = screenToCanvas(downPos)

                        // 1. Canvas Eyedropper mode
                        if (st.eyedropperActive) {
                            down.consume()
                            val nx = (downCanvas.x / projW).coerceIn(0f, 1f)
                            val ny = (downCanvas.y / projH).coerceIn(0f, 1f)
                            onEyedropperSample(nx, ny)
                            return@awaitEachGesture
                        }

                        var dragTarget = DragTarget.NONE
                        var activePinIndex = -1
                        var activeNodeIndex = -1
                        var activeGuideIndex = -1
                        var moved = false
                        var undoCaptured = false

                        val sel = st.selectedLayer
                        val handleHitR = with(density) { 30.dp.toPx() }

                        // Determine what the user grabbed
                        if (st.zoomLockEnabled) {
                            dragTarget = DragTarget.PAN_VIEWPORT
                        } else if (st.activeTool == ActiveTool.OBJ_DRAW) {
                            dragTarget = DragTarget.DRAW_STROKE
                            liveStrokeCanvasPts = listOf(downCanvas)
                        } else if (st.activeTool == ActiveTool.OBJ_ERASER && sel != null) {
                            dragTarget = DragTarget.ERASER_STROKE
                            val shifted = screenToCanvas(Offset(downPos.x, downPos.y - cursorOffsetPx))
                            liveStrokeCanvasPts = listOf(shifted)
                        } else if (st.grid.showGrid && st.grid.editMode) {
                            val hitH = st.grid.hLines.indexOfFirst { frac ->
                                abs(artTop + frac * artH - downPos.y) < handleHitR
                            }
                            val hitV = st.grid.vLines.indexOfFirst { frac ->
                                abs(artLeft + frac * artW - downPos.x) < handleHitR
                            }
                            if (hitH >= 0) {
                                dragTarget = DragTarget.GUIDE_H
                                activeGuideIndex = hitH
                            } else if (hitV >= 0) {
                                dragTarget = DragTarget.GUIDE_V
                                activeGuideIndex = hitV
                            }
                        } else if ((st.activeTool == ActiveTool.TEXT_PERSPECTIVE || st.activeTool == ActiveTool.OBJ_PERSPECTIVE) && sel != null) {
                            val pins = getPerspectiveScreenPoints(sel, ::canvasToScreen)
                            activePinIndex = pins.indexOfFirst { (it - downPos).getDistance() < handleHitR }
                            if (activePinIndex >= 0) {
                                dragTarget = DragTarget.PERSPECTIVE_PIN
                                activeLoupePos = downPos
                            }
                        } else if ((st.activeTool == ActiveTool.OBJ_BEZIER || st.activeTool == ActiveTool.TEXT_MASK || st.activeTool == ActiveTool.OBJ_MASK) && sel != null) {
                            val nodes = if (st.activeTool == ActiveTool.OBJ_BEZIER) sel.bezierConfig?.nodes.orEmpty() else sel.mask.nodes
                            val hit = hitTestBezierHandles(sel, nodes, downPos, handleHitR, ::canvasToScreen)
                            dragTarget = hit.first
                            activeNodeIndex = hit.second
                        }

                        // Standard Selection Handle / Layer Body Hit Testing
                        if (dragTarget == DragTarget.NONE && !st.zoomLockEnabled) {
                            if (sel != null && !sel.locked && !st.fullscreenPreview) {
                                val handles = computeSelectionHandles(sel, ::canvasToScreen)
                                when {
                                    (handles.scaleHandle - downPos).getDistance() < handleHitR -> dragTarget = DragTarget.SCALE_HANDLE
                                    (handles.rotateHandle - downPos).getDistance() < handleHitR -> dragTarget = DragTarget.ROTATE_HANDLE
                                    sel.type == LayerType.TEXT && (handles.widthHandle - downPos).getDistance() < handleHitR -> dragTarget = DragTarget.WIDTH_HANDLE
                                    isPointInLayer(sel, downCanvas) -> dragTarget = DragTarget.MOVE_LAYER
                                }
                            }
                        }

                        // Gesture loop
                        while (true) {
                            val event = awaitPointerEvent()
                            val activePointers = event.changes.filter { it.pressed }
                            if (activePointers.isEmpty()) break

                            // Two-finger gesture handling
                            if (activePointers.size >= 2) {
                                moved = true
                                val zoomChange = event.calculateZoom()
                                val panChange = event.calculatePan()
                                val rotChange = event.calculateRotation()
                                event.changes.forEach { if (it.positionChanged()) it.consume() }

                                val cur = latestState
                                if (cur.zoomLockEnabled) {
                                    onUpdateZoomPan(cur.zoomScale * zoomChange, cur.panX + panChange.x, cur.panY + panChange.y)
                                } else {
                                    val target = cur.selectedLayer
                                    if (target != null && !target.locked) {
                                        if (!undoCaptured) { onCaptureGestureUndo(); undoCaptured = true }
                                        onUpdateSelectedLayer { l ->
                                            l.copy(
                                                scaleX = (l.scaleX * zoomChange).coerceIn(0.15f, 6f),
                                                scaleY = (l.scaleY * zoomChange).coerceIn(0.15f, 6f),
                                                rotation = wrapAngleDeg(l.rotation + rotChange)
                                            )
                                        }
                                    }
                                }
                                continue
                            }

                            val change = activePointers.first()
                            val delta = change.position - change.previousPosition
                            if (delta.getDistance() > 1.5f) moved = true
                            if (!change.positionChanged()) continue
                            change.consume()

                            val cur = latestState
                            val curSel = cur.selectedLayer
                            val curCanvasPos = screenToCanvas(change.position)

                            when (dragTarget) {
                                DragTarget.PAN_VIEWPORT -> {
                                    onUpdateZoomPan(cur.zoomScale, cur.panX + delta.x, cur.panY + delta.y)
                                }
                                DragTarget.DRAW_STROKE -> {
                                    liveStrokeCanvasPts = liveStrokeCanvasPts + curCanvasPos
                                }
                                DragTarget.ERASER_STROKE -> {
                                    val shifted = screenToCanvas(Offset(change.position.x, change.position.y - cursorOffsetPx))
                                    liveStrokeCanvasPts = liveStrokeCanvasPts + shifted
                                }
                                DragTarget.GUIDE_H -> {
                                    val newFrac = ((change.position.y - artTop) / artH).coerceIn(0.02f, 0.98f)
                                    onUpdateGrid { g ->
                                        val list = g.hLines.toMutableList()
                                        if (activeGuideIndex in list.indices) list[activeGuideIndex] = newFrac
                                        g.copy(hLines = list)
                                    }
                                }
                                DragTarget.GUIDE_V -> {
                                    val newFrac = ((change.position.x - artLeft) / artW).coerceIn(0.02f, 0.98f)
                                    onUpdateGrid { g ->
                                        val list = g.vLines.toMutableList()
                                        if (activeGuideIndex in list.indices) list[activeGuideIndex] = newFrac
                                        g.copy(vLines = list)
                                    }
                                }
                                DragTarget.MOVE_LAYER -> {
                                    if (!undoCaptured) { onCaptureGestureUndo(); undoCaptured = true }
                                    onMoveSelectedLayer(delta.x / effectiveScale, delta.y / effectiveScale)
                                }
                                DragTarget.SCALE_HANDLE -> {
                                    if (curSel != null) {
                                        if (!undoCaptured) { onCaptureGestureUndo(); undoCaptured = true }
                                        val centerScreen = canvasToScreen(Offset(curSel.x, curSel.y))
                                        val prevDist = (change.previousPosition - centerScreen).getDistance().coerceAtLeast(10f)
                                        val newDist = (change.position - centerScreen).getDistance().coerceAtLeast(10f)
                                        val factor = (newDist / prevDist).coerceIn(0.85f, 1.18f)
                                        onUpdateSelectedLayer { l ->
                                            if (l.type == LayerType.TEXT && l.textConfig != null) {
                                                l.copy(
                                                    width = (l.width * factor).coerceIn(80f, 2200f),
                                                    height = (l.height * factor).coerceIn(50f, 1600f),
                                                    textConfig = l.textConfig.copy(fontSize = (l.textConfig.fontSize * factor).coerceIn(14f, 360f))
                                                )
                                            } else {
                                                l.copy(
                                                    scaleX = (l.scaleX * factor).coerceIn(0.15f, 6f),
                                                    scaleY = (l.scaleY * factor).coerceIn(0.15f, 6f)
                                                )
                                            }
                                        }
                                    }
                                }
                                DragTarget.WIDTH_HANDLE -> {
                                    if (curSel != null && curSel.type == LayerType.TEXT) {
                                        if (!undoCaptured) { onCaptureGestureUndo(); undoCaptured = true }
                                        val rad = Math.toRadians(-curSel.rotation.toDouble())
                                        val localDx = (delta.x * cos(rad) - delta.y * sin(rad)).toFloat() / effectiveScale
                                        onUpdateSelectedLayer { l ->
                                            l.copy(width = (l.width + localDx * 2f).coerceIn(100f, 2200f))
                                        }
                                    }
                                }
                                DragTarget.ROTATE_HANDLE -> {
                                    if (curSel != null) {
                                        if (!undoCaptured) { onCaptureGestureUndo(); undoCaptured = true }
                                        val centerScreen = canvasToScreen(Offset(curSel.x, curSel.y))
                                        val deg = Math.toDegrees(
                                            atan2((change.position.y - centerScreen.y).toDouble(), (change.position.x - centerScreen.x).toDouble())
                                        ).toFloat() - 90f
                                        val wrapped = wrapAngleDeg(deg)
                                        activeRotateReadout = wrapped
                                        onUpdateSelectedLayer { it.copy(rotation = wrapped) }
                                    }
                                }
                                DragTarget.PERSPECTIVE_PIN -> {
                                    if (curSel != null && activePinIndex in 0..3) {
                                        activeLoupePos = change.position
                                        val localNorm = canvasToLayerNormalized(curSel, curCanvasPos)
                                        val nx = localNorm.x.coerceIn(-0.4f, 1.4f)
                                        val ny = localNorm.y.coerceIn(-0.4f, 1.4f)
                                        onUpdateSelectedLayer { l ->
                                            val p = l.perspective.copy(enabled = true)
                                            val updated = when (activePinIndex) {
                                                0 -> p.copy(tlX = nx, tlY = ny)
                                                1 -> p.copy(trX = nx, trY = ny)
                                                2 -> p.copy(brX = nx, brY = ny)
                                                else -> p.copy(blX = nx, blY = ny)
                                            }
                                            l.copy(perspective = updated)
                                        }
                                    }
                                }
                                DragTarget.BEZIER_ANCHOR, DragTarget.BEZIER_IN_HANDLE, DragTarget.BEZIER_OUT_HANDLE -> {
                                    if (curSel != null && activeNodeIndex >= 0) {
                                        val localNorm = canvasToLayerNormalized(curSel, curCanvasPos)
                                        val isMask = cur.activeTool == ActiveTool.TEXT_MASK || cur.activeTool == ActiveTool.OBJ_MASK
                                        onUpdateSelectedLayer { l ->
                                            val list = (if (isMask) l.mask.nodes else l.bezierConfig?.nodes.orEmpty()).toMutableList()
                                            if (activeNodeIndex in list.indices) {
                                                val n = list[activeNodeIndex]
                                                list[activeNodeIndex] = when (dragTarget) {
                                                    DragTarget.BEZIER_ANCHOR -> n.copy(x = localNorm.x.coerceIn(-0.2f, 1.2f), y = localNorm.y.coerceIn(-0.2f, 1.2f))
                                                    DragTarget.BEZIER_IN_HANDLE -> n.copy(inDx = localNorm.x - n.x, inDy = localNorm.y - n.y)
                                                    else -> n.copy(outDx = localNorm.x - n.x, outDy = localNorm.y - n.y)
                                                }
                                            }
                                            if (isMask) l.copy(mask = l.mask.copy(enabled = true, nodes = list))
                                            else l.copy(bezierConfig = l.bezierConfig?.copy(nodes = list))
                                        }
                                    }
                                }
                                DragTarget.NONE -> Unit
                            }
                        }

                        // Gesture ended: commit Draw/Eraser strokes or handle Tap / Double-Tap
                        activeLoupePos = null
                        activeRotateReadout = null
                        val cur = latestState
                        if (dragTarget == DragTarget.DRAW_STROKE && liveStrokeCanvasPts.isNotEmpty()) {
                            val selDraw = cur.selectedLayer
                            if (selDraw != null) {
                                val normalized = liveStrokeCanvasPts.map { pt ->
                                    val n = canvasToLayerNormalized(selDraw, pt)
                                    PathPoint(n.x, n.y)
                                }
                                onAppendDrawStroke(normalized)
                            }
                            liveStrokeCanvasPts = emptyList()
                        } else if (dragTarget == DragTarget.ERASER_STROKE && liveStrokeCanvasPts.isNotEmpty()) {
                            val selTarget = cur.selectedLayer
                            if (selTarget != null) {
                                val normalized = liveStrokeCanvasPts.map { pt ->
                                    val n = canvasToLayerNormalized(selTarget, pt)
                                    PathPoint(n.x, n.y)
                                }
                                val eb = cur.eraserBrush
                                val opType = when (eb.mode) {
                                    EraserToolMode.BRUSH_ERASE -> EraserOpType.BRUSH_ERASE
                                    EraserToolMode.BRUSH_RESTORE -> EraserOpType.BRUSH_RESTORE
                                    EraserToolMode.RECT_ERASE -> if (eb.eraseOutside) EraserOpType.RECT_ERASE_OUT else EraserOpType.RECT_ERASE_IN
                                    EraserToolMode.CIRCLE_ERASE -> if (eb.eraseOutside) EraserOpType.CIRCLE_ERASE_OUT else EraserOpType.CIRCLE_ERASE_IN
                                    EraserToolMode.LASSO_ERASE -> if (eb.eraseOutside) EraserOpType.LASSO_ERASE_OUT else EraserOpType.LASSO_ERASE_IN
                                }
                                onAppendEraserOp(
                                    EraserStrokeOp(
                                        type = opType,
                                        points = normalized,
                                        brushSize = eb.brushSize,
                                        blurEdge = eb.blurEdge
                                    )
                                )
                            }
                            liveStrokeCanvasPts = emptyList()
                        } else if (!moved && !cur.zoomLockEnabled && cur.activeTool != ActiveTool.OBJ_DRAW && cur.activeTool != ActiveTool.OBJ_ERASER) {
                            // Hit test layers top-to-bottom
                            val hitLayer = cur.project.layers.asReversed().firstOrNull { l ->
                                l.visible && !l.locked && isPointInLayer(l, downCanvas)
                            }
                            val now = System.currentTimeMillis()
                            val isDoubleTap = (now - lastTapTime < 320L) && (downPos - lastTapPos).getDistance() < 48f
                            lastTapTime = now
                            lastTapPos = downPos

                            if (hitLayer != null) {
                                onSelectLayer(hitLayer.id)
                                if (isDoubleTap && hitLayer.type == LayerType.TEXT) {
                                    onDoubleTapText()
                                }
                            } else {
                                onSelectLayer(null)
                            }
                        }
                    }
                }
        ) {
            // 1. Subtle artboard drop shadow on charcoal pasteboard
            drawRect(
                color = Color.Black.copy(alpha = 0.45f),
                topLeft = Offset(artLeft + 6f, artTop + 8f),
                size = Size(artW, artH)
            )

            // 2. Render Project clipped strictly inside canvas artboard bounds
            if (filteredArtboardBitmap != null && !filteredArtboardBitmap.isRecycled) {
                drawImage(
                    image = filteredArtboardBitmap.asImageBitmap(),
                    dstOffset = IntOffset(artLeft.roundToInt(), artTop.roundToInt()),
                    dstSize = IntSize(artW.roundToInt().coerceAtLeast(1), artH.roundToInt().coerceAtLeast(1)),
                    filterQuality = FilterQuality.High
                )
            } else {
                drawIntoCanvas { composeCanvas ->
                    val nc = composeCanvas.nativeCanvas
                    nc.save()
                    nc.translate(artLeft, artTop)
                    nc.scale(effectiveScale, effectiveScale)
                    // Clip both background and all layers strictly inside the canvas artboard
                    nc.clipRect(0f, 0f, projW, projH)
                    renderer.renderBackground(nc, projW, projH, state.project.background, showTransparentChecker = true)
                    for (layer in state.project.layers) {
                        if (layer.visible) {
                            renderer.renderLayer(nc, layer, canvasScale = effectiveScale)
                        }
                    }
                    nc.restore()
                }
            }

            // 3. Artboard crisp boundary frame
            drawRect(
                color = Color.White.copy(alpha = 0.22f),
                topLeft = Offset(artLeft, artTop),
                size = Size(artW, artH),
                style = Stroke(width = 1.5f)
            )

            // 4. Grid & Guides Overlay
            if (state.grid.showGrid && !state.fullscreenPreview) {
                val guideColor = if (state.grid.editMode) GuideMagenta else Color.Cyan.copy(alpha = 0.55f)
                val dash = if (state.grid.editMode) null else PathEffect.dashPathEffect(floatArrayOf(10f, 8f))
                state.grid.hLines.forEach { frac ->
                    val y = artTop + frac * artH
                    drawLine(guideColor, Offset(artLeft, y), Offset(artLeft + artW, y), strokeWidth = if (state.grid.editMode) 3f else 1.5f, pathEffect = dash)
                    if (state.grid.editMode) {
                        drawCircle(GuideMagenta, radius = 9f, center = Offset(artLeft + 14f, y))
                    }
                }
                state.grid.vLines.forEach { frac ->
                    val x = artLeft + frac * artW
                    drawLine(guideColor, Offset(x, artTop), Offset(x, artTop + artH), strokeWidth = if (state.grid.editMode) 3f else 1.5f, pathEffect = dash)
                    if (state.grid.editMode) {
                        drawCircle(GuideMagenta, radius = 9f, center = Offset(x, artTop + 14f))
                    }
                }
            }

            // 5. Live Draw / Eraser stroke preview
            if (liveStrokeCanvasPts.isNotEmpty()) {
                val screenPts = liveStrokeCanvasPts.map(::canvasToScreen)
                if (state.activeTool == ActiveTool.OBJ_DRAW) {
                    val p = Path().apply {
                        moveTo(screenPts.first().x, screenPts.first().y)
                        for (i in 1 until screenPts.size) lineTo(screenPts[i].x, screenPts[i].y)
                    }
                    drawPath(
                        path = p,
                        color = if (state.drawBrush.isEraser) Color.White.copy(alpha = 0.5f) else Color(state.drawBrush.color),
                        style = Stroke(width = (state.drawBrush.penSize * effectiveScale).coerceAtLeast(3f))
                    )
                } else if (state.activeTool == ActiveTool.OBJ_ERASER) {
                    val tip = screenPts.last()
                    val brushR = (state.eraserBrush.brushSize * max(state.selectedLayer?.width ?: 200f, state.selectedLayer?.height ?: 200f) * effectiveScale / 2f).coerceAtLeast(8f)
                    when (state.eraserBrush.mode) {
                        EraserToolMode.BRUSH_ERASE, EraserToolMode.BRUSH_RESTORE -> {
                            val p = Path().apply {
                                moveTo(screenPts.first().x, screenPts.first().y)
                                for (i in 1 until screenPts.size) lineTo(screenPts[i].x, screenPts[i].y)
                            }
                            drawPath(p, color = if (state.eraserBrush.mode == EraserToolMode.BRUSH_RESTORE) SnapGreen.copy(alpha = 0.45f) else DangerRed.copy(alpha = 0.45f), style = Stroke(width = brushR * 2f))
                            // Offset Reticle Cursor
                            drawCircle(Color.White, radius = brushR, center = tip, style = Stroke(width = 2.5f))
                            drawCircle(DangerRed, radius = 4f, center = tip)
                        }
                        EraserToolMode.RECT_ERASE -> {
                            val a = screenPts.first(); val b = screenPts.last()
                            drawRect(
                                color = DangerRed.copy(alpha = 0.85f),
                                topLeft = Offset(min(a.x, b.x), min(a.y, b.y)),
                                size = Size(abs(b.x - a.x), abs(b.y - a.y)),
                                style = Stroke(width = 3f, pathEffect = PathEffect.dashPathEffect(floatArrayOf(12f, 8f)))
                            )
                        }
                        EraserToolMode.CIRCLE_ERASE -> {
                            val a = screenPts.first(); val b = screenPts.last()
                            drawOval(
                                color = DangerRed.copy(alpha = 0.85f),
                                topLeft = Offset(min(a.x, b.x), min(a.y, b.y)),
                                size = Size(abs(b.x - a.x), abs(b.y - a.y)),
                                style = Stroke(width = 3f, pathEffect = PathEffect.dashPathEffect(floatArrayOf(12f, 8f)))
                            )
                        }
                        EraserToolMode.LASSO_ERASE -> {
                            val p = Path().apply {
                                moveTo(screenPts.first().x, screenPts.first().y)
                                for (i in 1 until screenPts.size) lineTo(screenPts[i].x, screenPts[i].y)
                                close()
                            }
                            drawPath(p, color = DangerRed.copy(alpha = 0.85f), style = Stroke(width = 3f, pathEffect = PathEffect.dashPathEffect(floatArrayOf(12f, 8f))))
                        }
                    }
                }
            }

            // 6. Selected Layer Handles / Perspective Pins / Bezier Nodes
            val sel = state.selectedLayer
            if (sel != null && !state.fullscreenPreview) {
                when (state.activeTool) {
                    ActiveTool.TEXT_PERSPECTIVE, ActiveTool.OBJ_PERSPECTIVE -> {
                        drawPerspectiveOverlay(sel, ::canvasToScreen, activeLoupePos)
                    }
                    ActiveTool.OBJ_BEZIER, ActiveTool.TEXT_MASK, ActiveTool.OBJ_MASK -> {
                        val nodes = if (state.activeTool == ActiveTool.OBJ_BEZIER) sel.bezierConfig?.nodes.orEmpty() else sel.mask.nodes
                        drawBezierHandlesOverlay(sel, nodes, ::canvasToScreen)
                    }
                    ActiveTool.OBJ_DRAW, ActiveTool.OBJ_ERASER -> Unit
                    else -> {
                        drawSelectionBoxAndHandles(sel, ::canvasToScreen)
                    }
                }
            }
        }

        // Floating HUD badges (Zoom Lock indicator, Eyedropper prompt, Live Rotate readout)
        if (state.eyedropperActive) {
            Surface(
                modifier = Modifier.align(Alignment.TopCenter).padding(top = 12.dp),
                shape = RoundedCornerShape(20.dp),
                color = StudioBlue
            ) {
                Text(
                    "Eyedropper: Tap canvas to sample color",
                    color = Color.White,
                    style = MaterialTheme.typography.labelMedium,
                    modifier = Modifier.padding(horizontal = 14.dp, vertical = 6.dp)
                )
            }
        } else if (state.zoomLockEnabled) {
            Surface(
                modifier = Modifier.align(Alignment.TopCenter).padding(top = 10.dp),
                shape = RoundedCornerShape(16.dp),
                color = StudioBlue.copy(alpha = 0.92f)
            ) {
                Text(
                    "Zoom & Pan Mode Active (Object Drag Locked)",
                    color = Color.White,
                    style = MaterialTheme.typography.labelSmall,
                    modifier = Modifier.padding(horizontal = 12.dp, vertical = 5.dp)
                )
            }
        } else if (activeRotateReadout != null) {
            Surface(
                modifier = Modifier.align(Alignment.TopCenter).padding(top = 10.dp),
                shape = RoundedCornerShape(16.dp),
                color = Color.Black.copy(alpha = 0.78f)
            ) {
                Text(
                    "${activeRotateReadout!!.roundToInt()}°",
                    color = SelectionCyan,
                    style = MaterialTheme.typography.labelLarge.copy(fontFamily = JetBrainsMonoFamily),
                    modifier = Modifier.padding(horizontal = 12.dp, vertical = 4.dp)
                )
            }
        }
    }
}

private data class SelectionHandles(
    val corners: List<Offset>,
    val scaleHandle: Offset,
    val widthHandle: Offset,
    val rotateHandle: Offset,
    val bottomCenter: Offset
)

private fun computeSelectionHandles(layer: LayerItem, canvasToScreen: (Offset) -> Offset): SelectionHandles {
    val hw = layer.width * abs(layer.scaleX) / 2f
    val hh = layer.height * abs(layer.scaleY) / 2f
    val rad = Math.toRadians(layer.rotation.toDouble())
    val c = cos(rad).toFloat()
    val s = sin(rad).toFloat()

    fun localToScreen(lx: Float, ly: Float): Offset {
        val wx = layer.x + lx * c - ly * s
        val wy = layer.y + lx * s + ly * c
        return canvasToScreen(Offset(wx, wy))
    }

    val tl = localToScreen(-hw, -hh)
    val tr = localToScreen(hw, -hh)
    val br = localToScreen(hw, hh)
    val bl = localToScreen(-hw, hh)
    val rightMid = localToScreen(hw, 0f)
    val bottomMid = localToScreen(0f, hh)
    val rotOffset = 48f
    val rotDir = Offset(-s, c)
    val rotHandle = Offset(bottomMid.x + rotDir.x * rotOffset, bottomMid.y + rotDir.y * rotOffset)

    return SelectionHandles(
        corners = listOf(tl, tr, br, bl),
        scaleHandle = bl,
        widthHandle = rightMid,
        rotateHandle = rotHandle,
        bottomCenter = bottomMid
    )
}

private fun DrawScope.drawSelectionBoxAndHandles(layer: LayerItem, canvasToScreen: (Offset) -> Offset) {
    val h = computeSelectionHandles(layer, canvasToScreen)
    val boxColor = if (layer.locked) StudioAmberAccent else SelectionCyan
    val boxPath = Path().apply {
        moveTo(h.corners[0].x, h.corners[0].y)
        lineTo(h.corners[1].x, h.corners[1].y)
        lineTo(h.corners[2].x, h.corners[2].y)
        lineTo(h.corners[3].x, h.corners[3].y)
        close()
    }
    drawPath(
        path = boxPath,
        color = boxColor,
        style = Stroke(width = 2.5f, pathEffect = PathEffect.dashPathEffect(floatArrayOf(12f, 8f)))
    )

    if (layer.locked) return

    // Bottom-left Scale Handle (enlarged for finger & stylus accuracy)
    drawCircle(color = Color.White, radius = 17f, center = h.scaleHandle)
    drawCircle(color = StudioBlue, radius = 12.5f, center = h.scaleHandle)

    // Right-side Width-Wrap Pill (for Text layers)
    if (layer.type == LayerType.TEXT) {
        drawRoundRect(
            color = Color.White,
            topLeft = Offset(h.widthHandle.x - 8f, h.widthHandle.y - 20f),
            size = Size(16f, 40f),
            cornerRadius = CornerRadius(8f, 8f)
        )
        drawRoundRect(
            color = StudioBlue,
            topLeft = Offset(h.widthHandle.x - 5f, h.widthHandle.y - 16f),
            size = Size(10f, 32f),
            cornerRadius = CornerRadius(5f, 5f)
        )
    }

    // Bottom-center Rotate Handle + Stem
    drawLine(color = boxColor, start = h.bottomCenter, end = h.rotateHandle, strokeWidth = 2.5f)
    drawCircle(color = Color.White, radius = 17f, center = h.rotateHandle)
    drawCircle(color = StudioCyanAccent, radius = 12.5f, center = h.rotateHandle)
}

private fun getPerspectiveScreenPoints(layer: LayerItem, canvasToScreen: (Offset) -> Offset): List<Offset> {
    val p = layer.perspective
    return listOf(
        layerNormalizedToScreen(layer, p.tlX, p.tlY, canvasToScreen),
        layerNormalizedToScreen(layer, p.trX, p.trY, canvasToScreen),
        layerNormalizedToScreen(layer, p.brX, p.brY, canvasToScreen),
        layerNormalizedToScreen(layer, p.blX, p.blY, canvasToScreen)
    )
}

private fun DrawScope.drawPerspectiveOverlay(
    layer: LayerItem,
    canvasToScreen: (Offset) -> Offset,
    activeLoupePos: Offset?
) {
    val pts = getPerspectiveScreenPoints(layer, canvasToScreen)
    val quad = Path().apply {
        moveTo(pts[0].x, pts[0].y)
        lineTo(pts[1].x, pts[1].y)
        lineTo(pts[2].x, pts[2].y)
        lineTo(pts[3].x, pts[3].y)
        close()
    }
    drawPath(quad, color = StudioAmberAccent, style = Stroke(width = 3f))
    pts.forEach { pt ->
        drawCircle(Color.White, radius = 16f, center = pt)
        drawCircle(StudioAmberAccent, radius = 11f, center = pt)
    }
    // Magnification Loupe above active corner pin
    if (activeLoupePos != null) {
        val loupeCenter = Offset(activeLoupePos.x, (activeLoupePos.y - 110f).coerceAtLeast(64f))
        drawCircle(Color(0xEE1E1E1E), radius = 48f, center = loupeCenter)
        drawCircle(StudioAmberAccent, radius = 48f, center = loupeCenter, style = Stroke(width = 4f))
        // Crosshair inside loupe
        drawLine(SelectionCyan, Offset(loupeCenter.x - 20f, loupeCenter.y), Offset(loupeCenter.x + 20f, loupeCenter.y), strokeWidth = 2f)
        drawLine(SelectionCyan, Offset(loupeCenter.x, loupeCenter.y - 20f), Offset(loupeCenter.x, loupeCenter.y + 20f), strokeWidth = 2f)
    }
}

private fun hitTestBezierHandles(
    layer: LayerItem,
    nodes: List<BezierNode>,
    downPos: Offset,
    hitR: Float,
    canvasToScreen: (Offset) -> Offset
): Pair<DragTarget, Int> {
    nodes.forEachIndexed { idx, n ->
        val anchor = layerNormalizedToScreen(layer, n.x, n.y, canvasToScreen)
        if ((anchor - downPos).getDistance() < hitR) return DragTarget.BEZIER_ANCHOR to idx
        val inH = layerNormalizedToScreen(layer, n.x + n.inDx, n.y + n.inDy, canvasToScreen)
        if ((inH - downPos).getDistance() < hitR) return DragTarget.BEZIER_IN_HANDLE to idx
        val outH = layerNormalizedToScreen(layer, n.x + n.outDx, n.y + n.outDy, canvasToScreen)
        if ((outH - downPos).getDistance() < hitR) return DragTarget.BEZIER_OUT_HANDLE to idx
    }
    return DragTarget.NONE to -1
}

private fun DrawScope.drawBezierHandlesOverlay(
    layer: LayerItem,
    nodes: List<BezierNode>,
    canvasToScreen: (Offset) -> Offset
) {
    val dash = PathEffect.dashPathEffect(floatArrayOf(8f, 6f))
    nodes.forEach { n ->
        val anchor = layerNormalizedToScreen(layer, n.x, n.y, canvasToScreen)
        val inH = layerNormalizedToScreen(layer, n.x + n.inDx, n.y + n.inDy, canvasToScreen)
        val outH = layerNormalizedToScreen(layer, n.x + n.outDx, n.y + n.outDy, canvasToScreen)
        drawLine(StudioAmberAccent.copy(alpha = 0.8f), anchor, inH, strokeWidth = 2f, pathEffect = dash)
        drawLine(StudioAmberAccent.copy(alpha = 0.8f), anchor, outH, strokeWidth = 2f, pathEffect = dash)
        drawCircle(StudioAmberAccent, radius = 9f, center = inH)
        drawCircle(StudioAmberAccent, radius = 9f, center = outH)
        drawCircle(Color.White, radius = 13f, center = anchor)
        drawCircle(SelectionCyan, radius = 9f, center = anchor)
    }
}

private fun layerNormalizedToScreen(
    layer: LayerItem,
    nx: Float,
    ny: Float,
    canvasToScreen: (Offset) -> Offset
): Offset {
    val lx = (nx - 0.5f) * layer.width * layer.scaleX
    val ly = (ny - 0.5f) * layer.height * layer.scaleY
    val rad = Math.toRadians(layer.rotation.toDouble())
    val c = cos(rad).toFloat()
    val s = sin(rad).toFloat()
    val wx = layer.x + lx * c - ly * s
    val wy = layer.y + lx * s + ly * c
    return canvasToScreen(Offset(wx, wy))
}

private fun canvasToLayerNormalized(layer: LayerItem, canvasPt: Offset): Offset {
    val dx = canvasPt.x - layer.x
    val dy = canvasPt.y - layer.y
    val rad = Math.toRadians(-layer.rotation.toDouble())
    val c = cos(rad).toFloat()
    val s = sin(rad).toFloat()
    val lx = dx * c - dy * s
    val ly = dx * s + dy * c
    val w = (layer.width * layer.scaleX).coerceAtLeast(10f)
    val h = (layer.height * layer.scaleY).coerceAtLeast(10f)
    return Offset(lx / w + 0.5f, ly / h + 0.5f)
}

private fun isPointInLayer(layer: LayerItem, canvasPt: Offset): Boolean {
    val n = canvasToLayerNormalized(layer, canvasPt)
    return n.x in -0.08f..1.08f && n.y in -0.08f..1.08f
}

private fun wrapAngleDeg(deg: Float): Float {
    var a = deg % 360f
    if (a > 180f) a -= 360f
    if (a < -180f) a += 360f
    return a
}
