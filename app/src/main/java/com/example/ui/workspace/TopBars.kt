package com.example.ui.workspace

import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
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
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import com.example.model.LayerType
import com.example.ui.theme.*
import com.example.viewmodel.ActiveTool
import com.example.viewmodel.EditorUiState
import kotlin.math.roundToInt

@Composable
fun StudioTopBars(
    state: EditorUiState,
    onAddText: () -> Unit,
    onAddCurrentDate: () -> Unit,
    onAddSticker: () -> Unit,
    onAddShape: () -> Unit,
    onAddFromGallery: () -> Unit,
    onAddDraw: () -> Unit,
    onSaveProject: () -> Unit,
    onExportPlp: () -> Unit,
    onSaveImage: () -> Unit,
    onShare: () -> Unit,
    onOpenQuotes: () -> Unit,
    onUseGalleryBg: () -> Unit,
    onUseCameraBg: () -> Unit,
    onFullscreen: () -> Unit,
    onImageSize: () -> Unit,
    onRecoverAutosave: () -> Unit,
    onOpenPlp: () -> Unit,
    onResetProject: () -> Unit,
    onToggleDarkDock: () -> Unit,
    onOpenTool: (ActiveTool) -> Unit,
    onCopySelected: () -> Unit,
    onToFront: () -> Unit,
    onToBack: () -> Unit,
    onDeleteSelected: () -> Unit,
    onUndo: () -> Unit,
    onRedo: () -> Unit,
    onToggleZoomLock: () -> Unit,
    onResetZoom: () -> Unit,
    onToggleGrid: () -> Unit,
    onToggleSnap: () -> Unit,
    onOpenGridEditor: () -> Unit,
    onToggleLayers: () -> Unit,
    onTriggerUpdate: () -> Unit = {}
) {
    var showAddMenu by remember { mutableStateOf(false) }
    var showSaveMenu by remember { mutableStateOf(false) }
    var showOverflowMenu by remember { mutableStateOf(false) }
    var showQuickEditMenu by remember { mutableStateOf(false) }

    Column(modifier = Modifier.fillMaxWidth()) {
        // 1. Classic Flat Studio Blue Primary Header (#1976D2)
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .background(StudioBlue)
                .statusBarsPadding()
                .height(50.dp)
                .padding(horizontal = 4.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            Box {
                IconButton(
                    onClick = { showAddMenu = true },
                    modifier = Modifier.testTag("top_add_btn")
                ) {
                    Icon(Icons.Default.Add, contentDescription = "Add element", tint = Color.White)
                }
                DropdownMenu(expanded = showAddMenu, onDismissRequest = { showAddMenu = false }) {
                    DropdownMenuItem(
                        text = { Text("Text") },
                        leadingIcon = { Icon(Icons.Default.Title, contentDescription = null) },
                        onClick = { showAddMenu = false; onAddText() }
                    )
                    DropdownMenuItem(
                        text = { Text("Current Date") },
                        leadingIcon = { Icon(Icons.Default.CalendarToday, contentDescription = null) },
                        onClick = { showAddMenu = false; onAddCurrentDate() }
                    )
                    DropdownMenuItem(
                        text = { Text("Sticker & Emoji") },
                        leadingIcon = { Icon(Icons.Default.EmojiEmotions, contentDescription = null) },
                        onClick = { showAddMenu = false; onAddSticker() }
                    )
                    DropdownMenuItem(
                        text = { Text("Shapes") },
                        leadingIcon = { Icon(Icons.Default.Category, contentDescription = null) },
                        onClick = { showAddMenu = false; onAddShape() }
                    )
                    DropdownMenuItem(
                        text = { Text("From Gallery") },
                        leadingIcon = { Icon(Icons.Default.PhotoLibrary, contentDescription = null) },
                        onClick = { showAddMenu = false; onAddFromGallery() }
                    )
                    DropdownMenuItem(
                        text = { Text("Draw") },
                        leadingIcon = { Icon(Icons.Default.Draw, contentDescription = null) },
                        onClick = { showAddMenu = false; onAddDraw() }
                    )
                }
            }

            Box {
                IconButton(
                    onClick = { showSaveMenu = true },
                    modifier = Modifier.testTag("top_save_btn")
                ) {
                    Icon(Icons.Default.Save, contentDescription = "Save or Export", tint = Color.White)
                }
                DropdownMenu(expanded = showSaveMenu, onDismissRequest = { showSaveMenu = false }) {
                    DropdownMenuItem(
                        text = { Text("Save Project") },
                        leadingIcon = { Icon(Icons.Default.Folder, contentDescription = null) },
                        onClick = { showSaveMenu = false; onSaveProject() }
                    )
                    DropdownMenuItem(
                        text = { Text("Export .plp Archive") },
                        leadingIcon = { Icon(Icons.Default.FileDownload, contentDescription = null) },
                        onClick = { showSaveMenu = false; onExportPlp() }
                    )
                    DropdownMenuItem(
                        text = { Text("Save Image (PNG/JPG)") },
                        leadingIcon = { Icon(Icons.Default.Image, contentDescription = null) },
                        onClick = { showSaveMenu = false; onSaveImage() }
                    )
                }
            }

            IconButton(
                onClick = onShare,
                modifier = Modifier.testTag("top_share_btn")
            ) {
                Icon(Icons.Default.Share, contentDescription = "Share image", tint = Color.White)
            }

            IconButton(
                onClick = onOpenQuotes,
                modifier = Modifier.testTag("top_quotes_btn")
            ) {
                Icon(Icons.Default.FormatQuote, contentDescription = "Quotes library", tint = Color.White)
            }

            Spacer(Modifier.weight(1f))

            // Compact Update button with active update badge dot
            Box(
                modifier = Modifier
                    .padding(end = 2.dp)
                    .clip(RoundedCornerShape(14.dp))
                    .background(
                        if (state.updateAvailable) Color(0xFFFFB300).copy(alpha = 0.25f)
                        else Color.White.copy(alpha = 0.14f)
                    )
                    .testTag("top_update_btn")
                    .clickable { onTriggerUpdate() }
                    .padding(horizontal = 9.dp, vertical = 5.dp),
                contentAlignment = Alignment.Center
            ) {
                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(4.dp)
                ) {
                    Icon(
                        imageVector = Icons.Default.SystemUpdateAlt,
                        contentDescription = "Update App",
                        tint = Color.White,
                        modifier = Modifier.size(14.dp)
                    )
                    Text(
                        text = "Update",
                        style = MaterialTheme.typography.labelSmall.copy(fontWeight = FontWeight.SemiBold),
                        color = Color.White
                    )
                    if (state.updateAvailable) {
                        Box(
                            modifier = Modifier
                                .size(7.dp)
                                .clip(CircleShape)
                                .background(Color(0xFFFFC107))
                        )
                    }
                }
            }

            IconButton(
                onClick = onToggleDarkDock,
                modifier = Modifier.testTag("top_theme_btn")
            ) {
                Icon(
                    imageVector = if (state.darkDock) Icons.Default.LightMode else Icons.Default.DarkMode,
                    contentDescription = "Toggle light or dark tool dock",
                    tint = Color.White
                )
            }

            Box {
                IconButton(
                    onClick = { showOverflowMenu = true },
                    modifier = Modifier.testTag("top_overflow_btn")
                ) {
                    Icon(Icons.Default.MoreVert, contentDescription = "More options", tint = Color.White)
                }
                DropdownMenu(expanded = showOverflowMenu, onDismissRequest = { showOverflowMenu = false }) {
                    DropdownMenuItem(
                        text = { Text("Use Gallery Image as BG") },
                        leadingIcon = { Icon(Icons.Default.Wallpaper, contentDescription = null) },
                        onClick = { showOverflowMenu = false; onUseGalleryBg() }
                    )
                    DropdownMenuItem(
                        text = { Text("Use Camera Image as BG") },
                        leadingIcon = { Icon(Icons.Default.PhotoCamera, contentDescription = null) },
                        onClick = { showOverflowMenu = false; onUseCameraBg() }
                    )
                    DropdownMenuItem(
                        text = { Text("Fullscreen Preview") },
                        leadingIcon = { Icon(Icons.Default.Fullscreen, contentDescription = null) },
                        onClick = { showOverflowMenu = false; onFullscreen() }
                    )
                    DropdownMenuItem(
                        text = { Text("Export Image") },
                        leadingIcon = { Icon(Icons.Default.Download, contentDescription = null) },
                        onClick = { showOverflowMenu = false; onSaveImage() }
                    )
                    DropdownMenuItem(
                        text = { Text("Image Size") },
                        leadingIcon = { Icon(Icons.Default.AspectRatio, contentDescription = null) },
                        onClick = { showOverflowMenu = false; onImageSize() }
                    )
                    HorizontalDivider()
                    DropdownMenuItem(
                        text = { Text("Recover Autosave") },
                        leadingIcon = { Icon(Icons.Default.History, contentDescription = null) },
                        onClick = { showOverflowMenu = false; onRecoverAutosave() }
                    )
                    DropdownMenuItem(
                        text = { Text("Open .plp File") },
                        leadingIcon = { Icon(Icons.Default.FolderOpen, contentDescription = null) },
                        onClick = { showOverflowMenu = false; onOpenPlp() }
                    )
                    DropdownMenuItem(
                        text = { Text("Reset Canvas") },
                        leadingIcon = { Icon(Icons.Default.RestartAlt, contentDescription = null) },
                        onClick = { showOverflowMenu = false; onResetProject() }
                    )
                }
            }
        }

        // 2. Secondary Contextual Utility Bar
        val utilBg = if (state.darkDock) UtilityBarDark else UtilityBarLight
        val utilFg = if (state.darkDock) Color.White else DockOnSurfaceLight
        val sel = state.selectedLayer

        Row(
            modifier = Modifier
                .fillMaxWidth()
                .background(utilBg)
                .height(44.dp)
                .padding(horizontal = 4.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            // Contextual Quick-Edit
            Box {
                IconButton(
                    onClick = { showQuickEditMenu = true },
                    enabled = sel != null,
                    modifier = Modifier.size(44.dp).testTag("util_quick_edit_btn")
                ) {
                    Icon(
                        Icons.Default.Edit,
                        contentDescription = "Quick edit selected",
                        tint = if (sel != null) utilFg else utilFg.copy(alpha = 0.35f),
                        modifier = Modifier.size(20.dp)
                    )
                }
                DropdownMenu(expanded = showQuickEditMenu, onDismissRequest = { showQuickEditMenu = false }) {
                    val isText = sel?.type == LayerType.TEXT
                    if (isText) {
                        DropdownMenuItem(
                            text = { Text("Edit Text") },
                            leadingIcon = { Icon(Icons.Default.EditNote, contentDescription = null) },
                            onClick = { showQuickEditMenu = false; onOpenTool(ActiveTool.TEXT_EDIT) }
                        )
                    }
                    DropdownMenuItem(
                        text = { Text("Copy") },
                        leadingIcon = { Icon(Icons.Default.ContentCopy, contentDescription = null) },
                        onClick = { showQuickEditMenu = false; onCopySelected() }
                    )
                    DropdownMenuItem(
                        text = { Text("Size") },
                        leadingIcon = { Icon(Icons.Default.FormatSize, contentDescription = null) },
                        onClick = { showQuickEditMenu = false; onOpenTool(if (isText) ActiveTool.TEXT_SIZE else ActiveTool.OBJ_REL_SIZE) }
                    )
                    DropdownMenuItem(
                        text = { Text("Rotate") },
                        leadingIcon = { Icon(Icons.Default.RotateRight, contentDescription = null) },
                        onClick = { showQuickEditMenu = false; onOpenTool(if (isText) ActiveTool.TEXT_ROTATE else ActiveTool.OBJ_ROTATE) }
                    )
                    DropdownMenuItem(
                        text = { Text("Position") },
                        leadingIcon = { Icon(Icons.Default.OpenWith, contentDescription = null) },
                        onClick = { showQuickEditMenu = false; onOpenTool(if (isText) ActiveTool.TEXT_POSITION else ActiveTool.OBJ_POSITION) }
                    )
                    DropdownMenuItem(
                        text = { Text("Color") },
                        leadingIcon = { Icon(Icons.Default.Palette, contentDescription = null) },
                        onClick = { showQuickEditMenu = false; onOpenTool(if (isText) ActiveTool.TEXT_COLOR else ActiveTool.OBJ_COLOR) }
                    )
                    DropdownMenuItem(
                        text = { Text("To Front") },
                        leadingIcon = { Icon(Icons.Default.FlipToFront, contentDescription = null) },
                        onClick = { showQuickEditMenu = false; onToFront() }
                    )
                    DropdownMenuItem(
                        text = { Text("To Back") },
                        leadingIcon = { Icon(Icons.Default.FlipToBack, contentDescription = null) },
                        onClick = { showQuickEditMenu = false; onToBack() }
                    )
                }
            }

            IconButton(
                onClick = onDeleteSelected,
                enabled = sel != null,
                modifier = Modifier.size(44.dp).testTag("util_delete_btn")
            ) {
                Icon(
                    Icons.Default.Delete,
                    contentDescription = "Delete selected layer",
                    tint = if (sel != null) utilFg else utilFg.copy(alpha = 0.35f),
                    modifier = Modifier.size(20.dp)
                )
            }

            IconButton(
                onClick = onUndo,
                enabled = state.canUndo,
                modifier = Modifier.size(44.dp).testTag("util_undo_btn")
            ) {
                Icon(
                    Icons.AutoMirrored.Filled.Undo,
                    contentDescription = "Undo",
                    tint = if (state.canUndo) utilFg else utilFg.copy(alpha = 0.3f),
                    modifier = Modifier.size(20.dp)
                )
            }

            IconButton(
                onClick = onRedo,
                enabled = state.canRedo,
                modifier = Modifier.size(44.dp).testTag("util_redo_btn")
            ) {
                Icon(
                    Icons.AutoMirrored.Filled.Redo,
                    contentDescription = "Redo",
                    tint = if (state.canRedo) utilFg else utilFg.copy(alpha = 0.3f),
                    modifier = Modifier.size(20.dp)
                )
            }

            Spacer(Modifier.weight(1f))

            // Modal Zoom Lock + tappable % readout
            Row(
                verticalAlignment = Alignment.CenterVertically,
                modifier = Modifier
                    .clip(RoundedCornerShape(8.dp))
                    .background(if (state.zoomLockEnabled) StudioBlue else utilFg.copy(alpha = 0.08f))
                    .padding(horizontal = 4.dp, vertical = 2.dp)
            ) {
                Icon(
                    imageVector = Icons.Default.ZoomIn,
                    contentDescription = "Toggle Zoom Lock",
                    tint = if (state.zoomLockEnabled) Color.White else utilFg,
                    modifier = Modifier
                        .size(28.dp)
                        .clip(RoundedCornerShape(6.dp))
                        .testTag("util_zoom_lock_btn")
                        .clickable { onToggleZoomLock() }
                        .padding(4.dp)
                )
                Text(
                    text = "${(state.zoomScale * 100).roundToInt()}%",
                    style = MaterialTheme.typography.labelSmall.copy(
                        fontFamily = JetBrainsMonoFamily,
                        fontWeight = FontWeight.SemiBold
                    ),
                    color = if (state.zoomLockEnabled) Color.White else utilFg,
                    modifier = Modifier
                        .clip(RoundedCornerShape(6.dp))
                        .testTag("util_zoom_reset_btn")
                        .clickable { onResetZoom() }
                        .padding(horizontal = 5.dp, vertical = 4.dp)
                )
            }

            Spacer(Modifier.width(4.dp))

            // Grid & Snap controls
            IconButton(
                onClick = onToggleGrid,
                modifier = Modifier.size(44.dp).testTag("util_grid_btn")
            ) {
                Icon(
                    Icons.Default.GridOn,
                    contentDescription = "Toggle Grid and Guides",
                    tint = if (state.grid.showGrid) StudioCyanAccent else utilFg,
                    modifier = Modifier.size(20.dp)
                )
            }

            if (state.grid.showGrid) {
                IconButton(
                    onClick = onToggleSnap,
                    modifier = Modifier.size(44.dp).testTag("util_snap_btn")
                ) {
                    Icon(
                        Icons.Default.GpsFixed,
                        contentDescription = "Toggle Snap Magnet",
                        tint = if (state.grid.snapEnabled) SnapGreen else utilFg.copy(alpha = 0.45f),
                        modifier = Modifier.size(18.dp)
                    )
                }
                IconButton(
                    onClick = onOpenGridEditor,
                    modifier = Modifier.size(44.dp).testTag("util_grid_edit_btn")
                ) {
                    Icon(
                        Icons.Default.Tune,
                        contentDescription = "Configure Grid and Guides",
                        tint = if (state.grid.editMode) GuideMagenta else utilFg,
                        modifier = Modifier.size(18.dp)
                    )
                }
            }

            // Layers Drawer Toggle with badge count
            Box(
                modifier = Modifier
                    .clip(RoundedCornerShape(8.dp))
                    .background(if (state.layersDrawerOpen) StudioBlue else Color.Transparent)
                    .testTag("util_layers_btn")
                    .clickable { onToggleLayers() }
                    .padding(horizontal = 8.dp, vertical = 6.dp),
                contentAlignment = Alignment.Center
            ) {
                Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(3.dp)) {
                    Icon(
                        Icons.Default.Layers,
                        contentDescription = "Toggle Layers Panel",
                        tint = if (state.layersDrawerOpen) Color.White else utilFg,
                        modifier = Modifier.size(20.dp)
                    )
                    Text(
                        text = "${state.project.layers.size}",
                        style = MaterialTheme.typography.labelSmall.copy(fontFamily = JetBrainsMonoFamily),
                        color = if (state.layersDrawerOpen) Color.White else utilFg
                    )
                }
            }
        }
    }
}
