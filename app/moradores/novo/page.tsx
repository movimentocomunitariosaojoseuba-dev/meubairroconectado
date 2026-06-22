import { MoradorForm } from "@/components/MoradorForm";
import { SectionHeader } from "@/components/SectionHeader";

export default function NovoMoradorPage() {
  return (
    <div className="space-y-4">
      <SectionHeader
        title="Novo Morador"
        description="Cadastro rápido para usar durante a visita domiciliar."
      />
      <MoradorForm />
    </div>
  );
}
