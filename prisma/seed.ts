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
  await prisma.logContato.deleteMany();
  await prisma.sincronizacaoPendente.deleteMany();
  await prisma.demanda.deleteMany();
  await prisma.morador.deleteMany();
  await prisma.listaFisica.deleteMany();
  await prisma.configuracao.deleteMany();
  await prisma.agente.deleteMany();
  await prisma.bairro.deleteMany();

  const bairros = await Promise.all(
    [
      ["Bairro da Luz", "LUZ", "Território principal", "Dados de demonstração para mobilização local."],
      ["Agroceres", "AGRO", "Adjacências", "Dados de demonstração para testes de campo."],
      ["Cristal", "CRIS", "Adjacências", "Dados de demonstração para organização comunitária."],
      ["Bom Pastor", "BPA", "Adjacências", "Dados de demonstração para relatórios."],
      ["Solar", "SOL", "Adjacências", "Dados de demonstração para visitas domiciliares."],
      ["Corte Grande", "COR", "Adjacências", "Dados de demonstração para listas físicas."]
    ].map(([nome, codigo, regiao, observacoes]) =>
      prisma.bairro.create({ data: { nome, codigo, regiao, observacoes } })
    )
  );

  const agentes = await Promise.all([
    prisma.agente.create({
      data: {
        nome: "Professor Rafael Toledo",
        telefone: cleanPhone("(21) 99999-0001"),
        bairroId: bairros[0].id
      }
    }),
    prisma.agente.create({
      data: {
        nome: "Equipe de Mobilização",
        telefone: cleanPhone("(21) 99999-0002"),
        bairroId: bairros[1].id
      }
    }),
    prisma.agente.create({
      data: {
        nome: "Agente Comunitário",
        telefone: cleanPhone("(21) 99999-0003"),
        bairroId: bairros[2].id
      }
    })
  ]);

  const moradoresData = [
    ["Morador Demonstração 01", "(21) 98888-0001", 0, 0, true, "Lixo/limpeza urbana", "Rua da Associação", "Convite enviado"],
    ["Moradora Demonstração 02", "(21) 98888-0002", 0, 0, true, "Iluminação pública", "Próximo à praça", "Entrou no grupo"],
    ["Morador Demonstração 03", "(21) 98888-0003", 1, 1, false, "Saúde", "Rua Principal", "Não quer participar"],
    ["Moradora Demonstração 04", "(21) 98888-0004", 1, 1, true, "Segurança", "Perto do campo", "Não chamado"],
    ["Morador Demonstração 05", "(21) 98888-0005", 2, 2, true, "Obra/infraestrutura", "Travessa 2", "Não respondeu"],
    ["Moradora Demonstração 06", "(21) 98888-0006", 3, 2, false, "Assistência social", "Rua do Posto", "Não chamado"],
    ["Morador Demonstração 07", "(21) 98888-0007", 4, 0, true, "Esporte/lazer/cultura", "Quadra comunitária", "Convite enviado"],
    ["Moradora Demonstração 08", "(21) 98888-0008", 5, 1, true, "Outro", "Entrada do bairro", "Número inválido"],
    ["Morador Demonstração 09", "(21) 98888-0009", 0, 0, true, "Saúde", "Rua Nova", "Não chamado"],
    ["Moradora Demonstração 10", "(21) 98888-0010", 2, 2, false, "Lixo/limpeza urbana", "Ponto final", "Não chamado"]
  ] as const;

  const moradores = await Promise.all(
    moradoresData.map(([nomeCompleto, whatsappDigitado, bairroIndex, agenteIndex, autorizaGrupo, demandaPrincipal, ruaReferencia, statusContato]) =>
      prisma.morador.create({
        data: {
          nomeCompleto,
          whatsappDigitado,
          whatsappLimpo: cleanPhone(whatsappDigitado),
          bairroId: bairros[bairroIndex].id,
          agenteId: agentes[agenteIndex].id,
          autorizaGrupo,
          demandaPrincipal,
          ruaReferencia,
          observacao: "Registro de demonstração. Substitua por dados reais apenas com consentimento.",
          statusContato,
          origemCadastro: "online",
          sincronizado: true
        }
      })
    )
  );

  const demandas = [
    ["Lixo/limpeza urbana", "Acúmulo de lixo em ponto de passagem.", "Alta", 0, 0],
    ["Obra/infraestrutura", "Rua com buracos e dificuldade de circulação.", "Alta", 2, 4],
    ["Iluminação pública", "Postes apagados em trecho movimentado.", "Média", 0, 1],
    ["Saúde", "Moradores pedem apoio para atendimento básico.", "Média", 1, 2],
    ["Segurança", "Pedido de mais presença preventiva no território.", "Média", 1, 3],
    ["Esporte/lazer/cultura", "Solicitação de atividades para jovens.", "Baixa", 4, 6],
    ["Assistência social", "Famílias pedem orientação sobre benefícios.", "Alta", 3, 5],
    ["Outro", "Demanda comunitária para avaliação da liderança.", "Baixa", 5, 7]
  ] as const;

  await Promise.all(
    demandas.map(([categoria, descricao, prioridade, bairroIndex, moradorIndex]) =>
      prisma.demanda.create({
        data: {
          categoria,
          descricao,
          prioridade,
          status: "Aberta",
          bairroId: bairros[bairroIndex].id,
          moradorId: moradores[moradorIndex].id
        }
      })
    )
  );

  await Promise.all([
    prisma.listaFisica.create({ data: { codigo: "LUZ-LF-001", bairroId: bairros[0].id, agenteId: agentes[0].id, dataColeta: new Date("2026-06-20"), statusConferencia: "em campo" } }),
    prisma.listaFisica.create({ data: { codigo: "AGRO-LF-001", bairroId: bairros[1].id, agenteId: agentes[1].id, dataColeta: new Date("2026-06-21"), statusConferencia: "recolhida" } }),
    prisma.listaFisica.create({ data: { codigo: "CRIS-LF-001", bairroId: bairros[2].id, agenteId: agentes[2].id, dataColeta: new Date("2026-06-22"), statusConferencia: "conferida" } })
  ]);

  await prisma.configuracao.create({
    data: {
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
      modoUso: "local/offline"
    }
  });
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
