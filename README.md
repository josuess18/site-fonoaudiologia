# Site Fonoaudiologia

Site institucional moderno e completo para profissional de fonoaudiologia, com painel administrativo para gerenciar todo o conteúdo dinâmico (agendamentos, depoimentos, serviços e textos).

## Stack

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS** + componentes shadcn-style (Radix)
- **Prisma** + **SQLite** (banco em arquivo único)
- **bcryptjs** + **jose** para autenticação JWT em cookie httpOnly
- **react-hook-form** + **zod** para validação
- **lucide-react** para ícones, **sonner** para toasts

## Como rodar

```bash
npm install
npx prisma migrate dev   # cria o banco e aplica as migrações
npx prisma db seed       # popula com dados de exemplo
npm run dev              # http://localhost:3000
```

Para produção:

```bash
npm run build
npm start
```

## Credenciais padrão (mude após primeiro login)

- **Email**: `admin@fonoaudiologia.com`
- **Senha**: `admin123`

Configure no arquivo `.env` antes do seed para personalizar.

## Variáveis de ambiente (.env)

```
DATABASE_URL="file:./dev.db"
JWT_SECRET="chave-de-pelo-menos-32-caracteres"
ADMIN_EMAIL="admin@fonoaudiologia.com"
ADMIN_PASSWORD="senha-segura"
ADMIN_NAME="Dra. Fonoaudióloga"
```

## Estrutura

```
src/
  app/
    (public)/             Páginas públicas: home, sobre, serviços, depoimentos, contato
    admin/
      login/              Tela de login
      (authed)/           Painel admin (protegido por middleware)
        page.tsx          Dashboard
        agendamentos/
        depoimentos/
        servicos/
        conteudo/
        perfil/
    api/                  Route handlers (REST)
      auth/login|logout|me|password
      services/[id]
      testimonials/[id]
      appointments/[id]
      content
  components/
    ui/                   Primitives (Button, Card, Dialog, Input, Tabs, ...)
    public/               Componentes do site público
    admin/                Componentes do painel
  lib/
    prisma.ts             Singleton do Prisma Client
    auth.ts               Hash, JWT, sessão
    validators.ts         Schemas zod
    content.ts            Helpers para SiteContent
    utils.ts              cn(), formatadores
  middleware.ts           Protege /admin/*
prisma/
  schema.prisma           Modelos: User, Service, Testimonial, Appointment, SiteContent
  seed.ts                 Popula admin + serviços + textos
```

## Funcionalidades

### Público
- **Home**: hero, sobre, serviços em destaque, depoimentos, CTA
- **Sobre**: biografia, formação, abordagem
- **Serviços**: grid completo com ícones e descrições
- **Depoimentos**: lista de aprovados + formulário público
- **Contato**: informações + formulário de agendamento

### Admin (/admin)
- **Dashboard**: estatísticas e últimos agendamentos
- **Agendamentos**: tabela com filtro por status, modal de detalhes, alterar status, anotações internas
- **Depoimentos**: aprovar/despublicar/excluir, abas pendentes/publicados
- **Serviços**: CRUD completo com seletor de ícones e ordenação
- **Conteúdo**: editor por seção (Geral, Home, Sobre, Contato) — todos os textos do site editáveis
- **Perfil**: alterar senha

## Scripts úteis

```bash
npm run dev              # Servidor de desenvolvimento
npm run build            # Build de produção
npm start                # Servidor de produção
npm run db:migrate       # Aplica migrações pendentes
npm run db:seed          # Popula dados iniciais
npm run db:reset         # Apaga e recria o banco (use com cuidado)
```

## Deploy

Para deploy em produção:

1. Provisione um banco PostgreSQL (Neon, Supabase, Railway, etc.)
2. Em `prisma/schema.prisma`, troque o provider para `postgresql`
3. Atualize `DATABASE_URL` no ambiente
4. Rode `npx prisma migrate deploy`
5. Faça deploy do Next.js (Vercel é a opção mais simples)
6. **Importante**: gere um `JWT_SECRET` forte e único em produção
7. Após o primeiro login, troque a senha padrão pelo painel `/admin/perfil`

## Segurança

- Senhas são armazenadas com hash bcrypt
- JWT em cookie `httpOnly`, `sameSite=lax`, `secure` em produção
- Middleware protege todas as rotas `/admin/*`
- Todas as rotas API mutáveis verificam sessão antes de operar
- Validação de entrada com zod em todas as rotas
