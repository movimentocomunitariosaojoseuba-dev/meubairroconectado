"use client";

import { useMemo, useState } from "react";
import { cleanPhone, isValidBrazilianMobile } from "@/utils/phone";
import { downloadTextFile, toCsv } from "@/utils/export";

type PreviewRow = {
  nomeCompleto: string;
  whatsappDigitado: string;
  whatsappLimpo: string;
  bairro: string;
  ruaReferencia: string;
  autorizaGrupo: string;
  demandaPrincipal: string;
  erros: string[];
};

export function ImportarListaClient() {
  const [text, setText] = useState("");
  const [saved, setSaved] = useState("");

  const rows = useMemo(() => parseRows(text), [text]);
  const validRows = rows.filter((row) => row.erros.length === 0);
  const errorRows = rows.filter((row) => row.erros.length > 0);

  function savePreview() {
    setSaved(`${validRows.length} registros prontos para salvar. A gravação em lote será confirmada na próxima etapa do módulo.`);
  }

  function downloadErrors() {
    downloadTextFile("erros-importacao-lista.csv", toCsv(errorRows.map((row) => ({
      nomeCompleto: row.nomeCompleto,
      whatsapp: row.whatsappDigitado,
      bairro: row.bairro,
      erros: row.erros.join("; ")
    }))), "text/csv;charset=utf-8");
  }

  return (
    <div className="space-y-4">
      <textarea
        value={text}
        onChange={(event) => setText(event.target.value)}
        className="field min-h-40"
        placeholder="Cole aqui uma tabela: Nome; WhatsApp; Bairro; Rua/Referência; Autoriza; Demanda"
      />
      <div className="grid grid-cols-2 gap-2">
        <button onClick={savePreview} className="rounded-lg border-2 border-black bg-bairro-amarelo p-4 font-black">Confirmar prévia</button>
        <button onClick={downloadErrors} className="rounded-lg border-2 border-black bg-white p-4 font-black">Baixar erros</button>
      </div>
      {saved ? <p className="rounded-lg border-2 border-black bg-bairro-cinza p-3 text-sm font-bold">{saved}</p> : null}
      <div className="grid grid-cols-2 gap-2">
        <div className="rounded-lg border-2 border-black bg-bairro-amarelo p-3 text-center font-black">{validRows.length} válidos</div>
        <div className="rounded-lg border-2 border-black bg-bairro-cinza p-3 text-center font-black">{errorRows.length} revisar</div>
      </div>
      <div className="space-y-3">
        {rows.map((row, index) => (
          <article key={`${row.nomeCompleto}-${index}`} className="rounded-lg border-2 border-black p-4">
            <h3 className="font-black">{row.nomeCompleto || "Sem nome"}</h3>
            <p className="mt-1 text-sm font-bold text-bairro-texto">{row.whatsappDigitado} - {row.bairro || "bairro ausente"}</p>
            {row.erros.length ? (
              <p className="mt-2 text-xs font-black text-red-700">{row.erros.join(" | ")}</p>
            ) : (
              <p className="mt-2 text-xs font-black">Pronto para salvar</p>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}

function parseRows(text: string): PreviewRow[] {
  return text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const cells = line.split(/[;\t,]/).map((cell) => cell.trim());
      const row: PreviewRow = {
        nomeCompleto: cells[0] ?? "",
        whatsappDigitado: cells[1] ?? "",
        whatsappLimpo: cleanPhone(cells[1] ?? ""),
        bairro: cells[2] ?? "",
        ruaReferencia: cells[3] ?? "",
        autorizaGrupo: cells[4] ?? "",
        demandaPrincipal: cells[5] ?? "",
        erros: []
      };

      if (!row.nomeCompleto) row.erros.push("nome ausente");
      if (!isValidBrazilianMobile(row.whatsappLimpo)) row.erros.push("telefone inválido");
      if (!row.bairro) row.erros.push("bairro ausente");
      if (!row.autorizaGrupo) row.erros.push("autorização ausente");
      if (!row.demandaPrincipal) row.erros.push("demanda ausente");

      return row;
    });
}
