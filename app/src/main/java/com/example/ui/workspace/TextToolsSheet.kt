package com.example.ui.workspace

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.FormatAlignLeft
import androidx.compose.material.icons.automirrored.filled.FormatAlignRight
import androidx.compose.material.icons.filled.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import com.example.data.BuiltInContent
import com.example.model.*
import com.example.ui.theme.DangerRed
import com.example.ui.theme.JetBrainsMonoFamily
import com.example.ui.theme.StudioBlue
import com.example.viewmodel.ActiveTool
import com.example.viewmodel.EditorUiState
import kotlin.math.roundToInt

@Composable
fun TextInspectorContent(
    tool: ActiveTool,
    layer: LayerItem,
    state: EditorUiState,
    onUpdateLayer: ((LayerItem) -> LayerItem) -> Unit,
    onRelativeAlign: (Int?, Int?) -> Unit,
    onOpenColorPicker: (Int, (Int) -> Unit) -> Unit,
    onOpenGradientBuilder: (GradientSpec, (GradientSpec) -> Unit) -> Unit,
    onPickTextureImage: () -> Unit,
    onImportCustomFont: () -> Unit,
    onRecordRecentFont: (String) -> Unit,
    onApplyStyle: (SavedTextStyle) -> Unit,
    onSaveCurrentStyle: (String) -> Unit,
    onDeleteSavedStyle: (String) -> Unit
) {
    val cfg = layer.textConfig ?: return

    Column(
        modifier = Modifier
            .fillMaxWidth()
            .verticalScroll(rememberScrollState())
            .padding(bottom = 12.dp)
    ) {
        when (tool) {
            ActiveTool.TEXT_STYLES -> {
                var styleName by remember { mutableStateOf("") }
                Row(
                    modifier = Modifier.fillMaxWidth().padding(horizontal = 12.dp, vertical = 6.dp),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    OutlinedTextField(
                        value = styleName,
                        onValueChange = { styleName = it },
                        placeholder = { Text("Save current as My Style...") },
                        singleLine = true,
                        modifier = Modifier.weight(1f)
                    )
                    Button(onClick = {
                        onSaveCurrentStyle(styleName.ifBlank { "Style ${state.savedStyles.size + 1}" })
                        styleName = ""
                    }) {
                        Text("Save")
                    }
                }
                if (state.savedStyles.isNotEmpty()) {
                    Text(
                        "My Styles",
                        style = MaterialTheme.typography.labelMedium,
                        color = MaterialTheme.colorScheme.onSurfaceVariant,
                        modifier = Modifier.padding(horizontal = 12.dp, vertical = 4.dp)
                    )
                    Row(
                        modifier = Modifier.fillMaxWidth().horizontalScroll(rememberScrollState()).padding(horizontal = 12.dp),
                        horizontalArrangement = Arrangement.spacedBy(8.dp)
                    ) {
                        state.savedStyles.forEach { st ->
                            InputChip(
                                selected = false,
                                onClick = { onApplyStyle(st) },
                                label = { Text(st.name) },
                                trailingIcon = {
                                    Icon(
                                        Icons.Default.Close,
                                        contentDescription = "Delete style",
                                        modifier = Modifier.size(16.dp).clickable { onDeleteSavedStyle(st.id) }
                                    )
                                }
                            )
                        }
                    }
                }
                Text(
                    "Built-in Presets",
                    style = MaterialTheme.typography.labelMedium,
                    color = MaterialTheme.colorScheme.onSurfaceVariant,
                    modifier = Modifier.padding(horizontal = 12.dp, vertical = 4.dp)
                )
                Row(
                    modifier = Modifier.fillMaxWidth().horizontalScroll(rememberScrollState()).padding(horizontal = 12.dp),
                    horizontalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    BuiltInContent.builtInTextStyles.forEach { st ->
                        SuggestionChip(onClick = { onApplyStyle(st) }, label = { Text(st.name) })
                    }
                }
            }

            ActiveTool.TEXT_EDIT -> {
                var allCaps by remember(cfg.text) { mutableStateOf(cfg.text == cfg.text.uppercase() && cfg.text.any { it.isLetter() }) }
                Row(
                    modifier = Modifier.fillMaxWidth().padding(horizontal = 12.dp, vertical = 4.dp),
                    horizontalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    OutlinedButton(onClick = {
                        onUpdateLayer { it.copy(textConfig = cfg.copy(text = "")) }
                    }) {
                        Icon(Icons.Default.ClearAll, contentDescription = null, modifier = Modifier.size(16.dp))
                        Spacer(Modifier.width(4.dp))
                        Text("Clear")
                    }
                    FilterChip(
                        selected = allCaps,
                        onClick = {
                            allCaps = !allCaps
                            val transformed = if (allCaps) cfg.text.uppercase() else cfg.text.lowercase().replaceFirstChar { it.uppercase() }
                            onUpdateLayer { it.copy(textConfig = cfg.copy(text = transformed)) }
                        },
                        label = { Text("TT All Caps") }
                    )
                }
                OutlinedTextField(
                    value = cfg.text,
                    onValueChange = { newText ->
                        onUpdateLayer { l ->
                            val cur = l.textConfig ?: return@onUpdateLayer l
                            val lineCount = (newText.count { it == '\n' } + 1).coerceAtLeast(1)
                            val minH = (lineCount * cur.fontSize * 1.5f).coerceIn(120f, 2400f)
                            l.copy(
                                name = newText.take(18).ifBlank { "Text" },
                                height = maxOf(l.height, minH),
                                textConfig = cur.copy(text = newText)
                            )
                        }
                    },
                    label = { Text("Multi-line Text") },
                    minLines = 3,
                    maxLines = 5,
                    modifier = Modifier.fillMaxWidth().padding(horizontal = 12.dp, vertical = 4.dp)
                )
            }

            ActiveTool.TEXT_POSITION -> {
                PositionPadControl { dx, dy ->
                    onUpdateLayer { it.copy(x = it.x + dx, y = it.y + dy) }
                }
            }

            ActiveTool.TEXT_REL_POSITION -> {
                RelativePositionGrid(onAlign = onRelativeAlign)
            }

            ActiveTool.TEXT_SIZE -> {
                StudioSliderRow(
                    label = "Font Size",
                    value = cfg.fontSize,
                    range = 14f..300f,
                    suffix = "px",
                    onValueChange = { sz ->
                        onUpdateLayer { l ->
                            val autoH = maxOf(l.height, sz * 1.45f)
                            l.copy(height = autoH, textConfig = cfg.copy(fontSize = sz))
                        }
                    }
                )
                StudioSliderRow(
                    label = "Box Width (Wrap)",
                    value = layer.width,
                    range = 120f..2000f,
                    suffix = "px",
                    step = 10f,
                    onValueChange = { w -> onUpdateLayer { it.copy(width = w) } }
                )
            }

            ActiveTool.TEXT_PADDING -> {
                StudioSliderRow("Left Padding", cfg.padLeft, 0f..140f, "px") { v ->
                    onUpdateLayer { it.copy(textConfig = cfg.copy(padLeft = v)) }
                }
                StudioSliderRow("Right Padding", cfg.padRight, 0f..140f, "px") { v ->
                    onUpdateLayer { it.copy(textConfig = cfg.copy(padRight = v)) }
                }
            }

            ActiveTool.TEXT_COLOR -> {
                val textLen = cfg.text.length.coerceAtLeast(1)
                var rangeStart by remember(layer.id, textLen) { mutableFloatStateOf(0f) }
                var rangeEnd by remember(layer.id, textLen) { mutableFloatStateOf(textLen.toFloat()) }
                val isPartial = rangeStart.roundToInt() > 0 || rangeEnd.roundToInt() < textLen

                ColorSpecSelector(
                    spec = cfg.fill,
                    onSpecChange = { newSpec ->
                        if (isPartial && !newSpec.isGradient) {
                            val r = TextStyleRange(
                                start = rangeStart.roundToInt().coerceIn(0, textLen),
                                end = rangeEnd.roundToInt().coerceIn(0, textLen),
                                color = newSpec.solidColor
                            )
                            onUpdateLayer { it.copy(textConfig = cfg.copy(ranges = cfg.ranges + r)) }
                        } else {
                            onUpdateLayer { it.copy(textConfig = cfg.copy(fill = newSpec, ranges = if (!isPartial) cfg.ranges.filter { r -> r.color == null } else cfg.ranges)) }
                        }
                    },
                    onOpenColorPicker = onOpenColorPicker,
                    onOpenGradientBuilder = onOpenGradientBuilder
                )
                CharacterRangePicker(
                    text = cfg.text,
                    start = rangeStart,
                    end = rangeEnd,
                    onRangeChange = { s, e -> rangeStart = s; rangeEnd = e },
                    onClearRanges = {
                        onUpdateLayer { it.copy(textConfig = cfg.copy(ranges = cfg.ranges.map { r -> r.copy(color = null) })) }
                    }
                )
            }

            ActiveTool.TEXT_TEXTURE -> {
                TextureInspectorSection(
                    texture = layer.texture,
                    onChange = { tex -> onUpdateLayer { it.copy(texture = tex) } },
                    onPickGallery = onPickTextureImage
                )
            }

            ActiveTool.TEXT_OPACITY -> {
                StudioSliderRow("Opacity", layer.opacity * 100f, 0f..100f, "%") { pct ->
                    onUpdateLayer { it.copy(opacity = (pct / 100f).coerceIn(0f, 1f)) }
                }
            }

            ActiveTool.TEXT_ROTATE -> {
                StudioSliderRow("Angle", layer.rotation, -180f..180f, "°") { deg ->
                    onUpdateLayer { it.copy(rotation = deg) }
                }
            }

            ActiveTool.TEXT_MASK -> {
                BezierMaskInspectorSection(
                    mask = layer.mask,
                    onChange = { m -> onUpdateLayer { it.copy(mask = m) } }
                )
            }

            ActiveTool.TEXT_FONT -> {
                var fontTab by remember { mutableIntStateOf(0) } // 0=Built-in, 1=My Fonts, 2=Recent
                var scriptFilter by remember { mutableStateOf("All") }
                val textLen = cfg.text.length.coerceAtLeast(1)
                var rangeStart by remember(layer.id, textLen) { mutableFloatStateOf(0f) }
                var rangeEnd by remember(layer.id, textLen) { mutableFloatStateOf(textLen.toFloat()) }
                val isPartial = rangeStart.roundToInt() > 0 || rangeEnd.roundToInt() < textLen

                fun applyFont(fontId: String) {
                    onRecordRecentFont(fontId)
                    if (isPartial) {
                        val r = TextStyleRange(rangeStart.roundToInt(), rangeEnd.roundToInt(), fontId = fontId)
                        onUpdateLayer { l ->
                            val cur = l.textConfig ?: return@onUpdateLayer l
                            l.copy(textConfig = cur.copy(ranges = cur.ranges + r))
                        }
                    } else {
                        onUpdateLayer { l ->
                            val cur = l.textConfig ?: return@onUpdateLayer l
                            val cleanedRanges = cur.ranges.mapNotNull { r ->
                                val cleared = r.copy(fontId = null)
                                if (cleared.color == null && cleared.bold == null && cleared.italic == null &&
                                    cleared.underline == null && cleared.fontId == null
                                ) null else cleared
                            }
                            l.copy(textConfig = cur.copy(fontId = fontId, ranges = cleanedRanges))
                        }
                    }
                }

                Row(
                    modifier = Modifier.fillMaxWidth().padding(horizontal = 12.dp, vertical = 4.dp),
                    horizontalArrangement = Arrangement.spacedBy(8.dp),
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    FilterChip(selected = fontTab == 0, onClick = { fontTab = 0 }, label = { Text("Fonts") })
                    FilterChip(selected = fontTab == 1, onClick = { fontTab = 1 }, label = { Text("My Fonts") })
                    FilterChip(selected = fontTab == 2, onClick = { fontTab = 2 }, label = { Text("Recent") })
                    Spacer(Modifier.weight(1f))
                    if (fontTab == 1) {
                        FilledTonalButton(
                            onClick = onImportCustomFont,
                            contentPadding = PaddingValues(horizontal = 10.dp, vertical = 2.dp),
                            modifier = Modifier.height(34.dp)
                        ) {
                            Icon(Icons.Default.UploadFile, contentDescription = null, modifier = Modifier.size(16.dp))
                            Spacer(Modifier.width(4.dp))
                            Text(".ttf/.otf/.zip", style = MaterialTheme.typography.labelSmall)
                        }
                    }
                }

                when (fontTab) {
                    0 -> {
                        Row(
                            modifier = Modifier.fillMaxWidth().horizontalScroll(rememberScrollState()).padding(horizontal = 12.dp, vertical = 2.dp),
                            horizontalArrangement = Arrangement.spacedBy(6.dp)
                        ) {
                            listOf("All", "Malayalam", "Arabic", "Latin").forEach { cat ->
                                FilterChip(
                                    selected = scriptFilter == cat,
                                    onClick = { scriptFilter = cat },
                                    label = { Text(cat, style = MaterialTheme.typography.labelSmall) }
                                )
                            }
                        }
                        val filteredFonts = remember(scriptFilter) {
                            if (scriptFilter == "All") BuiltInContent.builtInFonts
                            else BuiltInContent.builtInFonts.filter { it.category == scriptFilter }
                        }
                        Row(
                            modifier = Modifier.fillMaxWidth().horizontalScroll(rememberScrollState()).padding(horizontal = 12.dp, vertical = 4.dp),
                            horizontalArrangement = Arrangement.spacedBy(8.dp)
                        ) {
                            filteredFonts.forEach { f ->
                                val selected = cfg.fontId == f.id
                                FilterChip(
                                    selected = selected,
                                    onClick = { applyFont(f.id) },
                                    label = { Text(f.displayName) }
                                )
                            }
                        }
                    }
                    1 -> {
                        if (state.customFonts.isEmpty()) {
                            Text(
                                "Tap '.ttf/.otf/.zip' above to import custom Malayalam, Arabic, or Latin fonts into My Fonts.",
                                style = MaterialTheme.typography.bodySmall,
                                color = MaterialTheme.colorScheme.onSurfaceVariant,
                                modifier = Modifier.padding(horizontal = 12.dp, vertical = 8.dp)
                            )
                        } else {
                            Row(
                                modifier = Modifier.fillMaxWidth().horizontalScroll(rememberScrollState()).padding(horizontal = 12.dp, vertical = 4.dp),
                                horizontalArrangement = Arrangement.spacedBy(8.dp)
                            ) {
                                state.customFonts.forEach { cf ->
                                    FilterChip(
                                        selected = cfg.fontId == cf.id,
                                        onClick = { applyFont(cf.id) },
                                        label = { Text(cf.displayName) }
                                    )
                                }
                            }
                        }
                    }
                    2 -> {
                        if (state.recentFontIds.isEmpty()) {
                            Text(
                                "Recently used fonts will appear here.",
                                style = MaterialTheme.typography.bodySmall,
                                color = MaterialTheme.colorScheme.onSurfaceVariant,
                                modifier = Modifier.padding(horizontal = 12.dp, vertical = 8.dp)
                            )
                        } else {
                            Row(
                                modifier = Modifier.fillMaxWidth().horizontalScroll(rememberScrollState()).padding(horizontal = 12.dp, vertical = 4.dp),
                                horizontalArrangement = Arrangement.spacedBy(8.dp)
                            ) {
                                state.recentFontIds.forEach { fid ->
                                    val label = BuiltInContent.builtInFonts.firstOrNull { it.id == fid }?.displayName
                                        ?: state.customFonts.firstOrNull { it.id == fid }?.displayName
                                        ?: fid
                                    FilterChip(selected = cfg.fontId == fid, onClick = { applyFont(fid) }, label = { Text(label) })
                                }
                            }
                        }
                    }
                }

                CharacterRangePicker(
                    text = cfg.text,
                    start = rangeStart,
                    end = rangeEnd,
                    onRangeChange = { s, e -> rangeStart = s; rangeEnd = e },
                    onClearRanges = {
                        onUpdateLayer { l ->
                            val cur = l.textConfig ?: return@onUpdateLayer l
                            l.copy(textConfig = cur.copy(ranges = cur.ranges.map { r -> r.copy(fontId = null) }))
                        }
                    }
                )
            }

            ActiveTool.TEXT_STYLE -> {
                val textLen = cfg.text.length.coerceAtLeast(1)
                var rangeStart by remember(layer.id, textLen) { mutableFloatStateOf(0f) }
                var rangeEnd by remember(layer.id, textLen) { mutableFloatStateOf(textLen.toFloat()) }
                val isPartial = rangeStart.roundToInt() > 0 || rangeEnd.roundToInt() < textLen

                Row(
                    modifier = Modifier.fillMaxWidth().padding(horizontal = 12.dp, vertical = 6.dp),
                    horizontalArrangement = Arrangement.SpaceEvenly
                ) {
                    FilterChip(
                        selected = cfg.bold,
                        onClick = {
                            if (isPartial) {
                                val r = TextStyleRange(rangeStart.roundToInt(), rangeEnd.roundToInt(), bold = true)
                                onUpdateLayer { it.copy(textConfig = cfg.copy(ranges = cfg.ranges + r)) }
                            } else {
                                onUpdateLayer { it.copy(textConfig = cfg.copy(bold = !cfg.bold)) }
                            }
                        },
                        label = { Text("B", fontWeight = FontWeight.ExtraBold) }
                    )
                    FilterChip(
                        selected = cfg.italic,
                        onClick = {
                            if (isPartial) {
                                val r = TextStyleRange(rangeStart.roundToInt(), rangeEnd.roundToInt(), italic = true)
                                onUpdateLayer { it.copy(textConfig = cfg.copy(ranges = cfg.ranges + r)) }
                            } else {
                                onUpdateLayer { it.copy(textConfig = cfg.copy(italic = !cfg.italic)) }
                            }
                        },
                        label = { Text("I") }
                    )
                    FilterChip(
                        selected = cfg.underline,
                        onClick = {
                            if (isPartial) {
                                val r = TextStyleRange(rangeStart.roundToInt(), rangeEnd.roundToInt(), underline = true)
                                onUpdateLayer { it.copy(textConfig = cfg.copy(ranges = cfg.ranges + r)) }
                            } else {
                                onUpdateLayer { it.copy(textConfig = cfg.copy(underline = !cfg.underline)) }
                            }
                        },
                        label = { Text("U") }
                    )
                    OutlinedButton(onClick = {
                        onUpdateLayer { it.copy(textConfig = cfg.copy(bold = false, italic = false, underline = false, ranges = emptyList())) }
                    }) {
                        Text("Clear")
                    }
                }
                CharacterRangePicker(
                    text = cfg.text,
                    start = rangeStart,
                    end = rangeEnd,
                    onRangeChange = { s, e -> rangeStart = s; rangeEnd = e },
                    onClearRanges = {
                        onUpdateLayer { it.copy(textConfig = cfg.copy(ranges = emptyList())) }
                    }
                )
            }

            ActiveTool.TEXT_CURVE -> {
                StudioSliderRow("Bending", cfg.curve, -100f..100f, "%") { v ->
                    onUpdateLayer { it.copy(textConfig = cfg.copy(curve = v)) }
                }
            }

            ActiveTool.TEXT_BACKGROUND -> {
                val bg = cfg.background
                StudioToggleRow("Enable Background", bg.enabled) { en ->
                    onUpdateLayer { it.copy(textConfig = cfg.copy(background = bg.copy(enabled = en))) }
                }
                if (bg.enabled) {
                    ColorSpecSelector(
                        spec = bg.fill,
                        onSpecChange = { sp -> onUpdateLayer { it.copy(textConfig = cfg.copy(background = bg.copy(fill = sp))) } },
                        onOpenColorPicker = onOpenColorPicker,
                        onOpenGradientBuilder = onOpenGradientBuilder
                    )
                    StudioSliderRow("Left Pad", bg.padLeft, 0f..120f, "px") { v ->
                        onUpdateLayer { it.copy(textConfig = cfg.copy(background = bg.copy(padLeft = v))) }
                    }
                    StudioSliderRow("Right Pad", bg.padRight, 0f..120f, "px") { v ->
                        onUpdateLayer { it.copy(textConfig = cfg.copy(background = bg.copy(padRight = v))) }
                    }
                    StudioSliderRow("Top Pad", bg.padTop, 0f..120f, "px") { v ->
                        onUpdateLayer { it.copy(textConfig = cfg.copy(background = bg.copy(padTop = v))) }
                    }
                    StudioSliderRow("Bottom Pad", bg.padBottom, 0f..120f, "px") { v ->
                        onUpdateLayer { it.copy(textConfig = cfg.copy(background = bg.copy(padBottom = v))) }
                    }
                    StudioSliderRow("Corner Radius", bg.cornerRadius, 0f..100f, "px") { v ->
                        onUpdateLayer { it.copy(textConfig = cfg.copy(background = bg.copy(cornerRadius = v))) }
                    }
                }
            }

            ActiveTool.TEXT_ALIGN -> {
                Row(
                    modifier = Modifier.fillMaxWidth().padding(12.dp),
                    horizontalArrangement = Arrangement.SpaceEvenly
                ) {
                    val modes = listOf(
                        TextAlignMode.LEFT to Icons.AutoMirrored.Filled.FormatAlignLeft,
                        TextAlignMode.CENTER to Icons.Default.FormatAlignCenter,
                        TextAlignMode.RIGHT to Icons.AutoMirrored.Filled.FormatAlignRight,
                        TextAlignMode.JUSTIFY to Icons.Default.FormatAlignJustify
                    )
                    modes.forEach { (mode, icon) ->
                        FilledTonalIconToggleButton(
                            checked = cfg.align == mode,
                            onCheckedChange = { onUpdateLayer { it.copy(textConfig = cfg.copy(align = mode)) } },
                            modifier = Modifier.size(48.dp)
                        ) {
                            Icon(icon, contentDescription = mode.name)
                        }
                    }
                }
            }

            ActiveTool.TEXT_SPACING -> {
                StudioSliderRow("Letter Spacing", cfg.letterSpacing, -10f..40f, "px") { v ->
                    onUpdateLayer { it.copy(textConfig = cfg.copy(letterSpacing = v)) }
                }
                StudioSliderRow("Word Spacing", cfg.wordSpacing, -10f..60f, "px") { v ->
                    onUpdateLayer { it.copy(textConfig = cfg.copy(wordSpacing = v)) }
                }
            }

            ActiveTool.TEXT_LINE_SPACING -> {
                StudioSliderRow("Line Spacing", cfg.lineSpacing, -30f..80f, "px") { v ->
                    onUpdateLayer { it.copy(textConfig = cfg.copy(lineSpacing = v)) }
                }
            }

            ActiveTool.TEXT_STROKE -> {
                StrokeInspectorSection(
                    stroke = layer.stroke,
                    onChange = { s -> onUpdateLayer { it.copy(stroke = s) } },
                    onOpenColorPicker = onOpenColorPicker,
                    onOpenGradientBuilder = onOpenGradientBuilder
                )
            }

            ActiveTool.TEXT_SHADOW -> {
                ShadowInspectorSection(
                    shadow = layer.shadow,
                    onChange = { s -> onUpdateLayer { it.copy(shadow = s) } },
                    onOpenColorPicker = onOpenColorPicker
                )
            }

            ActiveTool.TEXT_INNER_SHADOW -> {
                InnerShadowInspectorSection(
                    inner = layer.innerShadow,
                    onChange = { s -> onUpdateLayer { it.copy(innerShadow = s) } },
                    onOpenColorPicker = onOpenColorPicker
                )
            }

            ActiveTool.TEXT_EMBOSS -> {
                EmbossInspectorSection(
                    emboss = layer.emboss,
                    onChange = { e -> onUpdateLayer { it.copy(emboss = e) } }
                )
            }

            ActiveTool.TEXT_PERSPECTIVE -> {
                PerspectiveInspectorSection(
                    pins = layer.perspective,
                    onChange = { p -> onUpdateLayer { it.copy(perspective = p) } }
                )
            }

            ActiveTool.TEXT_3D_ROTATE -> {
                StudioSliderRow("X-Axis Rotation", layer.rot3dX, -60f..60f, "°") { v ->
                    onUpdateLayer { it.copy(rot3dX = v) }
                }
                StudioSliderRow("Y-Axis Rotation", layer.rot3dY, -60f..60f, "°") { v ->
                    onUpdateLayer { it.copy(rot3dY = v) }
                }
            }

            ActiveTool.TEXT_3D_TEXT -> {
                Effect3DInspectorSection(
                    effect = layer.effect3d,
                    onChange = { e -> onUpdateLayer { it.copy(effect3d = e) } },
                    onOpenColorPicker = onOpenColorPicker,
                    onOpenGradientBuilder = onOpenGradientBuilder
                )
            }

            ActiveTool.TEXT_3D_SHADOW -> {
                val s3 = layer.shadow3d
                StudioToggleRow("Enable 3D Shadow", s3.enabled) { en ->
                    onUpdateLayer { it.copy(shadow3d = s3.copy(enabled = en)) }
                }
                if (s3.enabled) {
                    SolidColorRow("Shadow Color", s3.color, { c -> onUpdateLayer { it.copy(shadow3d = s3.copy(color = c)) } }, onOpenColorPicker)
                    StudioSliderRow("Opacity", s3.opacity * 100f, 0f..100f, "%") { v ->
                        onUpdateLayer { it.copy(shadow3d = s3.copy(opacity = v / 100f)) }
                    }
                    StudioSliderRow("Blur", s3.blur, 0f..60f, "px") { v ->
                        onUpdateLayer { it.copy(shadow3d = s3.copy(blur = v)) }
                    }
                    StudioSliderRow("Expand", s3.expand * 100f, 50f..200f, "%") { v ->
                        onUpdateLayer { it.copy(shadow3d = s3.copy(expand = v / 100f)) }
                    }
                }
            }

            ActiveTool.TEXT_REFLECTION -> {
                val r = layer.reflection
                StudioToggleRow("Enable Reflection", r.enabled) { en ->
                    onUpdateLayer { it.copy(reflection = r.copy(enabled = en)) }
                }
                if (r.enabled) {
                    StudioSliderRow("Vertical Offset", r.verticalOffset, -60f..120f, "px") { v ->
                        onUpdateLayer { it.copy(reflection = r.copy(verticalOffset = v)) }
                    }
                }
            }

            else -> Unit
        }
    }
}

