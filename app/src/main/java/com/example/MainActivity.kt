package com.example

import android.annotation.SuppressLint
import android.content.ContentValues
import android.content.Intent
import android.graphics.Color
import android.media.MediaScannerConnection
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.os.Environment
import android.provider.MediaStore
import android.util.Base64
import android.view.ViewGroup
import android.webkit.JavascriptInterface
import android.webkit.ValueCallback
import android.webkit.WebChromeClient
import android.webkit.WebResourceRequest
import android.webkit.WebResourceResponse
import android.webkit.WebSettings
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.Toast
import androidx.activity.ComponentActivity
import androidx.activity.OnBackPressedCallback
import androidx.activity.SystemBarStyle
import androidx.activity.enableEdgeToEdge
import androidx.activity.result.contract.ActivityResultContracts
import java.io.File
import java.io.FileInputStream
import java.io.FileOutputStream
import java.net.HttpURLConnection
import java.net.URL

class MainActivity : ComponentActivity() {

    companion object {
        private const val BASE_ORIGIN = "https://mhdasjidp.github.io"
        private const val BASE_PATH_PREFIX = "/pixelite"
        private const val BASE_URL = "https://mhdasjidp.github.io/pixelite/"
    }

    private lateinit var webView: WebView
    private var filePathCallback: ValueCallback<Array<Uri>>? = null

    private val fileChooserLauncher = registerForActivityResult(
        ActivityResultContracts.StartActivityForResult()
    ) { result ->
        val callback = filePathCallback
        filePathCallback = null
        if (callback == null) return@registerForActivityResult

        val data = result.data
        val uris: Array<Uri>? = when {
            result.resultCode != RESULT_OK -> null
            data?.clipData != null -> {
                val clip = data.clipData!!
                Array(clip.itemCount) { i -> clip.getItemAt(i).uri }
            }
            data?.data != null -> arrayOf(data.data!!)
            else -> WebChromeClient.FileChooserParams.parseResult(result.resultCode, data)
        }
        callback.onReceiveValue(uris)
    }

    inner class AndroidDownloader {
        @JavascriptInterface
        fun saveImage(dataUrl: String, fileName: String) {
            try {
                val base64Payload = dataUrl.substringAfter("base64,", "")
                if (base64Payload.isEmpty()) {
                    runOnUiThread {
                        Toast.makeText(
                            this@MainActivity,
                            "Save failed: invalid image payload",
                            Toast.LENGTH_SHORT
                        ).show()
                    }
                    return
                }
                val bytes = Base64.decode(base64Payload, Base64.DEFAULT)
                val safeFileName = fileName.ifBlank {
                    "pixelstudio_${System.currentTimeMillis()}.png"
                }
                val mimeType = when {
                    dataUrl.startsWith("data:image/webp", ignoreCase = true) ||
                        safeFileName.endsWith(".webp", ignoreCase = true) -> "image/webp"
                    dataUrl.startsWith("data:image/jpeg", ignoreCase = true) ||
                        safeFileName.endsWith(".jpg", ignoreCase = true) ||
                        safeFileName.endsWith(".jpeg", ignoreCase = true) -> "image/jpeg"
                    else -> "image/png"
                }

                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                    val values = ContentValues().apply {
                        put(MediaStore.Images.Media.DISPLAY_NAME, safeFileName)
                        put(MediaStore.Images.Media.MIME_TYPE, mimeType)
                        put(
                            MediaStore.Images.Media.RELATIVE_PATH,
                            Environment.DIRECTORY_PICTURES + "/PixelStudio"
                        )
                        put(MediaStore.Images.Media.IS_PENDING, 1)
                    }
                    val resolver = contentResolver
                    val uri = resolver.insert(MediaStore.Images.Media.EXTERNAL_CONTENT_URI, values)
                        ?: throw IllegalStateException("Could not create MediaStore entry")
                    resolver.openOutputStream(uri)?.use { outStream ->
                        outStream.write(bytes)
                        outStream.flush()
                    } ?: throw IllegalStateException("Could not open MediaStore output stream")

                    values.clear()
                    values.put(MediaStore.Images.Media.IS_PENDING, 0)
                    resolver.update(uri, values, null, null)
                } else {
                    @Suppress("DEPRECATION")
                    val picturesDir = Environment.getExternalStoragePublicDirectory(
                        Environment.DIRECTORY_PICTURES
                    )
                    val targetDir = File(picturesDir, "PixelStudio")
                    if (!targetDir.exists()) {
                        targetDir.mkdirs()
                    }
                    val outFile = File(targetDir, safeFileName)
                    FileOutputStream(outFile).use { fos ->
                        fos.write(bytes)
                        fos.flush()
                    }
                    MediaScannerConnection.scanFile(
                        this@MainActivity,
                        arrayOf(outFile.absolutePath),
                        arrayOf(mimeType),
                        null
                    )
                }

                runOnUiThread {
                    Toast.makeText(
                        this@MainActivity,
                        "Saved to Pictures/PixelStudio",
                        Toast.LENGTH_SHORT
                    ).show()
                }
            } catch (e: Exception) {
                runOnUiThread {
                    Toast.makeText(
                        this@MainActivity,
                        "Save failed: ${e.localizedMessage ?: "Unknown error"}",
                        Toast.LENGTH_SHORT
                    ).show()
                }
            }
        }

