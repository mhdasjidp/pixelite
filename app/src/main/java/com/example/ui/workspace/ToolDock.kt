package com.example.ui.workspace

import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.FormatAlignLeft
import androidx.compose.material.icons.automirrored.filled.RotateRight
import androidx.compose.material.icons.filled.*
import androidx.compose.material3.*
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import com.example.data.BuiltInTemplate
import com.example.data.ProjectEntity
import com.example.model.*
import com.example.ui.theme.StudioBlue
import com.example.viewmodel.*

@Composable
fun StudioToolDock(
    state: EditorUiState,
    isLandscapeSidebar: Boolean,
    modifier: Modifier = Modifier,
    onSelectTab: (DockTab) -> Unit,
    onOpenTool: (ActiveTool) -> Unit,
    onCancelTool: () -> Unit,
    onCommitTool: () -> Unit,
    onAddText: () -> Unit,
    onOpenQuotes: () -> Unit,
    onAddShape: () -> Unit,
    onAddArrow: () -> Unit,
    onAddBezier: () -> Unit,
    onStartDraw: () -> Unit,
    onImportGalleryObject: () -> Unit,
    onAddSticker: (String) -> Unit,
    onDeleteSelected: () -> Unit,
    onCopySelected: () -> Unit,
    onToFront: () -> Unit,
    onToBack: () -> Unit,
    onUpdateSelectedLayer: ((LayerItem) -> LayerItem) -> Unit,
    onRelativeAlign: (Int?, Int?) -> Unit,
    onUpdateProject: ((PixelProject) -> PixelProject) -> Unit,
    onUpdateGrid: ((GridConfig) -> GridConfig) -> Unit,
    onBatchTransform: (Float, Float, Float, Float) -> Unit,
    onBatchAlign: (Int?, Int?) -> Unit,
    onBatchDelete: () -> Unit,
    onToggleTransparentBg: () -> Unit,
    onUseGalleryBg: () -> Unit,
    onUseCameraBg: () -> Unit,
    onApplyTemplate: (BuiltInTemplate) -> Unit,
    onLoadProject: (ProjectEntity) -> Unit,
    onRenameProject: (String, String) -> Unit,
    onDeleteProject: (String) -> Unit,
    onExportProjectPlp: (ProjectEntity) -> Unit,
    onOpenColorPicker: (Int, (Int) -> Unit) -> Unit,
    onOpenGradientBuilder: (GradientSpec, (GradientSpec) -> Unit) -> Unit,
    onPickTextureImage: () -> Unit,
    onImportCustomFont: () -> Unit,
    onRecordRecentFont: (String) -> Unit,
    onApplyStyle: (SavedTextStyle) -> Unit,
    onSaveCurrentStyle: (String) -> Unit,
    onDeleteSavedStyle: (String) -> Unit,
    onUpdateDrawBrush: ((DrawBrushState) -> DrawBrushState) -> Unit,
    onUndoDrawStroke: () -> Unit,
    onClearDrawStrokes: () -> Unit,
    onUpdateEraserBrush: ((EraserBrushState) -> EraserBrushState) -> Unit,
    onUndoEraserOp: () -> Unit,
    onRedoEraserOp: () -> Unit,
    onToggleZoomLock: () -> Unit,
    onStartCanvasEyedropper: ((Int) -> Unit) -> Unit
) {
    Surface(
        modifier = modifier
            .then(
                if (isLandscapeSidebar) Modifier.widthIn(min = 340.dp, max = 380.dp).width(360.dp).fillMaxHeight()
                else Modifier.fillMaxWidth()
            ),
        color = MaterialTheme.colorScheme.surface,
        tonalElevation = 4.dp,
        shadowElevation = 8.dp
    ) {
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .then(if (isLandscapeSidebar) Modifier.fillMaxHeight() else Modifier)
                .navigationBarsPadding()
        ) {
            HorizontalDivider(color = MaterialTheme.colorScheme.outline.copy(alpha = 0.6f))

            if (state.activeTool != ActiveTool.NONE) {
                // Transactional Tool Inspector Sheet
                TransactionalSheetHeader(
                    title = state.activeTool.title,
                    isTransactional = state.activeTool.isTransactional,
                    onCancel = onCancelTool,
                    onCommit = onCommitTool
                )
                Box(
                    modifier = Modifier
                        .fillMaxWidth()
                        .then(
                            if (isLandscapeSidebar) Modifier.weight(1f)
                            else Modifier.heightIn(min = 124.dp, max = 248.dp)
                        )
                ) {
                    val sel = state.selectedLayer
                    when {
                        state.activeTool.name.startsWith("TEXT_") && sel != null -> {
                            TextInspectorContent(
                                tool = state.activeTool,
                                layer = sel,
                                state = state,
                                onUpdateLayer = onUpdateSelectedLayer,
                                onRelativeAlign = onRelativeAlign,
                                onOpenColorPicker = onOpenColorPicker,
                                onOpenGradientBuilder = onOpenGradientBuilder,
                                onPickTextureImage = onPickTextureImage,
                                onImportCustomFont = onImportCustomFont,
                                onRecordRecentFont = onRecordRecentFont,
                                onApplyStyle = onApplyStyle,
                                onSaveCurrentStyle = onSaveCurrentStyle,
                                onDeleteSavedStyle = onDeleteSavedStyle
                            )
                        }
                        state.activeTool.name.startsWith("OBJ_") -> {
                            ObjectInspectorContent(
                                tool = state.activeTool,
                                layer = sel,
                                state = state,
                                onAddSticker = onAddSticker,
                                onUpdateLayer = onUpdateSelectedLayer,
                                onRelativeAlign = onRelativeAlign,
                                onOpenColorPicker = onOpenColorPicker,
                                onOpenGradientBuilder = onOpenGradientBuilder,
                                onPickTextureImage = onPickTextureImage,
                                onUpdateDrawBrush = onUpdateDrawBrush,
                                onUndoDrawStroke = onUndoDrawStroke,
                                onClearDrawStrokes = onClearDrawStrokes,
                                onUpdateEraserBrush = onUpdateEraserBrush,
                                onUndoEraserOp = onUndoEraserOp,
                                onRedoEraserOp = onRedoEraserOp,
                                onToggleZoomLock = onToggleZoomLock,
                                onStartCanvasEyedropper = onStartCanvasEyedropper
                            )
                        }
                        else -> {
                            BackgroundAndFilterInspector(
                                tool = state.activeTool,
                                state = state,
                                onUpdateProject = onUpdateProject,
                                onUpdateGrid = onUpdateGrid,
                                onBatchTransform = onBatchTransform,
                                onBatchAlign = onBatchAlign,
                                onBatchDelete = onBatchDelete,
                                onOpenColorPicker = onOpenColorPicker,
                                onOpenGradientBuilder = onOpenGradientBuilder
                            )
                        }
                    }
                }
            } else {
                // Tool Ribbon / Responsive Wrapping Grid for Active Tab
                Box(
                    modifier = Modifier
                        .fillMaxWidth()
                        .then(if (isLandscapeSidebar) Modifier.weight(1f) else Modifier.heightIn(min = 78.dp, max = 92.dp)),
                    contentAlignment = if (isLandscapeSidebar) Alignment.TopStart else Alignment.CenterStart
                ) {
                    when (state.activeTab) {
                        DockTab.PRESETS -> PresetsTabRibbon(
                            savedProjects = state.savedProjects,
                            onApplyTemplate = onApplyTemplate,
                            onLoadProject = onLoadProject,
                            onRenameProject = onRenameProject,
                            onDeleteProject = onDeleteProject,
                            onExportProjectPlp = onExportProjectPlp
                        )

                        DockTab.TEXT -> TextToolsRibbon(
                            selectedText = state.selectedLayer?.takeIf { it.type == LayerType.TEXT },
                            isLandscapeSidebar = isLandscapeSidebar,
                            onAddText = onAddText,
                            onOpenQuotes = onOpenQuotes,
                            onOpenTool = onOpenTool,
                            onDelete = onDeleteSelected,
                            onCopy = onCopySelected,
                            onToFront = onToFront,
                            onToBack = onToBack
                        )

                        DockTab.OBJECTS -> ObjectToolsRibbon(
                            selectedObject = state.selectedLayer?.takeIf { it.type != LayerType.TEXT },
                            isLandscapeSidebar = isLandscapeSidebar,
                            onOpenTool = onOpenTool,
                            onImportGallery = onImportGalleryObject,
                            onStartDraw = onStartDraw,
                            onAddShape = onAddShape,
                            onAddBezier = onAddBezier,
                            onAddArrow = onAddArrow,
                            onDelete = onDeleteSelected,
                            onCopy = onCopySelected,
                            onToFront = onToFront,
                            onToBack = onToBack
                        )

                        DockTab.BACKGROUND -> BackgroundToolsRibbon(
                            isTransparent = state.project.background.mode == BackgroundMode.TRANSPARENT,
                            isLandscapeSidebar = isLandscapeSidebar,
                            onOpenTool = onOpenTool,
                            onToggleTransparent = onToggleTransparentBg,
                            onUseGallery = onUseGalleryBg,
                            onUseCamera = onUseCameraBg
                        )

                        DockTab.FILTERS -> FiltersToolsRibbon(
                            isLandscapeSidebar = isLandscapeSidebar,
                            onOpenTool = onOpenTool
                        )
                    }
                }
            }

            HorizontalDivider(color = MaterialTheme.colorScheme.outline.copy(alpha = 0.5f))

            // 5 Persistent Bottom Tabs (Presets, Text A, Objects, Background, Global Filters)
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .height(52.dp)
                    .background(MaterialTheme.colorScheme.surfaceVariant.copy(alpha = 0.7f)),
                horizontalArrangement = Arrangement.SpaceEvenly,
                verticalAlignment = Alignment.CenterVertically
            ) {
                DockTabItem(DockTab.PRESETS, state.activeTab == DockTab.PRESETS, Icons.Default.AutoAwesomeMosaic, "Presets", "tab_presets") { onSelectTab(DockTab.PRESETS) }
                DockTabItem(DockTab.TEXT, state.activeTab == DockTab.TEXT, Icons.Default.Title, "A", "tab_text") { onSelectTab(DockTab.TEXT) }
                DockTabItem(DockTab.OBJECTS, state.activeTab == DockTab.OBJECTS, Icons.Default.Hexagon, "Objects", "tab_objects") { onSelectTab(DockTab.OBJECTS) }
                DockTabItem(DockTab.BACKGROUND, state.activeTab == DockTab.BACKGROUND, Icons.Default.FilterNone, "Canvas", "tab_background") { onSelectTab(DockTab.BACKGROUND) }
                DockTabItem(DockTab.FILTERS, state.activeTab == DockTab.FILTERS, Icons.Default.AutoFixHigh, "Filters", "tab_filters") { onSelectTab(DockTab.FILTERS) }
            }
        }
    }
}

