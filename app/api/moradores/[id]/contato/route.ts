import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { statusContato } from "@/utils/constants";

export async function PATCH(request: NextRequest, { params }: { params: { id: string } }) {
  const body = await request.json();

  if (!statusContato.includes(body.status)) {
    return NextResponse.json({ message: "Status inválido." }, { status: 400 });
  }

  const morador = await prisma.morador.update({
    where: { id: params.id },
    data: {
      statusContato: body.status,
      logsContato: {
        create: {
          tipo: "whatsapp",
          status: body.status,
          observacao: body.observacao || null
        }
      }
    }
  });

  return NextResponse.json({ morador });
}
