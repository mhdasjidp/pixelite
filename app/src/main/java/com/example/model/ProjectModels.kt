package com.example.model

import com.squareup.moshi.JsonClass
import java.util.UUID

enum class GradientDirection {
    HORIZONTAL,
    VERTICAL,
    DIAGONAL_TL_BR,
    DIAGONAL_BL_TR,
    RADIAL_CENTER,
    RADIAL_EDGE
}

@JsonClass(generateAdapter = true)
data class GradientStop(
    val position: Float, // 0f..1f
    val color: Int       // ARGB
)

@JsonClass(generateAdapter = true)
data class GradientSpec(
    val direction: GradientDirection = GradientDirection.HORIZONTAL,
    val stops: List<GradientStop> = listOf(
        GradientStop(0f, 0xFF1976D2.toInt()),
        GradientStop(1f, 0xFF26C6DA.toInt())
    )
)

@JsonClass(generateAdapter = true)
data class ColorSpec(
    val isGradient: Boolean = false,
    val solidColor: Int = 0xFFFFFFFF.toInt(),
    val gradient: GradientSpec = GradientSpec()
)

enum class LayerType {
    TEXT,
    SHAPE,
    IMAGE,
    STICKER,
    DRAW,
    BEZIER,
    ARROW
}

enum class TextAlignMode {
    LEFT, CENTER, RIGHT, JUSTIFY
}

@JsonClass(generateAdapter = true)
data class TextStyleRange(
    val start: Int,
    val end: Int,
    val bold: Boolean? = null,
    val italic: Boolean? = null,
    val underline: Boolean? = null,
    val color: Int? = null,
    val fontId: String? = null
)

@JsonClass(generateAdapter = true)
data class TextBackgroundConfig(
    val enabled: Boolean = false,
    val fill: ColorSpec = ColorSpec(solidColor = 0xAA000000.toInt()),
    val padLeft: Float = 16f,
    val padRight: Float = 16f,
    val padTop: Float = 8f,
    val padBottom: Float = 8f,
    val cornerRadius: Float = 12f
)

@JsonClass(generateAdapter = true)
data class StrokeConfig(
    val enabled: Boolean = false,
    val fill: ColorSpec = ColorSpec(solidColor = 0xFF000000.toInt()),
    val width: Float = 4f,
    val opacity: Float = 1f
)

@JsonClass(generateAdapter = true)
data class ShadowConfig(
    val enabled: Boolean = false,
    val color: Int = 0xCC000000.toInt(),
    val opacity: Float = 0.8f,
    val blurRadius: Float = 12f,
    val outerGlow: Boolean = false,
    val offsetX: Float = 6f,
    val offsetY: Float = 6f
)

@JsonClass(generateAdapter = true)
data class InnerShadowConfig(
    val enabled: Boolean = false,
    val color: Int = 0xCC000000.toInt(),
    val blurRadius: Float = 10f,
    val offsetX: Float = 4f,
    val offsetY: Float = 4f
)

@JsonClass(generateAdapter = true)
data class EmbossConfig(
    val enabled: Boolean = false,
    val lightAngle: Float = 45f,    // 0..360
    val intensity: Float = 0.7f,    // 0..1
    val ambient: Float = 0.5f,      // 0..1
    val specular: Float = 0.6f,     // 0..1
    val bevel: Float = 6f           // 1..20
)

@JsonClass(generateAdapter = true)
data class PerspectivePins(
    val enabled: Boolean = false,
    val tlX: Float = 0f, val tlY: Float = 0f,
    val trX: Float = 1f, val trY: Float = 0f,
    val brX: Float = 1f, val brY: Float = 1f,
    val blX: Float = 0f, val blY: Float = 1f
)

enum class ExtrusionColorMode {
    AUTO, COLOR, GRADIENT
}

@JsonClass(generateAdapter = true)
data class Effect3DConfig(
    val enabled: Boolean = false,
    val isOblique: Boolean = false, // false = Perspective, true = Oblique
    val depth: Float = 12f,         // 1..50
    val darken: Float = 0.35f,      // 0..1
    val colorMode: ExtrusionColorMode = ExtrusionColorMode.AUTO,
    val customFill: ColorSpec = ColorSpec(solidColor = 0xFF0D47A1.toInt()),
    val obliqueAngle: Float = 45f,  // 0..360
    val rotX: Float = 0f,           // -60..60
    val rotY: Float = 0f,           // -60..60
    val rotZ: Float = 0f,           // -180..180
    val lightEnabled: Boolean = true,
    val lightAngle: Float = 45f,    // 0..360
    val lightIntensity: Float = 0.7f,
    val lightShadow: Float = 0.5f,
    val lightSpecular: Float = 0.5f
)