@Composable
private fun DockTabItem(
    tab: DockTab,
    selected: Boolean,
    icon: ImageVector,
    label: String,
    tag: String,
    onClick: () -> Unit
) {
    val tint = if (selected) StudioBlue else MaterialTheme.colorScheme.onSurfaceVariant
    Column(
        modifier = Modifier
            .widthIn(min = 56.dp)
            .fillMaxHeight()
            .testTag(tag)
            .clickable(onClick = onClick)
            .padding(vertical = 4.dp),
        horizontalAlignment = Alignment.CenterHorizontally,
        verticalArrangement = Arrangement.Center
    ) {
        Icon(icon, contentDescription = label, tint = tint, modifier = Modifier.size(21.dp))
        Text(
            text = label,
            style = MaterialTheme.typography.labelSmall.copy(
                fontWeight = if (selected) FontWeight.Bold else FontWeight.Medium
            ),
            color = tint
        )
        if (selected) {
            Spacer(Modifier.height(2.dp))
            Box(Modifier.width(24.dp).height(2.5.dp).background(StudioBlue))
        }
    }
}

@OptIn(ExperimentalLayoutApi::class)
@Composable
private fun AdaptiveToolsContainer(
    isLandscapeSidebar: Boolean,
    content: @Composable () -> Unit
) {
    if (isLandscapeSidebar) {
        FlowRow(
            modifier = Modifier
                .fillMaxWidth()
                .verticalScroll(rememberScrollState())
                .padding(horizontal = 8.dp, vertical = 8.dp),
            horizontalArrangement = Arrangement.spacedBy(4.dp),
            verticalArrangement = Arrangement.spacedBy(6.dp)
        ) {
            content()
        }
    } else {
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .horizontalScroll(rememberScrollState())
                .padding(horizontal = 10.dp, vertical = 4.dp),
            horizontalArrangement = Arrangement.spacedBy(4.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            content()
        }
    }
}