@Composable
private fun CharacterRangePicker(
    text: String,
    start: Float,
    end: Float,
    onRangeChange: (Float, Float) -> Unit,
    onClearRanges: () -> Unit
) {
    val len = text.length.coerceAtLeast(1)
    val sIdx = start.roundToInt().coerceIn(0, len)
    val eIdx = end.roundToInt().coerceIn(sIdx, len)
    val preview = if (text.isNotEmpty() && sIdx < eIdx) text.substring(sIdx, eIdx) else "(All)"

    Column(
        modifier = Modifier
            .fillMaxWidth()
            .padding(horizontal = 12.dp, vertical = 4.dp)
            .clip(RoundedCornerShape(8.dp))
            .background(MaterialTheme.colorScheme.surfaceVariant.copy(alpha = 0.6f))
            .padding(8.dp)
    ) {
        Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.SpaceBetween, modifier = Modifier.fillMaxWidth()) {
            Text(
                text = "Selection [$sIdx..$eIdx]: \"$preview\"",
                style = MaterialTheme.typography.labelSmall.copy(fontFamily = JetBrainsMonoFamily),
                color = MaterialTheme.colorScheme.onSurface,
                maxLines = 1,
                overflow = TextOverflow.Ellipsis,
                modifier = Modifier.weight(1f)
            )
            TextButton(onClick = { onRangeChange(0f, len.toFloat()); onClearRanges() }, contentPadding = PaddingValues(horizontal = 6.dp, vertical = 0.dp)) {
                Text("Reset", style = MaterialTheme.typography.labelSmall)
            }
        }
        if (len > 1) {
            RangeSlider(
                value = start.coerceIn(0f, len.toFloat())..end.coerceIn(start.coerceIn(0f, len.toFloat()), len.toFloat()),
                onValueChange = { r -> onRangeChange(r.start, r.endInclusive) },
                valueRange = 0f..len.toFloat(),
                modifier = Modifier.height(28.dp)
            )
        }
    }
}