        @JavascriptInterface
        fun saveFile(dataUrl: String, fileName: String, mimeType: String) {
            try {
                val base64Payload = dataUrl.substringAfter("base64,", "")
                if (base64Payload.isEmpty()) return
                val bytes = Base64.decode(base64Payload, Base64.DEFAULT)
                val safeFileName = fileName.ifBlank { "pixelstudio_${System.currentTimeMillis()}.plp.json" }

                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                    val values = ContentValues().apply {
                        put(MediaStore.Downloads.DISPLAY_NAME, safeFileName)
                        put(MediaStore.Downloads.MIME_TYPE, mimeType.ifBlank { "application/json" })
                        put(MediaStore.Downloads.RELATIVE_PATH, Environment.DIRECTORY_DOWNLOADS + "/PixelStudio")
                        put(MediaStore.Downloads.IS_PENDING, 1)
                    }
                    val resolver = contentResolver
                    val uri = resolver.insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI, values)
                        ?: throw IllegalStateException("Could not create Downloads entry")
                    resolver.openOutputStream(uri)?.use { outStream ->
                        outStream.write(bytes)
                        outStream.flush()
                    }
                    values.clear()
                    values.put(MediaStore.Downloads.IS_PENDING, 0)
                    resolver.update(uri, values, null, null)
                } else {
                    @Suppress("DEPRECATION")
                    val downloadsDir = Environment.getExternalStoragePublicDirectory(
                        Environment.DIRECTORY_DOWNLOADS
                    )
                    val targetDir = File(downloadsDir, "PixelStudio")
                    if (!targetDir.exists()) targetDir.mkdirs()
                    val outFile = File(targetDir, safeFileName)
                    FileOutputStream(outFile).use { fos ->
                        fos.write(bytes)
                        fos.flush()
                    }
                    MediaScannerConnection.scanFile(
                        this@MainActivity,
                        arrayOf(outFile.absolutePath),
                        arrayOf(mimeType.ifBlank { "application/json" }),
                        null
                    )
                }

