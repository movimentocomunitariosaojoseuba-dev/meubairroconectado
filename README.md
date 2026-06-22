# Bairro Conectado IA

Aplicativo comunitário mobile-first para cadastro de moradores, demandas, listas físicas, convite para grupo de WhatsApp, uso offline/online e relatórios simples.

O foco é uso em campo: equipe com celular na mão, botões grandes, telas simples, navegação inferior, cadastro rápido e salvamento offline quando a internet cair.

## Ponto Mais Importante

`localhost`, `127.0.0.1` e IP de rede local só servem para teste no computador ou na mesma rede Wi-Fi.

Para a equipe andando na rua acessar pelo celular, o app precisa estar publicado na internet com HTTPS. Depois de publicado, cada pessoa abre a URL pública no celular e instala como PWA pela opção “Adicionar à tela inicial”.

Sem publicação online, não existe uma forma segura e estável de vários celulares na rua acessarem o computador local.

## Publicação Gratuita Recomendada

Use:

- **Vercel** para publicar o app.
- **Neon Postgres** para o banco de dados gratuito.

O projeto já está preparado para esse caminho com:

- Prisma configurado para Postgres.
- `vercel.json`.
- script `npm run build:vercel`.
- `.env.production.example`.

Veja o passo a passo em:

```text
DEPLOY-GRATUITO.md
```

## Caminhos De Uso

### 1. Teste no computador

Use enquanto desenvolve:

```bash
npm run dev
```

Acesse:

```text
http://localhost:3000
```

### 2. Teste na mesma rede Wi-Fi

Use para demonstração com celulares perto do computador:

```bash
npm run dev:lan
```

No celular, abra:

```text
http://IP-DO-COMPUTADOR:3000
```

Exemplo:

```text
http://192.168.0.25:3000
```

No app, abra **Mais > Acesso da Equipe** para ver QR Code de acesso local.

### 3. Uso real na rua

Publique o app online. Exemplos de caminhos:

- VPS ou servidor próprio com Docker.
- Render, Railway ou hospedagem Node.js com disco persistente.
- Vercel para interface, mas com banco online recomendado.
- Túnel temporário como ngrok ou Cloudflare Tunnel apenas para teste rápido.

Depois configure:

```env
NEXT_PUBLIC_APP_URL="https://sua-url-publica.com"
DATABASE_URL="sua-url-de-banco"
```

A equipe abre essa URL pública no celular, instala como PWA e usa em campo.

## PWA Ou APK?

O caminho mais rápido e prático é PWA:

1. Publica o app em HTTPS.
2. Abre no navegador do celular.
3. Toca em “Adicionar à tela inicial”.
4. O app fica com ícone, abre em tela cheia e funciona offline para cadastro.

Um APK também é possível no futuro usando Capacitor ou TWA, mas ele não elimina a necessidade de servidor online para sincronização entre vários celulares.

## Tecnologias

- Next.js
- TypeScript
- Tailwind CSS
- Prisma
- SQLite local
- PWA com service worker
- IndexedDB para fila offline no aparelho

## Instalar

```bash
npm install
```

## Configurar Ambiente

Copie `.env.example` para `.env` e ajuste:

```env
DATABASE_URL="file:./dev.db"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

Para produção, use `.env.production.example` como referência.

## Gerar Banco E Dados De Exemplo

```bash
npm run prisma:migrate -- --name init
npm run seed
```

Dados de exemplo incluem Bairro da Luz, Agroceres, Cristal, Bom Pastor, Solar, Corte Grande e agentes de demonstração.

## Instalar Como Aplicativo No Celular

No Android ou iPhone:

1. Abra a URL publicada do app.
2. Toque no menu do navegador.
3. Escolha “Adicionar à tela inicial” ou “Instalar app”.
4. Abra pelo ícone criado.

Para funcionar bem como instalável, use uma URL com HTTPS.

## Uso Offline

Quando estiver offline, o app mostra:

```text
Offline - dados serão salvos no aparelho
```

Cadastros offline são salvos no IndexedDB do navegador do aparelho e aparecem em **Pendências**.

Quando a internet voltar:

1. Abra **Pendências**.
2. Toque em **Sincronizar agora**.
3. Registros enviados somem da fila local.

Também é possível exportar pendências em CSV e JSON para evitar perda de dados.

Limitação: o modo offline salva dados no aparelho usado. Se limpar dados do navegador, trocar de aparelho ou desinstalar sem sincronizar/exportar, os dados locais podem ser perdidos.

## WhatsApp E Grupo

O link oficial configurado no seed é:

```text
https://chat.whatsapp.com/ChxTwQeg9ws3Ih19EpEcPI?mode=gi_t
```

A tela **WhatsApp** mostra:

- nome do grupo;
- link do grupo;
- QR Code;
- copiar link;
- abrir grupo;
- baixar QR Code;
- copiar mensagem de convite;
- baixar contato `.vcf` da organização.

No detalhe do morador, o botão **Enviar convite do grupo** só aparece quando:

- o morador autorizou grupo;
- o telefone é válido;
- o link do grupo está configurado.

O app não faz envio automático em massa. Ele apenas abre links individuais do WhatsApp.

## Página Pública Do Grupo

A rota pública:

```text
/entrar-no-grupo
```

mostra o nome do grupo, texto de consentimento, QR Code, botão para entrar no grupo e botão para chamar a organização.

## Docker Para Publicar Em Servidor

Build:

```bash
docker build -t bairro-conectado-ia .
```

Rodar:

```bash
docker run -p 3000:3000 \
  -e DATABASE_URL="file:./dev.db" \
  -e NEXT_PUBLIC_APP_URL="https://sua-url-publica.com" \
  bairro-conectado-ia
```

Com Docker Compose:

```bash
docker compose up -d --build
```

Para uso real com muitos celulares, prefira banco online e backup automático.

## Scripts

```bash
npm run dev
npm run dev:lan
npm run build
npm run start
npm run seed
npm run prisma:migrate
npm run prisma:studio
```

## Próximos Passos Recomendados

- Publicar uma versão online com HTTPS.
- Configurar banco online para múltiplos celulares.
- Criar autenticação simples para equipe.
- Criar empacotamento APK com Capacitor ou TWA se for necessário instalar fora do navegador.
- Adicionar backup automático dos dados.
