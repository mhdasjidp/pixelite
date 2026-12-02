import { BuiltInFont, ProjectFile, SavedTextStyle } from '../types';

const DB_NAME = 'pixelstudio_pro_db';
const DB_VERSION = 1;

export interface StoredFontRecord {
  id: string;
  label: string;
  family: string;
  buffer: ArrayBuffer;
}

function openStudioDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains('projects')) {
        db.createObjectStore('projects', { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains('drafts')) {
        db.createObjectStore('drafts', { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains('fonts')) {
        db.createObjectStore('fonts', { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains('styles')) {
        db.createObjectStore('styles', { keyPath: 'id' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function saveProjectToDb(project: ProjectFile): Promise<void> {
  try {
    const db = await openStudioDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction('projects', 'readwrite');
      tx.objectStore('projects').put(project);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    // Fallback to localStorage if IndexedDB blocked
    try {
      const list = JSON.parse(localStorage.getItem('ps_projects') || '[]') as ProjectFile[];
      const next = [project, ...list.filter((p) => p.id !== project.id)].slice(0, 20);
      localStorage.setItem('ps_projects', JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }
  }
}

export async function loadProjectsFromDb(): Promise<ProjectFile[]> {
  try {
    const db = await openStudioDb();
    return await new Promise<ProjectFile[]>((resolve, reject) => {
      const tx = db.transaction('projects', 'readonly');
      const req = tx.objectStore('projects').getAll();
      req.onsuccess = () => {
        const res = (req.result as ProjectFile[]) || [];
        res.sort((a, b) => b.updatedAt - a.updatedAt);
        resolve(res);
      };
      req.onerror = () => reject(req.error);
    });
  } catch {
    try {
      return JSON.parse(localStorage.getItem('ps_projects') || '[]') as ProjectFile[];
    } catch {
      return [];
    }
  }
}

export async function deleteProjectFromDb(id: string): Promise<void> {
  try {
    const db = await openStudioDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction('projects', 'readwrite');
      tx.objectStore('projects').delete(id);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    // Ignore
  }
}

export async function saveDraftToDb(project: ProjectFile): Promise<void> {
  try {
    const db = await openStudioDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction('drafts', 'readwrite');
      tx.objectStore('drafts').put({ ...project, id: 'autosave_draft' });
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    // Ignore
  }
}

export async function loadDraftFromDb(): Promise<ProjectFile | null> {
  try {
    const db = await openStudioDb();
    return await new Promise<ProjectFile | null>((resolve, reject) => {
      const tx = db.transaction('drafts', 'readonly');
      const req = tx.objectStore('drafts').get('autosave_draft');
      req.onsuccess = () => resolve((req.result as ProjectFile) || null);
      req.onerror = () => reject(req.error);
    });
  } catch {
    return null;
  }
}

export async function saveCustomFontToDb(record: StoredFontRecord): Promise<void> {
  try {
    const db = await openStudioDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction('fonts', 'readwrite');
      tx.objectStore('fonts').put(record);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    // Ignore
  }
}

export async function loadCustomFontsFromDb(): Promise<BuiltInFont[]> {
  try {
    const db = await openStudioDb();
    const records = await new Promise<StoredFontRecord[]>((resolve, reject) => {
      const tx = db.transaction('fonts', 'readonly');
      const req = tx.objectStore('fonts').getAll();
      req.onsuccess = () => resolve((req.result as StoredFontRecord[]) || []);
      req.onerror = () => reject(req.error);
    });
    const loaded: BuiltInFont[] = [];
    for (const rec of records) {
      try {
        const fontFace = new FontFace(rec.family, rec.buffer);
        await fontFace.load();
        document.fonts.add(fontFace);
        loaded.push({
          id: rec.id,
          label: rec.label,
          family: rec.family,
          category: 'Custom',
        });
      } catch {
        // Skip invalid font
      }
    }
    return loaded;
  } catch {
    return [];
  }
}

export async function saveTextStyleToDb(style: SavedTextStyle): Promise<void> {
  try {
    const db = await openStudioDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction('styles', 'readwrite');
      tx.objectStore('styles').put(style);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    // Ignore
  }
}

export async function loadTextStylesFromDb(): Promise<SavedTextStyle[]> {
  try {
    const db = await openStudioDb();
    return await new Promise<SavedTextStyle[]>((resolve, reject) => {
      const tx = db.transaction('styles', 'readonly');
      const req = tx.objectStore('styles').getAll();
      req.onsuccess = () => resolve((req.result as SavedTextStyle[]) || []);
      req.onerror = () => reject(req.error);
    });
  } catch {
    return [];
  }
}