@Composable
private fun TextToolsRibbon(
    selectedText: LayerItem?,
    isLandscapeSidebar: Boolean = false,
    onAddText: () -> Unit,
    onOpenQuotes: () -> Unit,
    onOpenTool: (ActiveTool) -> Unit,
    onDelete: () -> Unit,
    onCopy: () -> Unit,
    onToFront: () -> Unit,
    onToBack: () -> Unit
) {
    AdaptiveToolsContainer(isLandscapeSidebar = isLandscapeSidebar) {
        if (selectedText == null) {
            ToolRibbonButton(Icons.Default.Add, "+ Text", tag = "tool_add_text", onClick = onAddText)
            ToolRibbonButton(Icons.Default.FormatQuote, "Quotes", tag = "tool_quotes", onClick = onOpenQuotes)
        } else {
            // All 30 PixelLab Text Tools in authentic studio order
            ToolRibbonButton(Icons.Default.Style, "Styles", onClick = { onOpenTool(ActiveTool.TEXT_STYLES) })
            ToolRibbonButton(Icons.Default.Edit, "Edit", tag = "tool_text_edit", onClick = { onOpenTool(ActiveTool.TEXT_EDIT) })
            ToolRibbonButton(Icons.Default.Delete, "Delete", onClick = onDelete)
            ToolRibbonButton(Icons.Default.ContentCopy, "Copy", onClick = onCopy)
            ToolRibbonButton(Icons.Default.FlipToFront, "To Front", onClick = onToFront)
            ToolRibbonButton(Icons.Default.FlipToBack, "To Back", onClick = onToBack)
            ToolRibbonButton(Icons.Default.OpenWith, "Position", onClick = { onOpenTool(ActiveTool.TEXT_POSITION) })
            ToolRibbonButton(Icons.Default.AlignHorizontalCenter, "Rel. Pos", onClick = { onOpenTool(ActiveTool.TEXT_REL_POSITION) })
            ToolRibbonButton(Icons.Default.FormatSize, "Size", onClick = { onOpenTool(ActiveTool.TEXT_SIZE) })
            ToolRibbonButton(Icons.Default.SpaceBar, "Padding", onClick = { onOpenTool(ActiveTool.TEXT_PADDING) })
            ToolRibbonButton(Icons.Default.FormatColorFill, "Color", tag = "tool_text_color", onClick = { onOpenTool(ActiveTool.TEXT_COLOR) })
            ToolRibbonButton(Icons.Default.Texture, "Texture", onClick = { onOpenTool(ActiveTool.TEXT_TEXTURE) })
            ToolRibbonButton(Icons.Default.Opacity, "Opacity", onClick = { onOpenTool(ActiveTool.TEXT_OPACITY) })
            ToolRibbonButton(Icons.AutoMirrored.Filled.RotateRight, "Rotate", onClick = { onOpenTool(ActiveTool.TEXT_ROTATE) })
            ToolRibbonButton(Icons.Default.ContentCut, "Mask", onClick = { onOpenTool(ActiveTool.TEXT_MASK) })
            ToolRibbonButton(Icons.Default.FontDownload, "Font", tag = "tool_text_font", onClick = { onOpenTool(ActiveTool.TEXT_FONT) })
            ToolRibbonButton(Icons.Default.FormatBold, "Style", onClick = { onOpenTool(ActiveTool.TEXT_STYLE) })
            ToolRibbonButton(Icons.Default.Gesture, "Curve", tag = "tool_text_curve", onClick = { onOpenTool(ActiveTool.TEXT_CURVE) })
            ToolRibbonButton(Icons.Default.FormatColorText, "Background", onClick = { onOpenTool(ActiveTool.TEXT_BACKGROUND) })
            ToolRibbonButton(Icons.AutoMirrored.Filled.FormatAlignLeft, "Align", onClick = { onOpenTool(ActiveTool.TEXT_ALIGN) })
            ToolRibbonButton(Icons.Default.FormatLineSpacing, "Spacing", onClick = { onOpenTool(ActiveTool.TEXT_SPACING) })
            ToolRibbonButton(Icons.Default.Height, "Line Sp.", onClick = { onOpenTool(ActiveTool.TEXT_LINE_SPACING) })
            ToolRibbonButton(Icons.Default.BorderColor, "Stroke", onClick = { onOpenTool(ActiveTool.TEXT_STROKE) })
            ToolRibbonButton(Icons.Default.BlurOn, "Shadow", onClick = { onOpenTool(ActiveTool.TEXT_SHADOW) })
            ToolRibbonButton(Icons.Default.BlurCircular, "Inner Sh.", onClick = { onOpenTool(ActiveTool.TEXT_INNER_SHADOW) })
            ToolRibbonButton(Icons.Default.BrightnessHigh, "Emboss", onClick = { onOpenTool(ActiveTool.TEXT_EMBOSS) })
            ToolRibbonButton(Icons.Default.Transform, "Perspective", onClick = { onOpenTool(ActiveTool.TEXT_PERSPECTIVE) })
            ToolRibbonButton(Icons.Default.ScreenRotation, "3D Rotate", onClick = { onOpenTool(ActiveTool.TEXT_3D_ROTATE) })
            ToolRibbonButton(Icons.Default.ViewInAr, "3D Text", tag = "tool_3d_text", onClick = { onOpenTool(ActiveTool.TEXT_3D_TEXT) })
            ToolRibbonButton(Icons.Default.LensBlur, "3D Shadow", onClick = { onOpenTool(ActiveTool.TEXT_3D_SHADOW) })
            ToolRibbonButton(Icons.Default.Flip, "Reflection", onClick = { onOpenTool(ActiveTool.TEXT_REFLECTION) })
        }
    }
}

