package com.example.ui.workspace

import android.graphics.Bitmap
import android.graphics.BitmapFactory
import android.graphics.Color as AndroidColor
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.gestures.detectDragGestures
import androidx.compose.foundation.gestures.detectTapGestures
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.asImageBitmap
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.window.Dialog
import androidx.compose.ui.window.DialogProperties
import com.example.data.AutosaveEntity
import com.example.data.BuiltInContent
import com.example.data.ExportQualityPreset
import com.example.model.*
import com.example.ui.theme.JetBrainsMonoFamily
import com.example.ui.theme.StudioBlue
import java.text.SimpleDateFormat
import java.util.Date
import java.util.Locale
import kotlin.math.*

@Composable
fun ColorPickerModal(
    initialColor: Int,
    referencePhotoBitmap: Bitmap?,
    onDismiss: () -> Unit,
    onConfirm: (Int) -> Unit,
    onPickFromCanvas: () -> Unit,
    onPickReferencePhoto: () -> Unit
) {
    val hsvInit = remember(initialColor) {
        FloatArray(3).also { AndroidColor.colorToHSV(initialColor, it) }
    }
    var hue by remember { mutableFloatStateOf(hsvInit[0]) }
    var sat by remember { mutableFloatStateOf(hsvInit[1]) }
    var value by remember { mutableFloatStateOf(hsvInit[2]) }
    var alpha by remember { mutableFloatStateOf(AndroidColor.alpha(initialColor) / 255f) }

    val currentColor = remember(hue, sat, value, alpha) {
        val rgb = AndroidColor.HSVToColor(floatArrayOf(hue, sat, value))
        AndroidColor.argb(
            (alpha * 255f).roundToInt().coerceIn(0, 255),
            AndroidColor.red(rgb),
            AndroidColor.green(rgb),
            AndroidColor.blue(rgb)
        )
    }

    var hexInput by remember(currentColor) {
        mutableStateOf(String.format("#%08X", currentColor))
    }

    Dialog(onDismissRequest = onDismiss, properties = DialogProperties(usePlatformDefaultWidth = false)) {
        Surface(
            modifier = Modifier.fillMaxWidth(0.92f).heightIn(max = 660.dp),
            shape = RoundedCornerShape(16.dp),
            color = MaterialTheme.colorScheme.surface
        ) {
            Column(
                modifier = Modifier.verticalScroll(rememberScrollState()).padding(16.dp),
                verticalArrangement = Arrangement.spacedBy(10.dp)
            ) {
                Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.SpaceBetween, modifier = Modifier.fillMaxWidth()) {
                    Text("Color Picker", style = MaterialTheme.typography.titleMedium)
                    Box(
                        Modifier
                            .size(34.dp)
                            .clip(CircleShape)
                            .background(Color(currentColor))
                            .border(2.dp, MaterialTheme.colorScheme.outline, CircleShape)
                    )
                }

                // Interactive HSV Color Wheel
                Box(
                    modifier = Modifier.fillMaxWidth(),
                    contentAlignment = Alignment.Center
                ) {
                    Canvas(
                        modifier = Modifier
                            .size(188.dp)
                            .pointerInput(Unit) {
                                detectTapGestures { pos ->
                                    val cx = size.width / 2f; val cy = size.height / 2f
                                    val r = (min(size.width, size.height) / 2f).coerceAtLeast(1f)
                                    val dx = pos.x - cx; val dy = pos.y - cy
                                    hue = ((Math.toDegrees(atan2(dy.toDouble(), dx.toDouble())) + 360.0) % 360.0).toFloat()
                                    sat = (hypot(dx, dy) / r).coerceIn(0f, 1f)
                                }
                            }
                            .pointerInput(Unit) {
                                detectDragGestures { change, _ ->
                                    change.consume()
                                    val pos = change.position
                                    val cx = size.width / 2f; val cy = size.height / 2f
                                    val r = (min(size.width, size.height) / 2f).coerceAtLeast(1f)
                                    val dx = pos.x - cx; val dy = pos.y - cy
                                    hue = ((Math.toDegrees(atan2(dy.toDouble(), dx.toDouble())) + 360.0) % 360.0).toFloat()
                                    sat = (hypot(dx, dy) / r).coerceIn(0f, 1f)
                                }
                            }
                    ) {
                        val c = Offset(size.width / 2f, size.height / 2f)
                        val r = size.minDimension / 2f
                        val sweepColors = (0..360 step 30).map { deg ->
                            Color(AndroidColor.HSVToColor(floatArrayOf(deg.toFloat() % 360f, 1f, value)))
                        }
                        drawCircle(brush = Brush.sweepGradient(sweepColors, c), radius = r, center = c)
                        drawCircle(
                            brush = Brush.radialGradient(
                                listOf(Color(AndroidColor.HSVToColor(floatArrayOf(0f, 0f, value))), Color.Transparent),
                                center = c,
                                radius = r
                            ),
                            radius = r,
                            center = c
                        )
                        val rad = Math.toRadians(hue.toDouble())
                        val thumb = Offset(c.x + (cos(rad) * sat * r).toFloat(), c.y + (sin(rad) * sat * r).toFloat())
                        drawCircle(Color.White, radius = 10f, center = thumb, style = Stroke(width = 3f))
                        drawCircle(Color.Black, radius = 12f, center = thumb, style = Stroke(width = 1.5f))
                    }
                }

                StudioSliderRow("Lightness", value * 100f, 0f..100f, "%") { value = it / 100f }
                StudioSliderRow("Alpha", alpha * 100f, 0f..100f, "%") { alpha = it / 100f }

                // #AARRGGBB HEX Input
                OutlinedTextField(
                    value = hexInput,
                    onValueChange = { raw ->
                        hexInput = raw
                        val clean = raw.trim().removePrefix("#")
                        if (clean.length == 8 || clean.length == 6) {
                            runCatching {
                                val parsed = AndroidColor.parseColor("#$clean")
                                val tmp = FloatArray(3)
                                AndroidColor.colorToHSV(parsed, tmp)
                                hue = tmp[0]; sat = tmp[1]; value = tmp[2]
                                alpha = if (clean.length == 8) AndroidColor.alpha(parsed) / 255f else 1f
                            }
                        }
                    },
                    label = { Text("HEX (#AARRGGBB)") },
                    textStyle = LocalTextStyle.current.copy(fontFamily = JetBrainsMonoFamily),
                    singleLine = true,
                    modifier = Modifier.fillMaxWidth()
                )

                // Eyedropper Row (Canvas + Uploaded Reference Image)
                Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    FilledTonalButton(onClick = onPickFromCanvas, modifier = Modifier.weight(1f)) {
                        Icon(Icons.Default.Colorize, contentDescription = null, modifier = Modifier.size(16.dp))
                        Spacer(Modifier.width(4.dp))
                        Text("Canvas Dropper", style = MaterialTheme.typography.labelMedium)
                    }
                    OutlinedButton(onClick = onPickReferencePhoto, modifier = Modifier.weight(1f)) {
                        Icon(Icons.Default.ImageSearch, contentDescription = null, modifier = Modifier.size(16.dp))
                        Spacer(Modifier.width(4.dp))
                        Text("Ref Image", style = MaterialTheme.typography.labelMedium)
                    }
                }

                // Reference Image Sampling Box (tap anywhere on uploaded photo!)
                if (referencePhotoBitmap != null && !referencePhotoBitmap.isRecycled) {
                    Text("Tap reference image to sample:", style = MaterialTheme.typography.labelSmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
                    Box(
                        modifier = Modifier
                            .fillMaxWidth()
                            .height(110.dp)
                            .clip(RoundedCornerShape(10.dp))
                            .border(1.dp, MaterialTheme.colorScheme.outline, RoundedCornerShape(10.dp))
                            .pointerInput(referencePhotoBitmap) {
                                detectTapGestures { pos ->
                                    val px = (pos.x / size.width.coerceAtLeast(1) * referencePhotoBitmap.width).toInt().coerceIn(0, referencePhotoBitmap.width - 1)
                                    val py = (pos.y / size.height.coerceAtLeast(1) * referencePhotoBitmap.height).toInt().coerceIn(0, referencePhotoBitmap.height - 1)
                                    val sampled = referencePhotoBitmap.getPixel(px, py)
                                    val tmp = FloatArray(3)
                                    AndroidColor.colorToHSV(sampled, tmp)
                                    hue = tmp[0]; sat = tmp[1]; value = tmp[2]; alpha = AndroidColor.alpha(sampled) / 255f
                                }
                            }
                    ) {
                        Image(
                            bitmap = referencePhotoBitmap.asImageBitmap(),
                            contentDescription = "Reference photo for eyedropper",
                            contentScale = ContentScale.FillBounds,
                            modifier = Modifier.fillMaxSize()
                        )
                    }
                }

                // Presets
                Row(
                    modifier = Modifier.fillMaxWidth().horizontalScroll(rememberScrollState()),
                    horizontalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    BuiltInContent.colorPresets.forEach { argb ->
                        Box(
                            modifier = Modifier
                                .size(30.dp)
                                .clip(CircleShape)
                                .background(Color(argb))
                                .border(1.dp, MaterialTheme.colorScheme.outline, CircleShape)
                                .clickable {
                                    val tmp = FloatArray(3)
                                    AndroidColor.colorToHSV(argb, tmp)
                                    hue = tmp[0]; sat = tmp[1]; value = tmp[2]; alpha = 1f
                                }
                        )
                    }
                }

                Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.End) {
                    TextButton(onClick = onDismiss) { Text("Cancel") }
                    Spacer(Modifier.width(8.dp))
                    Button(onClick = { onConfirm(currentColor) }) { Text("Apply") }
                }
            }
        }
    }
}

