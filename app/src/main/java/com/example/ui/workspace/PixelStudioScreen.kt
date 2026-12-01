package com.example.ui.workspace

import android.Manifest
import android.content.Intent
import android.content.pm.PackageManager
import android.graphics.Bitmap
import android.graphics.BitmapFactory
import android.net.Uri
import android.provider.OpenableColumns
import androidx.activity.compose.BackHandler
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.PickVisualMediaRequest
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.slideInHorizontally
import androidx.compose.animation.slideOutHorizontally
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.FullscreenExit
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.unit.dp
import android.app.Activity
import androidx.core.content.ContextCompat
import androidx.lifecycle.Lifecycle
import androidx.lifecycle.LifecycleEventObserver
import androidx.lifecycle.compose.LocalLifecycleOwner
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import androidx.lifecycle.viewmodel.compose.viewModel
import com.example.model.BackgroundMode
import com.example.ui.theme.PasteboardDark
import com.example.ui.theme.PixelStudioTheme
import com.example.ui.theme.StudioBlue
import com.example.viewmodel.ActiveTool
import com.example.viewmodel.EditorViewModel

private enum class PhotoPickTarget {
    IMPORT_OBJECT,
    BACKGROUND,
    LAYER_TEXTURE,
    COLOR_PICKER_REF
}

