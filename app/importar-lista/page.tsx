import { ImportarListaClient } from "@/components/ImportarListaClient";
import { SectionHeader } from "@/components/SectionHeader";

export default function ImportarListaPage() {
  return (
    <div className="space-y-4">
      <SectionHeader title="Importar Lista" description="Cole uma tabela, revise erros e confirme antes de salvar." />
      <ImportarListaClient />
    </div>
  );
}
