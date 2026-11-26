package com.example.engine

import android.content.Context
import android.graphics.*
import android.util.LruCache
import androidx.core.content.res.ResourcesCompat
import com.example.R
import com.example.data.BuiltInContent
import java.io.File

class ResourceCache(private val context: Context) {

    private val typefaceCache = mutableMapOf<String, Typeface>()
    private val customFontPaths = mutableMapOf<String, String>()

    private val bitmapCache = object : LruCache<String, Bitmap>(32 * 1024 * 1024) {
        override fun sizeOf(key: String, value: Bitmap): Int = value.byteCount
    }

    fun registerCustomFonts(fonts: Map<String, String>) {
        customFontPaths.clear()
        customFontPaths.putAll(fonts)
    }

    fun getTypeface(fontId: String, bold: Boolean = false, italic: Boolean = false): Typeface {
        val style = when {
            bold && italic -> Typeface.BOLD_ITALIC
            bold -> Typeface.BOLD
            italic -> Typeface.ITALIC
            else -> Typeface.NORMAL
        }
        val key = "$fontId:$style"
        typefaceCache[key]?.let { return it }

        val base: Typeface = customFontPaths[fontId]?.let { path ->
            val f = File(path)
            if (f.exists()) runCatching { Typeface.createFromFile(f) }.getOrNull() else null
        } ?: BuiltInContent.builtInFonts.firstOrNull { it.id == fontId }?.let { builtIn ->
            runCatching { ResourcesCompat.getFont(context, builtIn.resId) }.getOrNull()
        } ?: Typeface.SANS_SERIF

        val styled = Typeface.create(base, style)
        typefaceCache[key] = styled
        return styled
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
                if (f.exists()) BitmapFactory.decodeFile(f.absolutePath) else null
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
        return BitmapFactory.decodeResource(context.resources, resId)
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
