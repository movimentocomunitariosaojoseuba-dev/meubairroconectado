import { NextRequest, NextResponse } from "next/server";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { cleanPhone, isValidBrazilianMobile } from "@/utils/phone";

export async function GET() {
  const moradores = await prisma.morador.findMany({
    include: { bairro: true, agente: true },
    orderBy: { createdAt: "desc" }
  });
  return NextResponse.json({ moradores });
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const whatsappLimpo = cleanPhone(body.whatsappDigitado ?? body.whatsappLimpo ?? "");

  if (!body.nomeCompleto || !whatsappLimpo || !body.bairroId || !body.ruaReferencia || !body.demandaPrincipal) {
    return NextResponse.json({ message: "Preencha nome, WhatsApp, bairro, referência e demanda." }, { status: 400 });
  }

  if (!isValidBrazilianMobile(whatsappLimpo)) {
    return NextResponse.json({ message: "WhatsApp inválido. Use DDD + número com 9 dígitos." }, { status: 400 });
  }

  try {
    const morador = await prisma.morador.create({
      data: {
        nomeCompleto: String(body.nomeCompleto).trim(),
        whatsappDigitado: body.whatsappDigitado,
        whatsappLimpo,
        bairroId: body.bairroId,
        ruaReferencia: body.ruaReferencia,
        autorizaGrupo: Boolean(body.autorizaGrupo),
        demandaPrincipal: body.demandaPrincipal,
        observacao: body.observacao || null,
        agenteId: body.agenteId || null,
        statusContato: "Não chamado",
        sincronizado: true,
        origemCadastro: body.origemCadastro || "online"
      }
    });

    return NextResponse.json({ morador }, { status: 201 });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      return NextResponse.json({ message: "Já existe morador com este WhatsApp neste bairro." }, { status: 409 });
    }
    throw error;
  }
}
