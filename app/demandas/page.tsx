import { SectionHeader } from "@/components/SectionHeader";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function DemandasPage() {
  const demandas = await prisma.demanda.findMany({
    include: { bairro: true, morador: true },
    orderBy: { createdAt: "desc" }
  });

  return (
    <div className="space-y-4">
      <SectionHeader title="Demandas" description="Necessidades registradas durante as visitas." />
      <div className="space-y-3">
        {demandas.map((demanda) => (
          <article key={demanda.id} className="rounded-lg border-2 border-black p-4">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <h3 className="font-black">{demanda.categoria}</h3>
                <p className="text-sm font-bold text-bairro-texto">{demanda.bairro.nome}</p>
              </div>
              <span className="rounded-full border border-black bg-bairro-cinza px-3 py-1 text-xs font-black">
                {demanda.status}
              </span>
            </div>
            <p className="mt-3 text-sm font-medium leading-6 text-bairro-texto">{demanda.descricao}</p>
            <p className="mt-1 text-xs font-black">
              Prioridade: {demanda.prioridade} - Morador: {demanda.morador?.nomeCompleto ?? "Não vinculado"}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
