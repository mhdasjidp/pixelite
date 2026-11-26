package com.example.ui.workspace

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.gestures.detectDragGestures
import androidx.compose.foundation.gestures.detectTapGestures
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.KeyboardArrowLeft
import androidx.compose.material.icons.automirrored.filled.KeyboardArrowRight
import androidx.compose.material.icons.filled.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.data.BuiltInContent
import com.example.model.ColorSpec
import com.example.model.GradientSpec
import com.example.ui.theme.CommitGreen
import com.example.ui.theme.DangerRed
import com.example.ui.theme.JetBrainsMonoFamily
import com.example.ui.theme.StudioBlue
import kotlin.math.*

@Composable
fun TransactionalSheetHeader(
    title: String,
    isTransactional: Boolean = true,
    onCancel: () -> Unit,
    onCommit: () -> Unit
) {
    Row(
        modifier = Modifier
            .fillMaxWidth()
            .background(MaterialTheme.colorScheme.surfaceVariant)
            .padding(horizontal = 8.dp, vertical = 4.dp),
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.SpaceBetween
    ) {
        IconButton(
            onClick = onCancel,
            modifier = Modifier
                .size(44.dp)
                .testTag("tool_cancel_btn")
        ) {
            Icon(
                imageVector = Icons.Default.Close,
                contentDescription = "Cancel and revert",
                tint = if (isTransactional) DangerRed else MaterialTheme.colorScheme.onSurface
            )
        }
        Text(
            text = title,
            style = MaterialTheme.typography.titleSmall.copy(fontWeight = FontWeight.SemiBold),
            color = MaterialTheme.colorScheme.onSurface,
            maxLines = 1,
            overflow = TextOverflow.Ellipsis
        )
        IconButton(
            onClick = onCommit,
            modifier = Modifier
                .size(44.dp)
                .testTag("tool_commit_btn")
        ) {
            Icon(
                imageVector = Icons.Default.Check,
                contentDescription = "Apply changes",
                tint = CommitGreen
            )
        }
    }
    HorizontalDivider(color = MaterialTheme.colorScheme.outline.copy(alpha = 0.5f))
}

@Composable
fun ToolRibbonButton(
    icon: ImageVector,
    label: String,
    active: Boolean = false,
    tag: String = "",
    onClick: () -> Unit
) {
    val bg = if (active) StudioBlue.copy(alpha = 0.16f) else Color.Transparent
    val tint = if (active) StudioBlue else MaterialTheme.colorScheme.onSurface
    Column(
        modifier = Modifier
            .widthIn(min = 64.dp, max = 82.dp)
            .height(64.dp)
            .clip(RoundedCornerShape(10.dp))
            .background(bg)
            .then(if (tag.isNotEmpty()) Modifier.testTag(tag) else Modifier)
            .clickable(onClick = onClick)
            .padding(horizontal = 4.dp, vertical = 6.dp),
        horizontalAlignment = Alignment.CenterHorizontally,
        verticalArrangement = Arrangement.Center
    ) {
        Icon(
            imageVector = icon,
            contentDescription = label,
            tint = tint,
            modifier = Modifier.size(22.dp)
        )
        Spacer(Modifier.height(4.dp))
        Text(
            text = label,
            style = MaterialTheme.typography.labelSmall,
            color = tint,
            maxLines = 1,
            overflow = TextOverflow.Ellipsis
        )
    }
}

