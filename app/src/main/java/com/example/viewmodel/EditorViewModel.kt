package com.example.viewmodel

import android.app.Application
import android.graphics.Bitmap
import android.graphics.BitmapFactory
import android.net.Uri
import androidx.lifecycle.AndroidViewModel
import androidx.lifecycle.viewModelScope
import com.example.BuildConfig
import com.example.data.*
import com.example.engine.CanvasRenderer
import com.example.engine.ResourceCache
import com.example.model.*
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.delay
import kotlinx.coroutines.flow.*
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext
import java.text.SimpleDateFormat
import java.util.Date
import java.util.Locale
import java.util.UUID
import kotlin.math.abs

class EditorViewModel(application: Application) : AndroidViewModel(application) {

    val repository = ProjectRepository(application)
    val resourceCache = ResourceCache(application)
    val renderer = CanvasRenderer(resourceCache)

    private val _uiState = MutableStateFlow(
        EditorUiState(
            project = BuiltInContent.starterTemplates.first().buildProject()
        )
    )
    val uiState: StateFlow<EditorUiState> = _uiState.asStateFlow()

    private var dirtySinceAutosave = false

    init {
        val initialLayerId = _uiState.value.project.layers.firstOrNull()?.id
        _uiState.update { it.copy(selectedLayerId = initialLayerId) }

        viewModelScope.launch {
            repository.projectsFlow.collect { list ->
                _uiState.update { it.copy(savedProjects = list) }
            }
        }
        viewModelScope.launch {
            repository.autosavesFlow.collect { list ->
                _uiState.update { it.copy(autosaves = list) }
            }
        }
        viewModelScope.launch {
            repository.savedStylesFlow.collect { list ->
                _uiState.update { it.copy(savedStyles = list) }
            }
        }
        viewModelScope.launch {
            repository.customFontsFlow.collect { list ->
                resourceCache.registerCustomFonts(list.associate { it.id to it.filePath })
                _uiState.update { it.copy(customFonts = list, renderVersion = it.renderVersion + 1) }
            }
        }
        viewModelScope.launch {
            repository.recentFontsFlow.collect { list ->
                _uiState.update { it.copy(recentFontIds = list) }
            }
        }
        // Periodic offline Autosave every 25s when modified
        viewModelScope.launch {
            while (true) {
                delay(25_000L)
                if (dirtySinceAutosave) {
                    dirtySinceAutosave = false
                    repository.saveAutosave(_uiState.value.project)
                }
            }
        }
        checkForAppUpdate()
    }

    fun checkForAppUpdate() {
        viewModelScope.launch(Dispatchers.IO) {
            val currentBuildId = BuildConfig.APP_BUILD_ID
            val remoteBuildId = runCatching {
                val app = getApplication<Application>()
                val localVersionFile = java.io.File(app.filesDir, "version.json")
                if (localVersionFile.exists()) {
                    org.json.JSONObject(localVersionFile.readText()).optString("buildId", "")
                } else {
                    ""
                }
            }.getOrDefault("")
            val hasDiff = remoteBuildId.isNotBlank() && remoteBuildId != currentBuildId
            _uiState.update { it.copy(updateAvailable = hasDiff) }
        }
    }

    fun performAppUpdateReload(onReloadActivity: () -> Unit) {
        viewModelScope.launch {
            withContext(Dispatchers.IO) {
                val app = getApplication<Application>()
                app.cacheDir.listFiles()?.forEach { it.deleteRecursively() }
                java.io.File(app.filesDir, "version.json").writeText("{\"buildId\": \"${BuildConfig.APP_BUILD_ID}\"}")
            }
            resourceCache.clearCaches()
            _uiState.update {
                it.copy(
                    updateAvailable = false,
                    renderVersion = it.renderVersion + 1,
                    statusMessage = "Cache cleared & app updated to latest build"
                )
            }
            onReloadActivity()
        }
    }

    fun clearStatusMessage() {
        _uiState.update { it.copy(statusMessage = null) }
    }

    fun showStatus(msg: String) {
        _uiState.update { it.copy(statusMessage = msg) }
    }

    // --- Undo / Redo & Transactional Tool Lifecycle ---

    private fun pushUndo(beforeProject: PixelProject) {
        dirtySinceAutosave = true
        _uiState.update { s ->
            val updatedUndo = (s.undoStack + beforeProject).takeLast(40)
            s.copy(undoStack = updatedUndo, redoStack = emptyList())
        }
    }

    fun updateProjectDirect(commitToUndo: Boolean = true, transform: (PixelProject) -> PixelProject) {
        val prev = _uiState.value.project
        val next = transform(prev)
        if (next == prev) return
        if (commitToUndo && _uiState.value.transactionSnapshot == null) {
            pushUndo(prev)
        }
        dirtySinceAutosave = true
        _uiState.update { it.copy(project = next, renderVersion = it.renderVersion + 1) }
    }

    fun updateSelectedLayer(commitToUndo: Boolean = false, transform: (LayerItem) -> LayerItem) {
        val selId = _uiState.value.selectedLayerId ?: return
        updateProjectDirect(commitToUndo = commitToUndo) { proj ->
            proj.copy(layers = proj.layers.map { if (it.id == selId) transform(it) else it })
        }
    }