@Composable
private fun ObjectToolsRibbon(
    selectedObject: LayerItem?,
    isLandscapeSidebar: Boolean = false,
    onOpenTool: (ActiveTool) -> Unit,
    onImportGallery: () -> Unit,
    onStartDraw: () -> Unit,
    onAddShape: () -> Unit,
    onAddBezier: () -> Unit,
    onAddArrow: () -> Unit,
    onDelete: () -> Unit,
    onCopy: () -> Unit,
    onToFront: () -> Unit,
    onToBack: () -> Unit
) {
    AdaptiveToolsContainer(isLandscapeSidebar = isLandscapeSidebar) {
        if (selectedObject == null) {
            ToolRibbonButton(Icons.Default.EmojiEmotions, "Stickers", tag = "tool_obj_stickers", onClick = { onOpenTool(ActiveTool.OBJ_STICKERS) })
            ToolRibbonButton(Icons.Default.AddPhotoAlternate, "Import", tag = "tool_obj_import", onClick = onImportGallery)
            ToolRibbonButton(Icons.Default.Draw, "Draw", tag = "tool_obj_draw", onClick = onStartDraw)
            ToolRibbonButton(Icons.Default.Category, "Shapes", tag = "tool_obj_shapes", onClick = onAddShape)
            ToolRibbonButton(Icons.Default.Timeline, "Bezier", tag = "tool_obj_bezier", onClick = onAddBezier)
            ToolRibbonButton(Icons.Default.TrendingFlat, "Arrow", tag = "tool_obj_arrow", onClick = onAddArrow)
        } else {
            // All 23 Object Edit Tools
            val editTool = when (selectedObject.type) {
                LayerType.SHAPE -> ActiveTool.OBJ_SHAPES
                LayerType.DRAW -> ActiveTool.OBJ_DRAW
                LayerType.BEZIER -> ActiveTool.OBJ_BEZIER
                LayerType.ARROW -> ActiveTool.OBJ_ARROW
                LayerType.STICKER -> ActiveTool.OBJ_STICKERS
                else -> ActiveTool.OBJ_CROP
            }
            ToolRibbonButton(Icons.Default.Edit, "Edit", onClick = { onOpenTool(editTool) })
            ToolRibbonButton(Icons.Default.Delete, "Delete", onClick = onDelete)
            ToolRibbonButton(Icons.Default.Crop, "Crop", onClick = { onOpenTool(ActiveTool.OBJ_CROP) })
            ToolRibbonButton(Icons.Default.ContentCopy, "Copy", onClick = onCopy)
            ToolRibbonButton(Icons.Default.FlipToFront, "To Front", onClick = onToFront)
            ToolRibbonButton(Icons.Default.FlipToBack, "To Back", onClick = onToBack)
            ToolRibbonButton(Icons.Default.OpenWith, "Position", onClick = { onOpenTool(ActiveTool.OBJ_POSITION) })
            ToolRibbonButton(Icons.Default.PhotoSizeSelectLarge, "Rel. Size", onClick = { onOpenTool(ActiveTool.OBJ_REL_SIZE) })
            ToolRibbonButton(Icons.Default.AlignHorizontalCenter, "Rel. Pos", onClick = { onOpenTool(ActiveTool.OBJ_REL_POSITION) })
            ToolRibbonButton(Icons.Default.FormatColorFill, "Color", onClick = { onOpenTool(ActiveTool.OBJ_COLOR) })
            ToolRibbonButton(Icons.Default.Texture, "Texture", onClick = { onOpenTool(ActiveTool.OBJ_TEXTURE) })
            ToolRibbonButton(Icons.Default.Opacity, "Opacity", onClick = { onOpenTool(ActiveTool.OBJ_OPACITY) })
            ToolRibbonButton(Icons.Default.Tune, "Filters", onClick = { onOpenTool(ActiveTool.OBJ_COLOR_FILTERS) })
            ToolRibbonButton(Icons.Default.BorderColor, "Stroke", onClick = { onOpenTool(ActiveTool.OBJ_STROKE) })
            ToolRibbonButton(Icons.Default.AutoFixNormal, "Eraser", tag = "tool_obj_eraser", onClick = { onOpenTool(ActiveTool.OBJ_ERASER) })
            ToolRibbonButton(Icons.Default.ContentCut, "Mask", onClick = { onOpenTool(ActiveTool.OBJ_MASK) })
            ToolRibbonButton(Icons.Default.Colorize, "Erase Color", tag = "tool_erase_color", onClick = { onOpenTool(ActiveTool.OBJ_ERASE_COLOR) })
            ToolRibbonButton(Icons.AutoMirrored.Filled.RotateRight, "Rotate", onClick = { onOpenTool(ActiveTool.OBJ_ROTATE) })
            ToolRibbonButton(Icons.Default.ScreenRotation, "3D Rotate", onClick = { onOpenTool(ActiveTool.OBJ_3D_ROTATE) })
            ToolRibbonButton(Icons.Default.ViewInAr, "3D Shape", onClick = { onOpenTool(ActiveTool.OBJ_3D_SHAPE) })
            ToolRibbonButton(Icons.Default.Transform, "Perspective", onClick = { onOpenTool(ActiveTool.OBJ_PERSPECTIVE) })
            ToolRibbonButton(Icons.Default.BlurOn, "Shadow", onClick = { onOpenTool(ActiveTool.OBJ_SHADOW) })
            ToolRibbonButton(Icons.Default.BlurCircular, "Inner Sh.", onClick = { onOpenTool(ActiveTool.OBJ_INNER_SHADOW) })
            ToolRibbonButton(Icons.Default.BrightnessHigh, "Emboss", onClick = { onOpenTool(ActiveTool.OBJ_EMBOSS) })
        }
    }
}

