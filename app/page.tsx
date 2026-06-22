import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { SummaryCard } from "@/components/SummaryCard";
import { SectionHeader } from "@/components/SectionHeader";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const [
    totalMoradores,
    totalAutorizados,
    totalNaoAutorizados,
    totalDemandas,
    convitesEnviados,
    entraramNoGrupo,
    pendentesOffline,
    numerosRevisar,
    cadastrosHoje,
    convitesHoje
  ] = await Promise.all([
    prisma.morador.count(),
    prisma.morador.count({ where: { autorizaGrupo: true } }),
    prisma.morador.count({ where: { autorizaGrupo: false } }),
    prisma.demanda.count(),
    prisma.morador.count({ where: { statusContato: "Convite enviado" } }),
    prisma.morador.count({ where: { statusContato: "Entrou no grupo" } }),
    prisma.sincronizacaoPendente.count({ where: { status: "pendente" } }),
    prisma.morador.count({ where: { statusContato: "Número inválido" } }),
    prisma.morador.count({ where: { createdAt: { gte: today } } }),
    prisma.logContato.count({ where: { status: "Convite enviado", createdAt: { gte: today } } })
  ]);

  return (
    <div className="space-y-5">
      <SectionHeader title="Início" description="Painel rápido para a equipe em campo." />

      <Link href="/moradores/novo" className="block rounded-lg border-2 border-black bg-bairro-amarelo p-5 text-center text-lg font-black shadow-[4px_4px_0_#111]">
        Cadastrar Novo Morador
      </Link>

      <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <SummaryCard title="Moradores cadastrados" value={totalMoradores} tone="green" />
        <SummaryCard title="Autorizados para grupo" value={totalAutorizados} />
        <SummaryCard title="Não autorizados" value={totalNaoAutorizados} />
        <SummaryCard title="Demandas registradas" value={totalDemandas} />
        <SummaryCard title="Convites enviados" value={convitesEnviados} />
        <SummaryCard title="Entraram no grupo" value={entraramNoGrupo} />
        <SummaryCard title="Pendentes offline" value={pendentesOffline} tone="yellow" />
        <SummaryCard title="Números para revisar" value={numerosRevisar} tone="yellow" />
      </section>

      <section className="rounded-lg border-2 border-black bg-black p-4 text-white">
        <h2 className="text-lg font-black">Hoje em campo</h2>
        <div className="mt-3 grid grid-cols-3 gap-2 text-center">
          <div className="rounded-lg bg-white p-3 text-black">
            <strong className="block text-2xl font-black">{cadastrosHoje}</strong>
            <span className="text-xs font-bold">cadastros</span>
          </div>
          <div className="rounded-lg bg-white p-3 text-black">
            <strong className="block text-2xl font-black">{convitesHoje}</strong>
            <span className="text-xs font-bold">convites</span>
          </div>
          <div className="rounded-lg bg-white p-3 text-black">
            <strong className="block text-2xl font-black">{pendentesOffline}</strong>
            <span className="text-xs font-bold">sincronizar</span>
          </div>
        </div>
      </section>
    </div>
  );
}
