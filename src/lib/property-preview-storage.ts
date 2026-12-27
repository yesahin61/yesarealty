const DB_NAME = "yesa-realty-preview-database";
const STORE_NAME = "property-previews";
const DB_VERSION = 1;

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
}

export async function loadPreviewProperties<T>(): Promise<T[]> {
  const database = await openPreviewDatabase();

  try {
    return await new Promise<T[]>((resolve, reject) => {
      const transaction = database.transaction(STORE_NAME, "readonly");
      const request = transaction.objectStore(STORE_NAME).getAll();
      request.onsuccess = () => resolve((request.result as T[] | undefined) ?? []);
      request.onerror = () => reject(request.error ?? new Error("Could not load preview properties."));
      transaction.onerror = () => reject(transaction.error ?? new Error("Preview property loading failed."));
    });
  } finally {
    database.close();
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
  } finally {
    database.close();
  }
}

export async function loadPreviewProperty<T>(id: string | number): Promise<T | null> {
  const numericId = Number(id);
  if (!Number.isFinite(numericId)) return null;

  const database = await openPreviewDatabase();

  try {
    return await new Promise<T | null>((resolve, reject) => {
      const transaction = database.transaction(STORE_NAME, "readonly");
      const request = transaction.objectStore(STORE_NAME).get(numericId);
      request.onsuccess = () => resolve((request.result as T | undefined) ?? null);
      request.onerror = () => reject(request.error ?? new Error("Could not read preview property."));
    });
  } finally {
    database.close();
  }
}