@JsonClass(generateAdapter = true)
data class Shadow3DConfig(
    val enabled: Boolean = false,
    val color: Int = 0x99000000.toInt(),
    val opacity: Float = 0.6f,
    val blur: Float = 16f,
    val expand: Float = 1.0f // 0.5..2.0
)

@JsonClass(generateAdapter = true)
data class ReflectionConfig(
    val enabled: Boolean = false,
    val verticalOffset: Float = 4f
)

@JsonClass(generateAdapter = true)
data class TextureConfig(
    val enabled: Boolean = false,
    val sourcePath: String? = null,   // drawable res name ("res:img_tex_marble") or file path
    val maintainRatio: Boolean = true,
    val scale: Float = 1f             // 0.2..3.0
)

@JsonClass(generateAdapter = true)
data class BezierNode(
    val x: Float,      // normalized 0..1 inside bounding box
    val y: Float,
    val inDx: Float = -0.08f,
    val inDy: Float = 0f,
    val outDx: Float = 0.08f,
    val outDy: Float = 0f
)

@JsonClass(generateAdapter = true)
data class MaskConfig(
    val enabled: Boolean = false,
    val modeOut: Boolean = false, // false = In (clip inside), true = Out (punch hole)
    val nodes: List<BezierNode> = listOf(
        BezierNode(0.15f, 0.2f, -0.05f, 0.05f, 0.1f, -0.05f),
        BezierNode(0.85f, 0.2f, -0.1f, -0.05f, 0.05f, 0.05f),
        BezierNode(0.85f, 0.8f, 0.05f, -0.05f, -0.1f, 0.05f),
        BezierNode(0.15f, 0.8f, 0.1f, 0.05f, -0.05f, -0.05f)
    )
)

@JsonClass(generateAdapter = true)
data class ColorFilterConfig(
    val hue: Float = 0f,          // -180..180
    val saturation: Float = 0f,   // -100..100
    val brightness: Float = 0f,   // -100..100
    val contrast: Float = 0f      // -100..100
)

@JsonClass(generateAdapter = true)
data class ChromaKeyEntry(
    val color: Int = 0xFFFFFFFF.toInt(),
    val tolerance: Int = 18, // 0..70
    val smooth: Int = 2      // 0..5
)

@JsonClass(generateAdapter = true)
data class CropRectConfig(
    val left: Float = 0f,   // 0..1
    val top: Float = 0f,    // 0..1
    val right: Float = 1f,  // 0..1
    val bottom: Float = 1f, // 0..1
    val circleCrop: Boolean = false,
    val rotationQuarter: Int = 0 // 0, 90, 180, 270
)

enum class EraserOpType {
    BRUSH_ERASE,
    BRUSH_RESTORE,
    RECT_ERASE_IN,
    RECT_ERASE_OUT,
    CIRCLE_ERASE_IN,
    CIRCLE_ERASE_OUT,
    LASSO_ERASE_IN,
    LASSO_ERASE_OUT
}

@JsonClass(generateAdapter = true)
data class PathPoint(
    val x: Float,
    val y: Float
)

@JsonClass(generateAdapter = true)
data class EraserStrokeOp(
    val type: EraserOpType = EraserOpType.BRUSH_ERASE,
    val points: List<PathPoint> = emptyList(), // normalized 0..1 of layer bounds
    val brushSize: Float = 0.06f,              // normalized to max(w, h)
    val blurEdge: Float = 0f                   // 0..25
)

@JsonClass(generateAdapter = true)
data class DrawStroke(
    val points: List<PathPoint> = emptyList(), // in canvas coordinates
    val color: Int = 0xFFE53935.toInt(),
    val penSize: Float = 12f,
    val smoothness: Float = 0.5f,
    val fillInside: Boolean = false,
    val dashed: Boolean = false,
    val neonGlow: Boolean = false,
    val blurRadius: Float = 0f,
    val isEraser: Boolean = false
)

enum class ShapeKind {
    RECTANGLE,
    ROUNDED_RECT,
    CIRCLE,
    TRIANGLE,
    RIGHT_TRIANGLE,
    STAR_5,
    STAR_6,
    PENTAGON,
    HEXAGON,
    OCTAGON,
    DIAMOND,
    HEART,
    SPEECH_BUBBLE,
    SHIELD,
    PLUS,
    CRESCENT,
    PARALLELOGRAM,
    TRAPEZOID,
    ARCH,
    RING,
    BURST
}

