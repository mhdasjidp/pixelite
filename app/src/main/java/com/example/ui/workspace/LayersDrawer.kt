package com.example.ui.workspace

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.itemsIndexed
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import com.example.model.LayerItem
import com.example.model.LayerType
import com.example.ui.theme.DangerRed
import com.example.ui.theme.StudioBlue
import com.example.viewmodel.ActiveTool
import com.example.viewmodel.EditorUiState

@Composable
fun LayersSlideOverDrawer(
    state: EditorUiState,
    onClose: () -> Unit,
    onSelectLayer: (String) -> Unit,
    onMoveVisualIndex: (Int, Int) -> Unit,
    onToggleLock: (String) -> Unit,
    onToggleVisible: (String) -> Unit,
    onDeleteLayer: (String) -> Unit,
    onQuickEditLayer: (LayerItem, ActiveTool) -> Unit,
    onCopyLayer: (String) -> Unit,
    onToggleMultiSelect: () -> Unit,
    onToggleMultiLayer: (String) -> Unit,
    onMergeSelected: () -> Unit,
    onOpenBatchTransform: () -> Unit,
    onBatchDelete: () -> Unit
) {
    val visualLayers = remember(state.project.layers) { state.project.layers.reversed() }

    Surface(
        modifier = Modifier
            .widthIn(min = 270.dp, max = 320.dp)
            .fillMaxHeight()
            .testTag("layers_drawer"),
        color = MaterialTheme.colorScheme.surface,
        tonalElevation = 8.dp,
        shadowElevation = 12.dp
    ) {
        Column(modifier = Modifier.fillMaxSize()) {
            // Drawer Header
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .background(MaterialTheme.colorScheme.surfaceVariant)
                    .padding(horizontal = 12.dp, vertical = 10.dp),
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.SpaceBetween
            ) {
                Text(
                    text = "Layers (${visualLayers.size})",
                    style = MaterialTheme.typography.titleMedium,
                    color = MaterialTheme.colorScheme.onSurface
                )
                IconButton(onClick = onClose, modifier = Modifier.size(36.dp)) {
                    Icon(Icons.Default.Close, contentDescription = "Close layers panel")
                }
            }
            HorizontalDivider(color = MaterialTheme.colorScheme.outline.copy(alpha = 0.5f))

            if (visualLayers.isEmpty()) {
                Box(
                    modifier = Modifier.weight(1f).fillMaxWidth(),
                    contentAlignment = Alignment.Center
                ) {
                    Column(horizontalAlignment = Alignment.CenterHorizontally) {
                        Icon(
                            Icons.Default.LayersClear,
                            contentDescription = null,
                            modifier = Modifier.size(40.dp),
                            tint = MaterialTheme.colorScheme.onSurfaceVariant
                        )
                        Spacer(Modifier.height(8.dp))
                        Text("No layers yet", color = MaterialTheme.colorScheme.onSurfaceVariant)
                    }
                }
            } else {
                LazyColumn(
                    modifier = Modifier.weight(1f).fillMaxWidth(),
                    contentPadding = PaddingValues(8.dp),
                    verticalArrangement = Arrangement.spacedBy(6.dp)
                ) {
                    itemsIndexed(visualLayers, key = { _, item -> item.id }) { idx, layer ->
                        LayerRowCard(
                            layer = layer,
                            isSelected = layer.id == state.selectedLayerId,
                            canMoveUp = idx > 0,
                            canMoveDown = idx < visualLayers.lastIndex,
                            multiSelectMode = state.multiSelectMode,
                            isMultiChecked = layer.id in state.multiSelectedIds,
                            onSelect = {
                                if (state.multiSelectMode) onToggleMultiLayer(layer.id)
                                else onSelectLayer(layer.id)
                            },
                            onMoveUp = { onMoveVisualIndex(idx, idx - 1) },
                            onMoveDown = { onMoveVisualIndex(idx, idx + 1) },
                            onToggleLock = { onToggleLock(layer.id) },
                            onToggleVisible = { onToggleVisible(layer.id) },
                            onQuickEdit = { tool -> onQuickEditLayer(layer, tool) },
                            onCopy = { onCopyLayer(layer.id) },
                            onDelete = { onDeleteLayer(layer.id) }
                        )
                    }
                }
            }

            HorizontalDivider(color = MaterialTheme.colorScheme.outline.copy(alpha = 0.5f))

            // Multi-Select Action Footer
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .background(MaterialTheme.colorScheme.surfaceVariant)
                    .navigationBarsPadding()
                    .padding(8.dp),
                verticalArrangement = Arrangement.spacedBy(6.dp)
            ) {
                if (state.multiSelectMode) {
                    Text(
                        text = "${state.multiSelectedIds.size} selected",
                        style = MaterialTheme.typography.labelMedium,
                        color = MaterialTheme.colorScheme.onSurfaceVariant,
                        modifier = Modifier.padding(horizontal = 4.dp)
                    )
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.spacedBy(6.dp)
                    ) {
                        Button(
                            onClick = onMergeSelected,
                            enabled = state.multiSelectedIds.size >= 2,
                            modifier = Modifier.weight(1f).testTag("layers_merge_btn"),
                            contentPadding = PaddingValues(horizontal = 8.dp, vertical = 6.dp)
                        ) {
                            Icon(Icons.Default.MergeType, contentDescription = null, modifier = Modifier.size(16.dp))
                            Spacer(Modifier.width(4.dp))
                            Text("Merge", style = MaterialTheme.typography.labelMedium)
                        }
                        FilledTonalButton(
                            onClick = onOpenBatchTransform,
                            enabled = state.multiSelectedIds.isNotEmpty(),
                            modifier = Modifier.weight(1f).testTag("layers_batch_btn"),
                            contentPadding = PaddingValues(horizontal = 8.dp, vertical = 6.dp)
                        ) {
                            Icon(Icons.Default.Transform, contentDescription = null, modifier = Modifier.size(16.dp))
                            Spacer(Modifier.width(4.dp))
                            Text("Batch", style = MaterialTheme.typography.labelMedium)
                        }
                        IconButton(
                            onClick = onBatchDelete,
                            enabled = state.multiSelectedIds.isNotEmpty(),
                            modifier = Modifier.size(40.dp)
                        ) {
                            Icon(Icons.Default.Delete, contentDescription = "Delete selected layers", tint = DangerRed)
                        }
                    }
                }
                OutlinedButton(
                    onClick = onToggleMultiSelect,
                    modifier = Modifier.fillMaxWidth().testTag("layers_multiselect_toggle")
                ) {
                    Icon(
                        if (state.multiSelectMode) Icons.Default.CheckBox else Icons.Default.Checklist,
                        contentDescription = null,
                        modifier = Modifier.size(18.dp)
                    )
                    Spacer(Modifier.width(6.dp))
                    Text(if (state.multiSelectMode) "Exit Multi-Select" else "Multi-Select (Merge / Batch)")
                }
            }
        }
    }
}