// --- Shared Effect Inspector Sections (reused by both Text & Object inspectors!) ---

@Composable
fun TextureInspectorSection(
    texture: TextureConfig,
    onChange: (TextureConfig) -> Unit,
    onPickGallery: () -> Unit
) {
    StudioToggleRow("Enable Texture", texture.enabled) { en ->
        onChange(texture.copy(enabled = en, sourcePath = texture.sourcePath ?: "img_tex_marble"))
    }
    Row(
        modifier = Modifier.fillMaxWidth().padding(horizontal = 12.dp, vertical = 4.dp),
        horizontalArrangement = Arrangement.spacedBy(8.dp)
    ) {
        FilledTonalButton(onClick = onPickGallery) {
            Icon(Icons.Default.PhotoLibrary, contentDescription = null, modifier = Modifier.size(16.dp))
            Spacer(Modifier.width(6.dp))
            Text("From Gallery")
        }
        if (texture.enabled) {
            OutlinedButton(onClick = { onChange(texture.copy(enabled = false, sourcePath = null)) }) {
                Text("Remove")
            }
        }
    }
    Row(
        modifier = Modifier.fillMaxWidth().horizontalScroll(rememberScrollState()).padding(horizontal = 12.dp, vertical = 4.dp),
        horizontalArrangement = Arrangement.spacedBy(8.dp)
    ) {
        BuiltInContent.builtInTextures.forEach { t ->
            FilterChip(
                selected = texture.sourcePath == t.resKey && texture.enabled,
                onClick = { onChange(texture.copy(enabled = true, sourcePath = t.resKey)) },
                label = { Text(t.label) }
            )
        }
    }
    if (texture.enabled) {
        StudioToggleRow("Maintain Aspect Ratio", texture.maintainRatio) { onChange(texture.copy(maintainRatio = it)) }
        StudioSliderRow("Scale", texture.scale * 100f, 25f..300f, "%") { onChange(texture.copy(scale = it / 100f)) }
    }
}

