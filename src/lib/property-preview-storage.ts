const DB_NAME = "yesa-realty-preview-database";
const STORE_NAME = "property-previews";
const DB_VERSION = 1;
const LOCAL_STORAGE_KEY = "yesa-realty-preview-properties-v1";

function readLocalPreviewProperties<T>(): T[] {
  if (typeof window === "undefined") return [];

  try {
    const raw = window.localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) return [];

    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    return parsed.filter((item) =>
      item !== null
      && typeof item === "object"
      && typeof (item as { id?: unknown }).id === "number"
    ) as T[];
  } catch {
    return [];
  }
}

function writeLocalPreviewProperty<T extends { id: number }>(property: T): boolean {
  if (typeof window === "undefined") return false;

  try {
    // Large image data stays in IndexedDB; localStorage keeps a lightweight backup.
    const metadata = { ...property } as T & { photos?: string[] };
    delete metadata.photos;
    const current = readLocalPreviewProperties<T>();
    const next = current.filter((item) => item.id !== property.id);
    window.localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify([...next, metadata]));
    return true;
  } catch {
    return false;
  }
}

function removeLocalPreviewProperty(id: number): void {
  if (typeof window === "undefined") return;

  try {
    const current = readLocalPreviewProperties<{ id: number }>();
    const next = current.filter((item) => item.id !== id);
    window.localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // IndexedDB remains the primary store if localStorage is unavailable.
  }
}

function combinePreviewProperties<T extends { id: number }>(indexed: T[], local: T[]): T[] {
  const byId = new Map<number, T>();

  for (const property of indexed) {
    byId.set(property.id, property);
  }

  for (const metadata of local) {
    const indexedProperty = byId.get(metadata.id);
    byId.set(
      metadata.id,
      indexedProperty
        ? { ...indexedProperty, ...metadata, photos: (indexedProperty as T & { photos?: string[] }).photos }
        : metadata,
    );
  }

  return [...byId.values()].sort((a, b) => b.id - a.id);
}

function openPreviewDatabase(): Promise<IDBDatabase> {
  if (typeof indexedDB === "undefined") {
    return Promise.reject(new Error("IndexedDB is not available in this browser."));
  }

  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = () => {
      const database = request.result;
      if (!database.objectStoreNames.contains(STORE_NAME)) {
        database.createObjectStore(STORE_NAME, { keyPath: "id" });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error("Could not open preview storage."));
    request.onblocked = () => reject(new Error("Preview storage upgrade is blocked."));
  });
}

export async function savePreviewProperty<T extends { id: number }>(property: T): Promise<void> {
  const database = await openPreviewDatabase();

  try {
    await new Promise<void>((resolve, reject) => {
      const transaction = database.transaction(STORE_NAME, "readwrite");
      transaction.objectStore(STORE_NAME).put(property);
      transaction.oncomplete = () => resolve();
      transaction.onerror = () => reject(transaction.error ?? new Error("Could not save preview property."));
      transaction.onabort = () => reject(transaction.error ?? new Error("Preview property save was aborted."));
    });
  } finally {
    database.close();
  }

  // Keep the lightweight localStorage backup in sync only after the full IndexedDB record is saved.
  writeLocalPreviewProperty(property);
}

export async function loadPreviewProperties<T extends { id: number }>(): Promise<T[]> {
  const localProperties = readLocalPreviewProperties<T>();

  try {
    const database = await openPreviewDatabase();

    try {
      const indexedProperties = await new Promise<T[]>((resolve, reject) => {
        const transaction = database.transaction(STORE_NAME, "readonly");
        const request = transaction.objectStore(STORE_NAME).getAll();
        let rows: T[] = [];

        request.onsuccess = () => {
          rows = (request.result as T[] | undefined) ?? [];
        };
        request.onerror = () => reject(request.error ?? new Error("Could not load preview properties."));
        transaction.oncomplete = () => resolve(rows);
        transaction.onerror = () => reject(transaction.error ?? new Error("Preview property loading failed."));
        transaction.onabort = () => reject(transaction.error ?? new Error("Preview property loading was aborted."));
      });

      return combinePreviewProperties(indexedProperties, localProperties);
    } finally {
      database.close();
    }
  } catch (error) {
    console.warn("YESA Realty: loading portfolio metadata from localStorage fallback.", error);
    return localProperties;
  }
}

export async function deletePreviewProperty(id: number): Promise<void> {
  const database = await openPreviewDatabase();

  try {
    await new Promise<void>((resolve, reject) => {
      const transaction = database.transaction(STORE_NAME, "readwrite");
      transaction.objectStore(STORE_NAME).delete(id);
      transaction.oncomplete = () => resolve();
      transaction.onerror = () => reject(transaction.error ?? new Error("Could not delete preview property."));
      transaction.onabort = () => reject(transaction.error ?? new Error("Preview property deletion was aborted."));
    });
    removeLocalPreviewProperty(id);
  } finally {
    database.close();
  }
}

export async function loadPreviewProperty<T extends { id: number }>(id: string | number): Promise<T | null> {
  const numericId = Number(id);
  if (!Number.isFinite(numericId)) return null;

  const localProperty = readLocalPreviewProperties<T>().find((property) => property.id === numericId) ?? null;

  try {
    const database = await openPreviewDatabase();

    try {
      const indexedProperty = await new Promise<T | null>((resolve, reject) => {
        const transaction = database.transaction(STORE_NAME, "readonly");
        const request = transaction.objectStore(STORE_NAME).get(numericId);
        let result: T | null = null;

        request.onsuccess = () => {
          result = (request.result as T | undefined) ?? null;
        };
        request.onerror = () => reject(request.error ?? new Error("Could not read preview property."));
        transaction.oncomplete = () => resolve(result);
        transaction.onerror = () => reject(transaction.error ?? new Error("Preview property read failed."));
        transaction.onabort = () => reject(transaction.error ?? new Error("Preview property read was aborted."));
      });

      if (!indexedProperty) return localProperty;
      if (!localProperty) return indexedProperty;

      return {
        ...indexedProperty,
        ...localProperty,
        photos: (indexedProperty as T & { photos?: string[] }).photos,
      };
    } finally {
      database.close();
    }
  } catch (error) {
    console.warn("YESA Realty: loading portfolio preview from localStorage fallback.", error);
    return localProperty;
  }
}

export async function replacePreviewProperties<T extends { id: number }>(properties: T[]): Promise<void> {
  const database = await openPreviewDatabase();

  try {
    await new Promise<void>((resolve, reject) => {
      const transaction = database.transaction(STORE_NAME, "readwrite");
      const store = transaction.objectStore(STORE_NAME);
      store.clear();
      for (const property of properties) store.put(property);
      transaction.oncomplete = () => resolve();
      transaction.onerror = () => reject(transaction.error ?? new Error("Could not restore preview properties."));
      transaction.onabort = () => reject(transaction.error ?? new Error("Preview property restore was aborted."));
    });
  } finally {
    database.close();
  }

  if (typeof window !== "undefined") {
    try {
      const metadata = properties.map((property) => {
        const item = { ...property } as T & { photos?: string[] };
        delete item.photos;
        return item;
      });
      window.localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(metadata));
    } catch {
      // IndexedDB is the primary store; the metadata fallback is best-effort.
    }
  }
}
