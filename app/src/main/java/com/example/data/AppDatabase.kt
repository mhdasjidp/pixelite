package com.example.data

import android.content.Context
import androidx.room.Dao
import androidx.room.Database
import androidx.room.Entity
import androidx.room.Insert
import androidx.room.OnConflictStrategy
import androidx.room.PrimaryKey
import androidx.room.Query
import androidx.room.Room
import androidx.room.RoomDatabase
import kotlinx.coroutines.flow.Flow

@Entity(tableName = "projects")
data class ProjectEntity(
    @PrimaryKey val id: String,
    val name: String,
    val projectJson: String,
    val thumbnailPath: String?,
    val updatedAt: Long
)

@Entity(tableName = "autosaves")
data class AutosaveEntity(
    @PrimaryKey(autoGenerate = true) val id: Long = 0,
    val projectName: String,
    val projectJson: String,
    val savedAt: Long
)

@Entity(tableName = "saved_styles")
data class SavedStyleEntity(
    @PrimaryKey val id: String,
    val name: String,
    val styleJson: String,
    val createdAt: Long
)

@Entity(tableName = "custom_fonts")
data class CustomFontEntity(
    @PrimaryKey val id: String,
    val displayName: String,
    val filePath: String,
    val addedAt: Long
)

@Entity(tableName = "recent_fonts")
data class RecentFontEntity(
    @PrimaryKey val fontId: String,
    val lastUsedAt: Long
)

@Dao
interface StudioDao {
    @Query("SELECT * FROM projects ORDER BY updatedAt DESC")
    fun observeProjects(): Flow<List<ProjectEntity>>

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun upsertProject(project: ProjectEntity)

    @Query("UPDATE projects SET name = :newName, updatedAt = :updatedAt WHERE id = :id")
    suspend fun renameProject(id: String, newName: String, updatedAt: Long)

    @Query("DELETE FROM projects WHERE id = :id")
    suspend fun deleteProject(id: String)

    @Query("SELECT * FROM autosaves ORDER BY savedAt DESC LIMIT 12")
    fun observeAutosaves(): Flow<List<AutosaveEntity>>

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun insertAutosave(autosave: AutosaveEntity)

    @Query("DELETE FROM autosaves WHERE id NOT IN (SELECT id FROM autosaves ORDER BY savedAt DESC LIMIT 12)")
    suspend fun trimAutosaves()

    @Query("SELECT * FROM saved_styles ORDER BY createdAt DESC")
    fun observeSavedStyles(): Flow<List<SavedStyleEntity>>

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun upsertSavedStyle(style: SavedStyleEntity)

    @Query("DELETE FROM saved_styles WHERE id = :id")
    suspend fun deleteSavedStyle(id: String)

    @Query("SELECT * FROM custom_fonts ORDER BY addedAt DESC")
    fun observeCustomFonts(): Flow<List<CustomFontEntity>>

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun upsertCustomFont(font: CustomFontEntity)

    @Query("DELETE FROM custom_fonts WHERE id = :id")
    suspend fun deleteCustomFont(id: String)

    @Query("SELECT * FROM recent_fonts ORDER BY lastUsedAt DESC LIMIT 15")
    fun observeRecentFonts(): Flow<List<RecentFontEntity>>

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun recordRecentFont(entry: RecentFontEntity)
}

@Database(
    entities = [
        ProjectEntity::class,
        AutosaveEntity::class,
        SavedStyleEntity::class,
        CustomFontEntity::class,
        RecentFontEntity::class
    ],
    version = 1,
    exportSchema = false
)
abstract class PixelStudioDatabase : RoomDatabase() {
    abstract fun studioDao(): StudioDao

    companion object {
        @Volatile
        private var INSTANCE: PixelStudioDatabase? = null

        fun getInstance(context: Context): PixelStudioDatabase {
            return INSTANCE ?: synchronized(this) {
                INSTANCE ?: Room.databaseBuilder(
                    context.applicationContext,
                    PixelStudioDatabase::class.java,
                    "pixel_studio_offline.db"
                ).build().also { INSTANCE = it }
            }
        }
    }
}
