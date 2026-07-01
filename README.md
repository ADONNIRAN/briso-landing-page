# Brisô Lava & Seca Premium — Landing Page

Landing page para apresentação do serviço de lavanderia por assinatura e captação dos primeiros **Assinantes Fundadores**.

## Stack

- **Next.js 15** (App Router) + TypeScript
- **Tailwind CSS v4**
- **react-hook-form** + **zod** (validação de formulário)
- **Neon Serverless Postgres** (armazenamento dos leads)
- **lucide-react** (ícones)

## Como executar

```bash
# Instalar dependências
npm install

# Desenvolvimento
npm run dev

# Build de produção
npm run build

# Servidor de produção
npm start
```

Acesse [http://localhost:3000](http://localhost:3000).

## Estrutura

```
app/
  layout.tsx          # Layout raiz + metadata/SEO
  page.tsx            # Página principal
  globals.css         # Tema e estilos globais
  api/leads/route.ts  # API de cadastro de leads
components/           # Seções da landing page
lib/                  # Dados, conexão Postgres e schema zod
```

## Seções da landing page

1. **Hero** — Apresentação e CTA principal
2. **Como funciona** — Fluxo do serviço (coleta → lavagem → Brisô Box → QR Code)
3. **Benefícios** — Diferenciais e Brisô Club
4. **Brisô Box** — Destaque da caixa exclusiva
5. **Planos** — Mensal, Trimestral, Semestral e Fundador (50 vagas)
6. **Cobertura** — Rotas e janelas de horário
7. **Pré-assinatura** — Formulário de cadastro de Fundadores
8. **FAQ** — Perguntas frequentes
9. **Footer** — Contato WhatsApp

## API de leads

### `POST /api/leads`

Recebe o cadastro do formulário, valida com zod e salva na tabela `leads` do PostgreSQL.

### `GET /api/leads`

Retorna a contagem de leads cadastrados.

## Banco de dados PostgreSQL

A API de leads usa PostgreSQL via `@neondatabase/serverless`. Configure a variável `DATABASE_URL` localmente e na Vercel.

### 1. Variável de ambiente

Crie um arquivo `.env.local` na raiz do projeto:

```env
DATABASE_URL=postgresql://usuario:senha@host/neondb?sslmode=require
```

Na Vercel, adicione a mesma variável em:

`Project Settings` → `Environment Variables` → `DATABASE_URL`

### 2. Tabela `leads`

Rode este SQL no console do Neon, Vercel Postgres ou Supabase:

```sql
CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE IF NOT EXISTS leads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(100) NOT NULL,
  whatsapp VARCHAR(20) NOT NULL,
  neighborhood VARCHAR(100) NOT NULL,
  route VARCHAR(100) NOT NULL,
  plan VARCHAR(50) NOT NULL,
  attention VARCHAR(50),
  score VARCHAR(2),
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

## Produção (Vercel)

O projeto está pronto para deploy gratuito de demonstração na Vercel. Para o formulário funcionar em produção:

1. Crie um banco PostgreSQL gratuito (Neon, Vercel Postgres ou Supabase).
2. Rode o SQL da tabela `leads`.
3. Configure `DATABASE_URL` nas variáveis de ambiente da Vercel.
4. Faça o deploy.

## Contato

WhatsApp: **(81) 99584-7520**
