package com.example.ui.workspace

import android.graphics.BitmapFactory
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.asImageBitmap
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import com.example.data.BuiltInContent
import com.example.data.BuiltInTemplate
import com.example.data.ProjectEntity
import com.example.model.*
import com.example.ui.theme.DangerRed
import com.example.ui.theme.JetBrainsMonoFamily
import com.example.ui.theme.StudioBlue
import com.example.viewmodel.ActiveTool
import com.example.viewmodel.EditorUiState
import java.io.File
import kotlin.math.roundToInt

@Composable
fun PresetsTabRibbon(
    savedProjects: List<ProjectEntity>,
    onApplyTemplate: (BuiltInTemplate) -> Unit,
    onLoadProject: (ProjectEntity) -> Unit,
    onRenameProject: (String, String) -> Unit,
    onDeleteProject: (String) -> Unit,
    onExportProjectPlp: (ProjectEntity) -> Unit
) {
    var showMyProjects by remember { mutableStateOf(false) }
    var renamingEntity by remember { mutableStateOf<ProjectEntity?>(null) }
    var renameText by remember { mutableStateOf("") }

    Column(modifier = Modifier.fillMaxWidth()) {
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .horizontalScroll(rememberScrollState())
                .padding(horizontal = 10.dp, vertical = 6.dp),
            horizontalArrangement = Arrangement.spacedBy(8.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            // My Projects Card Toggle
            Surface(
                shape = RoundedCornerShape(10.dp),
                color = if (showMyProjects) StudioBlue else MaterialTheme.colorScheme.surfaceVariant,
                modifier = Modifier
                    .width(96.dp)
                    .height(64.dp)
                    .clickable { showMyProjects = !showMyProjects }
            ) {
                Column(
                    modifier = Modifier.fillMaxSize().padding(6.dp),
                    horizontalAlignment = Alignment.CenterHorizontally,
                    verticalArrangement = Arrangement.Center
                ) {
                    Icon(
                        Icons.Default.FolderSpecial,
                        contentDescription = "My Projects",
                        tint = if (showMyProjects) Color.White else StudioBlue,
                        modifier = Modifier.size(22.dp)
                    )
                    Spacer(Modifier.height(3.dp))
                    Text(
                        "My Projects (${savedProjects.size})",
                        style = MaterialTheme.typography.labelSmall,
                        color = if (showMyProjects) Color.White else MaterialTheme.colorScheme.onSurface,
                        maxLines = 1,
                        overflow = TextOverflow.Ellipsis
                    )
                }
            }

            if (!showMyProjects) {
                BuiltInContent.starterTemplates.forEach { tpl ->
                    Box(
                        modifier = Modifier
                            .width(86.dp)
                            .height(64.dp)
                            .clip(RoundedCornerShape(10.dp))
                            .background(
                                Brush.linearGradient(
                                    listOf(Color(tpl.previewColor), Color(tpl.accentColor))
                                )
                            )
                            .border(1.dp, Color.White.copy(alpha = 0.25f), RoundedCornerShape(10.dp))
                            .clickable { onApplyTemplate(tpl) }
                            .padding(6.dp),
                        contentAlignment = Alignment.Center
                    ) {
                        Text(
                            text = tpl.name,
                            style = MaterialTheme.typography.labelMedium.copy(fontWeight = FontWeight.Bold),
                            color = Color.White,
                            maxLines = 1
                        )
                    }
                }
            } else {
                if (savedProjects.isEmpty()) {
                    Text(
                        "No saved projects yet. Tap Save icon above to save your work offline.",
                        style = MaterialTheme.typography.bodySmall,
                        color = MaterialTheme.colorScheme.onSurfaceVariant,
                        modifier = Modifier.padding(horizontal = 8.dp)
                    )
                } else {
                    savedProjects.forEach { proj ->
                        var menuOpen by remember { mutableStateOf(false) }
                        val thumbBmp = remember(proj.thumbnailPath, proj.updatedAt) {
                            proj.thumbnailPath?.let { p -> if (File(p).exists()) BitmapFactory.decodeFile(p) else null }
                        }
                        Box(
                            modifier = Modifier
                                .width(106.dp)
                                .height(64.dp)
                                .clip(RoundedCornerShape(10.dp))
                                .background(MaterialTheme.colorScheme.surfaceVariant)
                                .border(1.dp, MaterialTheme.colorScheme.outline, RoundedCornerShape(10.dp))
                                .clickable { onLoadProject(proj) }
                        ) {
                            if (thumbBmp != null) {
                                Image(
                                    bitmap = thumbBmp.asImageBitmap(),
                                    contentDescription = proj.name,
                                    contentScale = ContentScale.Crop,
                                    modifier = Modifier.fillMaxSize()
                                )
                            }
                            Box(
                                modifier = Modifier
                                    .align(Alignment.BottomCenter)
                                    .fillMaxWidth()
                                    .background(Color.Black.copy(alpha = 0.65f))
                                    .padding(horizontal = 6.dp, vertical = 2.dp)
                            ) {
                                Text(
                                    proj.name,
                                    style = MaterialTheme.typography.labelSmall,
                                    color = Color.White,
                                    maxLines = 1,
                                    overflow = TextOverflow.Ellipsis
                                )
                            }
                            IconButton(
                                onClick = { menuOpen = true },
                                modifier = Modifier.align(Alignment.TopEnd).size(26.dp)
                            ) {
                                Icon(Icons.Default.MoreVert, contentDescription = "Project options", tint = Color.White, modifier = Modifier.size(16.dp))
                            }
                            DropdownMenu(expanded = menuOpen, onDismissRequest = { menuOpen = false }) {
                                DropdownMenuItem(text = { Text("Load") }, onClick = { menuOpen = false; onLoadProject(proj) })
                                DropdownMenuItem(text = { Text("Rename") }, onClick = { menuOpen = false; renamingEntity = proj; renameText = proj.name })
                                DropdownMenuItem(text = { Text("Export .plp") }, onClick = { menuOpen = false; onExportProjectPlp(proj) })
                                DropdownMenuItem(text = { Text("Delete", color = DangerRed) }, onClick = { menuOpen = false; onDeleteProject(proj.id) })
                            }
                        }
                    }
                }
            }
        }
    }

    if (renamingEntity != null) {
        AlertDialog(
            onDismissRequest = { renamingEntity = null },
            title = { Text("Rename Project") },
            text = {
                OutlinedTextField(
                    value = renameText,
                    onValueChange = { renameText = it },
                    singleLine = true,
                    label = { Text("Project Name") }
                )
            },
            confirmButton = {
                Button(onClick = {
                    onRenameProject(renamingEntity!!.id, renameText.ifBlank { "Untitled Design" })
                    renamingEntity = null
                }) { Text("Rename") }
            },
            dismissButton = {
                TextButton(onClick = { renamingEntity = null }) { Text("Cancel") }
            }
        )
    }
}