@Composable
fun StrokeInspectorSection(
    stroke: StrokeConfig,
    onChange: (StrokeConfig) -> Unit,
    onOpenColorPicker: (Int, (Int) -> Unit) -> Unit,
    onOpenGradientBuilder: (GradientSpec, (GradientSpec) -> Unit) -> Unit
) {
    StudioToggleRow("Enable Stroke", stroke.enabled) { onChange(stroke.copy(enabled = it)) }
    if (stroke.enabled) {
        ColorSpecSelector(
            spec = stroke.fill,
            onSpecChange = { onChange(stroke.copy(fill = it)) },
            onOpenColorPicker = onOpenColorPicker,
            onOpenGradientBuilder = onOpenGradientBuilder
        )
        StudioSliderRow("Stroke Width", stroke.width, 1f..40f, "px") { onChange(stroke.copy(width = it)) }
        StudioSliderRow("Stroke Opacity", stroke.opacity * 100f, 0f..100f, "%") { onChange(stroke.copy(opacity = it / 100f)) }
    }
}

@Composable
fun ShadowInspectorSection(
    shadow: ShadowConfig,
    onChange: (ShadowConfig) -> Unit,
    onOpenColorPicker: (Int, (Int) -> Unit) -> Unit
) {
    StudioToggleRow("Enable Shadow", shadow.enabled) { onChange(shadow.copy(enabled = it)) }
    if (shadow.enabled) {
        SolidColorRow("Shadow Color", shadow.color, { onChange(shadow.copy(color = it)) }, onOpenColorPicker)
        StudioSliderRow("Opacity", shadow.opacity * 100f, 0f..100f, "%") { onChange(shadow.copy(opacity = it / 100f)) }
        StudioSliderRow("Blur Radius", shadow.blurRadius, 0f..60f, "px") { onChange(shadow.copy(blurRadius = it)) }
        StudioToggleRow("Outer Glow", shadow.outerGlow) { onChange(shadow.copy(outerGlow = it)) }
        if (!shadow.outerGlow) {
            StudioSliderRow("Offset X", shadow.offsetX, -60f..60f, "px") { onChange(shadow.copy(offsetX = it)) }
            StudioSliderRow("Offset Y", shadow.offsetY, -60f..60f, "px") { onChange(shadow.copy(offsetY = it)) }
        }
    }
}

