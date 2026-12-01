package com.example.data

import com.example.R
import com.example.model.*

data class BuiltInFont(
    val id: String,
    val displayName: String,
    val category: String,
    val resId: Int
)

data class QuoteItem(
    val text: String,
    val author: String,
    val category: String,
    val lang: String // "EN" or "FR"
)

data class BuiltInTemplate(
    val id: String,
    val name: String,
    val previewColor: Int,
    val accentColor: Int,
    val buildProject: () -> PixelProject
)

data class BuiltInTexture(
    val id: String,
    val label: String,
    val drawableRes: Int? = null,
    val resKey: String
)

data class CanvasSizePreset(
    val label: String,
    val width: Int,
    val height: Int,
    val ratioLabel: String
)

enum class ExportQualityPreset(val label: String, val scale: Float) {
    DEFAULT("Default", 1.0f),
    CUSTOM("Custom", 1.0f),
    LOW("Low", 0.5f),
    MEDIUM("Medium", 0.75f),
    HIGH("High", 1.0f),
    VERY_HIGH("Very High", 1.5f),
    ULTRA("Ultra", 2.0f)
}

object BuiltInContent {

    val builtInFonts: List<BuiltInFont> = listOf(
        BuiltInFont("montserrat", "Montserrat", "Latin", R.font.montserrat),
        BuiltInFont("inter", "Inter", "Latin", R.font.inter),
        BuiltInFont("roboto", "Roboto", "Latin", R.font.roboto),
        BuiltInFont("oswald", "Oswald", "Latin", R.font.oswald),
        BuiltInFont("bebas_neue", "Bebas Neue", "Latin", R.font.bebas_neue),
        BuiltInFont("anton", "Anton", "Latin", R.font.anton),
        BuiltInFont("bangers", "Bangers", "Latin", R.font.bangers),
        BuiltInFont("playfair_display", "Playfair Display", "Latin", R.font.playfair_display),
        BuiltInFont("pacifico", "Pacifico", "Latin", R.font.pacifico),
        BuiltInFont("lobster", "Lobster", "Latin", R.font.lobster),
        BuiltInFont("dancing_script", "Dancing Script", "Latin", R.font.dancing_script),
        BuiltInFont("jetbrains_mono", "JetBrains Mono", "Latin", R.font.jetbrains_mono),
        // Malayalam fonts
        BuiltInFont("noto_sans_malayalam", "Noto Sans Malayalam", "Malayalam", R.font.noto_sans_malayalam),
        BuiltInFont("noto_serif_malayalam", "Noto Serif Malayalam", "Malayalam", R.font.noto_serif_malayalam),
        BuiltInFont("gayathri", "Gayathri", "Malayalam", R.font.gayathri),
        BuiltInFont("chilanka", "Chilanka", "Malayalam", R.font.chilanka),
        // Arabic fonts
        BuiltInFont("cairo", "Cairo", "Arabic", R.font.cairo),
        BuiltInFont("amiri", "Amiri", "Arabic", R.font.amiri),
        BuiltInFont("reem_kufi", "Reem Kufi", "Arabic", R.font.reem_kufi),
        BuiltInFont("aref_ruqaa", "Aref Ruqaa", "Arabic", R.font.aref_ruqaa)
    )

    val builtInTextures: List<BuiltInTexture> = listOf(
        BuiltInTexture("abstract", "Studio Mesh", R.drawable.img_tex_abstract, "img_tex_abstract"),
        BuiltInTexture("marble", "Obsidian Marble", R.drawable.img_tex_marble, "img_tex_marble"),
        BuiltInTexture("paper", "Art Paper", R.drawable.img_tex_paper, "img_tex_paper"),
        BuiltInTexture("wood", "Warm Oak", R.drawable.img_tex_wood, "img_tex_wood"),
        BuiltInTexture("carbon", "Carbon Grid", null, "proc:carbon"),
        BuiltInTexture("blueprint", "Blueprint", null, "proc:blueprint"),
        BuiltInTexture("gold", "Brushed Gold", null, "proc:gold"),
        BuiltInTexture("dots", "Halftone Dots", null, "proc:dots")
    )

