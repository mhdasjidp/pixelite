package com.example.data

import android.content.ContentValues
import android.content.Context
import android.graphics.Bitmap
import android.graphics.BitmapFactory
import android.net.Uri
import android.os.Build
import android.os.Environment
import android.provider.MediaStore
import android.util.Base64
import androidx.core.content.FileProvider
import com.example.model.*
import com.squareup.moshi.Moshi
import com.squareup.moshi.kotlin.reflect.KotlinJsonAdapterFactory
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.map
import kotlinx.coroutines.withContext
import java.io.ByteArrayOutputStream
import java.io.File
import java.io.FileOutputStream
import java.util.UUID

class ProjectRepository(private val context: Context) {

    private val db = PixelStudioDatabase.getInstance(context)
    private val dao = db.studioDao()

    val moshi: Moshi = Moshi.Builder()
        .addLast(KotlinJsonAdapterFactory())
        .build()

    private val projectAdapter = moshi.adapter(PixelProject::class.java)
    private val styleAdapter = moshi.adapter(SavedTextStyle::class.java)

    val projectsFlow: Flow<List<ProjectEntity>> = dao.observeProjects()
    val autosavesFlow: Flow<List<AutosaveEntity>> = dao.observeAutosaves()
    val customFontsFlow: Flow<List<CustomFontEntity>> = dao.observeCustomFonts()
    val recentFontsFlow: Flow<List<String>> = dao.observeRecentFonts().map { list -> list.map { it.fontId } }

    val savedStylesFlow: Flow<List<SavedTextStyle>> = dao.observeSavedStyles().map { list ->
        list.mapNotNull { entity ->
            runCatching { styleAdapter.fromJson(entity.styleJson) }.getOrNull()
        }
    }

    private val mediaDir: File
        get() = File(context.filesDir, "studio_media").apply { if (!exists()) mkdirs() }

    private val thumbsDir: File
        get() = File(context.filesDir, "studio_thumbs").apply { if (!exists()) mkdirs() }

    private val fontsDir: File
        get() = File(context.filesDir, "custom_fonts").apply { if (!exists()) mkdirs() }

    fun parseProject(json: String): PixelProject? =
        runCatching { projectAdapter.fromJson(json) }.getOrNull()

    fun serializeProject(project: PixelProject): String =
        projectAdapter.toJson(project)

    suspend fun saveProject(project: PixelProject, thumbnailBitmap: Bitmap?): Unit = withContext(Dispatchers.IO) {
        val now = System.currentTimeMillis()
        val updated = project.copy(updatedAt = now)
        val thumbPath = if (thumbnailBitmap != null) {
            val file = File(thumbsDir, "${updated.id}.png")
            FileOutputStream(file).use { out ->
                thumbnailBitmap.compress(Bitmap.CompressFormat.PNG, 85, out)
            }
            file.absolutePath
        } else null

        dao.upsertProject(
            ProjectEntity(
                id = updated.id,
                name = updated.name,
                projectJson = serializeProject(updated),
                thumbnailPath = thumbPath,
                updatedAt = now
            )
        )
    }

    suspend fun renameProject(id: String, newName: String) = withContext(Dispatchers.IO) {
        dao.renameProject(id, newName, System.currentTimeMillis())
    }

    suspend fun deleteProject(id: String) = withContext(Dispatchers.IO) {
        dao.deleteProject(id)
        File(thumbsDir, "$id.png").delete()
    }

    suspend fun saveAutosave(project: PixelProject) = withContext(Dispatchers.IO) {
        dao.insertAutosave(
            AutosaveEntity(
                projectName = project.name,
                projectJson = serializeProject(project),
                savedAt = System.currentTimeMillis()
            )
        )
        dao.trimAutosaves()
    }

    suspend fun saveTextStyle(style: SavedTextStyle) = withContext(Dispatchers.IO) {
        dao.upsertSavedStyle(
            SavedStyleEntity(
                id = style.id,
                name = style.name,
                styleJson = styleAdapter.toJson(style),
                createdAt = System.currentTimeMillis()
            )
        )
    }

    suspend fun deleteTextStyle(id: String) = withContext(Dispatchers.IO) {
        dao.deleteSavedStyle(id)
    }

