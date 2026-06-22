import Image from "next/image";
import { SectionHeader } from "@/components/SectionHeader";
import { WhatsappTools } from "@/components/WhatsappTools";
import { prisma } from "@/lib/prisma";
import { createQrDataUrl } from "@/lib/qrcode";

export const dynamic = "force-dynamic";

export default async function WhatsappPage() {
  const configuracao = await prisma.configuracao.findFirst();
  const linkGrupo = configuracao?.linkGrupoWhatsapp ?? "";
  const mensagem = `${configuracao?.mensagemConviteGrupo ?? ""}\n\n${linkGrupo}`;
  const qrDataUrl = await createQrDataUrl(linkGrupo || "Grupo não configurado");

  return (
    <div className="space-y-4">
      <SectionHeader title="WhatsApp" description="Grupo comunitário, QR Code e mensagem oficial de convite." />

      <section className="rounded-lg border-2 border-black p-4">
        <p className="text-sm font-black text-bairro-texto">Nome do grupo</p>
        <h2 className="mt-1 text-xl font-black">{configuracao?.nomeGrupoWhatsapp ?? "Grupo comunitário"}</h2>
        <p className="mt-3 break-words text-sm font-bold text-bairro-texto">{linkGrupo || "Link ainda não configurado."}</p>
      </section>

      <section className="rounded-lg border-2 border-black bg-bairro-amarelo p-4 text-center">
        <Image src={qrDataUrl} alt="QR Code do grupo de WhatsApp" width={280} height={280} className="mx-auto rounded-lg border-2 border-black bg-white" unoptimized />
      </section>

      <WhatsappTools
        linkGrupo={linkGrupo}
        mensagem={mensagem}
        qrDataUrl={qrDataUrl}
        nomeOrganizacao={configuracao?.nomeContatoOrganizacao ?? configuracao?.nomeOrganizacao ?? "Bairro Conectado IA"}
        telefoneOrganizacao={configuracao?.telefoneContatoOrganizacao ?? ""}
        nomeGrupo={configuracao?.nomeGrupoWhatsapp ?? "Grupo comunitário"}
      />
    </div>
  );
}