    val canvasSizePresets: List<CanvasSizePreset> = listOf(
        CanvasSizePreset("Square", 1080, 1080, "1:1"),
        CanvasSizePreset("YouTube Thumbnail", 1280, 720, "16:9"),
        CanvasSizePreset("YouTube Banner", 2560, 1440, "16:9"),
        CanvasSizePreset("Facebook Cover", 851, 315, "2.7:1"),
        CanvasSizePreset("Twitter / X Header", 1500, 500, "3:1"),
        CanvasSizePreset("Story / Reel", 1080, 1920, "9:16"),
        CanvasSizePreset("Portrait Post", 1080, 1350, "4:5"),
        CanvasSizePreset("Poster A4", 1240, 1754, "1:1.41")
    )

    val stickerCategories: Map<String, List<String>> = linkedMapOf(
        "Badges" to listOf("⭐", "🔥", "⚡", "💎", "👑", "🏆", "🎯", "🚀", "💥", "✨", "🌟", "💫", "🎖️", "🏅", "🔔", "🎉"),
        "Reactions" to listOf("😎", "🤩", "😍", "🥳", "🤯", "😂", "🙌", "👏", "💪", "👍", "❤️", "🧡", "💛", "💚", "💙", "💜"),
        "Design" to listOf("🎨", "✏️", "✒️", "🖌️", "📐", "📸", "🎬", "🎵", "🎧", "💡", "📌", "🔖", "🏷️", "💬", "💭", "🗯️"),
        "Nature" to listOf("☀️", "🌙", "🌈", "☁️", "🌸", "🌺", "🌿", "🍀", "🌊", "⛰️", "🌴", "🦋", "🦅", "🦊", "🦁", "🐉"),
        "Arrows & Icons" to listOf("➡️", "⬅️", "⬆️", "⬇️", "↗️", "↘️", "🔄", "✅", "❌", "⚠️", "💯", "🆕", "🆓", "🔝", "🔴", "🟢")
    )

    val colorPresets: List<Int> = listOf(
        0xFFFFFFFF.toInt(), 0xFF000000.toInt(), 0xFF1976D2.toInt(), 0xFF26C6DA.toInt(),
        0xFFE53935.toInt(), 0xFFFF7043.toInt(), 0xFFFFB300.toInt(), 0xFFFDD835.toInt(),
        0xFF43A047.toInt(), 0xFF00897B.toInt(), 0xFF8E24AA.toInt(), 0xFFD81B60.toInt(),
        0xFF3949AB.toInt(), 0xFF546E7A.toInt(), 0xFF8D6E63.toInt(), 0xFFCFD8DC.toInt(),
        0xFFFF4081.toInt(), 0xFF00E676.toInt(), 0xFF7C4DFF.toInt(), 0xFF18FFFF.toInt()
    )

    val gradientPresets: List<GradientSpec> = listOf(
        GradientSpec(GradientDirection.DIAGONAL_TL_BR, listOf(GradientStop(0f, 0xFF1A237E.toInt()), GradientStop(1f, 0xFF00ACC1.toInt()))),
        GradientSpec(GradientDirection.HORIZONTAL, listOf(GradientStop(0f, 0xFFFF512F.toInt()), GradientStop(1f, 0xFFDD2476.toInt()))),
        GradientSpec(GradientDirection.DIAGONAL_TL_BR, listOf(GradientStop(0f, 0xFFF7971E.toInt()), GradientStop(1f, 0xFFFFD200.toInt()))),
        GradientSpec(GradientDirection.VERTICAL, listOf(GradientStop(0f, 0xFF11998E.toInt()), GradientStop(1f, 0xFF38EF7D.toInt()))),
        GradientSpec(GradientDirection.DIAGONAL_BL_TR, listOf(GradientStop(0f, 0xFF6A11CB.toInt()), GradientStop(1f, 0xFF2575FC.toInt()))),
        GradientSpec(GradientDirection.RADIAL_CENTER, listOf(GradientStop(0f, 0xFFFFE082.toInt()), GradientStop(0.6f, 0xFFFF8F00.toInt()), GradientStop(1f, 0xFF4E342E.toInt()))),
        GradientSpec(GradientDirection.HORIZONTAL, listOf(GradientStop(0f, 0xFF232526.toInt()), GradientStop(0.5f, 0xFF616161.toInt()), GradientStop(1f, 0xFF232526.toInt()))),
        GradientSpec(GradientDirection.DIAGONAL_TL_BR, listOf(GradientStop(0f, 0xFFFF0099.toInt()), GradientStop(0.5f, 0xFF493240.toInt()), GradientStop(1f, 0xFF00DBDE.toInt())))
    )

