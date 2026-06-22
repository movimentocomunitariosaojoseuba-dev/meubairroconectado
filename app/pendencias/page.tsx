import { PendenciasClient } from "@/components/PendenciasClient";
import { SectionHeader } from "@/components/SectionHeader";

export default function PendenciasPage() {
  return (
    <div className="space-y-4">
      <SectionHeader
        title="Pendências"
        description="Cadastros salvos offline neste aparelho e ainda não enviados."
      />
      <PendenciasClient />
    </div>
  );
}
