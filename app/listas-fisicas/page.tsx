import Image from "next/image";
import Link from "next/link";
import { SectionHeader } from "@/components/SectionHeader";
import { prisma } from "@/lib/prisma";
import { createQrDataUrl } from "@/lib/qrcode";
import { getAppUrl } from "@/lib/app-url";

export const dynamic = "force-dynamic";

export default async function ListasFisicasPage() {
  const listas = await prisma.listaFisica.findMany({
    include: { bairro: true, agente: true },
    orderBy: { dataColeta: "desc" }
  });

  return (
    <div className="space-y-4">
      <SectionHeader title="Listas Físicas" description="Controle de listas em papel e conferência." />
      <Link href="/importar-lista" className="block rounded-lg border-2 border-black bg-bairro-amarelo p-4 text-center font-black">
        Importar dados de lista
      </Link>
      <div className="space-y-3">
        {await Promise.all(listas.map(async (lista) => {
          const qr = await createQrDataUrl(`${getAppUrl()}/importar-lista?lista=${lista.codigo}`);
          return (
            <article key={lista.id} className="rounded-lg border-2 border-black p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-black">{lista.codigo}</h3>
                  <p className="text-sm font-bold text-bairro-texto">{lista.bairro.nome}</p>
                </div>
                <span className="rounded-full border border-black bg-bairro-amarelo px-3 py-1 text-xs font-black">
                  {lista.statusConferencia}
                </span>
              </div>
              <p className="mt-3 text-sm font-bold text-bairro-texto">Agente: {lista.agente.nome}</p>
              <p className="mt-1 text-xs font-black">Coleta: {lista.dataColeta.toLocaleDateString("pt-BR")}</p>
              <Image src={qr} alt={`QR Code da lista ${lista.codigo}`} width={120} height={120} className="mt-3 rounded-lg border-2 border-black" unoptimized />
              <div className="mt-3 grid grid-cols-2 gap-2">
                {["em campo", "recolhida", "digitalizada", "conferida"].map((status) => (
                  <span key={status} className="rounded-lg border-2 border-black bg-bairro-cinza p-2 text-center text-xs font-black">{status}</span>
                ))}
              </div>
            </article>
          );
        }))}
      </div>
    </div>
  );
}
