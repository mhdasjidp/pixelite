package com.example.ui.theme

import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.darkColorScheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.ui.graphics.Color

private val StudioDarkColorScheme = darkColorScheme(
    primary = StudioBlue,
    onPrimary = Color.White,
    primaryContainer = StudioBlueDark,
    onPrimaryContainer = Color.White,
    secondary = StudioCyanAccent,
    onSecondary = Color(0xFF062026),
    tertiary = StudioAmberAccent,
    background = PasteboardDark,
    onBackground = DockOnSurfaceDark,
    surface = DockSurfaceDark,
    onSurface = DockOnSurfaceDark,
    surfaceVariant = DockSurfaceVariantDark,
    onSurfaceVariant = DockOnSurfaceMutedDark,
    outline = DockBorderDark,
    error = DangerRed,
    onError = Color.White
)

private val StudioLightColorScheme = lightColorScheme(
    primary = StudioBlue,
    onPrimary = Color.White,
    primaryContainer = Color(0xFFD6E8FA),
    onPrimaryContainer = StudioBlueDark,
    secondary = StudioCyanAccent,
    onSecondary = Color.White,
    tertiary = StudioAmberAccent,
    background = PasteboardDark,
    onBackground = DockOnSurfaceLight,
    surface = DockSurfaceLight,
    onSurface = DockOnSurfaceLight,
    surfaceVariant = DockSurfaceVariantLight,
    onSurfaceVariant = DockOnSurfaceMutedLight,
    outline = DockBorderLight,
    error = DangerRed,
    onError = Color.White
)

@Composable
fun PixelStudioTheme(
    darkDock: Boolean = true,
    content: @Composable () -> Unit
) {
    val colorScheme = if (darkDock) StudioDarkColorScheme else StudioLightColorScheme
    MaterialTheme(
        colorScheme = colorScheme,
        typography = Typography,
        content = content
    )
}