    val quoteCategories = listOf("Motivation", "Success", "Friendship", "Happiness", "Positive", "Inspiration", "Absurd")

    val quotes: List<QuoteItem> = listOf(
        // EN
        QuoteItem("Design is intelligence made visible.", "Alina Wheeler", "Motivation", "EN"),
        QuoteItem("Simplicity is the ultimate sophistication.", "Leonardo da Vinci", "Motivation", "EN"),
        QuoteItem("Make it simple, but significant.", "Don Draper", "Motivation", "EN"),
        QuoteItem("Dream big. Start small. Act now.", "Robin Sharma", "Motivation", "EN"),
        QuoteItem("Success is the sum of small efforts repeated day in and day out.", "Robert Collier", "Success", "EN"),
        QuoteItem("The secret of getting ahead is getting started.", "Mark Twain", "Success", "EN"),
        QuoteItem("Don't watch the clock; do what it does. Keep going.", "Sam Levenson", "Success", "EN"),
        QuoteItem("A real friend is one who walks in when the rest of the world walks out.", "Walter Winchell", "Friendship", "EN"),
        QuoteItem("True friendship multiplies the good in life and divides its evils.", "Baltasar Gracian", "Friendship", "EN"),
        QuoteItem("Happiness is not by chance, but by choice.", "Jim Rohn", "Happiness", "EN"),
        QuoteItem("Collect moments, not things.", "Proverb", "Happiness", "EN"),
        QuoteItem("Every day may not be good, but there is something good in every day.", "Alice Morse Earle", "Positive", "EN"),
        QuoteItem("Keep your face always toward the sunshine.", "Walt Whitman", "Positive", "EN"),
        QuoteItem("Creativity takes courage.", "Henri Matisse", "Inspiration", "EN"),
        QuoteItem("You can't use up creativity. The more you use, the more you have.", "Maya Angelou", "Inspiration", "EN"),
        QuoteItem("I put the 'pro' in procrastinate.", "Anonymous", "Absurd", "EN"),
        QuoteItem("My bed is a magical place where I remember everything I forgot to do.", "Anonymous", "Absurd", "EN"),
        // FR
        QuoteItem("La simplicite est la sophistication supreme.", "Leonard de Vinci", "Motivation", "FR"),
        QuoteItem("Ils ne savaient pas que c'etait impossible, alors ils l'ont fait.", "Mark Twain", "Motivation", "FR"),
        QuoteItem("Le succes n'est pas final, l'echec n'est pas fatal.", "Winston Churchill", "Success", "FR"),
        QuoteItem("La reussite appartient a tout le monde. C'est au travail d'equipe qu'en revient le merite.", "Franck Piccard", "Success", "FR"),
        QuoteItem("L'amitie double les joies et reduit de moitie les peines.", "Francis Bacon", "Friendship", "FR"),
        QuoteItem("Un ami, c'est quelqu'un qui sait tout de toi et qui t'aime quand meme.", "Elbert Hubbard", "Friendship", "FR"),
        QuoteItem("Le bonheur n'est pas une destination, mais une facon de voyager.", "Margaret Lee Runbeck", "Happiness", "FR"),
        QuoteItem("Fais de ta vie un reve, et d'un reve, une realite.", "Antoine de Saint-Exupery", "Positive", "FR"),
        QuoteItem("Chaque jour est une nouvelle chance de briller.", "Proverbe", "Positive", "FR"),
        QuoteItem("La creativite, c'est l'intelligence qui s'amuse.", "Albert Einstein", "Inspiration", "FR"),
        QuoteItem("L'imagination est plus importante que le savoir.", "Albert Einstein", "Inspiration", "FR"),
        QuoteItem("Je ne suis pas paresseux, je suis en mode economie d'energie.", "Anonyme", "Absurd", "FR"),
        QuoteItem("Mon cafe a besoin d'un cafe ce matin.", "Anonyme", "Absurd", "FR")
    )