@Composable
fun InnerShadowInspectorSection(
    inner: InnerShadowConfig,
    onChange: (InnerShadowConfig) -> Unit,
    onOpenColorPicker: (Int, (Int) -> Unit) -> Unit
) {
    StudioToggleRow("Enable Inner Shadow", inner.enabled) { onChange(inner.copy(enabled = it)) }
    if (inner.enabled) {
        SolidColorRow("Color", inner.color, { onChange(inner.copy(color = it)) }, onOpenColorPicker)
        StudioSliderRow("Blur Radius", inner.blurRadius, 0f..40f, "px") { onChange(inner.copy(blurRadius = it)) }
        StudioSliderRow("Offset X", inner.offsetX, -40f..40f, "px") { onChange(inner.copy(offsetX = it)) }
        StudioSliderRow("Offset Y", inner.offsetY, -40f..40f, "px") { onChange(inner.copy(offsetY = it)) }
    }
}

@Composable
fun EmbossInspectorSection(
    emboss: EmbossConfig,
    onChange: (EmbossConfig) -> Unit
) {
    StudioToggleRow("Enable Emboss", emboss.enabled) { onChange(emboss.copy(enabled = it)) }
    if (emboss.enabled) {
        AngleDialControl("Light Angle", emboss.lightAngle) { onChange(emboss.copy(lightAngle = it)) }
        StudioSliderRow("Intensity", emboss.intensity * 100f, 0f..100f, "%") { onChange(emboss.copy(intensity = it / 100f)) }
        StudioSliderRow("Ambient Light", emboss.ambient * 100f, 0f..100f, "%") { onChange(emboss.copy(ambient = it / 100f)) }
        StudioSliderRow("Specular Hardness", emboss.specular * 100f, 0f..100f, "%") { onChange(emboss.copy(specular = it / 100f)) }
        StudioSliderRow("Bevel", emboss.bevel, 1f..20f, "px") { onChange(emboss.copy(bevel = it)) }
    }
}