@Composable
private fun BackgroundToolsRibbon(
    isTransparent: Boolean,
    isLandscapeSidebar: Boolean = false,
    onOpenTool: (ActiveTool) -> Unit,
    onToggleTransparent: () -> Unit,
    onUseGallery: () -> Unit,
    onUseCamera: () -> Unit
) {
    AdaptiveToolsContainer(isLandscapeSidebar = isLandscapeSidebar) {
        ToolRibbonButton(Icons.Default.FormatColorFill, "Color", onClick = { onOpenTool(ActiveTool.BG_COLOR) })
        ToolRibbonButton(Icons.Default.GridOn, "Transparent", active = isTransparent, tag = "tool_bg_transparent", onClick = onToggleTransparent)
        ToolRibbonButton(Icons.Default.AspectRatio, "Image Size", tag = "tool_bg_size", onClick = { onOpenTool(ActiveTool.BG_IMAGE_SIZE) })
        ToolRibbonButton(Icons.Default.Crop, "Crop", onClick = { onOpenTool(ActiveTool.BG_CROP) })
        ToolRibbonButton(Icons.Default.Texture, "Textures", onClick = { onOpenTool(ActiveTool.BG_TEXTURES) })
        ToolRibbonButton(Icons.Default.PhotoLibrary, "From Gallery", onClick = onUseGallery)
        ToolRibbonButton(Icons.Default.PhotoCamera, "From Camera", onClick = onUseCamera)
    }
}

