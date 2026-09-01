/**
 * IndexedDB helper for storing large media assets (like local video files)
 * that exceed Firestore's 1MB single-document quota.
 */

const DB_NAME = "tisfy_media_db";
const STORE_NAME = "media_store";
const DB_VERSION = 1;

function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === "undefined" || !window.indexedDB) {
      reject(new Error("IndexedDB not available"));
      return;
    }
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: "id" });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function storeVideoFile(id: string, fileOrDataUrl: File | Blob | string): Promise<string> {
  try {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readwrite");
      const store = tx.objectStore(STORE_NAME);
      const entry = {
        id,
        data: fileOrDataUrl,
        updatedAt: Date.now()
      };
      const req = store.put(entry);
      req.onsuccess = () => resolve(`idb://${id}`);
      req.onerror = () => reject(req.error);
    });
  } catch (err) {
    console.error("Failed to store video in IndexedDB:", err);
    // If string data URL, return it directly as fallback
    if (typeof fileOrDataUrl === "string") {
      return fileOrDataUrl;
    }
    throw err;
  }
}

export async function getVideoFile(id: string): Promise<string | null> {
  try {
    const db = await openDB();
    return new Promise((resolve) => {
      const tx = db.transaction(STORE_NAME, "readonly");
      const store = tx.objectStore(STORE_NAME);
      const req = store.get(id);
      req.onsuccess = () => {
        const item = req.result;
        if (!item?.data) {
          resolve(null);
          return;
        }
        if (typeof item.data === "string") {
          resolve(item.data);
        } else if (item.data instanceof Blob || item.data instanceof File) {
          const objectUrl = URL.createObjectURL(item.data);
          resolve(objectUrl);
        } else {
          resolve(null);
        }
      };
      req.onerror = () => resolve(null);
    });
  } catch (err) {
    console.error("Failed to retrieve video from IndexedDB:", err);
    return null;
  }
}

export async function deleteVideoFile(id: string): Promise<void> {
  try {
    const db = await openDB();
    return new Promise((resolve) => {
      const tx = db.transaction(STORE_NAME, "readwrite");
      const store = tx.objectStore(STORE_NAME);
      const req = store.delete(id);
      req.onsuccess = () => resolve();
      req.onerror = () => resolve();
    });
  } catch {
    // Ignore error
  }
}

export async function resolveVideoUrl(url: string): Promise<string> {
  if (!url) return "";
  if (url.startsWith("idb://")) {
    const id = url.replace("idb://", "");
    const resolved = await getVideoFile(id);
    return resolved || url;
  }
  return url;
}
