import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const [bairros, agentes, configuracao] = await Promise.all([
    prisma.bairro.findMany({ orderBy: { nome: "asc" } }),
    prisma.agente.findMany({ where: { ativo: true }, orderBy: { nome: "asc" } }),
    prisma.configuracao.findFirst()
  ]);

  return NextResponse.json({ bairros, agentes, configuracao });
}