    fun openTool(tool: ActiveTool) {
        val state = _uiState.value
        // Commit any currently active transactional tool before switching
        if (state.activeTool != ActiveTool.NONE && state.transactionSnapshot != null) {
            commitTool()
        }
        val current = _uiState.value
        val snapshot = if (tool.isTransactional) current.project else null
        _uiState.update {
            it.copy(
                activeTool = tool,
                transactionSnapshot = snapshot,
                eraserBrush = it.eraserBrush.copy(redoOps = emptyList())
            )
        }
    }

    fun cancelTool() {
        val snap = _uiState.value.transactionSnapshot
        _uiState.update { s ->
            s.copy(
                project = snap ?: s.project,
                activeTool = ActiveTool.NONE,
                transactionSnapshot = null,
                eyedropperActive = false,
                eyedropperCallback = null,
                renderVersion = s.renderVersion + 1
            )
        }
    }

    fun commitTool() {
        val snap = _uiState.value.transactionSnapshot
        val current = _uiState.value.project
        if (snap != null && snap != current) {
            pushUndo(snap)
        }
        _uiState.update {
            it.copy(
                activeTool = ActiveTool.NONE,
                transactionSnapshot = null,
                eyedropperActive = false,
                eyedropperCallback = null
            )
        }
    }

    fun undo() {
        val s = _uiState.value
        if (s.undoStack.isEmpty()) return
        val previous = s.undoStack.last()
        val remainingUndo = s.undoStack.dropLast(1)
        val nextRedo = (s.redoStack + s.project).takeLast(40)
        val validSel = s.selectedLayerId?.takeIf { id -> previous.layers.any { it.id == id } }
        _uiState.update {
            it.copy(
                project = previous,
                selectedLayerId = validSel,
                undoStack = remainingUndo,
                redoStack = nextRedo,
                activeTool = ActiveTool.NONE,
                transactionSnapshot = null,
                renderVersion = it.renderVersion + 1
            )
        }
    }

    fun redo() {
        val s = _uiState.value
        if (s.redoStack.isEmpty()) return
        val restored = s.redoStack.last()
        val remainingRedo = s.redoStack.dropLast(1)
        val nextUndo = (s.undoStack + s.project).takeLast(40)
        val validSel = s.selectedLayerId?.takeIf { id -> restored.layers.any { it.id == id } }
        _uiState.update {
            it.copy(
                project = restored,
                selectedLayerId = validSel,
                undoStack = nextUndo,
                redoStack = remainingRedo,
                activeTool = ActiveTool.NONE,
                transactionSnapshot = null,
                renderVersion = it.renderVersion + 1
            )
        }
    }

    // --- Navigation, Viewport, Grid, Layers Drawer ---

    fun selectTab(tab: DockTab) {
        if (_uiState.value.activeTool != ActiveTool.NONE) commitTool()
        _uiState.update { it.copy(activeTab = tab) }
    }

    fun selectLayer(id: String?) {
        if (_uiState.value.activeTool != ActiveTool.NONE && _uiState.value.activeTool != ActiveTool.GRID_EDITOR) {
            commitTool()
        }
        val layer = _uiState.value.project.layers.firstOrNull { it.id == id }
        val suggestedTab = when (layer?.type) {
            LayerType.TEXT -> DockTab.TEXT
            null -> _uiState.value.activeTab
            else -> DockTab.OBJECTS
        }
        _uiState.update {
            it.copy(
                selectedLayerId = id,
                activeTab = if (id != null) suggestedTab else it.activeTab
            )
        }
    }

    fun toggleZoomLock() {
        _uiState.update { it.copy(zoomLockEnabled = !it.zoomLockEnabled) }
    }

    fun updateZoomAndPan(scale: Float, panX: Float, panY: Float) {
        _uiState.update {
            it.copy(
                zoomScale = scale.coerceIn(0.35f, 5.0f),
                panX = panX.coerceIn(-2400f, 2400f),
                panY = panY.coerceIn(-2400f, 2400f)
            )
        }
    }

    fun resetZoom() {
        _uiState.update { it.copy(zoomScale = 1f, panX = 0f, panY = 0f) }
    }

    fun toggleGrid() {
        _uiState.update { it.copy(grid = it.grid.copy(showGrid = !it.grid.showGrid)) }
    }

    fun toggleSnap() {
        _uiState.update { it.copy(grid = it.grid.copy(snapEnabled = !it.grid.snapEnabled)) }
    }

    fun updateGrid(transform: (GridConfig) -> GridConfig) {
        _uiState.update { it.copy(grid = transform(it.grid)) }
    }

    fun toggleLayersDrawer(open: Boolean? = null) {
        _uiState.update {
            val next = open ?: !it.layersDrawerOpen
            it.copy(
                layersDrawerOpen = next,
                multiSelectMode = if (!next) false else it.multiSelectMode,
                multiSelectedIds = if (!next) emptySet() else it.multiSelectedIds
            )
        }
    }

    fun toggleMultiSelectMode() {
        _uiState.update {
            val next = !it.multiSelectMode
            it.copy(multiSelectMode = next, multiSelectedIds = emptySet())
        }
    }

    fun toggleMultiSelectLayer(id: String) {
        _uiState.update { s ->
            val set = s.multiSelectedIds.toMutableSet()
            if (id in set) set.remove(id) else set.add(id)
            s.copy(multiSelectedIds = set)
        }
    }