@Composable
fun StudioSliderRow(
    label: String,
    value: Float,
    range: ClosedFloatingPointRange<Float>,
    suffix: String = "",
    step: Float = 1f,
    onValueChange: (Float) -> Unit
) {
    Column(
        modifier = Modifier
            .fillMaxWidth()
            .padding(horizontal = 12.dp, vertical = 2.dp)
    ) {
        Row(
            modifier = Modifier.fillMaxWidth(),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.SpaceBetween
        ) {
            Text(
                text = label,
                style = MaterialTheme.typography.labelMedium,
                color = MaterialTheme.colorScheme.onSurfaceVariant
            )
            Row(verticalAlignment = Alignment.CenterVertically) {
                IconButton(
                    onClick = { onValueChange((value - step).coerceIn(range.start, range.endInclusive)) },
                    modifier = Modifier.size(30.dp)
                ) {
                    Icon(Icons.Default.Remove, contentDescription = "Decrease $label", modifier = Modifier.size(16.dp))
                }
                Text(
                    text = "${value.roundToInt()}$suffix",
                    style = MaterialTheme.typography.labelMedium.copy(fontFamily = JetBrainsMonoFamily),
                    color = MaterialTheme.colorScheme.onSurface,
                    modifier = Modifier.widthIn(min = 44.dp)
                )
                IconButton(
                    onClick = { onValueChange((value + step).coerceIn(range.start, range.endInclusive)) },
                    modifier = Modifier.size(30.dp)
                ) {
                    Icon(Icons.Default.Add, contentDescription = "Increase $label", modifier = Modifier.size(16.dp))
                }
            }
        }
        Slider(
            value = value.coerceIn(range.start, range.endInclusive),
            onValueChange = onValueChange,
            valueRange = range,
            modifier = Modifier.height(30.dp)
        )
    }
}

@Composable
fun StudioToggleRow(
    label: String,
    checked: Boolean,
    onCheckedChange: (Boolean) -> Unit
) {
    Row(
        modifier = Modifier
            .fillMaxWidth()
            .padding(horizontal = 12.dp, vertical = 4.dp),
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.SpaceBetween
    ) {
        Text(
            text = label,
            style = MaterialTheme.typography.bodyMedium.copy(fontWeight = FontWeight.Medium),
            color = MaterialTheme.colorScheme.onSurface
        )
        Switch(checked = checked, onCheckedChange = onCheckedChange)
    }
}

@Composable
fun ColorSpecSelector(
    spec: ColorSpec,
    onSpecChange: (ColorSpec) -> Unit,
    onOpenColorPicker: (Int, (Int) -> Unit) -> Unit,
    onOpenGradientBuilder: (GradientSpec, (GradientSpec) -> Unit) -> Unit
) {
    Column(modifier = Modifier.fillMaxWidth().padding(horizontal = 12.dp, vertical = 4.dp)) {
        Row(horizontalArrangement = Arrangement.spacedBy(8.dp), verticalAlignment = Alignment.CenterVertically) {
            FilterChip(
                selected = !spec.isGradient,
                onClick = { onSpecChange(spec.copy(isGradient = false)) },
                label = { Text("Color") }
            )
            FilterChip(
                selected = spec.isGradient,
                onClick = { onSpecChange(spec.copy(isGradient = true)) },
                label = { Text("Gradient") }
            )
            Spacer(Modifier.weight(1f))
            FilledTonalButton(
                onClick = {
                    if (!spec.isGradient) {
                        onOpenColorPicker(spec.solidColor) { picked ->
                            onSpecChange(spec.copy(isGradient = false, solidColor = picked))
                        }
                    } else {
                        onOpenGradientBuilder(spec.gradient) { picked ->
                            onSpecChange(spec.copy(isGradient = true, gradient = picked))
                        }
                    }
                },
                contentPadding = PaddingValues(horizontal = 12.dp, vertical = 4.dp),
                modifier = Modifier.height(36.dp)
            ) {
                Icon(Icons.Default.ColorLens, contentDescription = null, modifier = Modifier.size(16.dp))
                Spacer(Modifier.width(4.dp))
                Text(if (!spec.isGradient) "Custom" else "Builder", style = MaterialTheme.typography.labelMedium)
            }
        }
        Spacer(Modifier.height(6.dp))
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .horizontalScroll(rememberScrollState()),
            horizontalArrangement = Arrangement.spacedBy(8.dp)
        ) {
            if (!spec.isGradient) {
                BuiltInContent.colorPresets.forEach { argb ->
                    val selected = spec.solidColor == argb
                    Box(
                        modifier = Modifier
                            .size(36.dp)
                            .clip(CircleShape)
                            .background(Color(argb))
                            .border(
                                width = if (selected) 3.dp else 1.dp,
                                color = if (selected) StudioBlue else MaterialTheme.colorScheme.outline,
                                shape = CircleShape
                            )
                            .clickable { onSpecChange(spec.copy(isGradient = false, solidColor = argb)) }
                    )
                }
            } else {
                BuiltInContent.gradientPresets.forEach { grad ->
                    val colors = grad.stops.sortedBy { it.position }.map { Color(it.color) }
                    Box(
                        modifier = Modifier
                            .size(width = 48.dp, height = 36.dp)
                            .clip(RoundedCornerShape(8.dp))
                            .background(Brush.horizontalGradient(colors))
                            .border(1.dp, MaterialTheme.colorScheme.outline, RoundedCornerShape(8.dp))
                            .clickable { onSpecChange(spec.copy(isGradient = true, gradient = grad)) }
                    )
                }
            }
        }
    }
}