@Composable
fun GradientBuilderModal(
    initial: GradientSpec,
    onDismiss: () -> Unit,
    onConfirm: (GradientSpec) -> Unit,
    onPickStopColor: (Int, (Int) -> Unit) -> Unit
) {
    var direction by remember { mutableStateOf(initial.direction) }
    var stops by remember { mutableStateOf(initial.stops.ifEmpty { GradientSpec().stops }) }
    var selectedIdx by remember { mutableIntStateOf(0) }
    val safeIdx = selectedIdx.coerceIn(0, stops.lastIndex.coerceAtLeast(0))

    Dialog(onDismissRequest = onDismiss, properties = DialogProperties(usePlatformDefaultWidth = false)) {
        Surface(
            modifier = Modifier.fillMaxWidth(0.92f),
            shape = RoundedCornerShape(16.dp),
            color = MaterialTheme.colorScheme.surface
        ) {
            Column(
                modifier = Modifier.verticalScroll(rememberScrollState()).padding(16.dp),
                verticalArrangement = Arrangement.spacedBy(10.dp)
            ) {
                Text("Gradient Builder", style = MaterialTheme.typography.titleMedium)

                // 6 Linear/Radial Direction Chips
                Row(
                    modifier = Modifier.fillMaxWidth().horizontalScroll(rememberScrollState()),
                    horizontalArrangement = Arrangement.spacedBy(6.dp)
                ) {
                    val dirs = listOf(
                        GradientDirection.HORIZONTAL to "Horiz",
                        GradientDirection.VERTICAL to "Vert",
                        GradientDirection.DIAGONAL_TL_BR to "Diag ↘",
                        GradientDirection.DIAGONAL_BL_TR to "Diag ↗",
                        GradientDirection.RADIAL_CENTER to "Radial C",
                        GradientDirection.RADIAL_EDGE to "Radial E"
                    )
                    dirs.forEach { (d, label) ->
                        FilterChip(selected = direction == d, onClick = { direction = d }, label = { Text(label) })
                    }
                }

                // Live Preview & Draggable Multi-Stop Bar
                val sorted = stops.sortedBy { it.position }
                val barColors = sorted.map { Color(it.color) }
                Box(
                    modifier = Modifier
                        .fillMaxWidth()
                        .height(54.dp)
                        .clip(RoundedCornerShape(10.dp))
                        .background(Brush.horizontalGradient(barColors))
                        .border(1.dp, MaterialTheme.colorScheme.outline, RoundedCornerShape(10.dp))
                )

                // Stop Selector Chips + Add / Remove / Swap
                Row(
                    modifier = Modifier.fillMaxWidth().horizontalScroll(rememberScrollState()),
                    horizontalArrangement = Arrangement.spacedBy(6.dp),
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    stops.forEachIndexed { idx, st ->
                        FilterChip(
                            selected = idx == safeIdx,
                            onClick = { selectedIdx = idx },
                            label = { Text("${(st.position * 100).roundToInt()}%") },
                            leadingIcon = {
                                Box(Modifier.size(16.dp).clip(CircleShape).background(Color(st.color)).border(1.dp, Color.White, CircleShape))
                            }
                        )
                    }
                }

                Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    FilledTonalButton(onClick = {
                        val added = stops + GradientStop(0.5f, 0xFFFFB300.toInt())
                        stops = added
                        selectedIdx = added.lastIndex
                    }) { Text("+ Stop") }
                    if (stops.size > 2) {
                        OutlinedButton(onClick = {
                            stops = stops.filterIndexed { i, _ -> i != safeIdx }
                            selectedIdx = 0
                        }) { Text("- Stop") }
                    }
                    OutlinedButton(onClick = {
                        stops = stops.map { it.copy(position = 1f - it.position) }.reversed()
                    }) { Text("Swap") }
                }

                // Selected Stop Position, Color, and Per-Stop Alpha
                val activeStop = stops[safeIdx]
                StudioSliderRow("Stop Position", activeStop.position * 100f, 0f..100f, "%") { p ->
                    stops = stops.mapIndexed { i, s -> if (i == safeIdx) s.copy(position = p / 100f) else s }
                }
                val stopAlpha = AndroidColor.alpha(activeStop.color) / 255f
                StudioSliderRow("Stop Alpha", stopAlpha * 100f, 0f..100f, "%") { a ->
                    val c = activeStop.color
                    val nextC = AndroidColor.argb((a / 100f * 255f).roundToInt().coerceIn(0, 255), AndroidColor.red(c), AndroidColor.green(c), AndroidColor.blue(c))
                    stops = stops.mapIndexed { i, s -> if (i == safeIdx) s.copy(color = nextC) else s }
                }
                SolidColorRow(
                    label = "Stop Color",
                    color = activeStop.color,
                    onColorChange = { nc -> stops = stops.mapIndexed { i, s -> if (i == safeIdx) s.copy(color = nc) else s } },
                    onOpenColorPicker = onPickStopColor
                )

                Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.End) {
                    TextButton(onClick = onDismiss) { Text("Cancel") }
                    Spacer(Modifier.width(8.dp))
                    Button(onClick = { onConfirm(GradientSpec(direction, stops.sortedBy { it.position })) }) { Text("Apply") }
                }
            }
        }
    }
}

