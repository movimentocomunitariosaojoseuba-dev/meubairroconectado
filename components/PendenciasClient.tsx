"use client";

import { useEffect, useState } from "react";
import { listOfflineMoradores, syncOfflineMoradores } from "@/lib/offline-db";
import type { OfflineMorador } from "@/types/morador";
import { downloadTextFile, toCsv } from "@/utils/export";

export function PendenciasClient() {
  const [records, setRecords] = useState<OfflineMorador[]>([]);
  const [message, setMessage] = useState("");
  const [syncing, setSyncing] = useState(false);

  async function load() {
    const data = await listOfflineMoradores();
    setRecords(data);
  }

  useEffect(() => {
    load();
    const onOnline = () => syncNow();
    window.addEventListener("online", onOnline);
    return () => window.removeEventListener("online", onOnline);
  }, []);

  async function syncNow() {
    setSyncing(true);
    const result = await syncOfflineMoradores();
    await load();
    setMessage(`Sincronização: ${result.synced} enviados, ${result.failed} com erro.`);
    setSyncing(false);
  }

  function exportJson() {
    downloadTextFile("pendencias-bairro-conectado.json", JSON.stringify(records, null, 2), "application/json;charset=utf-8");
  }

  function exportCsv() {
    downloadTextFile(
      "pendencias-bairro-conectado.csv",
      toCsv(records.map((record) => ({
        nomeCompleto: record.nomeCompleto,
        whatsappLimpo: record.whatsappLimpo,
        ruaReferencia: record.ruaReferencia,
        autorizaGrupo: record.autorizaGrupo,
        demandaPrincipal: record.demandaPrincipal,
        statusSincronizacao: record.statusSincronizacao
      }))),
      "text/csv;charset=utf-8"
    );
  }

  return (
    <div className="space-y-4">
      <button disabled={syncing} onClick={syncNow} className="w-full rounded-lg border-2 border-black bg-bairro-amarelo p-4 font-black disabled:opacity-60">
        {syncing ? "Sincronizando..." : "Sincronizar agora"}
      </button>
      <div className="grid grid-cols-2 gap-2">
        <button onClick={exportCsv} className="rounded-lg border-2 border-black bg-white p-4 font-black">Exportar CSV</button>
        <button onClick={exportJson} className="rounded-lg border-2 border-black bg-white p-4 font-black">Exportar JSON</button>
      </div>
      {message ? <p className="rounded-lg border-2 border-black bg-bairro-cinza p-3 text-sm font-bold">{message}</p> : null}
      <div className="space-y-3">
        {records.length === 0 ? (
          <p className="rounded-lg border-2 border-black bg-bairro-cinza p-4 font-bold">Nenhuma pendência offline no aparelho.</p>
        ) : records.map((record) => (
          <article key={record.id} className="rounded-lg border-2 border-black p-4">
            <h3 className="font-black">{record.nomeCompleto}</h3>
            <p className="mt-1 text-sm font-bold text-bairro-texto">{record.whatsappDigitado} - {record.ruaReferencia}</p>
            <p className="mt-2 text-xs font-black">Status: {record.statusSincronizacao}</p>
            {record.erro ? <p className="mt-1 text-xs font-bold text-red-700">{record.erro}</p> : null}
          </article>
        ))}
      </div>
    </div>
  );
}
