package com.example.engine

import android.content.Context
import android.graphics.*
import android.os.Build
import android.util.LruCache
import androidx.core.content.res.ResourcesCompat
import com.example.R
import com.example.data.BuiltInContent
import java.io.File
import java.util.concurrent.ConcurrentHashMap

class ResourceCache(private val context: Context) {

    private val typefaceCache = ConcurrentHashMap<String, Typeface>()
    private val customFontPaths = ConcurrentHashMap<String, String>()

    private val maxCacheBytes = minOf(
        96 * 1024 * 1024,
        (Runtime.getRuntime().maxMemory() / 4L).toInt().coerceAtLeast(32 * 1024 * 1024)
    )

    private val bitmapCache = object : LruCache<String, Bitmap>(maxCacheBytes) {
        override fun sizeOf(key: String, value: Bitmap): Int = value.byteCount
    }

    private fun highQualityDecodeOptions(): BitmapFactory.Options = BitmapFactory.Options().apply {
        inScaled = false
        inPreferredConfig = Bitmap.Config.ARGB_8888
    }

    fun registerCustomFonts(fonts: Map<String, String>) {
        customFontPaths.clear()
        customFontPaths.putAll(fonts)
        // Clear cached typefaces so newly registered or updated custom fonts load immediately
        typefaceCache.clear()
    }

    fun registerCustomFont(fontId: String, filePath: String) {
        customFontPaths[fontId] = filePath
        typefaceCache.remove(fontId)
    }

    fun clearCaches() {
        typefaceCache.clear()
        bitmapCache.evictAll()
    }

    fun getBaseTypeface(fontId: String): Typeface {
        typefaceCache[fontId]?.let { return it }

        val customPath = customFontPaths[fontId]
        if (customPath != null) {
            val loaded = loadTypefaceFromFile(File(customPath))
            if (loaded != null) {
                typefaceCache[fontId] = loaded
                return loaded
            }
        }

        // Direct file path fallback if fontId itself is a valid file path
        if (fontId.contains("/")) {
            val loaded = loadTypefaceFromFile(File(fontId))
            if (loaded != null) {
                typefaceCache[fontId] = loaded
                return loaded
            }
        }

        // Built-in bundled resource fonts
        val builtIn = BuiltInContent.builtInFonts.firstOrNull { it.id == fontId }
        if (builtIn != null) {
            val loaded = runCatching { ResourcesCompat.getFont(context, builtIn.resId) }.getOrNull()
            if (loaded != null) {
                typefaceCache[fontId] = loaded
                return loaded
            }
        }

        // Do NOT cache fallback for custom_* IDs in case Room Flow hasn't finished registering yet
        return Typeface.SANS_SERIF
    }

    /**
     * Applies the exact custom/built-in Typeface directly to Paint without calling
     * Typeface.create(base, BOLD/ITALIC), which on Android can drop single-weight custom
     * Malayalam/Arabic TTF/OTF files and fall back to system Noto Bold.
     */
    fun applyFontToPaint(paint: Paint, fontId: String, bold: Boolean = false, italic: Boolean = false) {
        val tf = getBaseTypeface(fontId)
        paint.typeface = tf
        paint.isFakeBoldText = bold && !tf.isBold
        paint.textSkewX = if (italic && !tf.isItalic) -0.22f else 0f
    }

    fun getTypeface(fontId: String, bold: Boolean = false, italic: Boolean = false): Typeface {
        return getBaseTypeface(fontId)
    }

