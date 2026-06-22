import { SectionHeader } from "@/components/SectionHeader";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function BairrosPage() {
  const bairros = await prisma.bairro.findMany({
    include: { _count: { select: { moradores: true, demandas: true, listasFisicas: true } } },
    orderBy: { nome: "asc" }
  });

  return (
    <div className="space-y-4">
      <SectionHeader title="Bairros" description="Territórios acompanhados pela mobilização." />
      <div className="grid gap-3 sm:grid-cols-2">
        {bairros.map((bairro) => (
          <article key={bairro.id} className="rounded-lg border-2 border-black p-4">
            <p className="text-xs font-black uppercase text-bairro-texto">{bairro.codigo}</p>
            <h3 className="mt-1 text-lg font-black">{bairro.nome}</h3>
            <p className="text-sm font-bold text-bairro-texto">{bairro.regiao}</p>
            <p className="mt-3 text-sm font-medium leading-6 text-bairro-texto">{bairro.observacoes}</p>
            <p className="mt-3 text-xs font-black">
              {bairro._count.moradores} moradores - {bairro._count.demandas} demandas - {bairro._count.listasFisicas} listas
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