@Composable
fun PerspectiveInspectorSection(
    pins: PerspectivePins,
    onChange: (PerspectivePins) -> Unit
) {
    StudioToggleRow("Enable Perspective Warp", pins.enabled) { onChange(pins.copy(enabled = it)) }
    Text(
        "Drag the 4 amber corner pins directly on the canvas (with live magnification loupe).",
        style = MaterialTheme.typography.bodySmall,
        color = MaterialTheme.colorScheme.onSurfaceVariant,
        modifier = Modifier.padding(horizontal = 12.dp, vertical = 4.dp)
    )
    Row(
        modifier = Modifier.fillMaxWidth().padding(horizontal = 12.dp, vertical = 4.dp),
        horizontalArrangement = Arrangement.spacedBy(8.dp)
    ) {
        OutlinedButton(onClick = { onChange(PerspectivePins(enabled = true)) }) {
            Text("Reset Pins")
        }
        FilledTonalButton(onClick = {
            onChange(PerspectivePins(enabled = true, tlX = 0.14f, tlY = 0.08f, trX = 0.86f, trY = 0.08f, brX = 1f, brY = 1f, blX = 0f, blY = 1f))
        }) {
            Text("Tilt Back")
        }
        FilledTonalButton(onClick = {
            onChange(PerspectivePins(enabled = true, tlX = 0f, tlY = 0.14f, trX = 1f, trY = 0f, brX = 1f, brY = 1f, blX = 0f, blY = 0.86f))
        }) {
            Text("Slant Side")
        }
    }
}