@Composable
fun BackgroundAndFilterInspector(
    tool: ActiveTool,
    state: EditorUiState,
    onUpdateProject: ((PixelProject) -> PixelProject) -> Unit,
    onUpdateGrid: ((GridConfig) -> GridConfig) -> Unit,
    onBatchTransform: (dx: Float, dy: Float, scale: Float, rot: Float) -> Unit,
    onBatchAlign: (Int?, Int?) -> Unit,
    onBatchDelete: () -> Unit,
    onOpenColorPicker: (Int, (Int) -> Unit) -> Unit,
    onOpenGradientBuilder: (GradientSpec, (GradientSpec) -> Unit) -> Unit
) {
    val proj = state.project
    val bg = proj.background
    val gf = proj.globalFilters

    Column(
        modifier = Modifier
            .fillMaxWidth()
            .verticalScroll(rememberScrollState())
            .padding(bottom = 12.dp)
    ) {
        when (tool) {
            ActiveTool.BG_COLOR -> {
                ColorSpecSelector(
                    spec = bg.colorSpec,
                    onSpecChange = { sp ->
                        onUpdateProject { it.copy(background = bg.copy(mode = BackgroundMode.COLOR, colorSpec = sp)) }
                    },
                    onOpenColorPicker = onOpenColorPicker,
                    onOpenGradientBuilder = onOpenGradientBuilder
                )
            }

            ActiveTool.BG_IMAGE_SIZE -> {
                var widthStr by remember(proj.canvasWidth) { mutableStateOf(proj.canvasWidth.toString()) }
                var heightStr by remember(proj.canvasHeight) { mutableStateOf(proj.canvasHeight.toString()) }
                val wVal = widthStr.toIntOrNull()?.coerceIn(100, 4096) ?: proj.canvasWidth
                val hVal = heightStr.toIntOrNull()?.coerceIn(100, 4096) ?: proj.canvasHeight
                val ratioText = remember(wVal, hVal) {
                    val g = gcd(wVal, hVal).coerceAtLeast(1)
                    "${wVal / g}:${hVal / g}"
                }

                Row(
                    modifier = Modifier.fillMaxWidth().padding(horizontal = 12.dp, vertical = 4.dp),
                    horizontalArrangement = Arrangement.spacedBy(8.dp),
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    OutlinedTextField(
                        value = widthStr,
                        onValueChange = { s ->
                            widthStr = s.filter { it.isDigit() }.take(4)
                            widthStr.toIntOrNull()?.takeIf { it in 100..4096 }?.let { nw ->
                                onUpdateProject { it.copy(canvasWidth = nw) }
                            }
                        },
                        label = { Text("Width px") },
                        singleLine = true,
                        modifier = Modifier.weight(1f)
                    )
                    Text("×", style = MaterialTheme.typography.titleMedium)
                    OutlinedTextField(
                        value = heightStr,
                        onValueChange = { s ->
                            heightStr = s.filter { it.isDigit() }.take(4)
                            heightStr.toIntOrNull()?.takeIf { it in 100..4096 }?.let { nh ->
                                onUpdateProject { it.copy(canvasHeight = nh) }
                            }
                        },
                        label = { Text("Height px") },
                        singleLine = true,
                        modifier = Modifier.weight(1f)
                    )
                    Surface(shape = RoundedCornerShape(8.dp), color = StudioBlue.copy(alpha = 0.15f)) {
                        Text(
                            ratioText,
                            style = MaterialTheme.typography.labelMedium.copy(fontFamily = JetBrainsMonoFamily),
                            color = StudioBlue,
                            modifier = Modifier.padding(horizontal = 8.dp, vertical = 6.dp)
                        )
                    }
                }
                Row(
                    modifier = Modifier.fillMaxWidth().horizontalScroll(rememberScrollState()).padding(horizontal = 12.dp, vertical = 4.dp),
                    horizontalArrangement = Arrangement.spacedBy(6.dp)
                ) {
                    BuiltInContent.canvasSizePresets.forEach { preset ->
                        SuggestionChip(
                            onClick = {
                                widthStr = preset.width.toString()
                                heightStr = preset.height.toString()
                                onUpdateProject { it.copy(canvasWidth = preset.width, canvasHeight = preset.height) }
                            },
                            label = { Text("${preset.label} (${preset.ratioLabel})") }
                        )
                    }
                }
            }

            ActiveTool.BG_CROP -> {
                val c = bg.crop
                StudioSliderRow("Left Crop", c.left * 100f, 0f..45f, "%") { v ->
                    onUpdateProject { it.copy(background = bg.copy(crop = c.copy(left = v / 100f))) }
                }
                StudioSliderRow("Right Crop", (1f - c.right) * 100f, 0f..45f, "%") { v ->
                    onUpdateProject { it.copy(background = bg.copy(crop = c.copy(right = 1f - v / 100f))) }
                }
                StudioSliderRow("Top Crop", c.top * 100f, 0f..45f, "%") { v ->
                    onUpdateProject { it.copy(background = bg.copy(crop = c.copy(top = v / 100f))) }
                }
                StudioSliderRow("Bottom Crop", (1f - c.bottom) * 100f, 0f..45f, "%") { v ->
                    onUpdateProject { it.copy(background = bg.copy(crop = c.copy(bottom = 1f - v / 100f))) }
                }
            }

            ActiveTool.BG_TEXTURES -> {
                Row(
                    modifier = Modifier.fillMaxWidth().horizontalScroll(rememberScrollState()).padding(horizontal = 12.dp, vertical = 6.dp),
                    horizontalArrangement = Arrangement.spacedBy(10.dp)
                ) {
                    BuiltInContent.builtInTextures.forEach { tex ->
                        val selected = bg.mode == BackgroundMode.TEXTURE && bg.textureResName == tex.resKey
                        Column(
                            horizontalAlignment = Alignment.CenterHorizontally,
                            modifier = Modifier.clickable {
                                onUpdateProject { it.copy(background = bg.copy(mode = BackgroundMode.TEXTURE, textureResName = tex.resKey)) }
                            }
                        ) {
                            Box(
                                modifier = Modifier
                                    .size(64.dp)
                                    .clip(RoundedCornerShape(10.dp))
                                    .background(MaterialTheme.colorScheme.surfaceVariant)
                                    .border(if (selected) 2.5.dp else 1.dp, if (selected) StudioBlue else MaterialTheme.colorScheme.outline, RoundedCornerShape(10.dp)),
                                contentAlignment = Alignment.Center
                            ) {
                                if (tex.drawableRes != null) {
                                    Image(
                                        painter = painterResource(tex.drawableRes),
                                        contentDescription = tex.label,
                                        contentScale = ContentScale.Crop,
                                        modifier = Modifier.fillMaxSize()
                                    )
                                } else {
                                    Icon(Icons.Default.Texture, contentDescription = tex.label, tint = StudioBlue)
                                }
                            }
                            Spacer(Modifier.height(3.dp))
                            Text(tex.label, style = MaterialTheme.typography.labelSmall, maxLines = 1)
                        }
                    }
                }
            }

            ActiveTool.FILTER_ROTATE -> {
                StudioSliderRow("Canvas Rotate", gf.rotateDeg, -180f..180f, "°") { v ->
                    onUpdateProject { it.copy(globalFilters = gf.copy(rotateDeg = v)) }
                }
            }

            ActiveTool.FILTER_VIGNETTE -> {
                StudioToggleRow("Enable Vignette", gf.vignetteEnabled) { en ->
                    onUpdateProject { it.copy(globalFilters = gf.copy(vignetteEnabled = en)) }
                }
                if (gf.vignetteEnabled) {
                    SolidColorRow("Vignette Color", gf.vignetteColor, { c -> onUpdateProject { it.copy(globalFilters = gf.copy(vignetteColor = c)) } }, onOpenColorPicker)
                    StudioSliderRow("Alpha", gf.vignetteAlpha * 100f, 0f..100f, "%") { v ->
                        onUpdateProject { it.copy(globalFilters = gf.copy(vignetteAlpha = v / 100f)) }
                    }
                }
            }

            ActiveTool.FILTER_NOISE -> {
                StudioToggleRow("Enable Noise", gf.noiseEnabled) { en ->
                    onUpdateProject { it.copy(globalFilters = gf.copy(noiseEnabled = en)) }
                }
                if (gf.noiseEnabled) {
                    StudioSliderRow("Noise Alpha", gf.noiseAlpha * 100f, 0f..100f, "%") { v ->
                        onUpdateProject { it.copy(globalFilters = gf.copy(noiseAlpha = v / 100f)) }
                    }
                    StudioToggleRow("Enlarge Grain", gf.noiseEnlarge) { en ->
                        onUpdateProject { it.copy(globalFilters = gf.copy(noiseEnlarge = en)) }
                    }
                }
            }

            ActiveTool.FILTER_STRIPES -> {
                StudioToggleRow("Enable Stripes", gf.stripesEnabled) { en ->
                    onUpdateProject { it.copy(globalFilters = gf.copy(stripesEnabled = en)) }
                }
                if (gf.stripesEnabled) {
                    StudioSliderRow("Stripes Alpha", gf.stripesAlpha * 100f, 0f..100f, "%") { v ->
                        onUpdateProject { it.copy(globalFilters = gf.copy(stripesAlpha = v / 100f)) }
                    }
                    StudioSliderRow("Repeat Density", gf.stripesRepeat.toFloat(), 4f..80f, "") { v ->
                        onUpdateProject { it.copy(globalFilters = gf.copy(stripesRepeat = v.roundToInt())) }
                    }
                }
            }

            ActiveTool.FILTER_BRIGHTNESS -> {
                StudioSliderRow("Brightness", gf.brightness, -100f..100f, "%") { v ->
                    onUpdateProject { it.copy(globalFilters = gf.copy(brightness = v)) }
                }
            }

            ActiveTool.FILTER_CONTRAST -> {
                StudioSliderRow("Contrast", gf.contrast, -100f..100f, "%") { v ->
                    onUpdateProject { it.copy(globalFilters = gf.copy(contrast = v)) }
                }
            }

            ActiveTool.FILTER_HUE -> {
                StudioSliderRow("Hue", gf.hue, -180f..180f, "°") { v ->
                    onUpdateProject { it.copy(globalFilters = gf.copy(hue = v)) }
                }
            }

            ActiveTool.FILTER_SATURATION -> {
                StudioSliderRow("Saturation", gf.saturation, -100f..100f, "%") { v ->
                    onUpdateProject { it.copy(globalFilters = gf.copy(saturation = v)) }
                }
            }

            ActiveTool.GRID_EDITOR -> {
                val g = state.grid
                var rows by remember { mutableIntStateOf(g.hLines.size + 1) }
                var cols by remember { mutableIntStateOf(g.vLines.size + 1) }

                Row(
                    modifier = Modifier.fillMaxWidth().padding(horizontal = 12.dp, vertical = 4.dp),
                    horizontalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    FilterChip(selected = g.editMode, onClick = { onUpdateGrid { it.copy(editMode = !it.editMode, showGrid = true) } }, label = { Text("Drag Guides Mode") })
                    FilterChip(selected = g.snapEnabled, onClick = { onUpdateGrid { it.copy(snapEnabled = !it.snapEnabled) } }, label = { Text("Snap Magnet") })
                    OutlinedButton(onClick = { onUpdateGrid { GridConfig(showGrid = true, snapEnabled = true) } }) { Text("Reset") }
                }
                Row(
                    modifier = Modifier.fillMaxWidth().padding(horizontal = 12.dp, vertical = 4.dp),
                    horizontalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    FilledTonalButton(onClick = { onUpdateGrid { it.copy(showGrid = true, hLines = (it.hLines + 0.5f).sorted()) } }) { Text("+ H Line") }
                    FilledTonalButton(onClick = { onUpdateGrid { it.copy(showGrid = true, vLines = (it.vLines + 0.5f).sorted()) } }) { Text("+ V Line") }
                    if (g.hLines.isNotEmpty()) {
                        OutlinedButton(onClick = { onUpdateGrid { it.copy(hLines = it.hLines.dropLast(1)) } }) { Text("- H") }
                    }
                    if (g.vLines.isNotEmpty()) {
                        OutlinedButton(onClick = { onUpdateGrid { it.copy(vLines = it.vLines.dropLast(1)) } }) { Text("- V") }
                    }
                }
                StudioSliderRow("Grid Rows (N)", rows.toFloat(), 2f..10f, "") { n ->
                    rows = n.roundToInt()
                    val lines = (1 until rows).map { it.toFloat() / rows.toFloat() }
                    onUpdateGrid { it.copy(showGrid = true, hLines = lines) }
                }
                StudioSliderRow("Grid Columns (M)", cols.toFloat(), 2f..10f, "") { m ->
                    cols = m.roundToInt()
                    val lines = (1 until cols).map { it.toFloat() / cols.toFloat() }
                    onUpdateGrid { it.copy(showGrid = true, vLines = lines) }
                }
            }

            ActiveTool.BATCH_TRANSFORM -> {
                Text(
                    "Transforming ${state.multiSelectedIds.size} selected layers without merging",
                    style = MaterialTheme.typography.labelMedium,
                    color = MaterialTheme.colorScheme.onSurfaceVariant,
                    modifier = Modifier.padding(horizontal = 12.dp, vertical = 4.dp)
                )
                PositionPadControl { dx, dy -> onBatchTransform(dx, dy, 1f, 0f) }
                RelativePositionGrid(onAlign = onBatchAlign)
                Row(
                    modifier = Modifier.fillMaxWidth().padding(horizontal = 12.dp, vertical = 6.dp),
                    horizontalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    FilledTonalButton(onClick = { onBatchTransform(0f, 0f, 0.92f, 0f) }, modifier = Modifier.weight(1f)) { Text("Scale -") }
                    FilledTonalButton(onClick = { onBatchTransform(0f, 0f, 1.08f, 0f) }, modifier = Modifier.weight(1f)) { Text("Scale +") }
                    FilledTonalButton(onClick = { onBatchTransform(0f, 0f, 1f, -10f) }, modifier = Modifier.weight(1f)) { Text("Rot -") }
                    FilledTonalButton(onClick = { onBatchTransform(0f, 0f, 1f, 10f) }, modifier = Modifier.weight(1f)) { Text("Rot +") }
                }
                Button(
                    onClick = onBatchDelete,
                    colors = ButtonDefaults.buttonColors(containerColor = DangerRed),
                    modifier = Modifier.fillMaxWidth().padding(horizontal = 12.dp, vertical = 4.dp)
                ) {
                    Icon(Icons.Default.Delete, contentDescription = null, modifier = Modifier.size(18.dp))
                    Spacer(Modifier.width(6.dp))
                    Text("Delete Selected Layers")
                }
            }

            else -> Unit
        }
    }
}

private fun gcd(a: Int, b: Int): Int {
    var x = a
    var y = b
    while (y != 0) {
        val t = x % y
        x = y
        y = t
    }
    return x
}