@Composable
fun QuotesLibraryModal(
    onDismiss: () -> Unit,
    onInsertQuote: (String) -> Unit
) {
    var lang by remember { mutableStateOf("EN") }
    var category by remember { mutableStateOf(BuiltInContent.quoteCategories.first()) }
    val filtered = remember(lang, category) {
        BuiltInContent.quotes.filter { it.lang == lang && it.category == category }
    }

    Dialog(onDismissRequest = onDismiss, properties = DialogProperties(usePlatformDefaultWidth = false)) {
        Surface(
            modifier = Modifier.fillMaxWidth(0.92f).heightIn(max = 560.dp),
            shape = RoundedCornerShape(16.dp),
            color = MaterialTheme.colorScheme.surface
        ) {
            Column(modifier = Modifier.padding(16.dp)) {
                Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.SpaceBetween, modifier = Modifier.fillMaxWidth()) {
                    Text("Offline Quotes Library", style = MaterialTheme.typography.titleMedium)
                    Row(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                        FilterChip(selected = lang == "EN", onClick = { lang = "EN" }, label = { Text("EN") })
                        FilterChip(selected = lang == "FR", onClick = { lang = "FR" }, label = { Text("FR") })
                    }
                }
                Spacer(Modifier.height(6.dp))
                Row(
                    modifier = Modifier.fillMaxWidth().horizontalScroll(rememberScrollState()),
                    horizontalArrangement = Arrangement.spacedBy(6.dp)
                ) {
                    BuiltInContent.quoteCategories.forEach { cat ->
                        FilterChip(selected = category == cat, onClick = { category = cat }, label = { Text(cat) })
                    }
                }
                Spacer(Modifier.height(8.dp))
                LazyColumn(
                    modifier = Modifier.weight(1f),
                    verticalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    items(filtered) { q ->
                        Surface(
                            shape = RoundedCornerShape(10.dp),
                            color = MaterialTheme.colorScheme.surfaceVariant,
                            modifier = Modifier.fillMaxWidth().clickable { onInsertQuote("\"${q.text}\"\n— ${q.author}") }
                        ) {
                            Column(modifier = Modifier.padding(12.dp)) {
                                Text("\"${q.text}\"", style = MaterialTheme.typography.bodyLarge)
                                Spacer(Modifier.height(4.dp))
                                Text("— ${q.author}", style = MaterialTheme.typography.labelMedium, color = StudioBlue)
                            }
                        }
                    }
                }
                Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.End) {
                    TextButton(onClick = onDismiss) { Text("Close") }
                }
            }
        }
    }
}