enum class ArrowHeadStyle {
    NONE,
    TRIANGLE,
    OPEN_CHEVRON,
    DIAMOND,
    CIRCLE,
    BARBED,
    SQUARE
}

@JsonClass(generateAdapter = true)
data class TextLayerConfig(
    val text: String = "New Text",
    val fontSize: Float = 68f,
    val fontId: String = "montserrat",
    val bold: Boolean = true,
    val italic: Boolean = false,
    val underline: Boolean = false,
    val align: TextAlignMode = TextAlignMode.CENTER,
    val padLeft: Float = 8f,
    val padRight: Float = 8f,
    val letterSpacing: Float = 0f, // -10..40
    val wordSpacing: Float = 0f,   // -10..60
    val lineSpacing: Float = 0f,   // -30..80
    val curve: Float = 0f,         // -100..100
    val fill: ColorSpec = ColorSpec(solidColor = 0xFFFFFFFF.toInt()),
    val background: TextBackgroundConfig = TextBackgroundConfig(),
    val ranges: List<TextStyleRange> = emptyList()
)

@JsonClass(generateAdapter = true)
data class ShapeLayerConfig(
    val shapeKind: ShapeKind = ShapeKind.ROUNDED_RECT,
    val cornerRadius: Float = 24f,
    val fill: ColorSpec = ColorSpec(solidColor = 0xFF1976D2.toInt()),
    val blurEdge: Float = 0f
)

@JsonClass(generateAdapter = true)
data class ImageLayerConfig(
    val imagePath: String = "", // absolute file path or "res:..." or embedded base64 key
    val base64Data: String? = null, // populated when exporting .plp
    val crop: CropRectConfig = CropRectConfig(),
    val tintEnabled: Boolean = false,
    val tintFill: ColorSpec = ColorSpec(solidColor = 0xFF1976D2.toInt()),
    val colorFilters: ColorFilterConfig = ColorFilterConfig(),
    val chromaKeys: List<ChromaKeyEntry> = emptyList(),
    val eraserOps: List<EraserStrokeOp> = emptyList()
)

@JsonClass(generateAdapter = true)
data class StickerLayerConfig(
    val symbol: String = "⭐",
    val badgeTitle: String? = null,
    val fill: ColorSpec = ColorSpec(solidColor = 0xFFFFB300.toInt()),
    val tintEnabled: Boolean = false,
    val colorFilters: ColorFilterConfig = ColorFilterConfig(),
    val chromaKeys: List<ChromaKeyEntry> = emptyList(),
    val eraserOps: List<EraserStrokeOp> = emptyList(),
    val crop: CropRectConfig = CropRectConfig()
)

@JsonClass(generateAdapter = true)
data class DrawLayerConfig(
    val strokes: List<DrawStroke> = emptyList(),
    val colorFilters: ColorFilterConfig = ColorFilterConfig(),
    val eraserOps: List<EraserStrokeOp> = emptyList()
)

@JsonClass(generateAdapter = true)
data class BezierLayerConfig(
    val nodes: List<BezierNode> = listOf(
        BezierNode(0.15f, 0.7f, -0.05f, 0f, 0.12f, -0.35f),
        BezierNode(0.5f, 0.2f, -0.15f, 0f, 0.15f, 0f),
        BezierNode(0.85f, 0.7f, -0.12f, -0.35f, 0.05f, 0f)
    ),
    val closed: Boolean = true,
    val fillEnabled: Boolean = true,
    val fill: ColorSpec = ColorSpec(solidColor = 0xFF26C6DA.toInt()),
    val colorFilters: ColorFilterConfig = ColorFilterConfig()
)

@JsonClass(generateAdapter = true)
data class ArrowLayerConfig(
    val shaftSize: Float = 18f,
    val beginSize: Float = 44f,
    val endSize: Float = 54f,
    val beginStyle: ArrowHeadStyle = ArrowHeadStyle.NONE,
    val endStyle: ArrowHeadStyle = ArrowHeadStyle.TRIANGLE,
    val fill: ColorSpec = ColorSpec(solidColor = 0xFFFFB300.toInt()),
    val colorFilters: ColorFilterConfig = ColorFilterConfig()
)

