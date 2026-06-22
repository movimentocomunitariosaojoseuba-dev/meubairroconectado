"use client";

import { useState } from "react";
import { buildVcf } from "@/utils/vcf";
import { downloadTextFile } from "@/utils/export";

type WhatsappToolsProps = {
  linkGrupo: string;
  mensagem: string;
  qrDataUrl: string;
  nomeOrganizacao: string;
  telefoneOrganizacao: string;
  nomeGrupo: string;
};

export function WhatsappTools({ linkGrupo, mensagem, qrDataUrl, nomeOrganizacao, telefoneOrganizacao, nomeGrupo }: WhatsappToolsProps) {
  const [status, setStatus] = useState("");

  async function copy(text: string, label: string) {
    await navigator.clipboard.writeText(text);
    setStatus(`${label} copiado.`);
  }

  function downloadQr() {
    const anchor = document.createElement("a");
    anchor.href = qrDataUrl;
    anchor.download = "qr-code-grupo-bairro-conectado.png";
    anchor.click();
  }

  return (
    <div className="space-y-3">
      <button type="button" onClick={() => copy(linkGrupo, "Link")} className="w-full rounded-lg border-2 border-black bg-white p-4 font-black">
        Copiar link
      </button>
      <a href={linkGrupo} target="_blank" className="block rounded-lg border-2 border-black bg-bairro-amarelo p-4 text-center font-black">
        Abrir grupo
      </a>
      <button type="button" onClick={downloadQr} className="w-full rounded-lg border-2 border-black bg-white p-4 font-black">
        Baixar QR Code
      </button>
      <button type="button" onClick={() => copy(mensagem, "Mensagem")} className="w-full rounded-lg border-2 border-black bg-white p-4 font-black">
        Copiar mensagem de convite
      </button>
      <button
        type="button"
        onClick={() => downloadTextFile("contato-organizacao.vcf", buildVcf(nomeOrganizacao, telefoneOrganizacao, nomeGrupo), "text/vcard;charset=utf-8")}
        className="w-full rounded-lg border-2 border-black bg-black p-4 font-black text-white"
      >
        Salvar contato da organização
      </button>
      {status ? <p className="rounded-lg border-2 border-black bg-bairro-cinza p-3 text-sm font-bold">{status}</p> : null}
    </div>
  );
}
