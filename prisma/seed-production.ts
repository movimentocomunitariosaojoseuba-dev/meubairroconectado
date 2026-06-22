import { PrismaClient } from "@prisma/client";
import { cleanPhone } from "../utils/phone";

const prisma = new PrismaClient();

const mensagemConviteGrupo = `Olá, tudo bem? 🙌

Aqui é da equipe de mobilização comunitária do Bairro da Luz e adjacências.

Estamos organizando um grupo comunitário para aproximar os moradores, ouvir as demandas do nosso território e fortalecer uma rede do bem por melhorias reais para a nossa comunidade.

A ideia é simples: unir quem se importa, compartilhar avisos importantes, levantar necessidades como limpeza, iluminação, obras, segurança, saúde, esporte, cultura e buscar soluções coletivas para o nosso bairro.

Você deixou seu contato autorizando o convite para participar desse movimento.

Entre no grupo pelo link abaixo e venha somar com a gente:

Juntos, a comunidade fica mais forte. 💙`;

async function main() {
  const bairrosData = [
    ["Bairro da Luz", "LUZ", "Território principal"],
    ["Agroceres", "AGRO", "Adjacências"],
    ["Cristal", "CRIS", "Adjacências"],
    ["Bom Pastor", "BPA", "Adjacências"],
    ["Solar", "SOL", "Adjacências"],
    ["Corte Grande", "COR", "Adjacências"]
  ] as const;

  const bairros = await Promise.all(
    bairrosData.map(([nome, codigo, regiao]) =>
      prisma.bairro.upsert({
        where: { codigo },
        create: {
          nome,
          codigo,
          regiao,
          observacoes: "Registro inicial de demonstração. Substitua por dados reais com consentimento."
        },
        update: { nome, regiao }
      })
    )
  );

  const agentes = await Promise.all([
    prisma.agente.upsert({
      where: { id: "agente-professor-rafael" },
      create: {
        id: "agente-professor-rafael",
        nome: "Professor Rafael Toledo",
        telefone: cleanPhone("(21) 99999-0001"),
        bairroId: bairros[0].id
      },
      update: {
        nome: "Professor Rafael Toledo",
        telefone: cleanPhone("(21) 99999-0001"),
        bairroId: bairros[0].id,
        ativo: true
      }
    }),
    prisma.agente.upsert({
      where: { id: "agente-equipe-mobilizacao" },
      create: {
        id: "agente-equipe-mobilizacao",
        nome: "Equipe de Mobilização",
        telefone: cleanPhone("(21) 99999-0002"),
        bairroId: bairros[1].id
      },
      update: {
        nome: "Equipe de Mobilização",
        telefone: cleanPhone("(21) 99999-0002"),
        bairroId: bairros[1].id,
        ativo: true
      }
    }),
    prisma.agente.upsert({
      where: { id: "agente-comunitario" },
      create: {
        id: "agente-comunitario",
        nome: "Agente Comunitário",
        telefone: cleanPhone("(21) 99999-0003"),
        bairroId: bairros[2].id
      },
      update: {
        nome: "Agente Comunitário",
        telefone: cleanPhone("(21) 99999-0003"),
        bairroId: bairros[2].id,
        ativo: true
      }
    })
  ]);

  await prisma.configuracao.upsert({
    where: { id: "configuracao-principal" },
    create: {
      id: "configuracao-principal",
      nomeOrganizacao: "Bairro Conectado IA",
      nomeGrupoWhatsapp: "Bairro da Luz e Adjacências",
      mensagemWhatsapp: "Olá! Somos da equipe de mobilização comunitária. Podemos falar sobre sua demanda cadastrada?",
      mensagemConviteGrupo,
      linkGrupoWhatsapp: "https://chat.whatsapp.com/ChxTwQeg9ws3Ih19EpEcPI?mode=gi_t",
      telefoneContatoOrganizacao: cleanPhone("(21) 99999-0001"),
      nomeContatoOrganizacao: "Bairro Conectado IA - Mobilização",
      textoConsentimento: "Autorizo o contato da equipe comunitária pelo WhatsApp para tratar de demandas do bairro.",
      textoConsentimentoGrupo: "Autorizo receber convite para participar do grupo comunitário de WhatsApp. Sei que posso sair do grupo quando quiser.",
      bairroPadraoId: bairros[0].id,
      agentePadraoId: agentes[0].id,
      modoUso: "online/offline"
    },
    update: {
      nomeOrganizacao: "Bairro Conectado IA",
      nomeGrupoWhatsapp: "Bairro da Luz e Adjacências",
      mensagemWhatsapp: "Olá! Somos da equipe de mobilização comunitária. Podemos falar sobre sua demanda cadastrada?",
      mensagemConviteGrupo,
      linkGrupoWhatsapp: "https://chat.whatsapp.com/ChxTwQeg9ws3Ih19EpEcPI?mode=gi_t",
      telefoneContatoOrganizacao: cleanPhone("(21) 99999-0001"),
      nomeContatoOrganizacao: "Bairro Conectado IA - Mobilização",
      textoConsentimento: "Autorizo o contato da equipe comunitária pelo WhatsApp para tratar de demandas do bairro.",
      textoConsentimentoGrupo: "Autorizo receber convite para participar do grupo comunitário de WhatsApp. Sei que posso sair do grupo quando quiser.",
      bairroPadraoId: bairros[0].id,
      agentePadraoId: agentes[0].id,
      modoUso: "online/offline"
    }
  });

  const existingMoradores = await prisma.morador.count();

  if (existingMoradores === 0) {
    await prisma.morador.createMany({
      data: [
        ["Morador Demonstração 01", "(21) 98888-0001", bairros[0].id, agentes[0].id, true, "Lixo/limpeza urbana", "Rua da Associação", "Convite enviado"],
        ["Moradora Demonstração 02", "(21) 98888-0002", bairros[0].id, agentes[0].id, true, "Iluminação pública", "Próximo à praça", "Entrou no grupo"],
        ["Morador Demonstração 03", "(21) 98888-0003", bairros[1].id, agentsId(agentes, 1), false, "Saúde", "Rua Principal", "Não quer participar"]
      ].map(([nomeCompleto, whatsappDigitado, bairroId, agenteId, autorizaGrupo, demandaPrincipal, ruaReferencia, statusContato]) => ({
        nomeCompleto: String(nomeCompleto),
        whatsappDigitado: String(whatsappDigitado),
        whatsappLimpo: cleanPhone(String(whatsappDigitado)),
        bairroId: String(bairroId),
        agenteId: String(agenteId),
        autorizaGrupo: Boolean(autorizaGrupo),
        demandaPrincipal: String(demandaPrincipal),
        ruaReferencia: String(ruaReferencia),
        statusContato: String(statusContato),
        observacao: "Registro de demonstração. Substitua por dados reais apenas com consentimento.",
        origemCadastro: "online",
        sincronizado: true
      })),
      skipDuplicates: true
    });
  }
}

function agentsId(agentes: { id: string }[], index: number) {
  return agentes[index].id;
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