@Composable
fun PixelStudioScreen(
    vm: EditorViewModel = viewModel()
) {
    val state by vm.uiState.collectAsStateWithLifecycle()
    val context = LocalContext.current
    val snackbarHostState = remember { SnackbarHostState() }

    var photoPickTarget by remember { mutableStateOf(PhotoPickTarget.IMPORT_OBJECT) }
    var pendingCameraUri by remember { mutableStateOf<Uri?>(null) }
    var colorPickerRefBitmap by remember { mutableStateOf<Bitmap?>(null) }

    // Check for build update on load and whenever app becomes visible (ON_RESUME)
    val lifecycleOwner = LocalLifecycleOwner.current
    DisposableEffect(lifecycleOwner) {
        val observer = LifecycleEventObserver { _, event ->
            if (event == Lifecycle.Event.ON_RESUME) {
                vm.checkForAppUpdate()
            }
        }
        lifecycleOwner.lifecycle.addObserver(observer)
        onDispose {
            lifecycleOwner.lifecycle.removeObserver(observer)
        }
    }

    // Snackbar feedback
    LaunchedEffect(state.statusMessage) {
        val msg = state.statusMessage
        if (msg != null) {
            snackbarHostState.showSnackbar(msg, duration = SnackbarDuration.Short)
            vm.clearStatusMessage()
        }
    }

    // Zero-permission Android Photo Picker (Google Play Policy compliant!)
    val photoPickerLauncher = rememberLauncherForActivityResult(
        contract = ActivityResultContracts.PickVisualMedia()
    ) { uri ->
        if (uri != null) {
            when (photoPickTarget) {
                PhotoPickTarget.IMPORT_OBJECT -> vm.importImageFromUri(uri, forBackground = false, forTexture = false)
                PhotoPickTarget.BACKGROUND -> vm.importImageFromUri(uri, forBackground = true, forTexture = false)
                PhotoPickTarget.LAYER_TEXTURE -> vm.importImageFromUri(uri, forBackground = false, forTexture = true)
                PhotoPickTarget.COLOR_PICKER_REF -> {
                    runCatching {
                        context.contentResolver.openInputStream(uri)?.use { stream ->
                            colorPickerRefBitmap = BitmapFactory.decodeStream(stream)
                        }
                    }
                }
            }
        }
    }

    fun launchPhotoPicker(target: PhotoPickTarget) {
        photoPickTarget = target
        photoPickerLauncher.launch(PickVisualMediaRequest(ActivityResultContracts.PickVisualMedia.ImageOnly))
    }

    // Camera capture via FileProvider + runtime CAMERA permission check
    val cameraLauncher = rememberLauncherForActivityResult(
        contract = ActivityResultContracts.TakePicture()
    ) { success ->
        val uri = pendingCameraUri
        if (success && uri != null) {
            vm.importImageFromUri(uri, forBackground = true)
        }
    }

    val cameraPermissionLauncher = rememberLauncherForActivityResult(
        contract = ActivityResultContracts.RequestPermission()
    ) { granted ->
        if (granted) {
            val (uri, _) = vm.repository.createCameraCaptureUri()
            pendingCameraUri = uri
            cameraLauncher.launch(uri)
        } else {
            vm.showStatus("Camera permission denied")
        }
    }

    fun launchCameraForBackground() {
        val hasPerm = ContextCompat.checkSelfPermission(context, Manifest.permission.CAMERA) == PackageManager.PERMISSION_GRANTED
        if (hasPerm) {
            val (uri, _) = vm.repository.createCameraCaptureUri()
            pendingCameraUri = uri
            cameraLauncher.launch(uri)
        } else {
            cameraPermissionLauncher.launch(Manifest.permission.CAMERA)
        }
    }

    // SAF .plp Export / Import & Custom Font Import
    val exportPlpLauncher = rememberLauncherForActivityResult(
        contract = ActivityResultContracts.CreateDocument("application/json")
    ) { uri ->
        if (uri != null) vm.exportPlpToUri(uri)
    }

    val importPlpLauncher = rememberLauncherForActivityResult(
        contract = ActivityResultContracts.OpenDocument()
    ) { uri ->
        if (uri != null) vm.importPlpFromUri(uri)
    }

    val importFontLauncher = rememberLauncherForActivityResult(
        contract = ActivityResultContracts.OpenDocument()
    ) { uri ->
        if (uri != null) {
            val displayName = queryDisplayName(context, uri) ?: "CustomFont.ttf"
            vm.importCustomFont(uri, displayName)
        }
    }

    fun shareCurrentCanvas(w: Int = state.project.canvasWidth, h: Int = state.project.canvasHeight, isPng: Boolean = true) {
        vm.prepareShareImage(w, h, isPng) { shareUri ->
            val shareIntent = Intent(Intent.ACTION_SEND).apply {
                type = if (isPng) "image/png" else "image/jpeg"
                putExtra(Intent.EXTRA_STREAM, shareUri)
                addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)
            }
            context.startActivity(Intent.createChooser(shareIntent, "Share PixelStudio Image"))
        }
    }

    // Back gesture handling for overlays & transactional tools
    BackHandler(enabled = state.fullscreenPreview || state.layersDrawerOpen || state.activeTool != ActiveTool.NONE) {
        when {
            state.fullscreenPreview -> vm.toggleFullscreenPreview(false)
            state.layersDrawerOpen -> vm.toggleLayersDrawer(false)
            state.activeTool != ActiveTool.NONE -> vm.cancelTool()
        }
    }

    PixelStudioTheme(darkDock = state.darkDock) {
        BoxWithConstraints(
            modifier = Modifier
                .fillMaxSize()
                .background(PasteboardDark)
        ) {
            val isLandscape = maxWidth > maxHeight && maxWidth >= 600.dp

            Column(modifier = Modifier.fillMaxSize()) {
                // Top Primary Bar + Contextual Utility Bar
                if (!state.fullscreenPreview) {
                    StudioTopBars(
                        state = state,
                        onAddText = { vm.addTextLayer() },
                        onAddCurrentDate = { vm.addCurrentDateLayer() },
                        onAddSticker = { vm.openTool(ActiveTool.OBJ_STICKERS) },
                        onAddShape = { vm.addShapeLayer() },
                        onAddFromGallery = { launchPhotoPicker(PhotoPickTarget.IMPORT_OBJECT) },
                        onAddDraw = { vm.startDrawLayer() },
                        onSaveProject = { vm.setShowSaveProjectDialog(true) },
                        onExportPlp = { exportPlpLauncher.launch("${state.project.name.replace(' ', '_')}.plp") },
                        onSaveImage = { vm.setShowExportDialog(true) },
                        onShare = { shareCurrentCanvas() },
                        onOpenQuotes = { vm.setShowQuotesDialog(true) },
                        onUseGalleryBg = { launchPhotoPicker(PhotoPickTarget.BACKGROUND) },
                        onUseCameraBg = { launchCameraForBackground() },
                        onFullscreen = { vm.toggleFullscreenPreview(true) },
                        onImageSize = { vm.openTool(ActiveTool.BG_IMAGE_SIZE) },
                        onRecoverAutosave = { vm.setShowAutosaveDialog(true) },
                        onOpenPlp = { importPlpLauncher.launch(arrayOf("*/*")) },
                        onResetProject = { vm.resetProject() },
                        onToggleDarkDock = { vm.toggleDarkDock() },
                        onOpenTool = { vm.openTool(it) },
                        onCopySelected = { vm.copyLayer() },
                        onToFront = { vm.bringToFront() },
                        onToBack = { vm.sendToBack() },
                        onDeleteSelected = { vm.deleteLayer() },
                        onUndo = { vm.undo() },
                        onRedo = { vm.redo() },
                        onToggleZoomLock = { vm.toggleZoomLock() },
                        onResetZoom = { vm.resetZoom() },
                        onToggleGrid = { vm.toggleGrid() },
                        onToggleSnap = { vm.toggleSnap() },
                        onOpenGridEditor = { vm.openTool(ActiveTool.GRID_EDITOR) },
                        onToggleLayers = { vm.toggleLayersDrawer() },
                        onTriggerUpdate = {
                            vm.performAppUpdateReload {
                                (context as? Activity)?.recreate()
                            }
                        }
                    )
                }

                // Adaptive Body: Portrait = Canvas Top / Dock Bottom; Landscape/Tablet = Canvas Left / Dock Right Sidebar
                if (isLandscape && !state.fullscreenPreview) {
                    Row(modifier = Modifier.weight(1f).fillMaxWidth()) {
                        Box(modifier = Modifier.weight(1f).fillMaxHeight()) {
                            InteractiveCanvasWorkspace(
                                state = state,
                                renderer = vm.renderer,
                                onSelectLayer = { vm.selectLayer(it) },
                                onDoubleTapText = { vm.openTool(ActiveTool.TEXT_EDIT) },
                                onCaptureGestureUndo = { vm.captureGestureUndoSnapshot() },
                                onMoveSelectedLayer = { dx, dy -> vm.moveSelectedLayerWithSnap(dx, dy) },
                                onUpdateSelectedLayer = { vm.updateSelectedLayer(false, it) },
                                onUpdateZoomPan = { s, px, py -> vm.updateZoomAndPan(s, px, py) },
                                onUpdateGrid = { vm.updateGrid(it) },
                                onAppendDrawStroke = { vm.appendDrawStroke(it) },
                                onAppendEraserOp = { vm.appendEraserOp(it) },
                                onEyedropperSample = { x, y -> vm.pickColorFromCanvasAt(x, y) }
                            )
                        }
                        StudioToolDock(
                            state = state,
                            isLandscapeSidebar = true,
                            onSelectTab = { vm.selectTab(it) },
                            onOpenTool = { vm.openTool(it) },
                            onCancelTool = { vm.cancelTool() },
                            onCommitTool = { vm.commitTool() },
                            onAddText = { vm.addTextLayer() },
                            onOpenQuotes = { vm.setShowQuotesDialog(true) },
                            onAddShape = { vm.addShapeLayer() },
                            onAddArrow = { vm.addArrowLayer() },
                            onAddBezier = { vm.addBezierLayer() },
                            onStartDraw = { vm.startDrawLayer() },
                            onImportGalleryObject = { launchPhotoPicker(PhotoPickTarget.IMPORT_OBJECT) },
                            onAddSticker = { vm.addStickerLayer(it) },
                            onDeleteSelected = { vm.deleteLayer() },
                            onCopySelected = { vm.copyLayer() },
                            onToFront = { vm.bringToFront() },
                            onToBack = { vm.sendToBack() },
                            onUpdateSelectedLayer = { vm.updateSelectedLayer(false, it) },
                            onRelativeAlign = { ax, ay -> vm.relativeAlignSelected(ax, ay) },
                            onUpdateProject = { vm.updateProjectDirect(false, it) },
                            onUpdateGrid = { vm.updateGrid(it) },
                            onBatchTransform = { dx, dy, sc, rot -> vm.batchTransformSelected(dx, dy, sc, rot) },
                            onBatchAlign = { ax, ay -> vm.batchAlignSelected(ax, ay) },
                            onBatchDelete = { vm.batchDeleteSelected() },
                            onToggleTransparentBg = {
                                vm.updateProjectDirect(true) { proj ->
                                    val nextMode = if (proj.background.mode == BackgroundMode.TRANSPARENT) BackgroundMode.COLOR else BackgroundMode.TRANSPARENT
                                    proj.copy(background = proj.background.copy(mode = nextMode))
                                }
                            },
                            onUseGalleryBg = { launchPhotoPicker(PhotoPickTarget.BACKGROUND) },
                            onUseCameraBg = { launchCameraForBackground() },
                            onApplyTemplate = { vm.applyTemplate(it) },
                            onLoadProject = { vm.loadSavedProject(it) },
                            onRenameProject = { id, n -> vm.renameSavedProject(id, n) },
                            onDeleteProject = { vm.deleteSavedProject(it) },
                            onExportProjectPlp = { entity ->
                                vm.loadSavedProject(entity)
                                exportPlpLauncher.launch("${entity.name.replace(' ', '_')}.plp")
                            },
                            onOpenColorPicker = { initC, cb -> vm.openColorPicker(initC, cb) },
                            onOpenGradientBuilder = { initG, cb -> vm.openGradientBuilder(initG, cb) },
                            onPickTextureImage = { launchPhotoPicker(PhotoPickTarget.LAYER_TEXTURE) },
                            onImportCustomFont = { importFontLauncher.launch(arrayOf("*/*")) },
                            onRecordRecentFont = { vm.recordRecentFont(it) },
                            onApplyStyle = { vm.applyTextStyle(it) },
                            onSaveCurrentStyle = { vm.saveCurrentTextStyle(it) },
                            onDeleteSavedStyle = { vm.deleteSavedStyle(it) },
                            onUpdateDrawBrush = { vm.updateDrawBrush(it) },
                            onUndoDrawStroke = { vm.undoDrawStroke() },
                            onClearDrawStrokes = { vm.clearDrawStrokes() },
                            onUpdateEraserBrush = { vm.updateEraserBrush(it) },
                            onUndoEraserOp = { vm.undoEraserOp() },
                            onRedoEraserOp = { vm.redoEraserOp() },
                            onToggleZoomLock = { vm.toggleZoomLock() },
                            onStartCanvasEyedropper = { vm.startCanvasEyedropper(it) }
                        )
                    }
                } else {
                    Box(modifier = Modifier.weight(1f).fillMaxWidth()) {
                        InteractiveCanvasWorkspace(
                            state = state,
                            renderer = vm.renderer,
                            onSelectLayer = { vm.selectLayer(it) },
                            onDoubleTapText = { vm.openTool(ActiveTool.TEXT_EDIT) },
                            onCaptureGestureUndo = { vm.captureGestureUndoSnapshot() },
                            onMoveSelectedLayer = { dx, dy -> vm.moveSelectedLayerWithSnap(dx, dy) },
                            onUpdateSelectedLayer = { vm.updateSelectedLayer(false, it) },
                            onUpdateZoomPan = { s, px, py -> vm.updateZoomAndPan(s, px, py) },
                            onUpdateGrid = { vm.updateGrid(it) },
                            onAppendDrawStroke = { vm.appendDrawStroke(it) },
                            onAppendEraserOp = { vm.appendEraserOp(it) },
                            onEyedropperSample = { x, y -> vm.pickColorFromCanvasAt(x, y) }
                        )

                        if (state.fullscreenPreview) {
                            SmallFloatingActionButton(
                                onClick = { vm.toggleFullscreenPreview(false) },
                                containerColor = StudioBlue,
                                contentColor = Color.White,
                                shape = CircleShape,
                                modifier = Modifier
                                    .align(Alignment.TopEnd)
                                    .statusBarsPadding()
                                    .padding(14.dp)
                            ) {
                                Icon(Icons.Default.FullscreenExit, contentDescription = "Exit fullscreen preview")
                            }
                        }
                    }

                    if (!state.fullscreenPreview) {
                        StudioToolDock(
                            state = state,
                            isLandscapeSidebar = false,
                            onSelectTab = { vm.selectTab(it) },
                            onOpenTool = { vm.openTool(it) },
                            onCancelTool = { vm.cancelTool() },
                            onCommitTool = { vm.commitTool() },
                            onAddText = { vm.addTextLayer() },
                            onOpenQuotes = { vm.setShowQuotesDialog(true) },
                            onAddShape = { vm.addShapeLayer() },
                            onAddArrow = { vm.addArrowLayer() },
                            onAddBezier = { vm.addBezierLayer() },
                            onStartDraw = { vm.startDrawLayer() },
                            onImportGalleryObject = { launchPhotoPicker(PhotoPickTarget.IMPORT_OBJECT) },
                            onAddSticker = { vm.addStickerLayer(it) },
                            onDeleteSelected = { vm.deleteLayer() },
                            onCopySelected = { vm.copyLayer() },
                            onToFront = { vm.bringToFront() },
                            onToBack = { vm.sendToBack() },
                            onUpdateSelectedLayer = { vm.updateSelectedLayer(false, it) },
                            onRelativeAlign = { ax, ay -> vm.relativeAlignSelected(ax, ay) },
                            onUpdateProject = { vm.updateProjectDirect(false, it) },
                            onUpdateGrid = { vm.updateGrid(it) },
                            onBatchTransform = { dx, dy, sc, rot -> vm.batchTransformSelected(dx, dy, sc, rot) },
                            onBatchAlign = { ax, ay -> vm.batchAlignSelected(ax, ay) },
                            onBatchDelete = { vm.batchDeleteSelected() },
                            onToggleTransparentBg = {
                                vm.updateProjectDirect(true) { proj ->
                                    val nextMode = if (proj.background.mode == BackgroundMode.TRANSPARENT) BackgroundMode.COLOR else BackgroundMode.TRANSPARENT
                                    proj.copy(background = proj.background.copy(mode = nextMode))
                                }
                            },
                            onUseGalleryBg = { launchPhotoPicker(PhotoPickTarget.BACKGROUND) },
                            onUseCameraBg = { launchCameraForBackground() },
                            onApplyTemplate = { vm.applyTemplate(it) },
                            onLoadProject = { vm.loadSavedProject(it) },
                            onRenameProject = { id, n -> vm.renameSavedProject(id, n) },
                            onDeleteProject = { vm.deleteSavedProject(it) },
                            onExportProjectPlp = { entity ->
                                vm.loadSavedProject(entity)
                                exportPlpLauncher.launch("${entity.name.replace(' ', '_')}.plp")
                            },
                            onOpenColorPicker = { initC, cb -> vm.openColorPicker(initC, cb) },
                            onOpenGradientBuilder = { initG, cb -> vm.openGradientBuilder(initG, cb) },
                            onPickTextureImage = { launchPhotoPicker(PhotoPickTarget.LAYER_TEXTURE) },
                            onImportCustomFont = { importFontLauncher.launch(arrayOf("*/*")) },
                            onRecordRecentFont = { vm.recordRecentFont(it) },
                            onApplyStyle = { vm.applyTextStyle(it) },
                            onSaveCurrentStyle = { vm.saveCurrentTextStyle(it) },
                            onDeleteSavedStyle = { vm.deleteSavedStyle(it) },
                            onUpdateDrawBrush = { vm.updateDrawBrush(it) },
                            onUndoDrawStroke = { vm.undoDrawStroke() },
                            onClearDrawStrokes = { vm.clearDrawStrokes() },
                            onUpdateEraserBrush = { vm.updateEraserBrush(it) },
                            onUndoEraserOp = { vm.undoEraserOp() },
                            onRedoEraserOp = { vm.redoEraserOp() },
                            onToggleZoomLock = { vm.toggleZoomLock() },
                            onStartCanvasEyedropper = { vm.startCanvasEyedropper(it) }
                        )
                    }
                }
            }

            // Slide-Over Right Layers Panel Overlay
            AnimatedVisibility(
                visible = state.layersDrawerOpen && !state.fullscreenPreview,
                enter = slideInHorizontally(initialOffsetX = { it }),
                exit = slideOutHorizontally(targetOffsetX = { it }),
                modifier = Modifier
                    .align(Alignment.CenterEnd)
                    .statusBarsPadding()
                    .padding(top = 94.dp)
            ) {
                LayersSlideOverDrawer(
                    state = state,
                    onClose = { vm.toggleLayersDrawer(false) },
                    onSelectLayer = { vm.selectLayer(it) },
                    onMoveVisualIndex = { from, to -> vm.moveLayerIndex(from, to) },
                    onToggleLock = { vm.toggleLayerLock(it) },
                    onToggleVisible = { vm.toggleLayerVisible(it) },
                    onDeleteLayer = { vm.deleteLayer(it) },
                    onQuickEditLayer = { layer, tool ->
                        vm.selectLayer(layer.id)
                        vm.toggleLayersDrawer(false)
                        vm.openTool(tool)
                    },
                    onCopyLayer = { vm.copyLayer(it) },
                    onToggleMultiSelect = { vm.toggleMultiSelectMode() },
                    onToggleMultiLayer = { vm.toggleMultiSelectLayer(it) },
                    onMergeSelected = { vm.mergeMultiSelectedLayers() },
                    onOpenBatchTransform = {
                        vm.toggleLayersDrawer(false)
                        vm.openTool(ActiveTool.BATCH_TRANSFORM)
                    },
                    onBatchDelete = { vm.batchDeleteSelected() }
                )
            }

            // Snackbar Host
            SnackbarHost(
                hostState = snackbarHostState,
                modifier = Modifier
                    .align(Alignment.BottomCenter)
                    .padding(bottom = 140.dp)
            )
        }

        // --- Global Modals ---
        state.colorPickerRequest?.let { req ->
            ColorPickerModal(
                initialColor = req.initialColor,
                referencePhotoBitmap = colorPickerRefBitmap,
                onDismiss = { vm.closeColorPicker() },
                onConfirm = { picked ->
                    req.onColorSelected(picked)
                    vm.closeColorPicker()
                },
                onPickFromCanvas = { vm.startCanvasEyedropper(req.onColorSelected) },
                onPickReferencePhoto = { launchPhotoPicker(PhotoPickTarget.COLOR_PICKER_REF) }
            )
        }

        state.gradientBuilderRequest?.let { req ->
            GradientBuilderModal(
                initial = req.initialGradient,
                onDismiss = { vm.closeGradientBuilder() },
                onConfirm = { grad ->
                    req.onGradientSelected(grad)
                    vm.closeGradientBuilder()
                },
                onPickStopColor = { curColor, cb ->
                    vm.openColorPicker(curColor, cb)
                }
            )
        }

        if (state.showQuotesDialog) {
            QuotesLibraryModal(
                onDismiss = { vm.setShowQuotesDialog(false) },
                onInsertQuote = { quote ->
                    vm.setShowQuotesDialog(false)
                    vm.addTextLayer(quote)
                }
            )
        }

        if (state.showExportDialog) {
            ExportImageModal(
                canvasWidth = state.project.canvasWidth,
                canvasHeight = state.project.canvasHeight,
                onDismiss = { vm.setShowExportDialog(false) },
                onSaveToGallery = { w, h, png -> vm.exportImageToGallery(w, h, png) },
                onShare = { w, h, png ->
                    vm.setShowExportDialog(false)
                    shareCurrentCanvas(w, h, png)
                }
            )
        }

        if (state.showSaveProjectDialog) {
            SaveProjectModal(
                currentName = state.project.name,
                onDismiss = { vm.setShowSaveProjectDialog(false) },
                onSave = { name -> vm.saveCurrentProject(name) }
            )
        }

        if (state.showAutosaveDialog) {
            RecoverAutosaveModal(
                autosaves = state.autosaves,
                onDismiss = { vm.setShowAutosaveDialog(false) },
                onRestore = { entry -> vm.restoreAutosave(entry) }
            )
        }

        state.pendingImportCrop?.let { pending ->
            ImportImageCropperModal(
                localPath = pending.localPath,
                onCancel = { vm.completePendingImportCrop(null) },
                onConfirm = { crop -> vm.completePendingImportCrop(crop) }
            )
        }
    }
}

private fun queryDisplayName(context: android.content.Context, uri: Uri): String? {
    return runCatching {
        context.contentResolver.query(uri, arrayOf(OpenableColumns.DISPLAY_NAME), null, null, null)?.use { cursor ->
            if (cursor.moveToFirst()) cursor.getString(0) else null
        }
    }.getOrNull()
}
