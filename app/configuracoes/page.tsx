import { SectionHeader } from "@/components/SectionHeader";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function ConfiguracoesPage() {
  const configuracao = await prisma.configuracao.findFirst({
    include: { bairroPadrao: true, agentePadrao: true }
  });

  const fields = [
    ["Organização", configuracao?.nomeOrganizacao],
    ["Nome do grupo WhatsApp", configuracao?.nomeGrupoWhatsapp],
    ["Link do grupo WhatsApp", configuracao?.linkGrupoWhatsapp],
    ["Contato da organização", configuracao?.nomeContatoOrganizacao],
    ["Telefone da organização", configuracao?.telefoneContatoOrganizacao],
    ["Bairro padrão", configuracao?.bairroPadrao?.nome],
    ["Agente padrão", configuracao?.agentePadrao?.nome],
    ["Modo de uso", configuracao?.modoUso]
  ];

  return (
    <div className="space-y-4">
      <SectionHeader title="Configurações" description="Dados principais para convite, consentimento e modo de uso." />
      <section className="space-y-3 rounded-lg border-2 border-black p-4">
        {fields.map(([label, value]) => (
          <div key={label}>
            <p className="text-xs font-black uppercase text-bairro-texto">{label}</p>
            <p className="break-words text-sm font-bold">{value ?? "Não configurado"}</p>
          </div>
        ))}
      </section>
      <section className="rounded-lg border-2 border-black p-4">
        <h3 className="font-black">Mensagem de convite</h3>
        <p className="mt-3 whitespace-pre-wrap text-sm font-medium leading-6 text-bairro-texto">{configuracao?.mensagemConviteGrupo}</p>
      </section>
      <section className="rounded-lg border-2 border-black p-4">
        <h3 className="font-black">Consentimento do grupo</h3>
        <p className="mt-3 text-sm font-medium leading-6 text-bairro-texto">{configuracao?.textoConsentimentoGrupo}</p>
      </section>
    </div>
  );
}