@Composable
fun SolidColorRow(
    label: String,
    color: Int,
    onColorChange: (Int) -> Unit,
    onOpenColorPicker: (Int, (Int) -> Unit) -> Unit
) {
    Column(modifier = Modifier.fillMaxWidth().padding(horizontal = 12.dp, vertical = 4.dp)) {
        Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.SpaceBetween, modifier = Modifier.fillMaxWidth()) {
            Text(label, style = MaterialTheme.typography.labelMedium, color = MaterialTheme.colorScheme.onSurfaceVariant)
            TextButton(onClick = { onOpenColorPicker(color, onColorChange) }) {
                Box(
                    Modifier
                        .size(16.dp)
                        .clip(CircleShape)
                        .background(Color(color))
                        .border(1.dp, MaterialTheme.colorScheme.outline, CircleShape)
                )
                Spacer(Modifier.width(6.dp))
                Text("Picker", style = MaterialTheme.typography.labelMedium)
            }
        }
        Row(
            modifier = Modifier.fillMaxWidth().horizontalScroll(rememberScrollState()),
            horizontalArrangement = Arrangement.spacedBy(8.dp)
        ) {
            BuiltInContent.colorPresets.forEach { argb ->
                Box(
                    modifier = Modifier
                        .size(32.dp)
                        .clip(CircleShape)
                        .background(Color(argb))
                        .border(if (argb == color) 2.5.dp else 1.dp, if (argb == color) StudioBlue else MaterialTheme.colorScheme.outline, CircleShape)
                        .clickable { onColorChange(argb) }
                )
            }
        }
    }
}

@Composable
fun AngleDialControl(
    label: String,
    angleDeg: Float,
    onAngleChange: (Float) -> Unit
) {
    val accent = StudioBlue
    val ringColor = MaterialTheme.colorScheme.outline
    Row(
        modifier = Modifier
            .fillMaxWidth()
            .padding(horizontal = 12.dp, vertical = 6.dp),
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.spacedBy(16.dp)
    ) {
        Box(
            modifier = Modifier
                .size(72.dp)
                .pointerInput(Unit) {
                    detectTapGestures { pos ->
                        val cx = size.width / 2f
                        val cy = size.height / 2f
                        val deg = ((Math.toDegrees(atan2((pos.y - cy).toDouble(), (pos.x - cx).toDouble())) + 360.0) % 360.0).toFloat()
                        onAngleChange(deg)
                    }
                }
                .pointerInput(Unit) {
                    detectDragGestures { change, _ ->
                        change.consume()
                        val pos = change.position
                        val cx = size.width / 2f
                        val cy = size.height / 2f
                        val deg = ((Math.toDegrees(atan2((pos.y - cy).toDouble(), (pos.x - cx).toDouble())) + 360.0) % 360.0).toFloat()
                        onAngleChange(deg)
                    }
                },
            contentAlignment = Alignment.Center
        ) {
            Canvas(modifier = Modifier.fillMaxSize()) {
                val c = Offset(size.width / 2f, size.height / 2f)
                val r = size.minDimension / 2f - 6f
                drawCircle(color = ringColor, radius = r, center = c, style = Stroke(width = 3f))
                val rad = Math.toRadians(angleDeg.toDouble())
                val tip = Offset(c.x + (cos(rad) * r).toFloat(), c.y + (sin(rad) * r).toFloat())
                drawLine(color = accent, start = c, end = tip, strokeWidth = 4f)
                drawCircle(color = accent, radius = 8f, center = tip)
                drawCircle(color = Color.White, radius = 4f, center = c)
            }
        }
        Column(modifier = Modifier.weight(1f)) {
            Text(label, style = MaterialTheme.typography.labelMedium, color = MaterialTheme.colorScheme.onSurfaceVariant)
            Text(
                text = "${angleDeg.roundToInt()}°",
                style = MaterialTheme.typography.titleMedium.copy(fontFamily = JetBrainsMonoFamily),
                color = MaterialTheme.colorScheme.onSurface
            )
            Slider(
                value = angleDeg.coerceIn(0f, 360f),
                onValueChange = onAngleChange,
                valueRange = 0f..360f,
                modifier = Modifier.height(28.dp)
            )
        }
    }
}