    fun toggleDarkDock() {
        _uiState.update { it.copy(darkDock = !it.darkDock) }
    }

    fun toggleFullscreenPreview(enabled: Boolean? = null) {
        _uiState.update { it.copy(fullscreenPreview = enabled ?: !it.fullscreenPreview) }
    }

    // --- Adding Elements ---

    fun addTextLayer(initialText: String = "New Text") {
        val proj = _uiState.value.project
        val layer = LayerItem(
            name = initialText.take(18),
            type = LayerType.TEXT,
            x = proj.canvasWidth / 2f,
            y = proj.canvasHeight / 2f,
            width = (proj.canvasWidth * 0.72f).coerceIn(280f, 900f),
            height = 170f,
            shadow = ShadowConfig(enabled = true, blurRadius = 10f, offsetX = 3f, offsetY = 5f),
            textConfig = TextLayerConfig(
                text = initialText,
                fontSize = 86f,
                fontId = "montserrat",
                bold = false,
                fill = ColorSpec(solidColor = 0xFFFFFFFF.toInt())
            )
        )
        addLayer(layer, DockTab.TEXT)
    }

    fun addCurrentDateLayer() {
        val formatted = SimpleDateFormat("MMM dd, yyyy", Locale.getDefault()).format(Date())
        addTextLayer(formatted)
    }

    fun addStickerLayer(symbol: String) {
        val proj = _uiState.value.project
        val size = minOf(proj.canvasWidth, proj.canvasHeight) * 0.24f
        val layer = LayerItem(
            name = "Sticker $symbol",
            type = LayerType.STICKER,
            x = proj.canvasWidth / 2f,
            y = proj.canvasHeight / 2f,
            width = size,
            height = size,
            stickerConfig = StickerLayerConfig(symbol = symbol)
        )
        addLayer(layer, DockTab.OBJECTS)
    }

    fun addShapeLayer(kind: ShapeKind = ShapeKind.ROUNDED_RECT) {
        val proj = _uiState.value.project
        val size = minOf(proj.canvasWidth, proj.canvasHeight) * 0.36f
        val layer = LayerItem(
            name = kind.name.lowercase().replace('_', ' ').replaceFirstChar { it.uppercase() },
            type = LayerType.SHAPE,
            x = proj.canvasWidth / 2f,
            y = proj.canvasHeight / 2f,
            width = size,
            height = size,
            shapeConfig = ShapeLayerConfig(
                shapeKind = kind,
                cornerRadius = 28f,
                fill = ColorSpec(solidColor = 0xFF1976D2.toInt())
            )
        )
        addLayer(layer, DockTab.OBJECTS)
        openTool(ActiveTool.OBJ_SHAPES)
    }

    fun addArrowLayer() {
        val proj = _uiState.value.project
        val layer = LayerItem(
            name = "Arrow",
            type = LayerType.ARROW,
            x = proj.canvasWidth / 2f,
            y = proj.canvasHeight / 2f,
            width = proj.canvasWidth * 0.48f,
            height = 130f,
            arrowConfig = ArrowLayerConfig()
        )
        addLayer(layer, DockTab.OBJECTS)
        openTool(ActiveTool.OBJ_ARROW)
    }

    fun addBezierLayer() {
        val proj = _uiState.value.project
        val size = minOf(proj.canvasWidth, proj.canvasHeight) * 0.45f
        val layer = LayerItem(
            name = "Bezier Path",
            type = LayerType.BEZIER,
            x = proj.canvasWidth / 2f,
            y = proj.canvasHeight / 2f,
            width = size,
            height = size,
            bezierConfig = BezierLayerConfig()
        )
        addLayer(layer, DockTab.OBJECTS)
        openTool(ActiveTool.OBJ_BEZIER)
    }

    fun startDrawLayer() {
        val proj = _uiState.value.project
        val existingDraw = _uiState.value.selectedLayer?.takeIf { it.type == LayerType.DRAW }
        if (existingDraw == null) {
            val layer = LayerItem(
                name = "Drawing",
                type = LayerType.DRAW,
                x = proj.canvasWidth / 2f,
                y = proj.canvasHeight / 2f,
                width = proj.canvasWidth.toFloat(),
                height = proj.canvasHeight.toFloat(),
                drawConfig = DrawLayerConfig()
            )
            addLayer(layer, DockTab.OBJECTS)
        }
        openTool(ActiveTool.OBJ_DRAW)
    }

    fun importImageFromUri(uri: Uri, forBackground: Boolean = false, forTexture: Boolean = false) {
        viewModelScope.launch {
            val localPath = repository.copyImageUriToLocal(uri)
            if (localPath == null) {
                showStatus("Could not load selected image")
                return@launch
            }
            if (forTexture) {
                updateSelectedLayer(commitToUndo = false) {
                    it.copy(texture = it.texture.copy(enabled = true, sourcePath = localPath))
                }
                showStatus("Texture applied")
            } else {
                _uiState.update {
                    it.copy(
                        pendingImportCrop = PendingImageImport(
                            localPath = localPath,
                            forBackground = forBackground,
                            forTextureOnSelectedLayer = false
                        )
                    )
                }
            }
        }
    }

