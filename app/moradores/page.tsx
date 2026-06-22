import Link from "next/link";
import { SectionHeader } from "@/components/SectionHeader";
import { prisma } from "@/lib/prisma";
import { makeWhatsappLink, isValidBrazilianMobile } from "@/utils/phone";

export const dynamic = "force-dynamic";

export default async function MoradoresPage({
  searchParams
}: {
  searchParams: { filtro?: string; busca?: string };
}) {
  const filtro = searchParams.filtro ?? "todos";
  const busca = searchParams.busca?.trim() ?? "";
  const configuracao = await prisma.configuracao.findFirst();

  const moradores = await prisma.morador.findMany({
    include: { bairro: true, agente: true },
    where: {
      AND: [
        busca
          ? {
              OR: [
                { nomeCompleto: { contains: busca } },
                { whatsappLimpo: { contains: busca.replace(/\D/g, "") } },
                { ruaReferencia: { contains: busca } }
              ]
            }
          : {},
        filtro === "autorizados" ? { autorizaGrupo: true } : {},
        filtro === "nao-autorizados" ? { autorizaGrupo: false } : {},
        filtro === "convite" ? { statusContato: "Convite enviado" } : {},
        filtro === "grupo" ? { statusContato: "Entrou no grupo" } : {},
        filtro === "revisar" ? { statusContato: "Número inválido" } : {},
        filtro === "pendentes" ? { statusContato: "Não chamado" } : {}
      ]
    },
    orderBy: { createdAt: "desc" },
    take: 80
  });

  const conviteMensagem = `${configuracao?.mensagemConviteGrupo ?? ""}\n\n${configuracao?.linkGrupoWhatsapp ?? ""}`;

  return (
    <div className="space-y-4">
      <SectionHeader title="Moradores" description="Busca rápida, filtros e ações de WhatsApp." />

      <form className="space-y-2">
        <input name="busca" defaultValue={busca} className="field" placeholder="Buscar por nome, telefone ou referência" />
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {[
            ["todos", "Todos"],
            ["autorizados", "Autorizados"],
            ["nao-autorizados", "Não autorizados"],
            ["pendentes", "Pendentes"],
            ["convite", "Convite enviado"],
            ["grupo", "Entrou no grupo"],
            ["revisar", "Revisar telefone"]
          ].map(([value, label]) => (
            <button key={value} name="filtro" value={value} className={`rounded-lg border-2 border-black p-3 text-xs font-black ${filtro === value ? "bg-bairro-amarelo" : "bg-white"}`}>
              {label}
            </button>
          ))}
        </div>
      </form>

      <div className="space-y-3">
        {moradores.map((morador) => {
          const telefoneValido = isValidBrazilianMobile(morador.whatsappLimpo);
          const podeConvidar = morador.autorizaGrupo && telefoneValido && configuracao?.linkGrupoWhatsapp;
          return (
            <article key={morador.id} className="rounded-lg border-2 border-black bg-white p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-black text-black">{morador.nomeCompleto}</h3>
                  <p className="text-sm font-semibold text-bairro-texto">{morador.bairro.nome} - {morador.ruaReferencia}</p>
                </div>
                <span className="rounded-full border border-black bg-bairro-cinza px-3 py-1 text-[11px] font-black">
                  {morador.statusContato}
                </span>
              </div>
              <p className="mt-3 text-sm font-bold text-bairro-texto">Demanda: {morador.demandaPrincipal ?? "Não informada"}</p>
              <p className="mt-1 text-xs font-bold text-bairro-texto">
                {morador.autorizaGrupo ? "Autorizou contato" : "Não autorizou grupo"} - {telefoneValido ? "telefone ok" : "revisar telefone"}
              </p>
              <div className="mt-3 grid grid-cols-2 gap-2">
                <a href={makeWhatsappLink(morador.whatsappLimpo, configuracao?.mensagemWhatsapp ?? "Olá! Podemos falar sobre sua demanda?")} target="_blank" className="rounded-lg border-2 border-black bg-white p-3 text-center text-xs font-black">
                  Chamar no WhatsApp
                </a>
                {podeConvidar ? (
                  <a href={makeWhatsappLink(morador.whatsappLimpo, conviteMensagem)} target="_blank" className="rounded-lg border-2 border-black bg-bairro-amarelo p-3 text-center text-xs font-black">
                    Enviar convite
                  </a>
                ) : (
                  <span className="rounded-lg border-2 border-black bg-bairro-cinza p-3 text-center text-xs font-black">
                    Sem convite
                  </span>
                )}
                <Link href={`/moradores/${morador.id}`} className="col-span-2 rounded-lg border-2 border-black bg-black p-3 text-center text-xs font-black text-white">
                  Ver detalhes e editar status
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
