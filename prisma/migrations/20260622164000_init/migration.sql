CREATE TABLE "Bairro" (
    "id" TEXT NOT NULL,
    "nome" TEXT NOT NULL,
    "codigo" TEXT NOT NULL,
    "regiao" TEXT NOT NULL,
    "observacoes" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Bairro_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "Agente" (
    "id" TEXT NOT NULL,
    "nome" TEXT NOT NULL,
    "telefone" TEXT NOT NULL,
    "bairroId" TEXT NOT NULL,
    "ativo" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Agente_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "Morador" (
    "id" TEXT NOT NULL,
    "nomeCompleto" TEXT NOT NULL,
    "whatsappDigitado" TEXT NOT NULL,
    "whatsappLimpo" TEXT NOT NULL,
    "bairroId" TEXT NOT NULL,
    "ruaReferencia" TEXT,
    "autorizaGrupo" BOOLEAN NOT NULL DEFAULT false,
    "demandaPrincipal" TEXT,
    "observacao" TEXT,
    "statusContato" TEXT NOT NULL DEFAULT 'Não chamado',
    "agenteId" TEXT,
    "sincronizado" BOOLEAN NOT NULL DEFAULT true,
    "origemCadastro" TEXT NOT NULL DEFAULT 'online',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Morador_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "Demanda" (
    "id" TEXT NOT NULL,
    "categoria" TEXT NOT NULL,
    "descricao" TEXT NOT NULL,
    "prioridade" TEXT NOT NULL DEFAULT 'Media',
    "status" TEXT NOT NULL DEFAULT 'Aberta',
    "bairroId" TEXT NOT NULL,
    "moradorId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Demanda_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "ListaFisica" (
    "id" TEXT NOT NULL,
    "codigo" TEXT NOT NULL,
    "bairroId" TEXT NOT NULL,
    "agenteId" TEXT NOT NULL,
    "dataColeta" TIMESTAMP(3) NOT NULL,
    "statusConferencia" TEXT NOT NULL DEFAULT 'em campo',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ListaFisica_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "Configuracao" (
    "id" TEXT NOT NULL,
    "nomeOrganizacao" TEXT NOT NULL,
    "nomeGrupoWhatsapp" TEXT NOT NULL DEFAULT 'Grupo Comunitário Bairro da Luz e Adjacências',
    "mensagemWhatsapp" TEXT NOT NULL,
    "mensagemConviteGrupo" TEXT NOT NULL,
    "linkGrupoWhatsapp" TEXT,
    "telefoneContatoOrganizacao" TEXT,
    "nomeContatoOrganizacao" TEXT,
    "textoConsentimento" TEXT NOT NULL,
    "textoConsentimentoGrupo" TEXT NOT NULL,
    "bairroPadraoId" TEXT,
    "agentePadraoId" TEXT,
    "modoUso" TEXT NOT NULL DEFAULT 'local/offline',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Configuracao_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "SincronizacaoPendente" (
    "id" TEXT NOT NULL,
    "tipo" TEXT NOT NULL,
    "payload" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'pendente',
    "tentativas" INTEGER NOT NULL DEFAULT 0,
    "erro" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "sincronizadoEm" TIMESTAMP(3),

    CONSTRAINT "SincronizacaoPendente_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "LogContato" (
    "id" TEXT NOT NULL,
    "moradorId" TEXT NOT NULL,
    "tipo" TEXT NOT NULL,
    "status" TEXT NOT NULL,
    "observacao" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "LogContato_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "Bairro_codigo_key" ON "Bairro"("codigo");
CREATE UNIQUE INDEX "Morador_whatsappLimpo_bairroId_key" ON "Morador"("whatsappLimpo", "bairroId");
CREATE UNIQUE INDEX "ListaFisica_codigo_key" ON "ListaFisica"("codigo");

ALTER TABLE "Agente" ADD CONSTRAINT "Agente_bairroId_fkey" FOREIGN KEY ("bairroId") REFERENCES "Bairro"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "Morador" ADD CONSTRAINT "Morador_bairroId_fkey" FOREIGN KEY ("bairroId") REFERENCES "Bairro"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "Morador" ADD CONSTRAINT "Morador_agenteId_fkey" FOREIGN KEY ("agenteId") REFERENCES "Agente"("id") ON DELETE SET NULL ON UPDATE CASCADE;
ALTER TABLE "Demanda" ADD CONSTRAINT "Demanda_bairroId_fkey" FOREIGN KEY ("bairroId") REFERENCES "Bairro"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "Demanda" ADD CONSTRAINT "Demanda_moradorId_fkey" FOREIGN KEY ("moradorId") REFERENCES "Morador"("id") ON DELETE SET NULL ON UPDATE CASCADE;
ALTER TABLE "ListaFisica" ADD CONSTRAINT "ListaFisica_bairroId_fkey" FOREIGN KEY ("bairroId") REFERENCES "Bairro"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "ListaFisica" ADD CONSTRAINT "ListaFisica_agenteId_fkey" FOREIGN KEY ("agenteId") REFERENCES "Agente"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "Configuracao" ADD CONSTRAINT "Configuracao_bairroPadraoId_fkey" FOREIGN KEY ("bairroPadraoId") REFERENCES "Bairro"("id") ON DELETE SET NULL ON UPDATE CASCADE;
ALTER TABLE "Configuracao" ADD CONSTRAINT "Configuracao_agentePadraoId_fkey" FOREIGN KEY ("agentePadraoId") REFERENCES "Agente"("id") ON DELETE SET NULL ON UPDATE CASCADE;
ALTER TABLE "LogContato" ADD CONSTRAINT "LogContato_moradorId_fkey" FOREIGN KEY ("moradorId") REFERENCES "Morador"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