@Composable
private fun LayerRowCard(
    layer: LayerItem,
    isSelected: Boolean,
    canMoveUp: Boolean,
    canMoveDown: Boolean,
    multiSelectMode: Boolean,
    isMultiChecked: Boolean,
    onSelect: () -> Unit,
    onMoveUp: () -> Unit,
    onMoveDown: () -> Unit,
    onToggleLock: () -> Unit,
    onToggleVisible: () -> Unit,
    onQuickEdit: (ActiveTool) -> Unit,
    onCopy: () -> Unit,
    onDelete: () -> Unit
) {
    var showInlineMenu by remember { mutableStateOf(false) }

    val borderColor = if (isSelected) StudioBlue else MaterialTheme.colorScheme.outline.copy(alpha = 0.45f)
    val bgColor = if (isSelected) StudioBlue.copy(alpha = 0.14f) else MaterialTheme.colorScheme.surfaceVariant.copy(alpha = 0.55f)

    Column(
        modifier = Modifier
            .fillMaxWidth()
            .clip(RoundedCornerShape(10.dp))
            .background(bgColor)
            .border(if (isSelected) 1.5.dp else 1.dp, borderColor, RoundedCornerShape(10.dp))
            .clickable(onClick = onSelect)
            .padding(horizontal = 6.dp, vertical = 6.dp)
    ) {
        Row(
            modifier = Modifier.fillMaxWidth(),
            verticalAlignment = Alignment.CenterVertically
        ) {
            if (multiSelectMode) {
                Checkbox(
                    checked = isMultiChecked,
                    onCheckedChange = { onSelect() },
                    modifier = Modifier.size(32.dp)
                )
            } else {
                // 6-dot drag reorder indicator + up/down z-order arrows
                Column(horizontalAlignment = Alignment.CenterHorizontally) {
                    Icon(
                        Icons.Default.KeyboardArrowUp,
                        contentDescription = "Move layer up",
                        tint = if (canMoveUp) MaterialTheme.colorScheme.onSurface else MaterialTheme.colorScheme.onSurface.copy(alpha = 0.25f),
                        modifier = Modifier.size(16.dp).clickable(enabled = canMoveUp, onClick = onMoveUp)
                    )
                    Icon(
                        Icons.Default.DragIndicator,
                        contentDescription = "Reorder handle",
                        tint = MaterialTheme.colorScheme.onSurfaceVariant,
                        modifier = Modifier.size(16.dp)
                    )
                    Icon(
                        Icons.Default.KeyboardArrowDown,
                        contentDescription = "Move layer down",
                        tint = if (canMoveDown) MaterialTheme.colorScheme.onSurface else MaterialTheme.colorScheme.onSurface.copy(alpha = 0.25f),
                        modifier = Modifier.size(16.dp).clickable(enabled = canMoveDown, onClick = onMoveDown)
                    )
                }
            }

            Spacer(Modifier.width(6.dp))

            // Layer Thumbnail / Badge Preview
            Box(
                modifier = Modifier
                    .size(38.dp)
                    .clip(RoundedCornerShape(8.dp))
                    .background(MaterialTheme.colorScheme.surface)
                    .border(1.dp, MaterialTheme.colorScheme.outline.copy(alpha = 0.4f), RoundedCornerShape(8.dp)),
                contentAlignment = Alignment.Center
            ) {
                when (layer.type) {
                    LayerType.TEXT -> Text(
                        "Aa",
                        style = MaterialTheme.typography.titleSmall.copy(fontWeight = FontWeight.Bold),
                        color = StudioBlue
                    )
                    LayerType.STICKER -> Text(layer.stickerConfig?.symbol ?: "⭐")
                    LayerType.SHAPE -> Icon(Icons.Default.Category, contentDescription = null, modifier = Modifier.size(20.dp), tint = StudioBlue)
                    LayerType.IMAGE -> Icon(Icons.Default.Image, contentDescription = null, modifier = Modifier.size(20.dp), tint = StudioBlue)
                    LayerType.DRAW -> Icon(Icons.Default.Draw, contentDescription = null, modifier = Modifier.size(20.dp), tint = StudioBlue)
                    LayerType.BEZIER -> Icon(Icons.Default.Gesture, contentDescription = null, modifier = Modifier.size(20.dp), tint = StudioBlue)
                    LayerType.ARROW -> Icon(Icons.Default.TrendingFlat, contentDescription = null, modifier = Modifier.size(20.dp), tint = StudioBlue)
                }
            }

            Spacer(Modifier.width(8.dp))

            // Label & Preview text
            Column(modifier = Modifier.weight(1f)) {
                Text(
                    text = if (layer.type == LayerType.TEXT) (layer.textConfig?.text ?: layer.name).replace("\n", " ") else layer.name,
                    style = MaterialTheme.typography.bodyMedium.copy(fontWeight = FontWeight.SemiBold),
                    color = MaterialTheme.colorScheme.onSurface,
                    maxLines = 1,
                    overflow = TextOverflow.Ellipsis
                )
                Text(
                    text = layer.type.name.lowercase().replaceFirstChar { it.uppercase() },
                    style = MaterialTheme.typography.labelSmall,
                    color = MaterialTheme.colorScheme.onSurfaceVariant
                )
            }
        }

        // Inline Action Strip: Lock, Hide, Quick-Edit, Delete
        Row(
            modifier = Modifier.fillMaxWidth().padding(top = 4.dp),
            horizontalArrangement = Arrangement.End,
            verticalAlignment = Alignment.CenterVertically
        ) {
            IconButton(onClick = onToggleLock, modifier = Modifier.size(34.dp)) {
                Icon(
                    imageVector = if (layer.locked) Icons.Default.Lock else Icons.Default.LockOpen,
                    contentDescription = if (layer.locked) "Unlock layer" else "Lock layer",
                    tint = if (layer.locked) StudioBlue else MaterialTheme.colorScheme.onSurfaceVariant,
                    modifier = Modifier.size(18.dp)
                )
            }
            IconButton(onClick = onToggleVisible, modifier = Modifier.size(34.dp)) {
                Icon(
                    imageVector = if (layer.visible) Icons.Default.Visibility else Icons.Default.VisibilityOff,
                    contentDescription = if (layer.visible) "Hide layer" else "Show layer",
                    tint = if (!layer.visible) DangerRed else MaterialTheme.colorScheme.onSurfaceVariant,
                    modifier = Modifier.size(18.dp)
                )
            }
            Box {
                IconButton(onClick = { showInlineMenu = true }, modifier = Modifier.size(34.dp)) {
                    Icon(
                        Icons.Default.Edit,
                        contentDescription = "Quick edit layer",
                        tint = MaterialTheme.colorScheme.onSurfaceVariant,
                        modifier = Modifier.size(18.dp)
                    )
                }
                DropdownMenu(expanded = showInlineMenu, onDismissRequest = { showInlineMenu = false }) {
                    val isText = layer.type == LayerType.TEXT
                    if (isText) {
                        DropdownMenuItem(text = { Text("Edit Text") }, onClick = { showInlineMenu = false; onQuickEdit(ActiveTool.TEXT_EDIT) })
                    }
                    DropdownMenuItem(text = { Text("Copy") }, onClick = { showInlineMenu = false; onCopy() })
                    DropdownMenuItem(text = { Text("Position") }, onClick = { showInlineMenu = false; onQuickEdit(if (isText) ActiveTool.TEXT_POSITION else ActiveTool.OBJ_POSITION) })
                    DropdownMenuItem(text = { Text("Rotate") }, onClick = { showInlineMenu = false; onQuickEdit(if (isText) ActiveTool.TEXT_ROTATE else ActiveTool.OBJ_ROTATE) })
                    DropdownMenuItem(text = { Text("Color") }, onClick = { showInlineMenu = false; onQuickEdit(if (isText) ActiveTool.TEXT_COLOR else ActiveTool.OBJ_COLOR) })
                }
            }
            IconButton(onClick = onDelete, modifier = Modifier.size(34.dp)) {
                Icon(
                    Icons.Default.Delete,
                    contentDescription = "Delete layer",
                    tint = DangerRed.copy(alpha = 0.85f),
                    modifier = Modifier.size(18.dp)
                )
            }
        }
    }
}
