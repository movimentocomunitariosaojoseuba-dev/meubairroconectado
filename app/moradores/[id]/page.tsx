import Link from "next/link";
import { notFound } from "next/navigation";
import { MoradorActions } from "@/components/MoradorActions";
import { SectionHeader } from "@/components/SectionHeader";
import { prisma } from "@/lib/prisma";
import { isValidBrazilianMobile, makeWhatsappLink } from "@/utils/phone";

export const dynamic = "force-dynamic";

export default async function MoradorDetalhePage({ params }: { params: { id: string } }) {
  const [morador, configuracao] = await Promise.all([
    prisma.morador.findUnique({
      where: { id: params.id },
      include: { bairro: true, agente: true, logsContato: { orderBy: { createdAt: "desc" }, take: 5 } }
    }),
    prisma.configuracao.findFirst()
  ]);

  if (!morador) notFound();

  const conviteMensagem = `${configuracao?.mensagemConviteGrupo ?? ""}\n\n${configuracao?.linkGrupoWhatsapp ?? ""}`;
  const telefoneValido = isValidBrazilianMobile(morador.whatsappLimpo);
  const podeConvidar = Boolean(morador.autorizaGrupo && telefoneValido && configuracao?.linkGrupoWhatsapp);

  return (
    <div className="space-y-4">
      <SectionHeader title="Detalhe do Morador" description="Ações rápidas de contato e acompanhamento." />

      <section className="rounded-lg border-2 border-black p-4">
        <h2 className="text-xl font-black">{morador.nomeCompleto}</h2>
        <p className="mt-1 text-sm font-bold text-bairro-texto">{morador.bairro.nome} - {morador.ruaReferencia}</p>
        <div className="mt-3 grid gap-2 text-sm font-bold">
          <p>WhatsApp: {morador.whatsappDigitado}</p>
          <p>Status: {morador.statusContato}</p>
          <p>Autorização: {morador.autorizaGrupo ? "Autorizou contato" : "Não autorizou grupo"}</p>
          <p>Demanda: {morador.demandaPrincipal}</p>
          <p>Agente: {morador.agente?.nome ?? "Não informado"}</p>
        </div>
      </section>

      <div className="grid gap-2">
        <a href={makeWhatsappLink(morador.whatsappLimpo, configuracao?.mensagemWhatsapp ?? "Olá! Podemos falar sobre sua demanda?")} target="_blank" className="rounded-lg border-2 border-black bg-white p-4 text-center font-black">
          Chamar no WhatsApp
        </a>
        {podeConvidar ? (
          <a href={makeWhatsappLink(morador.whatsappLimpo, conviteMensagem)} target="_blank" className="rounded-lg border-2 border-black bg-bairro-amarelo p-4 text-center font-black">
            Enviar convite do grupo
          </a>
        ) : null}
      </div>

      <MoradorActions
        moradorId={morador.id}
        nome={morador.nomeCompleto}
        telefone={morador.whatsappLimpo}
        conviteMensagem={conviteMensagem}
        podeConvidar={podeConvidar}
      />

      <section className="rounded-lg border-2 border-black p-4">
        <h3 className="font-black">Últimos contatos</h3>
        <div className="mt-2 space-y-2 text-sm font-bold text-bairro-texto">
          {morador.logsContato.length ? morador.logsContato.map((log) => (
            <p key={log.id}>{log.status} - {log.createdAt.toLocaleString("pt-BR")}</p>
          )) : <p>Nenhum contato registrado ainda.</p>}
        </div>
      </section>

      <Link href="/moradores" className="block rounded-lg border-2 border-black bg-black p-4 text-center font-black text-white">
        Voltar para moradores
      </Link>
    </div>
  );
}