    fun completePendingImportCrop(crop: CropRectConfig?) {
        val pending = _uiState.value.pendingImportCrop ?: return
        _uiState.update { it.copy(pendingImportCrop = null) }
        if (crop == null) return

        if (pending.forBackground) {
            updateProjectDirect(commitToUndo = true) { proj ->
                proj.copy(
                    background = proj.background.copy(
                        mode = BackgroundMode.IMAGE,
                        imagePath = pending.localPath,
                        crop = crop
                    )
                )
            }
            showStatus("Background image updated")
        } else {
            val bmp = BitmapFactory.decodeFile(pending.localPath)
            val proj = _uiState.value.project
            val srcW = ((crop.right - crop.left) * (bmp?.width ?: 500)).coerceAtLeast(10f)
            val srcH = ((crop.bottom - crop.top) * (bmp?.height ?: 500)).coerceAtLeast(10f)
            val ratio = srcW / srcH
            val maxSide = minOf(proj.canvasWidth, proj.canvasHeight) * 0.56f
            val (lw, lh) = if (ratio >= 1f) maxSide to (maxSide / ratio) else (maxSide * ratio) to maxSide
            bmp?.recycle()

            val layer = LayerItem(
                name = "Image",
                type = LayerType.IMAGE,
                x = proj.canvasWidth / 2f,
                y = proj.canvasHeight / 2f,
                width = lw.coerceAtLeast(80f),
                height = lh.coerceAtLeast(80f),
                imageConfig = ImageLayerConfig(imagePath = pending.localPath, crop = crop)
            )
            addLayer(layer, DockTab.OBJECTS)
        }
    }

    private fun addLayer(layer: LayerItem, tab: DockTab) {
        updateProjectDirect(commitToUndo = true) { proj ->
            proj.copy(layers = proj.layers + layer)
        }
        _uiState.update { it.copy(selectedLayerId = layer.id, activeTab = tab) }
    }

    // --- Layer Management (Copy, Delete, Z-Order, Lock, Hide, Reorder, Merge, Batch Transform) ---

    fun deleteLayer(id: String? = _uiState.value.selectedLayerId) {
        val targetId = id ?: return
        updateProjectDirect(commitToUndo = true) { proj ->
            proj.copy(layers = proj.layers.filterNot { it.id == targetId })
        }
        if (_uiState.value.selectedLayerId == targetId) {
            _uiState.update { it.copy(selectedLayerId = null, activeTool = ActiveTool.NONE, transactionSnapshot = null) }
        }
    }

    fun copyLayer(id: String? = _uiState.value.selectedLayerId) {
        val target = _uiState.value.project.layers.firstOrNull { it.id == id } ?: return
        val copy = target.copy(
            id = UUID.randomUUID().toString(),
            name = "${target.name} Copy",
            x = target.x + 36f,
            y = target.y + 36f,
            locked = false
        )
        addLayer(copy, if (copy.type == LayerType.TEXT) DockTab.TEXT else DockTab.OBJECTS)
    }

    fun bringToFront(id: String? = _uiState.value.selectedLayerId) {
        val targetId = id ?: return
        updateProjectDirect(commitToUndo = true) { proj ->
            val item = proj.layers.firstOrNull { it.id == targetId } ?: return@updateProjectDirect proj
            proj.copy(layers = proj.layers.filterNot { it.id == targetId } + item)
        }
    }

    fun sendToBack(id: String? = _uiState.value.selectedLayerId) {
        val targetId = id ?: return
        updateProjectDirect(commitToUndo = true) { proj ->
            val item = proj.layers.firstOrNull { it.id == targetId } ?: return@updateProjectDirect proj
            proj.copy(layers = listOf(item) + proj.layers.filterNot { it.id == targetId })
        }
    }

    fun moveLayerIndex(fromVisualIndex: Int, toVisualIndex: Int) {
        // Visual list is reversed (topmost z-order is index 0)
        val layers = _uiState.value.project.layers
        val size = layers.size
        if (fromVisualIndex !in 0 until size || toVisualIndex !in 0 until size || fromVisualIndex == toVisualIndex) return
        val fromActual = size - 1 - fromVisualIndex
        val toActual = size - 1 - toVisualIndex
        updateProjectDirect(commitToUndo = true) { proj ->
            val mutable = proj.layers.toMutableList()
            val item = mutable.removeAt(fromActual)
            mutable.add(toActual, item)
            proj.copy(layers = mutable)
        }
    }

    fun toggleLayerLock(id: String) {
        updateProjectDirect(commitToUndo = true) { proj ->
            proj.copy(layers = proj.layers.map { if (it.id == id) it.copy(locked = !it.locked) else it })
        }
    }

    fun toggleLayerVisible(id: String) {
        updateProjectDirect(commitToUndo = true) { proj ->
            proj.copy(layers = proj.layers.map { if (it.id == id) it.copy(visible = !it.visible) else it })
        }
    }