@Composable
fun ExportImageModal(
    canvasWidth: Int,
    canvasHeight: Int,
    onDismiss: () -> Unit,
    onSaveToGallery: (width: Int, height: Int, isPng: Boolean) -> Unit,
    onShare: (width: Int, height: Int, isPng: Boolean) -> Unit
) {
    var isPng by remember { mutableStateOf(true) }
    var preset by remember { mutableStateOf(ExportQualityPreset.DEFAULT) }
    var customW by remember(canvasWidth) { mutableStateOf(canvasWidth.toString()) }
    var customH by remember(canvasHeight) { mutableStateOf(canvasHeight.toString()) }

    val outW = if (preset == ExportQualityPreset.CUSTOM) {
        customW.toIntOrNull()?.coerceIn(100, 4096) ?: canvasWidth
    } else (canvasWidth * preset.scale).roundToInt().coerceIn(100, 4096)
    val outH = if (preset == ExportQualityPreset.CUSTOM) {
        customH.toIntOrNull()?.coerceIn(100, 4096) ?: canvasHeight
    } else (canvasHeight * preset.scale).roundToInt().coerceIn(100, 4096)

    AlertDialog(
        onDismissRequest = onDismiss,
        title = { Text("Export Image") },
        text = {
            Column(verticalArrangement = Arrangement.spacedBy(10.dp)) {
                Text("Format", style = MaterialTheme.typography.labelMedium)
                Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    FilterChip(selected = isPng, onClick = { isPng = true }, label = { Text("PNG (Alpha)") })
                    FilterChip(selected = !isPng, onClick = { isPng = false }, label = { Text("JPG (Compact)") })
                }
                Text("Quality / Resolution", style = MaterialTheme.typography.labelMedium)
                Row(
                    modifier = Modifier.fillMaxWidth().horizontalScroll(rememberScrollState()),
                    horizontalArrangement = Arrangement.spacedBy(6.dp)
                ) {
                    ExportQualityPreset.entries.forEach { p ->
                        FilterChip(selected = preset == p, onClick = { preset = p }, label = { Text(p.label) })
                    }
                }
                if (preset == ExportQualityPreset.CUSTOM) {
                    Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                        OutlinedTextField(value = customW, onValueChange = { customW = it.filter(Char::isDigit).take(4) }, label = { Text("Width") }, modifier = Modifier.weight(1f))
                        OutlinedTextField(value = customH, onValueChange = { customH = it.filter(Char::isDigit).take(4) }, label = { Text("Height") }, modifier = Modifier.weight(1f))
                    }
                }
                Text(
                    "Output: ${outW} × ${outH} px",
                    style = MaterialTheme.typography.labelLarge.copy(fontFamily = JetBrainsMonoFamily),
                    color = StudioBlue
                )
            }
        },
        confirmButton = {
            Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                OutlinedButton(onClick = { onShare(outW, outH, isPng) }) { Text("Share") }
                Button(onClick = { onSaveToGallery(outW, outH, isPng) }) { Text("Save Gallery") }
            }
        },
        dismissButton = {
            TextButton(onClick = onDismiss) { Text("Cancel") }
        }
    )
}

