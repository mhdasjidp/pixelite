package com.example.ui.workspace

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.Redo
import androidx.compose.material.icons.automirrored.filled.Undo
import androidx.compose.material.icons.filled.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.data.BuiltInContent
import com.example.model.*
import com.example.ui.theme.DangerRed
import com.example.ui.theme.StudioBlue
import com.example.viewmodel.*
import kotlin.math.roundToInt

@Composable
fun ObjectInspectorContent(
    tool: ActiveTool,
    layer: LayerItem?,
    state: EditorUiState,
    onAddSticker: (String) -> Unit,
    onUpdateLayer: ((LayerItem) -> LayerItem) -> Unit,
    onRelativeAlign: (Int?, Int?) -> Unit,
    onOpenColorPicker: (Int, (Int) -> Unit) -> Unit,
    onOpenGradientBuilder: (GradientSpec, (GradientSpec) -> Unit) -> Unit,
    onPickTextureImage: () -> Unit,
    onUpdateDrawBrush: ((DrawBrushState) -> DrawBrushState) -> Unit,
    onUndoDrawStroke: () -> Unit,
    onClearDrawStrokes: () -> Unit,
    onUpdateEraserBrush: ((EraserBrushState) -> EraserBrushState) -> Unit,
    onUndoEraserOp: () -> Unit,
    onRedoEraserOp: () -> Unit,
    onToggleZoomLock: () -> Unit,
    onStartCanvasEyedropper: ((Int) -> Unit) -> Unit
) {
    Column(
        modifier = Modifier
            .fillMaxWidth()
            .verticalScroll(rememberScrollState())
            .padding(bottom = 12.dp)
    ) {
        when (tool) {
            ActiveTool.OBJ_STICKERS -> {
                var selectedCat by remember { mutableStateOf(BuiltInContent.stickerCategories.keys.first()) }
                Row(
                    modifier = Modifier.fillMaxWidth().horizontalScroll(rememberScrollState()).padding(horizontal = 12.dp, vertical = 4.dp),
                    horizontalArrangement = Arrangement.spacedBy(6.dp)
                ) {
                    BuiltInContent.stickerCategories.keys.forEach { cat ->
                        FilterChip(selected = selectedCat == cat, onClick = { selectedCat = cat }, label = { Text(cat) })
                    }
                }
                val emojis = BuiltInContent.stickerCategories[selectedCat].orEmpty()
                Row(
                    modifier = Modifier.fillMaxWidth().horizontalScroll(rememberScrollState()).padding(horizontal = 12.dp, vertical = 6.dp),
                    horizontalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    emojis.forEach { sym ->
                        Surface(
                            shape = RoundedCornerShape(10.dp),
                            color = MaterialTheme.colorScheme.surfaceVariant,
                            modifier = Modifier.size(48.dp).clickable { onAddSticker(sym) }
                        ) {
                            Box(contentAlignment = Alignment.Center) {
                                Text(sym, fontSize = 24.sp)
                            }
                        }
                    }
                }
            }

            ActiveTool.OBJ_SHAPES -> {
                val sc = layer?.shapeConfig ?: return
                Row(
                    modifier = Modifier.fillMaxWidth().horizontalScroll(rememberScrollState()).padding(horizontal = 12.dp, vertical = 6.dp),
                    horizontalArrangement = Arrangement.spacedBy(6.dp)
                ) {
                    ShapeKind.entries.forEach { kind ->
                        val label = kind.name.lowercase().replace('_', ' ').replaceFirstChar { it.uppercase() }
                        FilterChip(
                            selected = sc.shapeKind == kind,
                            onClick = { onUpdateLayer { it.copy(shapeConfig = sc.copy(shapeKind = kind), name = label) } },
                            label = { Text(label) }
                        )
                    }
                }
                if (sc.shapeKind == ShapeKind.ROUNDED_RECT || sc.shapeKind == ShapeKind.RECTANGLE) {
                    StudioSliderRow("Corner Radius", sc.cornerRadius, 0f..140f, "px") { r ->
                        onUpdateLayer { it.copy(shapeConfig = sc.copy(shapeKind = if (r > 0f) ShapeKind.ROUNDED_RECT else ShapeKind.RECTANGLE, cornerRadius = r)) }
                    }
                }
                StudioSliderRow("Opacity", layer.opacity * 100f, 0f..100f, "%") { p ->
                    onUpdateLayer { it.copy(opacity = p / 100f) }
                }
                ColorSpecSelector(
                    spec = sc.fill,
                    onSpecChange = { sp -> onUpdateLayer { it.copy(shapeConfig = sc.copy(fill = sp)) } },
                    onOpenColorPicker = onOpenColorPicker,
                    onOpenGradientBuilder = onOpenGradientBuilder
                )
                StrokeInspectorSection(
                    stroke = layer.stroke,
                    onChange = { st -> onUpdateLayer { it.copy(stroke = st) } },
                    onOpenColorPicker = onOpenColorPicker,
                    onOpenGradientBuilder = onOpenGradientBuilder
                )
                StudioSliderRow("Blur Edge", sc.blurEdge, 0f..40f, "px") { b ->
                    onUpdateLayer { it.copy(shapeConfig = sc.copy(blurEdge = b)) }
                }
            }

            ActiveTool.OBJ_DRAW -> {
                val b = state.drawBrush
                Row(
                    modifier = Modifier.fillMaxWidth().padding(horizontal = 12.dp, vertical = 4.dp),
                    horizontalArrangement = Arrangement.spacedBy(8.dp),
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    FilledTonalIconButton(onClick = onUndoDrawStroke, modifier = Modifier.size(40.dp)) {
                        Icon(Icons.AutoMirrored.Filled.Undo, contentDescription = "Undo stroke")
                    }
                    FilterChip(
                        selected = b.isEraser,
                        onClick = { onUpdateDrawBrush { it.copy(isEraser = !it.isEraser) } },
                        label = { Text("Eraser") }
                    )
                    FilterChip(
                        selected = state.zoomLockEnabled,
                        onClick = onToggleZoomLock,
                        label = { Text("Zoom") }
                    )
                    Spacer(Modifier.weight(1f))
                    OutlinedButton(onClick = onClearDrawStrokes, contentPadding = PaddingValues(horizontal = 10.dp, vertical = 4.dp)) {
                        Text("Clear")
                    }
                }
                if (!b.isEraser) {
                    SolidColorRow("Pen Color", b.color, { c -> onUpdateDrawBrush { it.copy(color = c) } }, onOpenColorPicker)
                }
                StudioSliderRow("Pen Size", b.penSize, 2f..80f, "px") { v -> onUpdateDrawBrush { it.copy(penSize = v) } }
                StudioSliderRow("Smoothness", b.smoothness * 100f, 0f..100f, "%") { v -> onUpdateDrawBrush { it.copy(smoothness = v / 100f) } }
                Row(
                    modifier = Modifier.fillMaxWidth().horizontalScroll(rememberScrollState()).padding(horizontal = 12.dp, vertical = 4.dp),
                    horizontalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    FilterChip(selected = b.fillInside, onClick = { onUpdateDrawBrush { it.copy(fillInside = !it.fillInside) } }, label = { Text("Fill Inside") })
                    FilterChip(selected = b.dashed, onClick = { onUpdateDrawBrush { it.copy(dashed = !it.dashed) } }, label = { Text("Dashed") })
                    FilterChip(selected = b.neonGlow, onClick = { onUpdateDrawBrush { it.copy(neonGlow = !it.neonGlow) } }, label = { Text("Neon Glow") })
                }
                StudioSliderRow("Blur Radius", b.blurRadius, 0f..35f, "px") { v -> onUpdateDrawBrush { it.copy(blurRadius = v) } }
            }

            ActiveTool.OBJ_BEZIER -> {
                val bz = layer?.bezierConfig ?: return
                Row(
                    modifier = Modifier.fillMaxWidth().horizontalScroll(rememberScrollState()).padding(horizontal = 12.dp, vertical = 4.dp),
                    horizontalArrangement = Arrangement.spacedBy(6.dp)
                ) {
                    FilledTonalButton(onClick = {
                        val n = BezierNode(0.5f, 0.5f, -0.08f, 0f, 0.08f, 0f)
                        onUpdateLayer { it.copy(bezierConfig = bz.copy(nodes = bz.nodes + n)) }
                    }) { Text("+ Node") }
                    if (bz.nodes.size > 2) {
                        OutlinedButton(onClick = {
                            onUpdateLayer { it.copy(bezierConfig = bz.copy(nodes = bz.nodes.dropLast(1))) }
                        }) { Text("- Node") }
                    }
                    FilterChip(selected = bz.closed, onClick = { onUpdateLayer { it.copy(bezierConfig = bz.copy(closed = !bz.closed)) } }, label = { Text(if (bz.closed) "Closed" else "Open") })
                    FilterChip(selected = bz.fillEnabled, onClick = { onUpdateLayer { it.copy(bezierConfig = bz.copy(fillEnabled = !bz.fillEnabled)) } }, label = { Text("Fill") })
                    OutlinedButton(onClick = { onUpdateLayer { it.copy(flipH = !it.flipH) } }) { Text("Flip H") }
                    OutlinedButton(onClick = { onUpdateLayer { it.copy(flipV = !it.flipV) } }) { Text("Flip V") }
                }
                if (bz.fillEnabled) {
                    ColorSpecSelector(
                        spec = bz.fill,
                        onSpecChange = { sp -> onUpdateLayer { it.copy(bezierConfig = bz.copy(fill = sp)) } },
                        onOpenColorPicker = onOpenColorPicker,
                        onOpenGradientBuilder = onOpenGradientBuilder
                    )
                }
                StrokeInspectorSection(
                    stroke = layer.stroke,
                    onChange = { st -> onUpdateLayer { it.copy(stroke = st) } },
                    onOpenColorPicker = onOpenColorPicker,
                    onOpenGradientBuilder = onOpenGradientBuilder
                )
            }

            ActiveTool.OBJ_ARROW -> {
                val ar = layer?.arrowConfig ?: return
                StudioSliderRow("Shaft Size", ar.shaftSize, 4f..80f, "px") { v ->
                    onUpdateLayer { it.copy(arrowConfig = ar.copy(shaftSize = v)) }
                }
                StudioSliderRow("Begin Head Size", ar.beginSize, 12f..120f, "px") { v ->
                    onUpdateLayer { it.copy(arrowConfig = ar.copy(beginSize = v)) }
                }
                Text("Begin Style", style = MaterialTheme.typography.labelSmall, modifier = Modifier.padding(horizontal = 12.dp))
                Row(
                    modifier = Modifier.fillMaxWidth().horizontalScroll(rememberScrollState()).padding(horizontal = 12.dp, vertical = 2.dp),
                    horizontalArrangement = Arrangement.spacedBy(6.dp)
                ) {
                    ArrowHeadStyle.entries.forEach { st ->
                        FilterChip(selected = ar.beginStyle == st, onClick = { onUpdateLayer { it.copy(arrowConfig = ar.copy(beginStyle = st)) } }, label = { Text(st.name.lowercase().replace('_', ' ')) })
                    }
                }
                StudioSliderRow("End Head Size", ar.endSize, 12f..120f, "px") { v ->
                    onUpdateLayer { it.copy(arrowConfig = ar.copy(endSize = v)) }
                }
                Text("End Style", style = MaterialTheme.typography.labelSmall, modifier = Modifier.padding(horizontal = 12.dp))
                Row(
                    modifier = Modifier.fillMaxWidth().horizontalScroll(rememberScrollState()).padding(horizontal = 12.dp, vertical = 2.dp),
                    horizontalArrangement = Arrangement.spacedBy(6.dp)
                ) {
                    ArrowHeadStyle.entries.forEach { st ->
                        FilterChip(selected = ar.endStyle == st, onClick = { onUpdateLayer { it.copy(arrowConfig = ar.copy(endStyle = st)) } }, label = { Text(st.name.lowercase().replace('_', ' ')) })
                    }
                }
                ColorSpecSelector(
                    spec = ar.fill,
                    onSpecChange = { sp -> onUpdateLayer { it.copy(arrowConfig = ar.copy(fill = sp)) } },
                    onOpenColorPicker = onOpenColorPicker,
                    onOpenGradientBuilder = onOpenGradientBuilder
                )
                StrokeInspectorSection(
                    stroke = layer.stroke,
                    onChange = { st -> onUpdateLayer { it.copy(stroke = st) } },
                    onOpenColorPicker = onOpenColorPicker,
                    onOpenGradientBuilder = onOpenGradientBuilder
                )
            }

            ActiveTool.OBJ_CROP -> {
                if (layer == null) return
                val curCrop = layer.imageConfig?.crop ?: layer.stickerConfig?.crop ?: CropRectConfig()
                fun updateCrop(next: CropRectConfig) {
                    onUpdateLayer { l ->
                        when (l.type) {
                            LayerType.IMAGE -> l.copy(imageConfig = l.imageConfig?.copy(crop = next))
                            LayerType.STICKER -> l.copy(stickerConfig = l.stickerConfig?.copy(crop = next))
                            else -> l
                        }
                    }
                }
                Row(
                    modifier = Modifier.fillMaxWidth().horizontalScroll(rememberScrollState()).padding(horizontal = 12.dp, vertical = 4.dp),
                    horizontalArrangement = Arrangement.spacedBy(6.dp)
                ) {
                    val ratios = listOf("Free" to null, "1:1" to 1f, "16:9" to (16f / 9f), "4:3" to (4f / 3f), "3:2" to 1.5f, "9:16" to (9f / 16f))
                    ratios.forEach { (label, ratio) ->
                        SuggestionChip(onClick = {
                            if (ratio == null) {
                                updateCrop(curCrop.copy(left = 0f, top = 0f, right = 1f, bottom = 1f))
                            } else {
                                val next = if (ratio >= 1f) {
                                    val h = (1f / ratio).coerceIn(0.2f, 1f)
                                    val m = (1f - h) / 2f
                                    curCrop.copy(left = 0f, right = 1f, top = m, bottom = 1f - m)
                                } else {
                                    val w = ratio.coerceIn(0.2f, 1f)
                                    val m = (1f - w) / 2f
                                    curCrop.copy(left = m, right = 1f - m, top = 0f, bottom = 1f)
                                }
                                updateCrop(next)
                            }
                        }, label = { Text(label) })
                    }
                }
                Row(
                    modifier = Modifier.fillMaxWidth().padding(horizontal = 12.dp, vertical = 4.dp),
                    horizontalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    FilterChip(selected = curCrop.circleCrop, onClick = { updateCrop(curCrop.copy(circleCrop = !curCrop.circleCrop)) }, label = { Text("Circle Crop") })
                    OutlinedButton(onClick = { updateCrop(curCrop.copy(rotationQuarter = (curCrop.rotationQuarter + 90) % 360)) }) { Text("90°") }
                    OutlinedButton(onClick = { onUpdateLayer { it.copy(flipH = !it.flipH) } }) { Text("Flip H") }
                    OutlinedButton(onClick = { onUpdateLayer { it.copy(flipV = !it.flipV) } }) { Text("Flip V") }
                }
                StudioSliderRow("Left Inset", curCrop.left * 100f, 0f..45f, "%") { v -> updateCrop(curCrop.copy(left = v / 100f)) }
                StudioSliderRow("Right Inset", (1f - curCrop.right) * 100f, 0f..45f, "%") { v -> updateCrop(curCrop.copy(right = 1f - v / 100f)) }
                StudioSliderRow("Top Inset", curCrop.top * 100f, 0f..45f, "%") { v -> updateCrop(curCrop.copy(top = v / 100f)) }
                StudioSliderRow("Bottom Inset", (1f - curCrop.bottom) * 100f, 0f..45f, "%") { v -> updateCrop(curCrop.copy(bottom = 1f - v / 100f)) }
            }

            ActiveTool.OBJ_POSITION -> {
                PositionPadControl { dx, dy -> onUpdateLayer { it.copy(x = it.x + dx, y = it.y + dy) } }
            }

            ActiveTool.OBJ_REL_SIZE -> {
                if (layer == null) return
                var lockRatio by remember { mutableStateOf(true) }
                val projW = state.project.canvasWidth.toFloat().coerceAtLeast(1f)
                val projH = state.project.canvasHeight.toFloat().coerceAtLeast(1f)
                val wPct = (layer.width * layer.scaleX / projW * 100f).coerceIn(5f, 150f)
                val hPct = (layer.height * layer.scaleY / projH * 100f).coerceIn(5f, 150f)

                StudioToggleRow("Lock Aspect Ratio", lockRatio) { lockRatio = it }
                StudioSliderRow("Width %", wPct, 5f..150f, "%") { newW ->
                    val ratio = newW / wPct.coerceAtLeast(1f)
                    onUpdateLayer { l ->
                        l.copy(
                            scaleX = (l.scaleX * ratio).coerceIn(0.1f, 6f),
                            scaleY = if (lockRatio) (l.scaleY * ratio).coerceIn(0.1f, 6f) else l.scaleY
                        )
                    }
                }
                if (!lockRatio) {
                    StudioSliderRow("Height %", hPct, 5f..150f, "%") { newH ->
                        val ratio = newH / hPct.coerceAtLeast(1f)
                        onUpdateLayer { l -> l.copy(scaleY = (l.scaleY * ratio).coerceIn(0.1f, 6f)) }
                    }
                }
            }

            ActiveTool.OBJ_REL_POSITION -> RelativePositionGrid(onAlign = onRelativeAlign)

            ActiveTool.OBJ_COLOR -> {
                if (layer == null) return
                when (layer.type) {
                    LayerType.SHAPE -> {
                        val sc = layer.shapeConfig ?: return
                        ColorSpecSelector(sc.fill, { sp -> onUpdateLayer { it.copy(shapeConfig = sc.copy(fill = sp)) } }, onOpenColorPicker, onOpenGradientBuilder)
                    }
                    LayerType.ARROW -> {
                        val ar = layer.arrowConfig ?: return
                        ColorSpecSelector(ar.fill, { sp -> onUpdateLayer { it.copy(arrowConfig = ar.copy(fill = sp)) } }, onOpenColorPicker, onOpenGradientBuilder)
                    }
                    LayerType.BEZIER -> {
                        val bz = layer.bezierConfig ?: return
                        ColorSpecSelector(bz.fill, { sp -> onUpdateLayer { it.copy(bezierConfig = bz.copy(fill = sp, fillEnabled = true)) } }, onOpenColorPicker, onOpenGradientBuilder)
                    }
                    LayerType.IMAGE -> {
                        val ic = layer.imageConfig ?: return
                        StudioToggleRow("Enable Color Tint", ic.tintEnabled) { en -> onUpdateLayer { it.copy(imageConfig = ic.copy(tintEnabled = en)) } }
                        if (ic.tintEnabled) {
                            ColorSpecSelector(ic.tintFill, { sp -> onUpdateLayer { it.copy(imageConfig = ic.copy(tintFill = sp)) } }, onOpenColorPicker, onOpenGradientBuilder)
                        }
                    }
                    LayerType.STICKER -> {
                        val stc = layer.stickerConfig ?: return
                        StudioToggleRow("Enable Color Tint", stc.tintEnabled) { en -> onUpdateLayer { it.copy(stickerConfig = stc.copy(tintEnabled = en)) } }
                        if (stc.tintEnabled) {
                            ColorSpecSelector(stc.fill, { sp -> onUpdateLayer { it.copy(stickerConfig = stc.copy(fill = sp)) } }, onOpenColorPicker, onOpenGradientBuilder)
                        }
                    }
                    else -> Unit
                }
            }

            ActiveTool.OBJ_TEXTURE -> {
                if (layer == null) return
                TextureInspectorSection(layer.texture, { t -> onUpdateLayer { it.copy(texture = t) } }, onPickTextureImage)
            }

            ActiveTool.OBJ_OPACITY -> {
                if (layer == null) return
                StudioSliderRow("Opacity", layer.opacity * 100f, 0f..100f, "%") { p -> onUpdateLayer { it.copy(opacity = p / 100f) } }
            }

            ActiveTool.OBJ_COLOR_FILTERS -> {
                if (layer == null) return
                val cf = when (layer.type) {
                    LayerType.IMAGE -> layer.imageConfig?.colorFilters
                    LayerType.STICKER -> layer.stickerConfig?.colorFilters
                    LayerType.DRAW -> layer.drawConfig?.colorFilters
                    LayerType.BEZIER -> layer.bezierConfig?.colorFilters
                    LayerType.ARROW -> layer.arrowConfig?.colorFilters
                    else -> null
                } ?: ColorFilterConfig()

                fun applyCf(next: ColorFilterConfig) {
                    onUpdateLayer { l ->
                        when (l.type) {
                            LayerType.IMAGE -> l.copy(imageConfig = l.imageConfig?.copy(colorFilters = next))
                            LayerType.STICKER -> l.copy(stickerConfig = l.stickerConfig?.copy(colorFilters = next))
                            LayerType.DRAW -> l.copy(drawConfig = l.drawConfig?.copy(colorFilters = next))
                            LayerType.BEZIER -> l.copy(bezierConfig = l.bezierConfig?.copy(colorFilters = next))
                            LayerType.ARROW -> l.copy(arrowConfig = l.arrowConfig?.copy(colorFilters = next))
                            else -> l
                        }
                    }
                }
                StudioSliderRow("Hue", cf.hue, -180f..180f, "°") { applyCf(cf.copy(hue = it)) }
                StudioSliderRow("Saturation", cf.saturation, -100f..100f, "%") { applyCf(cf.copy(saturation = it)) }
                StudioSliderRow("Brightness", cf.brightness, -100f..100f, "%") { applyCf(cf.copy(brightness = it)) }
                StudioSliderRow("Contrast", cf.contrast, -100f..100f, "%") { applyCf(cf.copy(contrast = it)) }
            }

            ActiveTool.OBJ_STROKE -> {
                if (layer == null) return
                StrokeInspectorSection(layer.stroke, { st -> onUpdateLayer { it.copy(stroke = st) } }, onOpenColorPicker, onOpenGradientBuilder)
            }

            ActiveTool.OBJ_ERASER -> {
                val eb = state.eraserBrush
                Row(
                    modifier = Modifier.fillMaxWidth().horizontalScroll(rememberScrollState()).padding(horizontal = 12.dp, vertical = 4.dp),
                    horizontalArrangement = Arrangement.spacedBy(6.dp),
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    FilledTonalIconButton(onClick = onUndoEraserOp, modifier = Modifier.size(38.dp)) {
                        Icon(Icons.AutoMirrored.Filled.Undo, contentDescription = "Undo erase")
                    }
                    FilledTonalIconButton(onClick = onRedoEraserOp, modifier = Modifier.size(38.dp)) {
                        Icon(Icons.AutoMirrored.Filled.Redo, contentDescription = "Redo erase")
                    }
                    FilterChip(selected = eb.mode == EraserToolMode.BRUSH_ERASE, onClick = { onUpdateEraserBrush { it.copy(mode = EraserToolMode.BRUSH_ERASE) } }, label = { Text("Erase") })
                    FilterChip(selected = eb.mode == EraserToolMode.BRUSH_RESTORE, onClick = { onUpdateEraserBrush { it.copy(mode = EraserToolMode.BRUSH_RESTORE) } }, label = { Text("Restore") })
                    FilterChip(selected = eb.mode == EraserToolMode.LASSO_ERASE, onClick = { onUpdateEraserBrush { it.copy(mode = EraserToolMode.LASSO_ERASE) } }, label = { Text("Lasso") })
                    FilterChip(selected = eb.mode == EraserToolMode.RECT_ERASE, onClick = { onUpdateEraserBrush { it.copy(mode = EraserToolMode.RECT_ERASE) } }, label = { Text("Rect") })
                    FilterChip(selected = eb.mode == EraserToolMode.CIRCLE_ERASE, onClick = { onUpdateEraserBrush { it.copy(mode = EraserToolMode.CIRCLE_ERASE) } }, label = { Text("Circle") })
                    FilterChip(selected = state.zoomLockEnabled, onClick = onToggleZoomLock, label = { Text("Zoom") })
                }
                if (eb.mode == EraserToolMode.LASSO_ERASE || eb.mode == EraserToolMode.RECT_ERASE || eb.mode == EraserToolMode.CIRCLE_ERASE) {
                    Row(modifier = Modifier.padding(horizontal = 12.dp, vertical = 2.dp), horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                        FilterChip(selected = !eb.eraseOutside, onClick = { onUpdateEraserBrush { it.copy(eraseOutside = false) } }, label = { Text("Erase Inside") })
                        FilterChip(selected = eb.eraseOutside, onClick = { onUpdateEraserBrush { it.copy(eraseOutside = true) } }, label = { Text("Erase Outside") })
                    }
                }
                StudioSliderRow("Brush Size", eb.brushSize * 100f, 1f..28f, "%") { v -> onUpdateEraserBrush { it.copy(brushSize = v / 100f) } }
                StudioSliderRow("Cursor Offset", eb.cursorOffsetY, 0f..110f, "dp") { v -> onUpdateEraserBrush { it.copy(cursorOffsetY = v) } }
                StudioSliderRow("Blur Edge", eb.blurEdge, 0f..25f, "px") { v -> onUpdateEraserBrush { it.copy(blurEdge = v) } }
            }

            ActiveTool.OBJ_MASK -> {
                if (layer == null) return
                BezierMaskInspectorSection(layer.mask) { m -> onUpdateLayer { it.copy(mask = m) } }
            }

            ActiveTool.OBJ_ERASE_COLOR -> {
                if (layer == null) return
                val keys = layer.imageConfig?.chromaKeys ?: layer.stickerConfig?.chromaKeys ?: emptyList()
                var activeKeyIdx by remember(keys.size) { mutableIntStateOf(keys.lastIndex.coerceAtLeast(0)) }

                fun saveKeys(next: List<ChromaKeyEntry>) {
                    onUpdateLayer { l ->
                        when (l.type) {
                            LayerType.IMAGE -> l.copy(imageConfig = l.imageConfig?.copy(chromaKeys = next))
                            LayerType.STICKER -> l.copy(stickerConfig = l.stickerConfig?.copy(chromaKeys = next))
                            else -> l
                        }
                    }
                }

                Row(
                    modifier = Modifier.fillMaxWidth().padding(horizontal = 12.dp, vertical = 6.dp),
                    horizontalArrangement = Arrangement.spacedBy(8.dp),
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    FilledTonalButton(onClick = {
                        val added = keys + ChromaKeyEntry()
                        saveKeys(added)
                        activeKeyIdx = added.lastIndex
                    }) {
                        Icon(Icons.Default.Add, contentDescription = null, modifier = Modifier.size(16.dp))
                        Spacer(Modifier.width(4.dp))
                        Text("Add Color Key")
                    }
                    if (keys.isNotEmpty()) {
                        OutlinedButton(onClick = {
                            onStartCanvasEyedropper { picked ->
                                val mut = keys.toMutableList()
                                val idx = activeKeyIdx.coerceIn(0, mut.lastIndex)
                                mut[idx] = mut[idx].copy(color = picked)
                                saveKeys(mut)
                            }
                        }) {
                            Icon(Icons.Default.Colorize, contentDescription = null, modifier = Modifier.size(16.dp))
                            Spacer(Modifier.width(4.dp))
                            Text("Eyedropper")
                        }
                    }
                }

                if (keys.isNotEmpty()) {
                    Row(
                        modifier = Modifier.fillMaxWidth().horizontalScroll(rememberScrollState()).padding(horizontal = 12.dp, vertical = 4.dp),
                        horizontalArrangement = Arrangement.spacedBy(8.dp)
                    ) {
                        keys.forEachIndexed { idx, k ->
                            InputChip(
                                selected = idx == activeKeyIdx,
                                onClick = { activeKeyIdx = idx },
                                label = { Text("Key ${idx + 1}") },
                                leadingIcon = {
                                    Box(Modifier.size(16.dp).clip(CircleShape).background(Color(k.color)).border(1.dp, Color.Gray, CircleShape))
                                },
                                trailingIcon = {
                                    Icon(
                                        Icons.Default.Close,
                                        contentDescription = "Remove key",
                                        modifier = Modifier.size(16.dp).clickable {
                                            saveKeys(keys.filterIndexed { i, _ -> i != idx })
                                        }
                                    )
                                }
                            )
                        }
                    }
                    val curKey = keys.getOrNull(activeKeyIdx) ?: keys.last()
                    val safeIdx = activeKeyIdx.coerceIn(0, keys.lastIndex)
                    StudioSliderRow("Tolerance", curKey.tolerance.toFloat(), 0f..70f, "") { v ->
                        val mut = keys.toMutableList()
                        mut[safeIdx] = curKey.copy(tolerance = v.roundToInt())
                        saveKeys(mut)
                    }
                    StudioSliderRow("Smooth Edges", curKey.smooth.toFloat(), 0f..5f, "") { v ->
                        val mut = keys.toMutableList()
                        mut[safeIdx] = curKey.copy(smooth = v.roundToInt())
                        saveKeys(mut)
                    }
                } else {
                    Text(
                        "Tap 'Add Color Key' to remove solid backgrounds cleanly (supports multiple colors).",
                        style = MaterialTheme.typography.bodySmall,
                        color = MaterialTheme.colorScheme.onSurfaceVariant,
                        modifier = Modifier.padding(horizontal = 12.dp, vertical = 4.dp)
                    )
                }
            }

            ActiveTool.OBJ_ROTATE -> {
                if (layer == null) return
                StudioSliderRow("Angle", layer.rotation, -180f..180f, "°") { v -> onUpdateLayer { it.copy(rotation = v) } }
            }

            ActiveTool.OBJ_3D_ROTATE -> {
                if (layer == null) return
                StudioSliderRow("X-Axis Rotation", layer.rot3dX, -60f..60f, "°") { v -> onUpdateLayer { it.copy(rot3dX = v) } }
                StudioSliderRow("Y-Axis Rotation", layer.rot3dY, -60f..60f, "°") { v -> onUpdateLayer { it.copy(rot3dY = v) } }
            }

            ActiveTool.OBJ_3D_SHAPE -> {
                if (layer == null) return
                Effect3DInspectorSection(layer.effect3d, { e -> onUpdateLayer { it.copy(effect3d = e) } }, onOpenColorPicker, onOpenGradientBuilder)
            }

            ActiveTool.OBJ_PERSPECTIVE -> {
                if (layer == null) return
                PerspectiveInspectorSection(layer.perspective) { p -> onUpdateLayer { it.copy(perspective = p) } }
            }

            ActiveTool.OBJ_SHADOW -> {
                if (layer == null) return
                ShadowInspectorSection(layer.shadow, { s -> onUpdateLayer { it.copy(shadow = s) } }, onOpenColorPicker)
            }

            ActiveTool.OBJ_INNER_SHADOW -> {
                if (layer == null) return
                InnerShadowInspectorSection(layer.innerShadow, { s -> onUpdateLayer { it.copy(innerShadow = s) } }, onOpenColorPicker)
            }

            ActiveTool.OBJ_EMBOSS -> {
                if (layer == null) return
                EmbossInspectorSection(layer.emboss) { e -> onUpdateLayer { it.copy(emboss = e) } }
            }

            else -> Unit
        }
    }
}