    fun mergeMultiSelectedLayers() {
        val ids = _uiState.value.multiSelectedIds
        if (ids.size < 2) {
            showStatus("Select at least 2 layers to merge")
            return
        }
        val proj = _uiState.value.project
        viewModelScope.launch {
            val mergedResult = withContext(Dispatchers.Default) {
                renderer.renderLayerSubsetToBitmap(proj, ids)
            }
            if (mergedResult == null) {
                showStatus("Selected layers are empty or hidden")
                return@launch
            }
            val (bmp, rect) = mergedResult
            val path = repository.saveBitmapLocally(bmp, "merged")
            bmp.recycle()

            val insertIdx = proj.layers.indexOfLast { it.id in ids }.coerceAtLeast(0)
            val remaining = proj.layers.filterNot { it.id in ids }
            val mergedLayer = LayerItem(
                name = "Merged (${ids.size})",
                type = LayerType.IMAGE,
                x = rect.centerX(),
                y = rect.centerY(),
                width = rect.width().coerceAtLeast(32f),
                height = rect.height().coerceAtLeast(32f),
                imageConfig = ImageLayerConfig(imagePath = path)
            )
            val newLayers = remaining.toMutableList().apply {
                add(insertIdx.coerceIn(0, size), mergedLayer)
            }
            updateProjectDirect(commitToUndo = true) { it.copy(layers = newLayers) }
            _uiState.update {
                it.copy(
                    selectedLayerId = mergedLayer.id,
                    activeTab = DockTab.OBJECTS,
                    multiSelectMode = false,
                    multiSelectedIds = emptySet(),
                    layersDrawerOpen = false,
                    statusMessage = "Merged ${ids.size} layers into raster image"
                )
            }
        }
    }

    fun batchTransformSelected(
        dx: Float = 0f,
        dy: Float = 0f,
        scaleFactor: Float = 1f,
        rotDelta: Float = 0f
    ) {
        val ids = _uiState.value.multiSelectedIds
        if (ids.isEmpty()) return
        updateProjectDirect(commitToUndo = false) { proj ->
            proj.copy(
                layers = proj.layers.map { l ->
                    if (l.id in ids && !l.locked) {
                        l.copy(
                            x = l.x + dx,
                            y = l.y + dy,
                            scaleX = (l.scaleX * scaleFactor).coerceIn(0.1f, 8f),
                            scaleY = (l.scaleY * scaleFactor).coerceIn(0.1f, 8f),
                            rotation = wrapAngle(l.rotation + rotDelta)
                        )
                    } else l
                }
            )
        }
    }

    fun batchAlignSelected(alignX: Int? = null, alignY: Int? = null) {
        val ids = _uiState.value.multiSelectedIds
        if (ids.isEmpty()) return
        val proj = _uiState.value.project
        updateProjectDirect(commitToUndo = false) { p ->
            p.copy(
                layers = p.layers.map { l ->
                    if (l.id in ids && !l.locked) {
                        val nx = when (alignX) {
                            -1 -> l.width * l.scaleX / 2f
                            0 -> proj.canvasWidth / 2f
                            1 -> proj.canvasWidth - l.width * l.scaleX / 2f
                            else -> l.x
                        }
                        val ny = when (alignY) {
                            -1 -> l.height * l.scaleY / 2f
                            0 -> proj.canvasHeight / 2f
                            1 -> proj.canvasHeight - l.height * l.scaleY / 2f
                            else -> l.y
                        }
                        l.copy(x = nx, y = ny)
                    } else l
                }
            )
        }
    }

    fun batchDeleteSelected() {
        val ids = _uiState.value.multiSelectedIds
        if (ids.isEmpty()) return
        updateProjectDirect(commitToUndo = true) { proj ->
            proj.copy(layers = proj.layers.filterNot { it.id in ids })
        }
        _uiState.update {
            it.copy(
                multiSelectedIds = emptySet(),
                multiSelectMode = false,
                selectedLayerId = it.selectedLayerId?.takeIf { sid -> sid !in ids },
                activeTool = ActiveTool.NONE,
                transactionSnapshot = null
            )
        }
    }

    // --- Direct Canvas Gesture & Magnetic Snap Helpers ---

    fun moveSelectedLayerWithSnap(dx: Float, dy: Float, commit: Boolean = false) {
        val sel = _uiState.value.selectedLayer ?: return
        if (sel.locked) return
        val proj = _uiState.value.project
        val grid = _uiState.value.grid
        var nx = sel.x + dx
        var ny = sel.y + dy
        if (grid.showGrid && grid.snapEnabled) {
            val threshold = 18f
            val snapXs = grid.vLines.map { it * proj.canvasWidth } + listOf(0f, proj.canvasWidth / 2f, proj.canvasWidth.toFloat())
            val snapYs = grid.hLines.map { it * proj.canvasHeight } + listOf(0f, proj.canvasHeight / 2f, proj.canvasHeight.toFloat())
            snapXs.minByOrNull { abs(it - nx) }?.let { if (abs(it - nx) < threshold) nx = it }
            snapYs.minByOrNull { abs(it - ny) }?.let { if (abs(it - ny) < threshold) ny = it }
        }
        updateSelectedLayer(commitToUndo = commit) { it.copy(x = nx, y = ny) }
    }

    fun captureGestureUndoSnapshot() {
        if (_uiState.value.transactionSnapshot == null) {
            pushUndo(_uiState.value.project)
        }
    }

