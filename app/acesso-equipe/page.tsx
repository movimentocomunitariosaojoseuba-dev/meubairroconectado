import Image from "next/image";
import Link from "next/link";
import { SectionHeader } from "@/components/SectionHeader";
import { createQrDataUrl } from "@/lib/qrcode";
import { getAppUrl, getLanUrls } from "@/lib/app-url";

export const dynamic = "force-dynamic";

export default async function AcessoEquipePage() {
  const lanUrls = getLanUrls();
  const localUrl = lanUrls[0] ?? "Rode npm run dev:lan para gerar o endereço local";
  const publicUrl = getAppUrl();
  const qrDataUrl = await createQrDataUrl(localUrl);
  const publicQrDataUrl = await createQrDataUrl(publicUrl);
  const publicIsLocal = publicUrl.includes("localhost") || publicUrl.includes("127.0.0.1");

  return (
    <div className="space-y-4">
      <SectionHeader title="Acesso da Equipe" description="Acesso local para teste e acesso público para equipe na rua." />

      <section className="rounded-lg border-2 border-black bg-bairro-amarelo p-4">
        <p className="text-sm font-black">Modo local: mesma rede Wi-Fi</p>
        <p className="mt-2 break-words text-xl font-black">{localUrl}</p>
      </section>
      <section className="rounded-lg border-2 border-black p-4 text-center">
        <Image src={qrDataUrl} alt="QR Code de acesso local da equipe" width={300} height={300} className="mx-auto rounded-lg border-2 border-black" unoptimized />
      </section>
      <section className="space-y-2 rounded-lg border-2 border-black p-4 text-sm font-bold leading-6 text-bairro-texto">
        <p>1. Rode o app com <strong>npm run dev:lan</strong>.</p>
        <p>2. Coloque o celular na mesma rede Wi-Fi do computador.</p>
        <p>3. Abra o endereço acima ou leia o QR Code.</p>
        <p>4. No navegador do celular, use “Adicionar à tela inicial” para instalar como PWA.</p>
      </section>

      <section className="rounded-lg border-2 border-black bg-black p-4 text-white">
        <p className="text-sm font-black">Modo rua: internet pública</p>
        <p className="mt-2 break-words text-xl font-black">{publicUrl}</p>
        {publicIsLocal ? (
          <p className="mt-3 rounded-lg bg-white p-3 text-sm font-black text-black">
            Este endereço ainda é local. Para equipe na rua, publique o app e configure NEXT_PUBLIC_APP_URL com a URL pública.
          </p>
        ) : null}
      </section>
      <section className="rounded-lg border-2 border-black p-4 text-center">
        <Image src={publicQrDataUrl} alt="QR Code de acesso público do app" width={300} height={300} className="mx-auto rounded-lg border-2 border-black" unoptimized />
      </section>
      <Link href="/uso-na-rua" className="block rounded-lg border-2 border-black bg-bairro-amarelo p-4 text-center font-black">
        Ver como usar andando na rua
      </Link>
    </div>
  );
}