@Composable
fun BezierMaskInspectorSection(
    mask: MaskConfig,
    onChange: (MaskConfig) -> Unit
) {
    StudioToggleRow("Enable Bezier Mask", mask.enabled) { onChange(mask.copy(enabled = it)) }
    Row(
        modifier = Modifier.fillMaxWidth().padding(horizontal = 12.dp, vertical = 4.dp),
        horizontalArrangement = Arrangement.spacedBy(8.dp)
    ) {
        FilterChip(selected = !mask.modeOut, onClick = { onChange(mask.copy(enabled = true, modeOut = false)) }, label = { Text("Mask In") })
        FilterChip(selected = mask.modeOut, onClick = { onChange(mask.copy(enabled = true, modeOut = true)) }, label = { Text("Mask Out") })
        Spacer(Modifier.weight(1f))
        FilledTonalButton(
            onClick = {
                val n = BezierNode(0.5f, 0.5f, -0.08f, 0f, 0.08f, 0f)
                onChange(mask.copy(enabled = true, nodes = mask.nodes + n))
            },
            contentPadding = PaddingValues(horizontal = 10.dp, vertical = 2.dp),
            modifier = Modifier.height(34.dp)
        ) { Text("+ Node", style = MaterialTheme.typography.labelSmall) }
        if (mask.nodes.size > 3) {
            OutlinedButton(
                onClick = { onChange(mask.copy(nodes = mask.nodes.dropLast(1))) },
                contentPadding = PaddingValues(horizontal = 10.dp, vertical = 2.dp),
                modifier = Modifier.height(34.dp)
            ) { Text("- Node", style = MaterialTheme.typography.labelSmall) }
        }
    }
    Text(
        "Drag cyan anchors and amber tangent handles directly on canvas.",
        style = MaterialTheme.typography.bodySmall,
        color = MaterialTheme.colorScheme.onSurfaceVariant,
        modifier = Modifier.padding(horizontal = 12.dp, vertical = 2.dp)
    )
}