    fun relativeAlignSelected(alignX: Int? = null, alignY: Int? = null) {
        val sel = _uiState.value.selectedLayer ?: return
        val proj = _uiState.value.project
        val nx = when (alignX) {
            -1 -> sel.width * sel.scaleX / 2f
            0 -> proj.canvasWidth / 2f
            1 -> proj.canvasWidth - sel.width * sel.scaleX / 2f
            else -> sel.x
        }
        val ny = when (alignY) {
            -1 -> sel.height * sel.scaleY / 2f
            0 -> proj.canvasHeight / 2f
            1 -> proj.canvasHeight - sel.height * sel.scaleY / 2f
            else -> sel.y
        }
        updateSelectedLayer(commitToUndo = false) { it.copy(x = nx, y = ny) }
    }

    // --- Draw & Eraser Brush Management ---

    fun updateDrawBrush(transform: (DrawBrushState) -> DrawBrushState) {
        _uiState.update { it.copy(drawBrush = transform(it.drawBrush)) }
    }

    fun appendDrawStroke(points: List<PathPoint>) {
        if (points.isEmpty()) return
        val b = _uiState.value.drawBrush
        val stroke = DrawStroke(
            points = points,
            color = b.color,
            penSize = b.penSize,
            smoothness = b.smoothness,
            fillInside = b.fillInside,
            dashed = b.dashed,
            neonGlow = b.neonGlow,
            blurRadius = b.blurRadius,
            isEraser = b.isEraser
        )
        updateSelectedLayer { layer ->
            val cfg = layer.drawConfig ?: DrawLayerConfig()
            layer.copy(drawConfig = cfg.copy(strokes = cfg.strokes + stroke))
        }
    }

    fun undoDrawStroke() {
        updateSelectedLayer { layer ->
            val cfg = layer.drawConfig ?: return@updateSelectedLayer layer
            if (cfg.strokes.isEmpty()) layer
            else layer.copy(drawConfig = cfg.copy(strokes = cfg.strokes.dropLast(1)))
        }
    }

    fun clearDrawStrokes() {
        updateSelectedLayer { layer ->
            val cfg = layer.drawConfig ?: return@updateSelectedLayer layer
            layer.copy(drawConfig = cfg.copy(strokes = emptyList()))
        }
    }

    fun updateEraserBrush(transform: (EraserBrushState) -> EraserBrushState) {
        _uiState.update { it.copy(eraserBrush = transform(it.eraserBrush)) }
    }

    fun appendEraserOp(op: EraserStrokeOp) {
        updateSelectedLayer { layer ->
            when (layer.type) {
                LayerType.IMAGE -> {
                    val cfg = layer.imageConfig ?: return@updateSelectedLayer layer
                    layer.copy(imageConfig = cfg.copy(eraserOps = cfg.eraserOps + op))
                }
                LayerType.STICKER -> {
                    val cfg = layer.stickerConfig ?: return@updateSelectedLayer layer
                    layer.copy(stickerConfig = cfg.copy(eraserOps = cfg.eraserOps + op))
                }
                LayerType.DRAW -> {
                    val cfg = layer.drawConfig ?: return@updateSelectedLayer layer
                    layer.copy(drawConfig = cfg.copy(eraserOps = cfg.eraserOps + op))
                }
                else -> layer
            }
        }
        _uiState.update { it.copy(eraserBrush = it.eraserBrush.copy(redoOps = emptyList())) }
    }

    fun undoEraserOp() {
        val sel = _uiState.value.selectedLayer ?: return
        val ops = when (sel.type) {
            LayerType.IMAGE -> sel.imageConfig?.eraserOps
            LayerType.STICKER -> sel.stickerConfig?.eraserOps
            LayerType.DRAW -> sel.drawConfig?.eraserOps
            else -> null
        } ?: return
        if (ops.isEmpty()) return
        val last = ops.last()
        updateSelectedLayer { layer ->
            when (layer.type) {
                LayerType.IMAGE -> layer.copy(imageConfig = layer.imageConfig!!.copy(eraserOps = ops.dropLast(1)))
                LayerType.STICKER -> layer.copy(stickerConfig = layer.stickerConfig!!.copy(eraserOps = ops.dropLast(1)))
                LayerType.DRAW -> layer.copy(drawConfig = layer.drawConfig!!.copy(eraserOps = ops.dropLast(1)))
                else -> layer
            }
        }
        _uiState.update { it.copy(eraserBrush = it.eraserBrush.copy(redoOps = it.eraserBrush.redoOps + last)) }
    }

    fun redoEraserOp() {
        val redoList = _uiState.value.eraserBrush.redoOps
        if (redoList.isEmpty()) return
        val op = redoList.last()
        updateSelectedLayer { layer ->
            when (layer.type) {
                LayerType.IMAGE -> layer.copy(imageConfig = layer.imageConfig!!.copy(eraserOps = layer.imageConfig.eraserOps + op))
                LayerType.STICKER -> layer.copy(stickerConfig = layer.stickerConfig!!.copy(eraserOps = layer.stickerConfig.eraserOps + op))
                LayerType.DRAW -> layer.copy(drawConfig = layer.drawConfig!!.copy(eraserOps = layer.drawConfig.eraserOps + op))
                else -> layer
            }
        }
        _uiState.update { it.copy(eraserBrush = it.eraserBrush.copy(redoOps = redoList.dropLast(1))) }
    }

    // --- Fonts & Styles ---

    fun recordRecentFont(fontId: String) {
        viewModelScope.launch { repository.recordRecentFont(fontId) }
    }

