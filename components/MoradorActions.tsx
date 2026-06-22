"use client";

import { useState } from "react";
import { buildVcf } from "@/utils/vcf";
import { downloadTextFile } from "@/utils/export";

type MoradorActionsProps = {
  moradorId: string;
  nome: string;
  telefone: string;
  conviteMensagem: string;
  podeConvidar: boolean;
};

export function MoradorActions({ moradorId, nome, telefone, conviteMensagem, podeConvidar }: MoradorActionsProps) {
  const [message, setMessage] = useState("");

  async function updateStatus(status: string) {
    const response = await fetch(`/api/moradores/${moradorId}/contato`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status })
    });

    setMessage(response.ok ? `Marcado como: ${status}` : "Não foi possível atualizar agora.");
  }

  async function copyMessage() {
    await navigator.clipboard.writeText(conviteMensagem);
    setMessage("Mensagem copiada.");
  }

  return (
    <div className="space-y-3">
      {!podeConvidar ? (
        <div className="rounded-lg border-2 border-black bg-bairro-cinza p-4 text-sm font-black">
          Este morador não autorizou entrada ou convite para grupo.
        </div>
      ) : null}

      <div className="grid gap-2">
        <button type="button" onClick={copyMessage} className="rounded-lg border-2 border-black bg-white p-4 font-black">
          Copiar mensagem
        </button>
        <button type="button" onClick={() => updateStatus("Convite enviado")} className="rounded-lg border-2 border-black bg-bairro-amarelo p-4 font-black">
          Marcar como convite enviado
        </button>
        <button type="button" onClick={() => updateStatus("Entrou no grupo")} className="rounded-lg border-2 border-black bg-bairro-amarelo p-4 font-black">
          Marcar como entrou no grupo
        </button>
        <button type="button" onClick={() => updateStatus("Número inválido")} className="rounded-lg border-2 border-black bg-white p-4 font-black">
          Número inválido
        </button>
        <button
          type="button"
          onClick={() => downloadTextFile(`${nome}.vcf`, buildVcf(nome, telefone, "Contato de morador cadastrado no Bairro Conectado IA"), "text/vcard;charset=utf-8")}
          className="rounded-lg border-2 border-black bg-black p-4 font-black text-white"
        >
          Baixar contato do morador
        </button>
      </div>

      {message ? <p className="rounded-lg border-2 border-black bg-bairro-cinza p-3 text-sm font-bold">{message}</p> : null}
    </div>
  );
}