@Composable
fun Effect3DInspectorSection(
    effect: Effect3DConfig,
    onChange: (Effect3DConfig) -> Unit,
    onOpenColorPicker: (Int, (Int) -> Unit) -> Unit,
    onOpenGradientBuilder: (GradientSpec, (GradientSpec) -> Unit) -> Unit
) {
    StudioToggleRow("Enable 3D Extrusion", effect.enabled) { onChange(effect.copy(enabled = it)) }
    if (effect.enabled) {
        Row(
            modifier = Modifier.fillMaxWidth().padding(horizontal = 12.dp, vertical = 4.dp),
            horizontalArrangement = Arrangement.spacedBy(8.dp)
        ) {
            FilterChip(selected = !effect.isOblique, onClick = { onChange(effect.copy(isOblique = false)) }, label = { Text("Perspective") })
            FilterChip(selected = effect.isOblique, onClick = { onChange(effect.copy(isOblique = true)) }, label = { Text("Oblique") })
        }
        StudioSliderRow("Depth", effect.depth, 1f..48f, "") { onChange(effect.copy(depth = it)) }
        StudioSliderRow("Darken", effect.darken * 100f, 0f..100f, "%") { onChange(effect.copy(darken = it / 100f)) }

        Row(
            modifier = Modifier.fillMaxWidth().padding(horizontal = 12.dp, vertical = 4.dp),
            horizontalArrangement = Arrangement.spacedBy(8.dp)
        ) {
            ExtrusionColorMode.entries.forEach { mode ->
                FilterChip(
                    selected = effect.colorMode == mode,
                    onClick = { onChange(effect.copy(colorMode = mode)) },
                    label = { Text(mode.name.lowercase().replaceFirstChar { it.uppercase() }) }
                )
            }
        }
        if (effect.colorMode != ExtrusionColorMode.AUTO) {
            ColorSpecSelector(
                spec = effect.customFill.copy(isGradient = effect.colorMode == ExtrusionColorMode.GRADIENT),
                onSpecChange = { sp ->
                    onChange(effect.copy(
                        colorMode = if (sp.isGradient) ExtrusionColorMode.GRADIENT else ExtrusionColorMode.COLOR,
                        customFill = sp
                    ))
                },
                onOpenColorPicker = onOpenColorPicker,
                onOpenGradientBuilder = onOpenGradientBuilder
            )
        }
        if (effect.isOblique) {
            StudioSliderRow("Oblique Angle", effect.obliqueAngle, 0f..360f, "°") { onChange(effect.copy(obliqueAngle = it)) }
        }
        StudioSliderRow("X Rotation", effect.rotX, -60f..60f, "°") { onChange(effect.copy(rotX = it)) }
        StudioSliderRow("Y Rotation", effect.rotY, -60f..60f, "°") { onChange(effect.copy(rotY = it)) }
        StudioSliderRow("Z Rotation", effect.rotZ, -180f..180f, "°") { onChange(effect.copy(rotZ = it)) }

        StudioToggleRow("Simulate Lighting", effect.lightEnabled) { onChange(effect.copy(lightEnabled = it)) }
        if (effect.lightEnabled) {
            AngleDialControl("Light Angle", effect.lightAngle) { onChange(effect.copy(lightAngle = it)) }
            StudioSliderRow("Intensity", effect.lightIntensity * 100f, 0f..100f, "%") { onChange(effect.copy(lightIntensity = it / 100f)) }
            StudioSliderRow("Shadow", effect.lightShadow * 100f, 0f..100f, "%") { onChange(effect.copy(lightShadow = it / 100f)) }
            StudioSliderRow("Specular", effect.lightSpecular * 100f, 0f..100f, "%") { onChange(effect.copy(lightSpecular = it / 100f)) }
        }
    }
}