    suspend fun recordRecentFont(fontId: String) = withContext(Dispatchers.IO) {
        dao.recordRecentFont(RecentFontEntity(fontId, System.currentTimeMillis()))
    }

    suspend fun importCustomFont(uri: Uri, displayName: String): CustomFontEntity? = withContext(Dispatchers.IO) {
        val imported = importCustomFonts(uri, displayName)
        imported.firstOrNull()
    }

    suspend fun importCustomFonts(uri: Uri, displayName: String): List<CustomFontEntity> = withContext(Dispatchers.IO) {
        runCatching {
            val tempFile = File(context.cacheDir, "font_import_${UUID.randomUUID()}.tmp")
            try {
                context.contentResolver.openInputStream(uri)?.use { input ->
                    FileOutputStream(tempFile).use { output -> input.copyTo(output) }
                } ?: return@withContext emptyList()

                if (!tempFile.exists() || tempFile.length() < 64L) return@withContext emptyList()

                val header = ByteArray(4)
                tempFile.inputStream().use { it.read(header) }

                // Check if user selected a ZIP archive containing .ttf/.otf files
                val isZip = header[0] == 0x50.toByte() && header[1] == 0x4B.toByte() &&
                    (header[2] == 0x03.toByte() || header[2] == 0x05.toByte())
                if (isZip) {
                    val entities = mutableListOf<CustomFontEntity>()
                    java.util.zip.ZipInputStream(tempFile.inputStream().buffered()).use { zis ->
                        var entry = zis.nextEntry
                        while (entry != null && entities.size < 12) {
                            val name = entry.name
                            val lower = name.lowercase()
                            if (!entry.isDirectory && !lower.contains("__macosx") &&
                                (lower.endsWith(".ttf") || lower.endsWith(".otf") || lower.endsWith(".ttc"))
                            ) {
                                val baseName = name.substringAfterLast("/")
                                val ext = baseName.substringAfterLast(".", "ttf").lowercase()
                                val id = "custom_${UUID.randomUUID().toString().take(8)}"
                                val dest = File(fontsDir, "$id.$ext")
                                FileOutputStream(dest).use { out -> zis.copyTo(out) }
                                if (isValidFontFile(dest)) {
                                    val cleanName = baseName.substringBeforeLast(".").ifBlank { "Custom Font" }
                                    val entity = CustomFontEntity(
                                        id = id,
                                        displayName = cleanName,
                                        filePath = dest.absolutePath,
                                        addedAt = System.currentTimeMillis()
                                    )
                                    dao.upsertCustomFont(entity)
                                    entities.add(entity)
                                } else {
                                    dest.delete()
                                }
                            }
                            zis.closeEntry()
                            entry = zis.nextEntry
                        }
                    }
                    return@withContext entities
                }

                // Direct .ttf / .otf / .ttc font file
                val ext = when {
                    displayName.lowercase().endsWith(".otf") -> "otf"
                    displayName.lowercase().endsWith(".ttc") -> "ttc"
                    header[0] == 'O'.code.toByte() && header[1] == 'T'.code.toByte() -> "otf"
                    else -> "ttf"
                }
                val id = "custom_${UUID.randomUUID().toString().take(8)}"
                val dest = File(fontsDir, "$id.$ext")
                tempFile.copyTo(dest, overwrite = true)

                if (!isValidFontFile(dest)) {
                    dest.delete()
                    return@withContext emptyList()
                }

                val cleanName = displayName.substringBeforeLast(".").ifBlank { "Custom Font" }
                val entity = CustomFontEntity(
                    id = id,
                    displayName = cleanName,
                    filePath = dest.absolutePath,
                    addedAt = System.currentTimeMillis()
                )
                dao.upsertCustomFont(entity)
                listOf(entity)
            } finally {
                tempFile.delete()
            }
        }.getOrDefault(emptyList())
    }

