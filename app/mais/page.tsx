import Link from "next/link";
import { SectionHeader } from "@/components/SectionHeader";

const links = [
  ["Bairros", "/bairros"],
  ["Agentes", "/agentes"],
  ["Listas Físicas", "/listas-fisicas"],
  ["Importar Lista", "/importar-lista"],
  ["Relatórios", "/relatorios"],
  ["Pendências", "/pendencias"],
  ["Acesso da Equipe", "/acesso-equipe"],
  ["Uso na Rua", "/uso-na-rua"],
  ["Configurações", "/configuracoes"],
  ["Página pública do grupo", "/entrar-no-grupo"]
] as const;

export default function MaisPage() {
  return (
    <div className="space-y-4">
      <SectionHeader title="Mais" description="Outras áreas do aplicativo comunitário." />
      <div className="grid gap-3 sm:grid-cols-2">
        {links.map(([label, href]) => (
          <Link key={href} href={href} className="rounded-lg border-2 border-black bg-white p-4 text-base font-black">
            {label}
          </Link>
        ))}
      </div>
    </div>
  );
}