@JsonClass(generateAdapter = true)
data class LayerItem(
    val id: String = UUID.randomUUID().toString(),
    val name: String = "Layer",
    val type: LayerType = LayerType.TEXT,
    val x: Float = 540f,       // center X in canvas px
    val y: Float = 540f,       // center Y in canvas px
    val width: Float = 560f,
    val height: Float = 160f,
    val rotation: Float = 0f,  // -180..180
    val scaleX: Float = 1f,
    val scaleY: Float = 1f,
    val flipH: Boolean = false,
    val flipV: Boolean = false,
    val opacity: Float = 1f,   // 0..1
    val visible: Boolean = true,
    val locked: Boolean = false,
    // Shared Effects
    val stroke: StrokeConfig = StrokeConfig(),
    val texture: TextureConfig = TextureConfig(),
    val shadow: ShadowConfig = ShadowConfig(),
    val innerShadow: InnerShadowConfig = InnerShadowConfig(),
    val emboss: EmbossConfig = EmbossConfig(),
    val perspective: PerspectivePins = PerspectivePins(),
    val rot3dX: Float = 0f,    // -60..60
    val rot3dY: Float = 0f,    // -60..60
    val effect3d: Effect3DConfig = Effect3DConfig(),
    val shadow3d: Shadow3DConfig = Shadow3DConfig(),
    val reflection: ReflectionConfig = ReflectionConfig(),
    val mask: MaskConfig = MaskConfig(),
    // Type-Specific Configs
    val textConfig: TextLayerConfig? = null,
    val shapeConfig: ShapeLayerConfig? = null,
    val imageConfig: ImageLayerConfig? = null,
    val stickerConfig: StickerLayerConfig? = null,
    val drawConfig: DrawLayerConfig? = null,
    val bezierConfig: BezierLayerConfig? = null,
    val arrowConfig: ArrowLayerConfig? = null
)

enum class BackgroundMode {
    COLOR,
    TRANSPARENT,
    TEXTURE,
    IMAGE
}

@JsonClass(generateAdapter = true)
data class BackgroundConfig(
    val mode: BackgroundMode = BackgroundMode.COLOR,
    val colorSpec: ColorSpec = ColorSpec(
        isGradient = true,
        solidColor = 0xFF263238.toInt(),
        gradient = GradientSpec(
            direction = GradientDirection.DIAGONAL_TL_BR,
            stops = listOf(
                GradientStop(0f, 0xFF1A237E.toInt()),
                GradientStop(0.55f, 0xFF0277BD.toInt()),
                GradientStop(1f, 0xFF00838F.toInt())
            )
        )
    ),
    val textureResName: String = "img_tex_abstract",
    val imagePath: String? = null,
    val base64Image: String? = null,
    val crop: CropRectConfig = CropRectConfig()
)

@JsonClass(generateAdapter = true)
data class GlobalFilterConfig(
    val rotateDeg: Float = 0f,          // -180..180
    val vignetteEnabled: Boolean = false,
    val vignetteColor: Int = 0xFF000000.toInt(),
    val vignetteAlpha: Float = 0.45f,   // 0..1
    val noiseEnabled: Boolean = false,
    val noiseAlpha: Float = 0.18f,      // 0..1
    val noiseEnlarge: Boolean = false,
    val stripesEnabled: Boolean = false,
    val stripesAlpha: Float = 0.15f,    // 0..1
    val stripesRepeat: Int = 24,        // 4..80
    val brightness: Float = 0f,         // -100..100
    val contrast: Float = 0f,           // -100..100
    val hue: Float = 0f,                // -180..180
    val saturation: Float = 0f          // -100..100
)

@JsonClass(generateAdapter = true)
data class GridConfig(
    val showGrid: Boolean = false,
    val snapEnabled: Boolean = true,
    val editMode: Boolean = false,
    val hLines: List<Float> = listOf(0.25f, 0.5f, 0.75f),
    val vLines: List<Float> = listOf(0.25f, 0.5f, 0.75f)
)

@JsonClass(generateAdapter = true)
data class PixelProject(
    val id: String = UUID.randomUUID().toString(),
    val name: String = "Untitled Design",
    val canvasWidth: Int = 1080,
    val canvasHeight: Int = 1080,
    val background: BackgroundConfig = BackgroundConfig(),
    val layers: List<LayerItem> = emptyList(),
    val globalFilters: GlobalFilterConfig = GlobalFilterConfig(),
    val updatedAt: Long = System.currentTimeMillis()
)

@JsonClass(generateAdapter = true)
data class SavedTextStyle(
    val id: String = UUID.randomUUID().toString(),
    val name: String,
    val textConfig: TextLayerConfig,
    val stroke: StrokeConfig = StrokeConfig(),
    val shadow: ShadowConfig = ShadowConfig(),
    val innerShadow: InnerShadowConfig = InnerShadowConfig(),
    val emboss: EmbossConfig = EmbossConfig(),
    val effect3d: Effect3DConfig = Effect3DConfig(),
    val shadow3d: Shadow3DConfig = Shadow3DConfig(),
    val reflection: ReflectionConfig = ReflectionConfig()
)