    private fun isValidFontFile(file: File): Boolean {
        if (!file.exists() || file.length() < 64L) return false
        val h = ByteArray(4)
        val read = runCatching { file.inputStream().use { it.read(h) } }.getOrDefault(0)
        if (read < 4) return false
        val isTrueType = h[0] == 0x00.toByte() && h[1] == 0x01.toByte() && h[2] == 0x00.toByte() && h[3] == 0x00.toByte()
        val isAppleTrue = h[0] == 't'.code.toByte() && h[1] == 'r'.code.toByte() && h[2] == 'u'.code.toByte() && h[3] == 'e'.code.toByte()
        val isOpenType = h[0] == 'O'.code.toByte() && h[1] == 'T'.code.toByte() && h[2] == 'T'.code.toByte() && h[3] == 'O'.code.toByte()
        val isCollection = h[0] == 't'.code.toByte() && h[1] == 't'.code.toByte() && h[2] == 'c'.code.toByte() && h[3] == 'f'.code.toByte()
        if (!isTrueType && !isAppleTrue && !isOpenType && !isCollection) return false

        return runCatching {
            val tf = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                android.graphics.Typeface.Builder(file).build() ?: android.graphics.Typeface.createFromFile(file)
            } else {
                android.graphics.Typeface.createFromFile(file)
            }
            tf != null && tf != android.graphics.Typeface.DEFAULT
        }.getOrDefault(false)
    }

    suspend fun deleteCustomFont(entity: CustomFontEntity) = withContext(Dispatchers.IO) {
        dao.deleteCustomFont(entity.id)
        File(entity.filePath).delete()
    }

    suspend fun copyImageUriToLocal(uri: Uri): String? = withContext(Dispatchers.IO) {
        runCatching {
            val file = File(mediaDir, "img_${UUID.randomUUID()}.png")
            val decodeOpts = BitmapFactory.Options().apply {
                inScaled = false
                inPreferredConfig = Bitmap.Config.ARGB_8888
            }
            val bitmap = context.contentResolver.openInputStream(uri)?.use { stream ->
                BitmapFactory.decodeStream(stream, null, decodeOpts)
            } ?: return@withContext null
            val scaled = downscaleIfHuge(bitmap, 4096)
            FileOutputStream(file).use { out ->
                scaled.compress(Bitmap.CompressFormat.PNG, 100, out)
            }
            if (scaled !== bitmap) bitmap.recycle()
            scaled.recycle()
            file.absolutePath
        }.getOrNull()
    }

    suspend fun saveBitmapLocally(bitmap: Bitmap, prefix: String = "merged"): String = withContext(Dispatchers.IO) {
        val file = File(mediaDir, "${prefix}_${UUID.randomUUID()}.png")
        FileOutputStream(file).use { out ->
            bitmap.compress(Bitmap.CompressFormat.PNG, 100, out)
        }
        file.absolutePath
    }

    fun createCameraCaptureUri(): Pair<Uri, File> {
        val file = File(context.cacheDir, "cam_${System.currentTimeMillis()}.jpg")
        val uri = FileProvider.getUriForFile(context, "${context.packageName}.fileprovider", file)
        return uri to file
    }

    suspend fun exportPlpToUri(project: PixelProject, uri: Uri): Boolean = withContext(Dispatchers.IO) {
        runCatching {
            val embeddedBg = project.background.let { bg ->
                val p = bg.imagePath
                if (bg.mode == BackgroundMode.IMAGE && !p.isNullOrBlank() && File(p).exists()) {
                    bg.copy(base64Image = fileToBase64(File(p)))
                } else bg
            }
            val embeddedLayers = project.layers.map { layer ->
                val imgCfg = layer.imageConfig
                if (imgCfg != null && imgCfg.imagePath.isNotBlank() && File(imgCfg.imagePath).exists()) {
                    layer.copy(imageConfig = imgCfg.copy(base64Data = fileToBase64(File(imgCfg.imagePath))))
                } else layer
            }
            val portable = project.copy(background = embeddedBg, layers = embeddedLayers)
            val json = serializeProject(portable)
            context.contentResolver.openOutputStream(uri)?.use { out ->
                out.write(json.toByteArray(Charsets.UTF_8))
            } != null
        }.getOrDefault(false)
    }

    suspend fun importPlpFromUri(uri: Uri): PixelProject? = withContext(Dispatchers.IO) {
        runCatching {
            val json = context.contentResolver.openInputStream(uri)?.bufferedReader()?.use { it.readText() }
                ?: return@withContext null
            val parsed = parseProject(json) ?: return@withContext null
            val restoredBg = parsed.background.let { bg ->
                if (!bg.base64Image.isNullOrBlank()) {
                    val saved = base64ToLocalFile(bg.base64Image, "plp_bg")
                    bg.copy(imagePath = saved, base64Image = null)
                } else bg
            }
            val restoredLayers = parsed.layers.map { layer ->
                val imgCfg = layer.imageConfig
                if (imgCfg != null && !imgCfg.base64Data.isNullOrBlank()) {
                    val saved = base64ToLocalFile(imgCfg.base64Data, "plp_layer")
                    layer.copy(imageConfig = imgCfg.copy(imagePath = saved, base64Data = null))
                } else layer
            }
            parsed.copy(
                id = UUID.randomUUID().toString(),
                background = restoredBg,
                layers = restoredLayers,
                updatedAt = System.currentTimeMillis()
            )
        }.getOrNull()
    }

    suspend fun saveBitmapToGallery(
        bitmap: Bitmap,
        fileName: String,
        isPng: Boolean
    ): Uri? = withContext(Dispatchers.IO) {
        runCatching {
            val mime = if (isPng) "image/png" else "image/jpeg"
            val ext = if (isPng) "png" else "jpg"
            val format = if (isPng) Bitmap.CompressFormat.PNG else Bitmap.CompressFormat.JPEG
            val safeName = fileName.replace(Regex("[^A-Za-z0-9_\\-]"), "_").ifBlank { "PixelStudio" }
            val fullName = "${safeName}_${System.currentTimeMillis()}.$ext"

            val values = ContentValues().apply {
                put(MediaStore.Images.Media.DISPLAY_NAME, fullName)
                put(MediaStore.Images.Media.MIME_TYPE, mime)
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                    put(MediaStore.Images.Media.RELATIVE_PATH, Environment.DIRECTORY_PICTURES + "/PixelStudio")
                    put(MediaStore.Images.Media.IS_PENDING, 1)
                }
            }
            val resolver = context.contentResolver
            val uri = resolver.insert(MediaStore.Images.Media.EXTERNAL_CONTENT_URI, values)
                ?: return@withContext null
            resolver.openOutputStream(uri)?.use { out ->
                bitmap.compress(format, if (isPng) 100 else 95, out)
            }
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                values.clear()
                values.put(MediaStore.Images.Media.IS_PENDING, 0)
                resolver.update(uri, values, null, null)
            }
            uri
        }.getOrNull()
    }

    suspend fun createShareImageUri(bitmap: Bitmap, isPng: Boolean): Uri? = withContext(Dispatchers.IO) {
        runCatching {
            val ext = if (isPng) "png" else "jpg"
            val file = File(context.cacheDir, "share_pixelstudio_${System.currentTimeMillis()}.$ext")
            FileOutputStream(file).use { out ->
                bitmap.compress(
                    if (isPng) Bitmap.CompressFormat.PNG else Bitmap.CompressFormat.JPEG,
                    if (isPng) 100 else 95,
                    out
                )
            }
            FileProvider.getUriForFile(context, "${context.packageName}.fileprovider", file)
        }.getOrNull()
    }

    private fun downscaleIfHuge(src: Bitmap, maxDim: Int): Bitmap {
        val w = src.width
        val h = src.height
        if (w <= maxDim && h <= maxDim) return src
        val ratio = maxDim.toFloat() / maxOf(w, h)
        return Bitmap.createScaledBitmap(src, (w * ratio).toInt().coerceAtLeast(1), (h * ratio).toInt().coerceAtLeast(1), true)
    }

    private fun fileToBase64(file: File): String {
        val bytes = file.readBytes()
        return Base64.encodeToString(bytes, Base64.NO_WRAP)
    }

    private fun base64ToLocalFile(b64: String, prefix: String): String {
        val bytes = Base64.decode(b64, Base64.DEFAULT)
        val file = File(mediaDir, "${prefix}_${UUID.randomUUID()}.png")
        file.writeBytes(bytes)
        return file.absolutePath
    }
}
