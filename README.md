# Blog Roney Nemer — Pré-candidato

Site institucional moderno para a pré-candidatura de **Roney Nemer** (Distrito Federal), com foco em performance, SEO, acessibilidade (WCAG 2.1 AA) e migração do WordPress legado.

## Stack

- **Next.js 16** (App Router, SSG)
- **TypeScript** + **Tailwind CSS 4**
- Redirects **301** configurados em `next.config.ts`
- **Sitemap** e **robots.txt** automáticos
- JSON-LD: Organization, Article, BreadcrumbList

## Desenvolvimento

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

## Build e deploy

```bash
npm run build
npm start
```

Recomendado: **Vercel** ou hospedagem Node com HTTPS (Cloudflare na frente para CDN + WAF).

Defina `NEXT_PUBLIC_SITE_URL` com o domínio final antes do go-live.

## Estrutura de páginas

| Rota | Descrição |
|------|-----------|
| `/` | Home com hero, destaques e grade de notícias |
| `/sobre` | Perfil e mandato participativo |
| `/noticias` | Listagem (16 artigos migrados) |
| `/noticias/[slug]` | Post individual |
| `/leis`, `/indicacoes`, `/projetos-de-lei`, `/obras` | Páginas institucionais |
| `/contato` | Formulário + dados |
| `/privacidade` | LGPD |

## Migração SEO (checklist)

- [x] 10 páginas estáticas recriadas
- [x] 16 posts em `/noticias/[slug]`
- [x] Taxonomia unificada em categorias no código
- [x] ~29 redirects 301 em `src/lib/redirects.ts`
- [ ] Substituir placeholders de imagem por fotos reais (WebP/AVIF em `/public/images`)
- [ ] Atualizar e-mail, telefone e redes em `src/lib/site.ts`
- [ ] Configurar GA4/GTM após consentimento de cookies
- [ ] Enviar sitemap ao Google Search Console após deploy
- [ ] Testar Lighthouse (LCP, CLS, A11y)

## Obras (Secretaria de Obras GDF)

```bash
node scripts/parse-obras.mjs
```

## Indicações parlamentares

```bash
node scripts/parse-indicacoes.mjs
```

Converte `scripts/indicacoes-raw.txt` em `src/data/indicacoes.json` (834 indicações, 2003–2013).

## Importar posts do site antigo

```bash
node scripts/import-from-wordpress.mjs
```

Baixa os 16 artigos de `roneynemer.com.br` (texto completo, datas reais, imagens HTTPS) para `src/data/posts-imported.json`.

## E-mail (contato e newsletter)

1. Crie conta em [resend.com](https://resend.com) e verifique o domínio
2. Copie `.env.example` para `.env.local` e preencha:

```env
RESEND_API_KEY=re_...
EMAIL_FROM="Site Roney Nemer <contato@seudominio.com.br>"
EMAIL_TO=contato@roneynemer.com.br
```

Em desenvolvimento, sem `RESEND_API_KEY`, os envios são simulados no console do servidor (formulários respondem com sucesso).

## Personalização

- **Conteúdo dos posts:** `src/data/posts-imported.json` (ou rode o script de importação)
- **Páginas institucionais:** `src/lib/institutional.ts`
- **Configuração global:** `src/lib/site.ts`
- **Redirects legado:** `src/lib/redirects.ts`

## Imagens

Substitua os placeholders em `PostImage` por arquivos em `/public/images/{slug}.webp` com `next/image`, `width`/`height` ou `aspect-ratio` 16:9 e `srcset` nos breakpoints 320–1920px.

## Licença

Uso exclusivo da campanha / gabinete.
