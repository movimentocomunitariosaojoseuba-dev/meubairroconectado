"use client";

import type { MoradorInput, OfflineMorador } from "@/types/morador";

const DB_NAME = "bairro-conectado-ia";
const DB_VERSION = 1;
const MORADORES_STORE = "moradoresPendentes";

function openDb() {
  return new Promise<IDBDatabase>((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(MORADORES_STORE)) {
        db.createObjectStore(MORADORES_STORE, { keyPath: "id" });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function saveOfflineMorador(input: MoradorInput) {
  const db = await openDb();
  const id = input.id ?? crypto.randomUUID();
  const record: OfflineMorador = {
    ...input,
    id,
    origemCadastro: "offline",
    statusSincronizacao: "pendente",
    createdAt: new Date().toISOString()
  };

  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(MORADORES_STORE, "readwrite");
    tx.objectStore(MORADORES_STORE).put(record);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });

  db.close();
  return record;
}

export async function listOfflineMoradores() {
  const db = await openDb();
  const result = await new Promise<OfflineMorador[]>((resolve, reject) => {
    const tx = db.transaction(MORADORES_STORE, "readonly");
    const request = tx.objectStore(MORADORES_STORE).getAll();
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
  db.close();
  return result;
}

export async function updateOfflineMorador(record: OfflineMorador) {
  const db = await openDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(MORADORES_STORE, "readwrite");
    tx.objectStore(MORADORES_STORE).put(record);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
  db.close();
}

export async function removeOfflineMorador(id: string) {
  const db = await openDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(MORADORES_STORE, "readwrite");
    tx.objectStore(MORADORES_STORE).delete(id);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
  db.close();
}

export async function syncOfflineMoradores() {
  const records = await listOfflineMoradores();
  const results = { synced: 0, failed: 0 };

  for (const record of records.filter((item) => item.statusSincronizacao !== "sincronizado")) {
    try {
      const response = await fetch("/api/moradores", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...record, origemCadastro: "offline" })
      });

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(data.message ?? "Erro ao sincronizar");
      }

      await removeOfflineMorador(record.id);
      results.synced += 1;
    } catch (error) {
      await updateOfflineMorador({
        ...record,
        statusSincronizacao: "erro",
        erro: error instanceof Error ? error.message : "Erro desconhecido"
      });
      results.failed += 1;
    }
  }

  return results;
}