    fun importCustomFont(uri: Uri, name: String) {
        viewModelScope.launch {
            val imported = repository.importCustomFonts(uri, name)
            if (imported.isNotEmpty()) {
                imported.forEach { entity ->
                    resourceCache.registerCustomFont(entity.id, entity.filePath)
                }
                val first = imported.first()
                // Immediately apply newly imported font if a text layer is selected
                val sel = _uiState.value.selectedLayer
                if (sel != null && sel.type == LayerType.TEXT) {
                    recordRecentFont(first.id)
                    updateSelectedLayer(commitToUndo = false) { layer ->
                        val tc = layer.textConfig ?: return@updateSelectedLayer layer
                        val cleanedRanges = tc.ranges.mapNotNull { r ->
                            val cleared = r.copy(fontId = null)
                            if (cleared.color == null && cleared.bold == null && cleared.italic == null &&
                                cleared.underline == null && cleared.fontId == null
                            ) null else cleared
                        }
                        layer.copy(textConfig = tc.copy(fontId = first.id, ranges = cleanedRanges))
                    }
                } else {
                    _uiState.update { it.copy(renderVersion = it.renderVersion + 1) }
                }
                val msg = if (imported.size == 1) {
                    "Font '${first.displayName}' added & applied"
                } else {
                    "Imported ${imported.size} fonts (${first.displayName} applied)"
                }
                showStatus(msg)
            } else {
                showStatus("Invalid font file. Please pick a valid .ttf, .otf, or font .zip")
            }
        }
    }

    fun deleteCustomFont(entity: CustomFontEntity) {
        viewModelScope.launch {
            repository.deleteCustomFont(entity)
            showStatus("Removed '${entity.displayName}'")
        }
    }

    fun saveCurrentTextStyle(styleName: String) {
        val sel = _uiState.value.selectedLayer ?: return
        val tc = sel.textConfig ?: return
        val style = SavedTextStyle(
            name = styleName.ifBlank { "My Style" },
            textConfig = tc,
            stroke = sel.stroke,
            shadow = sel.shadow,
            innerShadow = sel.innerShadow,
            emboss = sel.emboss,
            effect3d = sel.effect3d,
            shadow3d = sel.shadow3d,
            reflection = sel.reflection
        )
        viewModelScope.launch {
            repository.saveTextStyle(style)
            showStatus("Saved style '${style.name}'")
        }
    }

    fun applyTextStyle(style: SavedTextStyle) {
        updateSelectedLayer { layer ->
            val currentText = layer.textConfig?.text ?: "New Text"
            layer.copy(
                textConfig = style.textConfig.copy(text = currentText),
                stroke = style.stroke,
                shadow = style.shadow,
                innerShadow = style.innerShadow,
                emboss = style.emboss,
                effect3d = style.effect3d,
                shadow3d = style.shadow3d,
                reflection = style.reflection
            )
        }
    }

    fun deleteSavedStyle(id: String) {
        viewModelScope.launch { repository.deleteTextStyle(id) }
    }

    // --- Templates, Projects, Autosave, .plp Export/Import, Image Export & Share ---

    fun applyTemplate(template: BuiltInTemplate) {
        val prev = _uiState.value.project
        pushUndo(prev)
        val newProj = template.buildProject()
        _uiState.update {
            it.copy(
                project = newProj,
                selectedLayerId = newProj.layers.firstOrNull()?.id,
                activeTool = ActiveTool.NONE,
                transactionSnapshot = null,
                renderVersion = it.renderVersion + 1,
                statusMessage = "Loaded template '${template.name}'"
            )
        }
    }

    fun resetProject() {
        applyTemplate(BuiltInContent.starterTemplates.first())
    }

    fun saveCurrentProject(projectName: String) {
        val proj = _uiState.value.project.copy(name = projectName.ifBlank { "Untitled Design" })
        _uiState.update { it.copy(project = proj, showSaveProjectDialog = false) }
        viewModelScope.launch {
            val thumb = withContext(Dispatchers.Default) {
                renderer.renderProjectToBitmap(proj, 320, (320 * proj.canvasHeight / proj.canvasWidth.coerceAtLeast(1)).coerceIn(160, 480), showTransparentChecker = true)
            }
            repository.saveProject(proj, thumb)
            thumb.recycle()
            showStatus("Saved project '${proj.name}'")
        }
    }

    fun loadSavedProject(entity: ProjectEntity) {
        val parsed = repository.parseProject(entity.projectJson) ?: run {
            showStatus("Could not open project")
            return
        }
        pushUndo(_uiState.value.project)
        _uiState.update {
            it.copy(
                project = parsed,
                selectedLayerId = parsed.layers.lastOrNull()?.id,
                activeTool = ActiveTool.NONE,
                transactionSnapshot = null,
                renderVersion = it.renderVersion + 1,
                statusMessage = "Opened '${parsed.name}'"
            )
        }
    }

    fun renameSavedProject(id: String, newName: String) {
        viewModelScope.launch {
            repository.renameProject(id, newName)
            showStatus("Renamed project")
        }
    }

    fun deleteSavedProject(id: String) {
        viewModelScope.launch {
            repository.deleteProject(id)
            showStatus("Deleted project")
        }
    }

