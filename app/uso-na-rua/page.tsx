import Image from "next/image";
import { SectionHeader } from "@/components/SectionHeader";
import { createQrDataUrl } from "@/lib/qrcode";
import { getAppUrl } from "@/lib/app-url";

export const dynamic = "force-dynamic";

export default async function UsoNaRuaPage() {
  const publicUrl = getAppUrl();
  const qrDataUrl = await createQrDataUrl(publicUrl);
  const isLocalUrl = publicUrl.includes("localhost") || publicUrl.includes("127.0.0.1");

  return (
    <div className="space-y-4">
      <SectionHeader
        title="Uso na Rua"
        description="Como a equipe acessa o aplicativo fora da mesma rede Wi-Fi."
      />

      <section className="rounded-lg border-2 border-black bg-bairro-amarelo p-4">
        <h2 className="text-lg font-black">Resposta direta</h2>
        <p className="mt-2 text-sm font-bold leading-6">
          Para funcionar andando na rua, o app precisa estar publicado na internet com HTTPS.
          Aí cada pessoa abre pelo celular, instala como PWA e usa online/offline.
        </p>
      </section>

      <section className="rounded-lg border-2 border-black p-4">
        <h3 className="font-black">Endereço público configurado</h3>
        <p className="mt-2 break-words text-sm font-bold text-bairro-texto">{publicUrl}</p>
        {isLocalUrl ? (
          <p className="mt-3 rounded-lg border-2 border-black bg-bairro-cinza p-3 text-sm font-black">
            Ainda está local. Troque NEXT_PUBLIC_APP_URL pela URL publicada para gerar QR Code de rua.
          </p>
        ) : null}
      </section>

      <section className="rounded-lg border-2 border-black p-4 text-center">
        <Image src={qrDataUrl} alt="QR Code para acesso público do aplicativo" width={300} height={300} className="mx-auto rounded-lg border-2 border-black" unoptimized />
      </section>

      <section className="space-y-3">
        <Option
          title="Opção recomendada: publicar online"
          text="Publicar em um servidor, Render, Railway, VPS ou outra hospedagem. A equipe acessa por uma URL pública e instala como aplicativo no celular."
        />
        <Option
          title="Para teste rápido: link temporário"
          text="Usar túnel como Cloudflare Tunnel ou ngrok. Funciona para demonstração, mas não é ideal para operação permanente."
        />
        <Option
          title="Aplicativo instalador APK"
          text="É possível depois empacotar como APK usando Capacitor ou TWA, mas ainda assim a sincronização real precisa de servidor online."
        />
      </section>

      <section className="rounded-lg border-2 border-black bg-black p-4 text-white">
        <h3 className="font-black">Regra prática</h3>
        <p className="mt-2 text-sm font-bold leading-6">
          Sem internet pública não existe como vários celulares na rua acessarem o computador de casa com segurança.
          O computador local serve para desenvolvimento. A rua pede app publicado.
        </p>
      </section>
    </div>
  );
}

function Option({ title, text }: { title: string; text: string }) {
  return (
    <article className="rounded-lg border-2 border-black bg-white p-4">
      <h3 className="font-black">{title}</h3>
      <p className="mt-2 text-sm font-bold leading-6 text-bairro-texto">{text}</p>
    </article>
  );
}
