# Procura de site

Estrutura inicial para desenvolver o site e publicar posteriormente na Vercel.

## Projetos

- GitHub: https://github.com/KumorizoraCd/Procura-de-site
- Vercel: https://vercel.com/cdi13/procura-de-site
- Supabase: https://supabase.com/dashboard/project/wtjoetjvrkkllxnckggk

## Estrutura

- `src/`: página inicial provisória, a substituir pelo site.
- `scripts/build.mjs`: build estático e exportação da configuração pública do Supabase.
- `supabase/migrations/`: futuras migrações do banco.
- `.env.example`: variáveis necessárias, sem credenciais privadas.
- `vercel.json`: build e controle de publicação.

## Desenvolvimento

Requer Node.js 24 e npm. Copie `.env.example` para `.env.local` e preencha a chave publishable do Supabase.

```sh
npm ci
npm run build
```

Alternativa sem npm, pois ainda não há dependências:

```sh
node --env-file=.env.local scripts/build.mjs
```

O build gera `dist/index.html` e `dist/config.json`. Este JSON contém apenas configuração pública; o acesso aos dados deve ser controlado por RLS.

## Publicação posterior

O projeto Vercel está conectado ao repositório. Deploys automáticos estão desativados em `vercel.json` enquanto o site é preparado.

Quando o site estiver pronto, altere `git.deploymentEnabled` para `true` e envie a alteração para `main`. A Vercel executará `npm ci` e `npm run build`, publicando `dist/`. As duas variáveis de Supabase já estão configuradas nos ambientes Development, Preview e Production.

Antes do lançamento, implementar as funcionalidades, definir tabelas e políticas, revisar a proteção de acesso da Vercel e configurar domínio e retornos de autenticação se necessários.

Não há site final, tabelas, autenticação ou domínio personalizado implementados nesta etapa.