@Composable
fun SaveProjectModal(
    currentName: String,
    onDismiss: () -> Unit,
    onSave: (String) -> Unit
) {
    var name by remember(currentName) { mutableStateOf(currentName) }
    AlertDialog(
        onDismissRequest = onDismiss,
        title = { Text("Save Offline Project") },
        text = {
            OutlinedTextField(
                value = name,
                onValueChange = { name = it },
                label = { Text("Project Name") },
                singleLine = true,
                modifier = Modifier.fillMaxWidth()
            )
        },
        confirmButton = { Button(onClick = { onSave(name) }) { Text("Save") } },
        dismissButton = { TextButton(onClick = onDismiss) { Text("Cancel") } }
    )
}

@Composable
fun RecoverAutosaveModal(
    autosaves: List<AutosaveEntity>,
    onDismiss: () -> Unit,
    onRestore: (AutosaveEntity) -> Unit
) {
    val fmt = remember { SimpleDateFormat("MMM dd, HH:mm:ss", Locale.getDefault()) }
    AlertDialog(
        onDismissRequest = onDismiss,
        title = { Text("Recover Autosave") },
        text = {
            if (autosaves.isEmpty()) {
                Text("No autosave snapshots recorded yet. Snapshots are stored automatically while editing.")
            } else {
                LazyColumn(modifier = Modifier.heightIn(max = 320.dp), verticalArrangement = Arrangement.spacedBy(6.dp)) {
                    items(autosaves) { entry ->
                        Surface(
                            shape = RoundedCornerShape(10.dp),
                            color = MaterialTheme.colorScheme.surfaceVariant,
                            modifier = Modifier.fillMaxWidth().clickable { onRestore(entry) }
                        ) {
                            Column(modifier = Modifier.padding(10.dp)) {
                                Text(entry.projectName, style = MaterialTheme.typography.titleSmall)
                                Text(fmt.format(Date(entry.savedAt)), style = MaterialTheme.typography.labelSmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
                            }
                        }
                    }
                }
            }
        },
        confirmButton = { TextButton(onClick = onDismiss) { Text("Close") } }
    )
}

@Composable
fun ImportImageCropperModal(
    localPath: String,
    onCancel: () -> Unit,
    onConfirm: (CropRectConfig) -> Unit
) {
    val bmp = remember(localPath) { BitmapFactory.decodeFile(localPath) }
    var crop by remember { mutableStateOf(CropRectConfig()) }

    Dialog(onDismissRequest = onCancel, properties = DialogProperties(usePlatformDefaultWidth = false)) {
        Surface(
            modifier = Modifier.fillMaxWidth(0.92f),
            shape = RoundedCornerShape(16.dp),
            color = MaterialTheme.colorScheme.surface
        ) {
            Column(
                modifier = Modifier.verticalScroll(rememberScrollState()).padding(16.dp),
                verticalArrangement = Arrangement.spacedBy(10.dp)
            ) {
                Text("Crop Imported Image", style = MaterialTheme.typography.titleMedium)
                if (bmp != null) {
                    Box(
                        modifier = Modifier.fillMaxWidth().height(210.dp).clip(RoundedCornerShape(10.dp)).background(Color.Black),
                        contentAlignment = Alignment.Center
                    ) {
                        Image(
                            bitmap = bmp.asImageBitmap(),
                            contentDescription = "Crop preview",
                            contentScale = ContentScale.Fit,
                            modifier = Modifier.fillMaxSize()
                        )
                    }
                }
                Row(
                    modifier = Modifier.fillMaxWidth().horizontalScroll(rememberScrollState()),
                    horizontalArrangement = Arrangement.spacedBy(6.dp)
                ) {
                    val ratios = listOf("Free" to null, "1:1" to 1f, "16:9" to 16f / 9f, "4:3" to 4f / 3f, "3:2" to 1.5f, "9:16" to 9f / 16f)
                    ratios.forEach { (label, r) ->
                        SuggestionChip(onClick = {
                            crop = if (r == null) crop.copy(left = 0f, top = 0f, right = 1f, bottom = 1f)
                            else if (r >= 1f) {
                                val h = (1f / r).coerceIn(0.2f, 1f); val m = (1f - h) / 2f
                                crop.copy(left = 0f, right = 1f, top = m, bottom = 1f - m)
                            } else {
                                val w = r.coerceIn(0.2f, 1f); val m = (1f - w) / 2f
                                crop.copy(left = m, right = 1f - m, top = 0f, bottom = 1f)
                            }
                        }, label = { Text(label) })
                    }
                }
                Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    FilterChip(selected = crop.circleCrop, onClick = { crop = crop.copy(circleCrop = !crop.circleCrop) }, label = { Text("Circle Crop") })
                    OutlinedButton(onClick = { crop = crop.copy(rotationQuarter = (crop.rotationQuarter + 90) % 360) }) { Text("Rotate 90°") }
                }
                StudioSliderRow("Left", crop.left * 100f, 0f..45f, "%") { crop = crop.copy(left = it / 100f) }
                StudioSliderRow("Right", (1f - crop.right) * 100f, 0f..45f, "%") { crop = crop.copy(right = 1f - it / 100f) }
                StudioSliderRow("Top", crop.top * 100f, 0f..45f, "%") { crop = crop.copy(top = it / 100f) }
                StudioSliderRow("Bottom", (1f - crop.bottom) * 100f, 0f..45f, "%") { crop = crop.copy(bottom = 1f - it / 100f) }

                Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.End) {
                    TextButton(onClick = onCancel) { Text("Cancel") }
                    Spacer(Modifier.width(8.dp))
                    Button(onClick = { onConfirm(crop) }) { Text("Import") }
                }
            }
        }
    }
}