                runOnUiThread {
                    Toast.makeText(
                        this@MainActivity,
                        "Saved to Downloads/PixelStudio",
                        Toast.LENGTH_SHORT
                    ).show()
                }
            } catch (e: Exception) {
                runOnUiThread {
                    Toast.makeText(
                        this@MainActivity,
                        "Save failed: ${e.localizedMessage ?: "Unknown error"}",
                        Toast.LENGTH_SHORT
                    ).show()
                }
            }
        }
    }

    inner class AndroidUpdater {
        @JavascriptInterface
        fun syncUpdate() {
            Thread {
                val tmpDir = File(filesDir, "web_ota_tmp")
                try {
                    if (tmpDir.exists()) {
                        tmpDir.deleteRecursively()
                    }
                    tmpDir.mkdirs()

                    val ts = System.currentTimeMillis()
                    val indexBytes = downloadUrlBytes("${BASE_URL}index.html?t=$ts")
                    val indexFile = File(tmpDir, "index.html")
                    indexFile.writeBytes(indexBytes)

                    // Also save version.json into OTA directory if available
                    try {
                        val versionBytes = downloadUrlBytes("${BASE_URL}version.json?t=$ts")
                        File(tmpDir, "version.json").writeBytes(versionBytes)
                    } catch (_: Exception) {
                        // Optional version.json
                    }

                    val indexHtml = String(indexBytes, Charsets.UTF_8)
                    val discoveredPaths = linkedSetOf<String>()

                    // Extract relative asset/font/script/style paths from index.html
                    val attrRegex = Regex("""(?:src|href)=["'](?:\./|/pixelite/|/)?([^"'?#]+)["']""")
                    for (match in attrRegex.findAll(indexHtml)) {
                        val raw = match.groupValues[1].trim().removePrefix("./").removePrefix("/")
                        if (raw.isNotEmpty() && !raw.startsWith("http:") && !raw.startsWith("https:") && !raw.startsWith("data:")) {
                            discoveredPaths.add(raw)
                        }
                    }

                    val downloadedCssFiles = mutableListOf<Pair<String, String>>()
                    for (relPath in discoveredPaths) {
                        val bytes = downloadUrlBytes("$BASE_URL$relPath?t=$ts")
                        val outFile = File(tmpDir, relPath)
                        outFile.parentFile?.mkdirs()
                        outFile.writeBytes(bytes)
                        if (relPath.endsWith(".css", ignoreCase = true)) {
                            downloadedCssFiles.add(relPath to String(bytes, Charsets.UTF_8))
                        }
                    }

                    // Parse url(...) inside any downloaded CSS files (e.g. fonts/fonts.css or bundled CSS)
                    val cssUrlRegex = Regex("""url\(["']?([^"')?#]+)["']?\)""")
                    val cssAssetPaths = linkedSetOf<String>()
                    for ((cssPath, cssContent) in downloadedCssFiles) {
                        val cssParent = File(cssPath).parent ?: ""
                        for (m in cssUrlRegex.findAll(cssContent)) {
                            val ref = m.groupValues[1].trim()
                            if (ref.isEmpty() || ref.startsWith("data:") || ref.startsWith("http:") || ref.startsWith("https:")) {
                                continue
                            }
                            val cleanRef = ref.removePrefix("./").removePrefix("/")
                            val resolved = if (ref.startsWith("./") && cssParent.isNotEmpty()) {
                                "$cssParent/$cleanRef"
                            } else if (!cleanRef.contains("/") && cssParent.isNotEmpty()) {
                                "$cssParent/$cleanRef"
                            } else {
                                cleanRef.removePrefix("pixelite/")
                            }
                            if (!discoveredPaths.contains(resolved)) {
                                cssAssetPaths.add(resolved)
                            }
                        }
                    }

                    for (relPath in cssAssetPaths) {
                        val outFile = File(tmpDir, relPath)
                        if (outFile.exists()) continue
                        // If a font already exists in APK assets/www, we can copy it locally or download it
                        val bytes = try {
                            downloadUrlBytes("$BASE_URL$relPath?t=$ts")
                        } catch (e: Exception) {
                            assets.open("www/$relPath").use { it.readBytes() }
                        }
                        outFile.parentFile?.mkdirs()
                        outFile.writeBytes(bytes)
                    }

                    // Atomically swap web_ota_tmp -> web_ota
                    val liveDir = File(filesDir, "web_ota")
                    val backupDir = File(filesDir, "web_ota_bak")
                    if (backupDir.exists()) backupDir.deleteRecursively()
                    if (liveDir.exists()) {
                        liveDir.renameTo(backupDir)
                    }
                    if (!tmpDir.renameTo(liveDir)) {
                        tmpDir.copyRecursively(liveDir, overwrite = true)
                        tmpDir.deleteRecursively()
                    }
                    if (backupDir.exists()) backupDir.deleteRecursively()

                    runOnUiThread {
                        Toast.makeText(
                            this@MainActivity,
                            "Update installed for offline use",
                            Toast.LENGTH_SHORT
                        ).show()
                        webView.clearCache(true)
                        webView.loadUrl("$BASE_URL?v=$ts")
                    }
                } catch (e: Exception) {
                    if (tmpDir.exists()) {
                        tmpDir.deleteRecursively()
                    }
                    runOnUiThread {
                        Toast.makeText(
                            this@MainActivity,
                            "Offline mode — turn on data to check for updates",
                            Toast.LENGTH_SHORT
                        ).show()
                    }
                }
            }.start()
        }

        private fun downloadUrlBytes(urlStr: String): ByteArray {
            val conn = (URL(urlStr).openConnection() as HttpURLConnection).apply {
                connectTimeout = 12000
                readTimeout = 15000
                useCaches = false
                setRequestProperty("Cache-Control", "no-cache")
            }
            try {
                val code = conn.responseCode
                if (code !in 200..299) {
                    throw IllegalStateException("HTTP $code for $urlStr")
                }
                return conn.inputStream.use { it.readBytes() }
            } finally {
                conn.disconnect()
            }
        }
    }

    private fun resolveMimeType(path: String): String {
        val lower = path.lowercase()
        return when {
            lower.endsWith(".html") || lower.endsWith(".htm") -> "text/html"
            lower.endsWith(".js") || lower.endsWith(".mjs") -> "application/javascript"
            lower.endsWith(".css") -> "text/css"
            lower.endsWith(".json") -> "application/json"
            lower.endsWith(".svg") -> "image/svg+xml"
            lower.endsWith(".png") -> "image/png"
            lower.endsWith(".jpg") || lower.endsWith(".jpeg") -> "image/jpeg"
            lower.endsWith(".webp") -> "image/webp"
            lower.endsWith(".woff2") -> "font/woff2"
            lower.endsWith(".woff") -> "font/woff"
            lower.endsWith(".ttf") -> "font/ttf"
            lower.endsWith(".otf") -> "font/otf"
            else -> "application/octet-stream"
        }
    }

    private fun interceptOfflineOrOtaRequest(request: WebResourceRequest): WebResourceResponse? {
        val uri = request.url ?: return null
        val host = uri.host ?: return null
        if (!host.equals("mhdasjidp.github.io", ignoreCase = true)) {
            return null
        }

        val rawPath = uri.path ?: "/"
        if (!rawPath.startsWith(BASE_PATH_PREFIX)) {
            return null
        }

        var relPath = rawPath.removePrefix(BASE_PATH_PREFIX).trimStart('/')
        if (relPath.isEmpty() || relPath.endsWith("/")) {
            relPath += "index.html"
        }

        // Allow version.json to pass straight through to the network when online
        if (relPath.equals("version.json", ignoreCase = true)) {
            return null
        }

        val mimeType = resolveMimeType(relPath)
        val encoding = if (
            mimeType.startsWith("text/") ||
            mimeType == "application/javascript" ||
            mimeType == "application/json" ||
            mimeType == "image/svg+xml"
        ) "UTF-8" else null

        val responseHeaders = mapOf(
            "Access-Control-Allow-Origin" to BASE_ORIGIN,
            "Cache-Control" to "no-cache"
        )

        // 1. Check downloaded OTA folder in filesDir/web_ota/$relPath
        val otaFile = File(File(filesDir, "web_ota"), relPath)
        if (otaFile.exists() && otaFile.isFile) {
            return try {
                WebResourceResponse(
                    mimeType,
                    encoding,
                    200,
                    "OK",
                    responseHeaders,
                    FileInputStream(otaFile)
                )
            } catch (_: Exception) {
                null
            }
        }

        // 2. Fallback to bundled APK assets in assets/www/$relPath
        return try {
            val assetStream = assets.open("www/$relPath")
            WebResourceResponse(
                mimeType,
                encoding,
                200,
                "OK",
                responseHeaders,
                assetStream
            )
        } catch (_: Exception) {
            // 3. Fallback to bundled res/font if a font is requested and not yet in assets/www
            if (relPath.startsWith("fonts/") && relPath.endsWith(".ttf", ignoreCase = true)) {
                val fontName = relPath.substringAfterLast('/').substringBeforeLast('.')
                val resId = resources.getIdentifier(fontName, "font", packageName)
                if (resId != 0) {
                    return try {
                        WebResourceResponse(
                            "font/ttf",
                            null,
                            200,
                            "OK",
                            responseHeaders,
                            resources.openRawResource(resId)
                        )
                    } catch (_: Exception) {
                        null
                    }
                }
            }
            null
        }
    }

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge(
            statusBarStyle = SystemBarStyle.dark(Color.parseColor("#0D1017")),
            navigationBarStyle = SystemBarStyle.dark(Color.parseColor("#0D1017"))
        )

        webView = WebView(this).apply {
            layoutParams = ViewGroup.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                ViewGroup.LayoutParams.MATCH_PARENT
            )
            setBackgroundColor(Color.parseColor("#0D1017"))

            settings.apply {
                javaScriptEnabled = true
                domStorageEnabled = true
                databaseEnabled = true
                allowFileAccess = true
                allowContentAccess = true
                cacheMode = WebSettings.LOAD_DEFAULT
                useWideViewPort = true
                loadWithOverviewMode = true
                setSupportZoom(false)
                builtInZoomControls = false
                displayZoomControls = false
                mediaPlaybackRequiresUserGesture = false
            }

            webViewClient = object : WebViewClient() {
                override fun shouldInterceptRequest(
                    view: WebView?,
                    request: WebResourceRequest?
                ): WebResourceResponse? {
                    if (request != null) {
                        val localResp = interceptOfflineOrOtaRequest(request)
                        if (localResp != null) {
                            return localResp
                        }
                    }
                    return super.shouldInterceptRequest(view, request)
                }

                override fun shouldOverrideUrlLoading(
                    view: WebView,
                    request: WebResourceRequest
                ): Boolean {
                    return false
                }
            }

            webChromeClient = object : WebChromeClient() {
                override fun onShowFileChooser(
                    webView: WebView?,
                    filePathCallback: ValueCallback<Array<Uri>>?,
                    fileChooserParams: FileChooserParams?
                ): Boolean {
                    this@MainActivity.filePathCallback?.onReceiveValue(null)
                    this@MainActivity.filePathCallback = filePathCallback
                    return try {
                        val intent = fileChooserParams?.createIntent() ?: Intent(Intent.ACTION_GET_CONTENT).apply {
                            addCategory(Intent.CATEGORY_OPENABLE)
                            type = "*/*"
                        }
                        fileChooserLauncher.launch(intent)
                        true
                    } catch (_: Exception) {
                        this@MainActivity.filePathCallback = null
                        false
                    }
                }
            }
        }

        val androidDownloader = AndroidDownloader()
        webView.addJavascriptInterface(androidDownloader, "AndroidDownloader")
        webView.addJavascriptInterface(AndroidUpdater(), "AndroidUpdater")

        webView.setDownloadListener { url, _, _, mimetype, _ ->
            if (url.startsWith("data:image/", ignoreCase = true)) {
                val ext = when {
                    mimetype.equals("image/webp", ignoreCase = true) ||
                        url.startsWith("data:image/webp", ignoreCase = true) -> "webp"
                    mimetype.equals("image/jpeg", ignoreCase = true) ||
                        url.startsWith("data:image/jpeg", ignoreCase = true) -> "jpg"
                    else -> "png"
                }
                val fileName = "pixelstudio_${System.currentTimeMillis()}.$ext"
                androidDownloader.saveImage(url, fileName)
            } else if (url.startsWith("blob:", ignoreCase = true)) {
                val safeMime = mimetype ?: "image/png"
                val ext = when {
                    safeMime.contains("webp", ignoreCase = true) -> "webp"
                    safeMime.contains("jpeg", ignoreCase = true) || safeMime.contains("jpg", ignoreCase = true) -> "jpg"
                    safeMime.contains("json", ignoreCase = true) -> "plp.json"
                    else -> "png"
                }
                val fileName = "pixelstudio_${System.currentTimeMillis()}.$ext"
                val js = """
                    (function() {
                      fetch('$url').then(function(r) { return r.blob(); }).then(function(b) {
                        var reader = new FileReader();
                        reader.onloadend = function() {
                          if (window.AndroidDownloader) {
                            if ('$ext' === 'plp.json' && window.AndroidDownloader.saveFile) {
                              window.AndroidDownloader.saveFile(reader.result, '$fileName', '$safeMime');
                            } else if (window.AndroidDownloader.saveImage) {
                              window.AndroidDownloader.saveImage(reader.result, '$fileName');
                            }
                          }
                        };
                        reader.readAsDataURL(b);
                      });
                    })();
                """.trimIndent()
                webView.evaluateJavascript(js, null)
            }
        }

        setContentView(webView)

        onBackPressedDispatcher.addCallback(this, object : OnBackPressedCallback(true) {
            override fun handleOnBackPressed() {
                if (webView.canGoBack()) {
                    webView.goBack()
                } else {
                    isEnabled = false
                    onBackPressedDispatcher.onBackPressed()
                }
            }
        })

        loadLiveApp()
    }

    private fun loadLiveApp() {
        webView.loadUrl(BASE_URL)
    }

    override fun onDestroy() {
        filePathCallback?.onReceiveValue(null)
        filePathCallback = null
        webView.destroy()
        super.onDestroy()
    }
}