    val builtInTextStyles: List<SavedTextStyle> = listOf(
        SavedTextStyle(
            id = "style_default",
            name = "Clean Bold",
            textConfig = TextLayerConfig(
                text = "New Text",
                fontSize = 84f,
                fontId = "montserrat",
                bold = true,
                fill = ColorSpec(solidColor = 0xFFFFFFFF.toInt())
            ),
            shadow = ShadowConfig(enabled = true, blurRadius = 12f, offsetX = 4f, offsetY = 6f)
        ),
        SavedTextStyle(
            id = "style_3d_gold",
            name = "3D Gold",
            textConfig = TextLayerConfig(
                text = "3D GOLD",
                fontSize = 104f,
                fontId = "anton",
                bold = true,
                fill = ColorSpec(
                    isGradient = true,
                    gradient = GradientSpec(
                        GradientDirection.VERTICAL,
                        listOf(
                            GradientStop(0f, 0xFFFFF8E1.toInt()),
                            GradientStop(0.45f, 0xFFFFCA28.toInt()),
                            GradientStop(1f, 0xFFFF6F00.toInt())
                        )
                    )
                )
            ),
            stroke = StrokeConfig(enabled = true, fill = ColorSpec(solidColor = 0xFF4E342E.toInt()), width = 5f),
            effect3d = Effect3DConfig(
                enabled = true,
                isOblique = true,
                depth = 18f,
                darken = 0.45f,
                obliqueAngle = 45f
            ),
            shadow = ShadowConfig(enabled = true, blurRadius = 20f, offsetX = 8f, offsetY = 12f)
        ),
        SavedTextStyle(
            id = "style_meme",
            name = "Classic Meme",
            textConfig = TextLayerConfig(
                text = "TOP TEXT",
                fontSize = 96f,
                fontId = "anton",
                bold = true,
                fill = ColorSpec(solidColor = 0xFFFFFFFF.toInt())
            ),
            stroke = StrokeConfig(enabled = true, fill = ColorSpec(solidColor = 0xFF000000.toInt()), width = 10f)
        ),
        SavedTextStyle(
            id = "style_neon",
            name = "Cyan Neon",
            textConfig = TextLayerConfig(
                text = "NEON GLOW",
                fontSize = 90f,
                fontId = "bebas_neue",
                bold = false,
                letterSpacing = 6f,
                fill = ColorSpec(solidColor = 0xFFE0F7FA.toInt())
            ),
            stroke = StrokeConfig(enabled = true, fill = ColorSpec(solidColor = 0xFF00E5FF.toInt()), width = 4f),
            shadow = ShadowConfig(enabled = true, color = 0xFF00E5FF.toInt(), opacity = 1f, blurRadius = 28f, outerGlow = true, offsetX = 0f, offsetY = 0f)
        ),
        SavedTextStyle(
            id = "style_reflect",
            name = "Reflect Pro",
            textConfig = TextLayerConfig(
                text = "REFLECT",
                fontSize = 96f,
                fontId = "oswald",
                bold = true,
                letterSpacing = 4f,
                fill = ColorSpec(
                    isGradient = true,
                    gradient = GradientSpec(
                        GradientDirection.VERTICAL,
                        listOf(GradientStop(0f, 0xFFFFFFFF.toInt()), GradientStop(1f, 0xFF90CAF9.toInt()))
                    )
                )
            ),
            reflection = ReflectionConfig(enabled = true, verticalOffset = 8f),
            shadow = ShadowConfig(enabled = true, blurRadius = 14f, offsetX = 0f, offsetY = 6f)
        ),
        SavedTextStyle(
            id = "style_comic",
            name = "Comic Pop",
            textConfig = TextLayerConfig(
                text = "POW!",
                fontSize = 114f,
                fontId = "bangers",
                bold = false,
                fill = ColorSpec(
                    isGradient = true,
                    gradient = GradientSpec(
                        GradientDirection.VERTICAL,
                        listOf(GradientStop(0f, 0xFFFFEE58.toInt()), GradientStop(1f, 0xFFFF5252.toInt()))
                    )
                )
            ),
            stroke = StrokeConfig(enabled = true, fill = ColorSpec(solidColor = 0xFF1A1A1A.toInt()), width = 9f),
            effect3d = Effect3DConfig(enabled = true, isOblique = true, depth = 12f, darken = 0.6f, obliqueAngle = 55f)
        ),
        SavedTextStyle(
            id = "style_script",
            name = "Elegant Script",
            textConfig = TextLayerConfig(
                text = "Handcrafted",
                fontSize = 98f,
                fontId = "pacifico",
                bold = false,
                fill = ColorSpec(solidColor = 0xFFFFF3E0.toInt())
            ),
            shadow = ShadowConfig(enabled = true, color = 0xAA000000.toInt(), blurRadius = 16f, offsetX = 4f, offsetY = 8f)
        )
    )

