import Image from "next/image";
import { prisma } from "@/lib/prisma";
import { createQrDataUrl } from "@/lib/qrcode";
import { makeWhatsappLink } from "@/utils/phone";

export const dynamic = "force-dynamic";

export default async function EntrarNoGrupoPage() {
  const configuracao = await prisma.configuracao.findFirst();
  const linkGrupo = configuracao?.linkGrupoWhatsapp ?? "";
  const qrDataUrl = await createQrDataUrl(linkGrupo || "Grupo não configurado");

  return (
    <main className="mx-auto flex min-h-screen max-w-xl flex-col gap-4 bg-white p-4">
      <section className="rounded-lg border-2 border-black bg-bairro-amarelo p-5 text-center">
        <p className="text-sm font-black uppercase">Bairro Conectado IA</p>
        <h1 className="mt-2 text-2xl font-black">{configuracao?.nomeGrupoWhatsapp ?? "Grupo comunitário"}</h1>
      </section>
      <section className="rounded-lg border-2 border-black p-4">
        <p className="text-sm font-bold leading-6 text-bairro-texto">
          {configuracao?.textoConsentimentoGrupo ?? "Ao entrar no grupo, você confirma que deseja participar da comunicação comunitária."}
        </p>
      </section>
      <Image src={qrDataUrl} alt="QR Code para entrar no grupo" width={320} height={320} className="mx-auto rounded-lg border-2 border-black" unoptimized />
      <a href={linkGrupo} className="rounded-lg border-2 border-black bg-bairro-amarelo p-4 text-center font-black">
        Entrar no grupo
      </a>
      <a href={makeWhatsappLink(configuracao?.telefoneContatoOrganizacao ?? "", "Olá! Quero falar com a organização comunitária.")} className="rounded-lg border-2 border-black bg-black p-4 text-center font-black text-white">
        Chamar organização no WhatsApp
      </a>
    </main>
  );
}
