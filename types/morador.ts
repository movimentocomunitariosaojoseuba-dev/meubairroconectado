export type MoradorInput = {
  id?: string;
  nomeCompleto: string;
  whatsappDigitado: string;
  whatsappLimpo: string;
  bairroId: string;
  ruaReferencia: string;
  autorizaGrupo: boolean;
  demandaPrincipal: string;
  observacao?: string;
  agenteId?: string;
  origemCadastro?: "online" | "offline" | "importacao" | "listaFisica";
};

export type OfflineMorador = MoradorInput & {
  id: string;
  statusSincronizacao: "pendente" | "sincronizado" | "erro";
  erro?: string;
  createdAt: string;
};