    private fun loadTypefaceFromFile(file: File): Typeface? {
        if (!file.exists() || file.length() < 64L) return null
        return runCatching {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                Typeface.Builder(file).build() ?: Typeface.createFromFile(file)
            } else {
                Typeface.createFromFile(file)
            }
        }.getOrNull()
    }

    fun getBitmap(source: String?): Bitmap? {
        if (source.isNullOrBlank()) return null
        bitmapCache.get(source)?.let { if (!it.isRecycled) return it }

        val loaded: Bitmap? = when {
            source.startsWith("proc:") -> generateProceduralTexture(source)
            source.startsWith("res:") -> decodeDrawableByName(source.removePrefix("res:"))
            source == "img_tex_paper" || source == "img_tex_marble" ||
                source == "img_tex_wood" || source == "img_tex_abstract" -> decodeDrawableByName(source)
            else -> {
                val f = File(source)
                if (f.exists()) BitmapFactory.decodeFile(f.absolutePath, highQualityDecodeOptions()) else null
            }
        }
        if (loaded != null) {
            bitmapCache.put(source, loaded)
        }
        return loaded
    }

    private fun decodeDrawableByName(name: String): Bitmap? {
        val resId = when (name) {
            "img_tex_paper" -> R.drawable.img_tex_paper
            "img_tex_marble" -> R.drawable.img_tex_marble
            "img_tex_wood" -> R.drawable.img_tex_wood
            "img_tex_abstract" -> R.drawable.img_tex_abstract
            else -> return null
        }
        return BitmapFactory.decodeResource(context.resources, resId, highQualityDecodeOptions())
    }

    private fun generateProceduralTexture(key: String): Bitmap {
        val size = 512
        val bmp = Bitmap.createBitmap(size, size, Bitmap.Config.ARGB_8888)
        val c = Canvas(bmp)
        val p = Paint(Paint.ANTI_ALIAS_FLAG)
        when (key) {
            "proc:carbon" -> {
                c.drawColor(0xFF1A1C20.toInt())
                val cell = 16f
                for (y in 0 until size step cell.toInt()) {
                    for (x in 0 until size step cell.toInt()) {
                        val alt = ((x / cell.toInt()) + (y / cell.toInt())) % 2 == 0
                        p.shader = LinearGradient(
                            x.toFloat(), y.toFloat(), x + cell, y + cell,
                            if (alt) 0xFF2B2E36.toInt() else 0xFF14161A.toInt(),
                            if (alt) 0xFF16181D.toInt() else 0xFF262930.toInt(),
                            Shader.TileMode.CLAMP
                        )
                        c.drawRect(x.toFloat(), y.toFloat(), x + cell, y + cell, p)
                    }
                }
            }
            "proc:blueprint" -> {
                c.drawColor(0xFF0D47A1.toInt())
                p.color = 0x33FFFFFF
                p.strokeWidth = 1.5f
                for (i in 0..size step 32) {
                    c.drawLine(i.toFloat(), 0f, i.toFloat(), size.toFloat(), p)
                    c.drawLine(0f, i.toFloat(), size.toFloat(), i.toFloat(), p)
                }
                p.color = 0x66FFFFFF
                p.strokeWidth = 2.5f
                for (i in 0..size step 128) {
                    c.drawLine(i.toFloat(), 0f, i.toFloat(), size.toFloat(), p)
                    c.drawLine(0f, i.toFloat(), size.toFloat(), i.toFloat(), p)
                }
            }
            "proc:gold" -> {
                p.shader = LinearGradient(
                    0f, 0f, size.toFloat(), size.toFloat(),
                    intArrayOf(0xFF8D6E00.toInt(), 0xFFFFE082.toInt(), 0xFFD4AF37.toInt(), 0xFFFFF8E1.toInt(), 0xFF9E7B10.toInt()),
                    floatArrayOf(0f, 0.25f, 0.5f, 0.78f, 1f),
                    Shader.TileMode.CLAMP
                )
                c.drawRect(0f, 0f, size.toFloat(), size.toFloat(), p)
                p.shader = null
                p.color = 0x22FFFFFF
                p.strokeWidth = 1f
                for (y in 0 until size step 4) {
                    c.drawLine(0f, y.toFloat(), size.toFloat(), y.toFloat(), p)
                }
            }
            else -> { // proc:dots
                c.drawColor(0xFFF5F7FA.toInt())
                p.color = 0xFFCFD8DC.toInt()
                for (y in 12 until size step 24) {
                    for (x in 12 until size step 24) {
                        c.drawCircle(x.toFloat(), y.toFloat(), 4f, p)
                    }
                }
            }
        }
        return bmp
    }
}