@Composable
private fun FiltersToolsRibbon(
    isLandscapeSidebar: Boolean = false,
    onOpenTool: (ActiveTool) -> Unit
) {
    AdaptiveToolsContainer(isLandscapeSidebar = isLandscapeSidebar) {
        ToolRibbonButton(Icons.AutoMirrored.Filled.RotateRight, "Rotate", onClick = { onOpenTool(ActiveTool.FILTER_ROTATE) })
        ToolRibbonButton(Icons.Default.Vignette, "Vignette", tag = "tool_filter_vignette", onClick = { onOpenTool(ActiveTool.FILTER_VIGNETTE) })
        ToolRibbonButton(Icons.Default.Grain, "Noise", onClick = { onOpenTool(ActiveTool.FILTER_NOISE) })
        ToolRibbonButton(Icons.Default.ViewHeadline, "Stripes", onClick = { onOpenTool(ActiveTool.FILTER_STRIPES) })
        ToolRibbonButton(Icons.Default.Brightness6, "Brightness", onClick = { onOpenTool(ActiveTool.FILTER_BRIGHTNESS) })
        ToolRibbonButton(Icons.Default.Contrast, "Contrast", onClick = { onOpenTool(ActiveTool.FILTER_CONTRAST) })
        ToolRibbonButton(Icons.Default.ColorLens, "Hue", onClick = { onOpenTool(ActiveTool.FILTER_HUE) })
        ToolRibbonButton(Icons.Default.InvertColors, "Saturation", onClick = { onOpenTool(ActiveTool.FILTER_SATURATION) })
    }
}
