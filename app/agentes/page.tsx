import { SectionHeader } from "@/components/SectionHeader";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function AgentesPage() {
  const agentes = await prisma.agente.findMany({
    include: { bairro: true, _count: { select: { moradores: true, listasFisicas: true } } },
    orderBy: { nome: "asc" }
  });

  return (
    <div className="space-y-4">
      <SectionHeader title="Agentes" description="Equipe que coleta dados e acompanha moradores." />
      <div className="space-y-3">
        {agentes.map((agente) => (
          <article key={agente.id} className="rounded-lg border-2 border-black p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-black">{agente.nome}</h3>
                <p className="text-sm font-bold text-bairro-texto">{agente.bairro.nome}</p>
              </div>
              <span className="rounded-full border border-black bg-bairro-amarelo px-3 py-1 text-xs font-black">
                {agente.ativo ? "Ativo" : "Inativo"}
              </span>
            </div>
            <p className="mt-3 text-sm font-bold text-bairro-texto">Telefone: {agente.telefone}</p>
            <p className="mt-1 text-xs font-black">
              {agente._count.moradores} moradores vinculados - {agente._count.listasFisicas} listas
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