    val starterTemplates: List<BuiltInTemplate> = listOf(
        BuiltInTemplate("tpl_default", "Default", 0xFF1976D2.toInt(), 0xFF26C6DA.toInt()) {
            PixelProject(
                name = "Default Studio",
                background = BackgroundConfig(
                    mode = BackgroundMode.COLOR,
                    colorSpec = ColorSpec(
                        isGradient = true,
                        gradient = GradientSpec(
                            GradientDirection.DIAGONAL_TL_BR,
                            listOf(
                                GradientStop(0f, 0xFF1A237E.toInt()),
                                GradientStop(0.55f, 0xFF0277BD.toInt()),
                                GradientStop(1f, 0xFF00838F.toInt())
                            )
                        )
                    )
                ),
                layers = listOf(
                    LayerItem(
                        name = "New Text",
                        type = LayerType.TEXT,
                        x = 540f, y = 540f, width = 760f, height = 180f,
                        shadow = ShadowConfig(enabled = true, blurRadius = 16f, offsetX = 4f, offsetY = 8f),
                        textConfig = TextLayerConfig(
                            text = "New Text",
                            fontSize = 112f,
                            fontId = "montserrat",
                            bold = true,
                            fill = ColorSpec(solidColor = 0xFFFFFFFF.toInt())
                        )
                    )
                )
            )
        },
        BuiltInTemplate("tpl_thin", "Thin", 0xFF263238.toInt(), 0xFF80DEEA.toInt()) {
            PixelProject(
                name = "Thin Minimal",
                background = BackgroundConfig(
                    mode = BackgroundMode.TEXTURE,
                    textureResName = "img_tex_paper"
                ),
                layers = listOf(
                    LayerItem(
                        name = "Headline",
                        type = LayerType.TEXT,
                        x = 540f, y = 500f, width = 860f, height = 180f,
                        textConfig = TextLayerConfig(
                            text = "MINIMALIST",
                            fontSize = 96f,
                            fontId = "playfair_display",
                            bold = false,
                            letterSpacing = 14f,
                            fill = ColorSpec(solidColor = 0xFF1C2026.toInt())
                        )
                    ),
                    LayerItem(
                        name = "Subtitle",
                        type = LayerType.TEXT,
                        x = 540f, y = 620f, width = 620f, height = 90f,
                        textConfig = TextLayerConfig(
                            text = "CRAFTED TYPOGRAPHY",
                            fontSize = 36f,
                            fontId = "inter",
                            bold = false,
                            letterSpacing = 10f,
                            fill = ColorSpec(solidColor = 0xFF546E7A.toInt())
                        )
                    )
                )
            )
        },
        BuiltInTemplate("tpl_meme", "Meme", 0xFF1B1B1B.toInt(), 0xFFFFD600.toInt()) {
            PixelProject(
                name = "Meme Layout",
                background = BackgroundConfig(
                    mode = BackgroundMode.COLOR,
                    colorSpec = ColorSpec(solidColor = 0xFF212121.toInt())
                ),
                layers = listOf(
                    LayerItem(
                        name = "Top Text",
                        type = LayerType.TEXT,
                        x = 540f, y = 160f, width = 940f, height = 180f,
                        stroke = StrokeConfig(enabled = true, fill = ColorSpec(solidColor = 0xFF000000.toInt()), width = 12f),
                        textConfig = TextLayerConfig(
                            text = "TOP TEXT",
                            fontSize = 110f,
                            fontId = "anton",
                            bold = true,
                            fill = ColorSpec(solidColor = 0xFFFFFFFF.toInt())
                        )
                    ),
                    LayerItem(
                        name = "Bottom Text",
                        type = LayerType.TEXT,
                        x = 540f, y = 920f, width = 940f, height = 180f,
                        stroke = StrokeConfig(enabled = true, fill = ColorSpec(solidColor = 0xFF000000.toInt()), width = 12f),
                        textConfig = TextLayerConfig(
                            text = "BOTTOM TEXT",
                            fontSize = 110f,
                            fontId = "anton",
                            bold = true,
                            fill = ColorSpec(solidColor = 0xFFFFFFFF.toInt())
                        )
                    )
                )
            )
        },
        BuiltInTemplate("tpl_3d", "3D", 0xFF1E1B2E.toInt(), 0xFFFFB300.toInt()) {
            PixelProject(
                name = "3D Showcase",
                background = BackgroundConfig(
                    mode = BackgroundMode.TEXTURE,
                    textureResName = "img_tex_marble"
                ),
                layers = listOf(
                    LayerItem(
                        name = "3D Title",
                        type = LayerType.TEXT,
                        x = 540f, y = 520f, width = 880f, height = 240f,
                        stroke = StrokeConfig(enabled = true, fill = ColorSpec(solidColor = 0xFF3E2723.toInt()), width = 5f),
                        effect3d = Effect3DConfig(
                            enabled = true,
                            isOblique = true,
                            depth = 22f,
                            darken = 0.5f,
                            obliqueAngle = 45f
                        ),
                        shadow3d = Shadow3DConfig(enabled = true, opacity = 0.7f, blur = 22f, expand = 1.15f),
                        textConfig = TextLayerConfig(
                            text = "3D TEXT",
                            fontSize = 148f,
                            fontId = "anton",
                            bold = true,
                            fill = ColorSpec(
                                isGradient = true,
                                gradient = GradientSpec(
                                    GradientDirection.VERTICAL,
                                    listOf(
                                        GradientStop(0f, 0xFFFFF8E1.toInt()),
                                        GradientStop(0.5f, 0xFFFFCA28.toInt()),
                                        GradientStop(1f, 0xFFFF6F00.toInt())
                                    )
                                )
                            )
                        )
                    )
                )
            )
        },
        BuiltInTemplate("tpl_curved", "Curved", 0xFF004D40.toInt(), 0xFF26C6DA.toInt()) {
            PixelProject(
                name = "Curved Emblem",
                background = BackgroundConfig(
                    mode = BackgroundMode.COLOR,
                    colorSpec = ColorSpec(
                        isGradient = true,
                        gradient = GradientSpec(
                            GradientDirection.RADIAL_CENTER,
                            listOf(GradientStop(0f, 0xFF00695C.toInt()), GradientStop(1f, 0xFF00251A.toInt()))
                        )
                    )
                ),
                layers = listOf(
                    LayerItem(
                        name = "Badge Circle",
                        type = LayerType.SHAPE,
                        x = 540f, y = 540f, width = 560f, height = 560f,
                        stroke = StrokeConfig(enabled = true, fill = ColorSpec(solidColor = 0xFF80CBC4.toInt()), width = 10f),
                        shapeConfig = ShapeLayerConfig(
                            shapeKind = ShapeKind.CIRCLE,
                            fill = ColorSpec(solidColor = 0x22FFFFFF.toInt())
                        )
                    ),
                    LayerItem(
                        name = "Curved Top",
                        type = LayerType.TEXT,
                        x = 540f, y = 430f, width = 760f, height = 220f,
                        textConfig = TextLayerConfig(
                            text = "CURVED STUDIO",
                            fontSize = 72f,
                            fontId = "bebas_neue",
                            letterSpacing = 8f,
                            curve = 58f,
                            fill = ColorSpec(solidColor = 0xFFFFFFFF.toInt())
                        )
                    ),
                    LayerItem(
                        name = "Center Star",
                        type = LayerType.STICKER,
                        x = 540f, y = 540f, width = 180f, height = 180f,
                        stickerConfig = StickerLayerConfig(symbol = "✨")
                    )
                )
            )
        },
        BuiltInTemplate("tpl_vivid", "Vivid", 0xFFD81B60.toInt(), 0xFFFFCA28.toInt()) {
            PixelProject(
                name = "Vivid Poster",
                background = BackgroundConfig(
                    mode = BackgroundMode.TEXTURE,
                    textureResName = "img_tex_abstract"
                ),
                layers = listOf(
                    LayerItem(
                        name = "Vivid Title",
                        type = LayerType.TEXT,
                        x = 540f, y = 520f, width = 880f, height = 240f,
                        shadow = ShadowConfig(enabled = true, color = 0xCC000000.toInt(), blurRadius = 24f, offsetX = 0f, offsetY = 12f),
                        textConfig = TextLayerConfig(
                            text = "VIVID",
                            fontSize = 180f,
                            fontId = "bangers",
                            letterSpacing = 12f,
                            fill = ColorSpec(
                                isGradient = true,
                                gradient = GradientSpec(
                                    GradientDirection.HORIZONTAL,
                                    listOf(GradientStop(0f, 0xFFFFEE58.toInt()), GradientStop(1f, 0xFFFF4081.toInt()))
                                )
                            ),
                            background = TextBackgroundConfig(
                                enabled = true,
                                fill = ColorSpec(solidColor = 0x99111111.toInt()),
                                padLeft = 40f, padRight = 40f, padTop = 18f, padBottom = 18f,
                                cornerRadius = 28f
                            )
                        )
                    )
                )
            )
        },
        BuiltInTemplate("tpl_reflect", "Reflect", 0xFF0D1B2A.toInt(), 0xFF4FC3F7.toInt()) {
            PixelProject(
                name = "Mirror Reflect",
                background = BackgroundConfig(
                    mode = BackgroundMode.COLOR,
                    colorSpec = ColorSpec(
                        isGradient = true,
                        gradient = GradientSpec(
                            GradientDirection.VERTICAL,
                            listOf(GradientStop(0f, 0xFF0D1B2A.toInt()), GradientStop(0.6f, 0xFF1B263B.toInt()), GradientStop(1f, 0xFF000000.toInt()))
                        )
                    )
                ),
                layers = listOf(
                    LayerItem(
                        name = "Reflected Word",
                        type = LayerType.TEXT,
                        x = 540f, y = 470f, width = 880f, height = 200f,
                        reflection = ReflectionConfig(enabled = true, verticalOffset = 10f),
                        shadow = ShadowConfig(enabled = true, color = 0xFF29B6F6.toInt(), blurRadius = 24f, outerGlow = true, offsetX = 0f, offsetY = 0f),
                        textConfig = TextLayerConfig(
                            text = "REFLECT",
                            fontSize = 136f,
                            fontId = "oswald",
                            bold = true,
                            letterSpacing = 10f,
                            fill = ColorSpec(
                                isGradient = true,
                                gradient = GradientSpec(
                                    GradientDirection.VERTICAL,
                                    listOf(GradientStop(0f, 0xFFFFFFFF.toInt()), GradientStop(1f, 0xFF81D4FA.toInt()))
                                )
                            )
                        )
                    )
                )
            )
        },
        BuiltInTemplate("tpl_shiny", "Shiny", 0xFF37474F.toInt(), 0xFFE0E0E0.toInt()) {
            PixelProject(
                name = "Shiny Emboss",
                background = BackgroundConfig(
                    mode = BackgroundMode.TEXTURE,
                    textureResName = "img_tex_wood"
                ),
                layers = listOf(
                    LayerItem(
                        name = "Shiny Text",
                        type = LayerType.TEXT,
                        x = 540f, y = 540f, width = 860f, height = 220f,
                        emboss = EmbossConfig(enabled = true, lightAngle = 55f, intensity = 0.85f, ambient = 0.4f, specular = 0.85f, bevel = 10f),
                        shadow = ShadowConfig(enabled = true, blurRadius = 18f, offsetX = 6f, offsetY = 10f),
                        textConfig = TextLayerConfig(
                            text = "SHINY",
                            fontSize = 152f,
                            fontId = "lobster",
                            fill = ColorSpec(
                                isGradient = true,
                                gradient = GradientSpec(
                                    GradientDirection.DIAGONAL_TL_BR,
                                    listOf(
                                        GradientStop(0f, 0xFFFAFAFA.toInt()),
                                        GradientStop(0.5f, 0xFFB0BEC5.toInt()),
                                        GradientStop(1f, 0xFFFFFFFF.toInt())
                                    )
                                )
                            )
                        )
                    )
                )
            )
        }
    )
}
