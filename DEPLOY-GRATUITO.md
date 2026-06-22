# Deploy gratuito: Vercel + Neon

Este é o caminho recomendado para colocar o Bairro Conectado IA na rua sem pagar agora.

## 1. Criar banco grátis no Neon

1. Acesse `https://neon.tech`.
2. Crie uma conta.
3. Crie um projeto.
4. Copie a string de conexão Postgres.
5. Ela será parecida com:

```env
postgresql://usuario:senha@host.neon.tech/bairro_conectado?sslmode=require
```

Guarde esse valor. Ele será o `DATABASE_URL`.

## 2. Subir o código para GitHub

A Vercel precisa importar um repositório Git.

1. Crie um repositório no GitHub.
2. Envie este projeto para o repositório.
3. Volte para a tela `vercel.com/new`.
4. Clique em **Continue com GitHub**.
5. Selecione o repositório do Bairro Conectado IA.

## 3. Configurar variáveis na Vercel

Na tela de importação do projeto, adicione:

```env
DATABASE_URL=postgresql://...
NEXT_PUBLIC_APP_URL=https://seu-app.vercel.app
```

Se ainda não souber a URL final, use a URL que a Vercel gerar depois e atualize em **Settings > Environment Variables**.

## 4. Build

O projeto já possui `vercel.json` com:

```json
{
  "buildCommand": "npm run build:vercel"
}
```

Esse comando faz:

1. `prisma generate`
2. `prisma migrate deploy`
3. `next build`

## 5. Popular dados de exemplo

Depois do primeiro deploy, rode localmente apontando para o Neon:

```bash
npm run seed
```

Use a mesma `DATABASE_URL` do Neon no seu `.env`.

## 6. Instalar no celular

1. Abra a URL pública da Vercel no celular.
2. Toque no menu do navegador.
3. Escolha **Adicionar à tela inicial**.
4. O app ficará instalado como PWA.

## Observação importante

Vercel publica o app. Neon guarda o banco.

Não use SQLite em produção na Vercel, porque ele não é adequado para vários celulares cadastrando moradores ao mesmo tempo.