@Composable
fun PositionPadControl(
    onNudge: (dx: Float, dy: Float) -> Unit
) {
    var stepPx by remember { mutableFloatStateOf(8f) }
    Column(modifier = Modifier.fillMaxWidth().padding(horizontal = 12.dp, vertical = 4.dp)) {
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceEvenly,
            verticalAlignment = Alignment.CenterVertically
        ) {
            FilledTonalIconButton(onClick = { onNudge(-stepPx, 0f) }, modifier = Modifier.size(48.dp)) {
                Icon(Icons.AutoMirrored.Filled.KeyboardArrowLeft, contentDescription = "Move Left")
            }
            FilledTonalIconButton(onClick = { onNudge(0f, -stepPx) }, modifier = Modifier.size(48.dp)) {
                Icon(Icons.Default.KeyboardArrowUp, contentDescription = "Move Up")
            }
            FilledTonalIconButton(onClick = { onNudge(0f, stepPx) }, modifier = Modifier.size(48.dp)) {
                Icon(Icons.Default.KeyboardArrowDown, contentDescription = "Move Down")
            }
            FilledTonalIconButton(onClick = { onNudge(stepPx, 0f) }, modifier = Modifier.size(48.dp)) {
                Icon(Icons.AutoMirrored.Filled.KeyboardArrowRight, contentDescription = "Move Right")
            }
        }
        StudioSliderRow(
            label = "Move Step",
            value = stepPx,
            range = 1f..40f,
            suffix = "px",
            onValueChange = { stepPx = it }
        )
    }
}

@Composable
fun RelativePositionGrid(
    onAlign: (alignX: Int?, alignY: Int?) -> Unit
) {
    Row(
        modifier = Modifier
            .fillMaxWidth()
            .padding(horizontal = 12.dp, vertical = 8.dp),
        horizontalArrangement = Arrangement.SpaceEvenly
    ) {
        FilledTonalIconButton(onClick = { onAlign(-1, null) }, modifier = Modifier.size(48.dp)) {
            Icon(Icons.Default.AlignHorizontalLeft, contentDescription = "Align Left")
        }
        FilledTonalIconButton(onClick = { onAlign(0, null) }, modifier = Modifier.size(48.dp)) {
            Icon(Icons.Default.AlignHorizontalCenter, contentDescription = "Center Horizontally")
        }
        FilledTonalIconButton(onClick = { onAlign(1, null) }, modifier = Modifier.size(48.dp)) {
            Icon(Icons.Default.AlignHorizontalRight, contentDescription = "Align Right")
        }
        FilledTonalIconButton(onClick = { onAlign(null, -1) }, modifier = Modifier.size(48.dp)) {
            Icon(Icons.Default.AlignVerticalTop, contentDescription = "Align Top")
        }
        FilledTonalIconButton(onClick = { onAlign(null, 0) }, modifier = Modifier.size(48.dp)) {
            Icon(Icons.Default.AlignVerticalCenter, contentDescription = "Center Vertically")
        }
        FilledTonalIconButton(onClick = { onAlign(null, 1) }, modifier = Modifier.size(48.dp)) {
            Icon(Icons.Default.AlignVerticalBottom, contentDescription = "Align Bottom")
        }
    }
}
