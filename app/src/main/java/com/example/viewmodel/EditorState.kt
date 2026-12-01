package com.example.viewmodel

import com.example.data.AutosaveEntity
import com.example.data.CustomFontEntity
import com.example.data.ProjectEntity
import com.example.model.*

enum class DockTab {
    PRESETS,
    TEXT,
    OBJECTS,
    BACKGROUND,
    FILTERS
}

enum class ActiveTool(val title: String, val isTransactional: Boolean = true) {
    NONE("", false),
    // Text tools
    TEXT_STYLES("Styles"),
    TEXT_EDIT("Edit Text"),
    TEXT_POSITION("Position"),
    TEXT_REL_POSITION("Relative Position"),
    TEXT_SIZE("Text Size"),
    TEXT_PADDING("Padding"),
    TEXT_COLOR("Color"),
    TEXT_TEXTURE("Texture"),
    TEXT_OPACITY("Opacity"),
    TEXT_ROTATE("Rotate"),
    TEXT_MASK("Bezier Mask"),
    TEXT_FONT("Font"),
    TEXT_STYLE("Style"),
    TEXT_CURVE("Curve"),
    TEXT_BACKGROUND("Text Background"),
    TEXT_ALIGN("Align"),
    TEXT_SPACING("Spacing"),
    TEXT_LINE_SPACING("Line Spacing"),
    TEXT_STROKE("Stroke"),
    TEXT_SHADOW("Shadow"),
    TEXT_INNER_SHADOW("Inner Shadow"),
    TEXT_EMBOSS("Emboss"),
    TEXT_PERSPECTIVE("Perspective"),
    TEXT_3D_ROTATE("3D Rotate"),
    TEXT_3D_TEXT("3D Text"),
    TEXT_3D_SHADOW("3D Shadow"),
    TEXT_REFLECTION("Reflection"),
    // Object create/edit tools
    OBJ_STICKERS("Stickers & Emoji", false),
    OBJ_SHAPES("Shapes"),
    OBJ_DRAW("Draw"),
    OBJ_BEZIER("Bezier Pen"),
    OBJ_ARROW("Arrow"),
    OBJ_CROP("Crop"),
    OBJ_POSITION("Position"),
    OBJ_REL_SIZE("Relative Size"),
    OBJ_REL_POSITION("Relative Position"),
    OBJ_COLOR("Color Tint"),
    OBJ_TEXTURE("Texture"),
    OBJ_OPACITY("Opacity"),
    OBJ_COLOR_FILTERS("Color Filters"),
    OBJ_STROKE("Stroke"),
    OBJ_ERASER("Eraser"),
    OBJ_MASK("Bezier Mask"),
    OBJ_ERASE_COLOR("Erase Color"),
    OBJ_ROTATE("Rotate"),
    OBJ_3D_ROTATE("3D Rotate"),
    OBJ_3D_SHAPE("3D Shape"),
    OBJ_PERSPECTIVE("Perspective"),
    OBJ_SHADOW("Shadow"),
    OBJ_INNER_SHADOW("Inner Shadow"),
    OBJ_EMBOSS("Emboss"),
    // Background tools
    BG_COLOR("Background Color"),
    BG_IMAGE_SIZE("Image Size"),
    BG_CROP("Crop Background"),
    BG_TEXTURES("Textures"),
    // Global filters
    FILTER_ROTATE("Rotate Canvas"),
    FILTER_VIGNETTE("Vignette"),
    FILTER_NOISE("Noise"),
    FILTER_STRIPES("Stripes"),
    FILTER_BRIGHTNESS("Brightness"),
    FILTER_CONTRAST("Contrast"),
    FILTER_HUE("Hue"),
    FILTER_SATURATION("Saturation"),
    // Utility sheets
    GRID_EDITOR("Grid & Guides", false),
    BATCH_TRANSFORM("Batch Transform")
}

data class DrawBrushState(
    val color: Int = 0xFFE53935.toInt(),
    val penSize: Float = 14f,
    val smoothness: Float = 0.55f,
    val fillInside: Boolean = false,
    val dashed: Boolean = false,
    val neonGlow: Boolean = false,
    val blurRadius: Float = 0f,
    val isEraser: Boolean = false
)

enum class EraserToolMode {
    BRUSH_ERASE,
    BRUSH_RESTORE,
    RECT_ERASE,
    CIRCLE_ERASE,
    LASSO_ERASE
}

data class EraserBrushState(
    val mode: EraserToolMode = EraserToolMode.BRUSH_ERASE,
    val eraseOutside: Boolean = false,
    val brushSize: Float = 0.08f,       // 0.01..0.28 normalized
    val cursorOffsetY: Float = 56f,     // dp finger offset so fingertip doesn't hide reticle
    val blurEdge: Float = 0f,
    val redoOps: List<EraserStrokeOp> = emptyList()
)

data class ColorPickerRequest(
    val initialColor: Int,
    val onColorSelected: (Int) -> Unit
)

data class GradientBuilderRequest(
    val initialGradient: GradientSpec,
    val onGradientSelected: (GradientSpec) -> Unit
)

data class PendingImageImport(
    val localPath: String,
    val forBackground: Boolean = false,
    val forTextureOnSelectedLayer: Boolean = false
)

data class EditorUiState(
    val project: PixelProject = PixelProject(),
    val selectedLayerId: String? = null,
    val activeTab: DockTab = DockTab.TEXT,
    val activeTool: ActiveTool = ActiveTool.NONE,
    val transactionSnapshot: PixelProject? = null,
    val undoStack: List<PixelProject> = emptyList(),
    val redoStack: List<PixelProject> = emptyList(),
    // Viewport & Zoom Lock
    val zoomLockEnabled: Boolean = false,
    val zoomScale: Float = 1f,
    val panX: Float = 0f,
    val panY: Float = 0f,
    // Grid & Guides
    val grid: GridConfig = GridConfig(),
    // Layers Drawer & Multi-Select
    val layersDrawerOpen: Boolean = false,
    val multiSelectMode: Boolean = false,
    val multiSelectedIds: Set<String> = emptySet(),
    // Theme & Modes
    val darkDock: Boolean = true,
    val fullscreenPreview: Boolean = false,
    // Active Tool Sub-States
    val drawBrush: DrawBrushState = DrawBrushState(),
    val eraserBrush: EraserBrushState = EraserBrushState(),
    val eyedropperActive: Boolean = false,
    val eyedropperCallback: ((Int) -> Unit)? = null,
    // Dialogs / Modals
    val showQuotesDialog: Boolean = false,
    val showExportDialog: Boolean = false,
    val showSaveProjectDialog: Boolean = false,
    val showAutosaveDialog: Boolean = false,
    val pendingImportCrop: PendingImageImport? = null,
    val colorPickerRequest: ColorPickerRequest? = null,
    val gradientBuilderRequest: GradientBuilderRequest? = null,
    // Persistence collections
    val savedProjects: List<ProjectEntity> = emptyList(),
    val autosaves: List<AutosaveEntity> = emptyList(),
    val savedStyles: List<SavedTextStyle> = emptyList(),
    val customFonts: List<CustomFontEntity> = emptyList(),
    val recentFontIds: List<String> = emptyList(),
    // Toast / Feedback & Build Update state
    val statusMessage: String? = null,
    val renderVersion: Long = 0L,
    val updateAvailable: Boolean = false
) {
    val selectedLayer: LayerItem?
        get() = project.layers.firstOrNull { it.id == selectedLayerId }

    val canUndo: Boolean get() = undoStack.isNotEmpty()
    val canRedo: Boolean get() = redoStack.isNotEmpty()
}
