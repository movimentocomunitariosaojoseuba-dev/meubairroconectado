import { SectionHeader } from "@/components/SectionHeader";
import { prisma } from "@/lib/prisma";
import { mensagemRelatorioComunitario } from "@/utils/constants";

export const dynamic = "force-dynamic";

export default async function RelatoriosPage() {
  const [
    moradores,
    autorizados,
    revisar,
    pendencias,
    demandasPorCategoria,
    bairros
  ] = await Promise.all([
    prisma.morador.count(),
    prisma.morador.count({ where: { autorizaGrupo: true } }),
    prisma.morador.count({ where: { statusContato: "Número inválido" } }),
    prisma.sincronizacaoPendente.count({ where: { status: "pendente" } }),
    prisma.demanda.groupBy({ by: ["categoria"], _count: true }),
    prisma.bairro.findMany({ include: { _count: { select: { moradores: true, demandas: true } } }, orderBy: { nome: "asc" } })
  ]);

  return (
    <div className="space-y-4">
      <SectionHeader title="Relatórios" description="Resumo simples para prestação de contas comunitária." />
      <section className="grid gap-3 sm:grid-cols-2">
        <Card label="Moradores cadastrados" value={moradores} />
        <Card label="Autorizados para grupo" value={autorizados} />
        <Card label="Telefones para revisar" value={revisar} />
        <Card label="Pendências offline" value={pendencias} />
      </section>
      <section className="rounded-lg border-2 border-black p-4">
        <h3 className="font-black">Resumo por bairro</h3>
        <div className="mt-3 space-y-2 text-sm font-bold text-bairro-texto">
          {bairros.map((bairro) => (
            <p key={bairro.id}>{bairro.nome}: {bairro._count.moradores} moradores, {bairro._count.demandas} demandas</p>
          ))}
        </div>
      </section>
      <section className="rounded-lg border-2 border-black p-4">
        <h3 className="font-black">Resumo de demandas</h3>
        <div className="mt-3 space-y-2 text-sm font-bold text-bairro-texto">
          {demandasPorCategoria.map((item) => (
            <p key={item.categoria}>{item.categoria}: {item._count}</p>
          ))}
        </div>
      </section>
      <section className="rounded-lg border-2 border-black bg-bairro-amarelo p-4">
        <h3 className="font-black">Texto pronto para prestação de contas</h3>
        <p className="mt-3 text-sm font-bold leading-6">{mensagemRelatorioComunitario}</p>
      </section>
    </div>
  );
}

function Card({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-lg border-2 border-black p-4">
      <p className="text-sm font-black text-bairro-texto">{label}</p>
      <strong className="mt-2 block text-3xl font-black">{value}</strong>
    </div>
  );
}