    fun restoreAutosave(entry: AutosaveEntity) {
        val parsed = repository.parseProject(entry.projectJson) ?: return
        pushUndo(_uiState.value.project)
        _uiState.update {
            it.copy(
                project = parsed,
                selectedLayerId = parsed.layers.lastOrNull()?.id,
                showAutosaveDialog = false,
                renderVersion = it.renderVersion + 1,
                statusMessage = "Autosave restored"
            )
        }
    }

    fun exportPlpToUri(uri: Uri) {
        val proj = _uiState.value.project
        viewModelScope.launch {
            val ok = repository.exportPlpToUri(proj, uri)
            showStatus(if (ok) "Exported .plp project archive" else "Failed to export .plp")
        }
    }

    fun importPlpFromUri(uri: Uri) {
        viewModelScope.launch {
            val loaded = repository.importPlpFromUri(uri)
            if (loaded != null) {
                pushUndo(_uiState.value.project)
                _uiState.update {
                    it.copy(
                        project = loaded,
                        selectedLayerId = loaded.layers.lastOrNull()?.id,
                        renderVersion = it.renderVersion + 1,
                        statusMessage = "Imported '${loaded.name}'"
                    )
                }
            } else {
                showStatus("Invalid or unreadable .plp file")
            }
        }
    }

    fun exportImageToGallery(width: Int, height: Int, isPng: Boolean, onDone: () -> Unit = {}) {
        val proj = _uiState.value.project
        viewModelScope.launch {
            val bmp = withContext(Dispatchers.Default) {
                val rendered = renderer.renderProjectToBitmap(proj, width, height, showTransparentChecker = false)
                if (!isPng && proj.background.mode == BackgroundMode.TRANSPARENT) {
                    val opaque = Bitmap.createBitmap(rendered.width, rendered.height, Bitmap.Config.ARGB_8888)
                    val c = android.graphics.Canvas(opaque)
                    c.drawColor(android.graphics.Color.WHITE)
                    c.drawBitmap(rendered, 0f, 0f, null)
                    rendered.recycle()
                    opaque
                } else rendered
            }
            val uri = repository.saveBitmapToGallery(bmp, proj.name, isPng)
            bmp.recycle()
            _uiState.update { it.copy(showExportDialog = false) }
            showStatus(if (uri != null) "Saved to Pictures/PixelStudio" else "Export failed")
            onDone()
        }
    }

    fun prepareShareImage(width: Int, height: Int, isPng: Boolean, onReady: (Uri) -> Unit) {
        val proj = _uiState.value.project
        viewModelScope.launch {
            val bmp = withContext(Dispatchers.Default) {
                renderer.renderProjectToBitmap(proj, width, height, showTransparentChecker = false)
            }
            val uri = repository.createShareImageUri(bmp, isPng)
            bmp.recycle()
            if (uri != null) onReady(uri) else showStatus("Could not prepare share image")
        }
    }

    // --- Modals & Eyedropper ---

    fun openColorPicker(initialColor: Int, onSelected: (Int) -> Unit) {
        _uiState.update { it.copy(colorPickerRequest = ColorPickerRequest(initialColor, onSelected)) }
    }

    fun closeColorPicker() {
        _uiState.update { it.copy(colorPickerRequest = null) }
    }

    fun openGradientBuilder(initial: GradientSpec, onSelected: (GradientSpec) -> Unit) {
        _uiState.update { it.copy(gradientBuilderRequest = GradientBuilderRequest(initial, onSelected)) }
    }

    fun closeGradientBuilder() {
        _uiState.update { it.copy(gradientBuilderRequest = null) }
    }

    fun startCanvasEyedropper(onPicked: (Int) -> Unit) {
        _uiState.update {
            it.copy(
                colorPickerRequest = null,
                eyedropperActive = true,
                eyedropperCallback = onPicked,
                statusMessage = "Tap anywhere on canvas to pick color"
            )
        }
    }

    fun pickColorFromCanvasAt(normX: Float, normY: Float) {
        val cb = _uiState.value.eyedropperCallback ?: return
        val proj = _uiState.value.project
        viewModelScope.launch {
            val sampled = withContext(Dispatchers.Default) {
                val bmp = renderer.renderProjectToBitmap(proj, 540, (540 * proj.canvasHeight / proj.canvasWidth.coerceAtLeast(1)).coerceIn(120, 960), showTransparentChecker = false)
                val px = (normX.coerceIn(0f, 0.999f) * bmp.width).toInt()
                val py = (normY.coerceIn(0f, 0.999f) * bmp.height).toInt()
                val color = bmp.getPixel(px, py)
                bmp.recycle()
                color
            }
            _uiState.update { it.copy(eyedropperActive = false, eyedropperCallback = null) }
            cb(sampled)
        }
    }

    fun setShowQuotesDialog(show: Boolean) = _uiState.update { it.copy(showQuotesDialog = show) }
    fun setShowExportDialog(show: Boolean) = _uiState.update { it.copy(showExportDialog = show) }
    fun setShowSaveProjectDialog(show: Boolean) = _uiState.update { it.copy(showSaveProjectDialog = show) }
    fun setShowAutosaveDialog(show: Boolean) = _uiState.update { it.copy(showAutosaveDialog = show) }

    private fun wrapAngle(deg: Float): Float {
        var a = deg % 360f
        if (a > 180f) a -= 360f
        if (a < -180f) a += 360f
        return a
    }
}
