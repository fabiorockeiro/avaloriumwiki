# Arquitetura

## Visão geral

```
assets/js/data/pages.js ─┐
src/config/*.mjs ────────┼─► scripts/build.mjs ─► blocos <!-- build:* --> em cada *.html
src/templates/layout.mjs ┘                    ├─► assets/css/wiki.css  (de src/styles/*.css)
                                              └─► assets/js/wiki.js    (de src/scripts/*.js)
```

O GitHub Pages serve a raiz do repositório como está. O build roda localmente (`npm run build`
ou `npm run dev`) e o resultado é commitado; a Action **Check** só confere se ele está em dia.

## Fonte única de páginas: `assets/js/data/pages.js`

Define `window.AVALORIUM_WIKI.sections`. Cada seção tem `id`, `title`, `icon`, `description`,
`pages` e, opcionalmente, `overview` (página-índice da seção, como `hunts-custom.html`).

É lido em dois momentos:

- **No build** (`scripts/lib/wiki-data.mjs`): gera menu, drawer, breadcrumbs, anterior/próximo,
  rodapé e as seções da home já no HTML, o que funciona sem JavaScript e ajuda o Google.
- **No navegador**: alimenta a busca (`search.html`), a paleta Ctrl+K e a página 404.

## Blocos gerados nos HTMLs

| Marcador | Conteúdo | Gerado por |
|---|---|---|
| `build:head` | meta tags, canonical, Open Graph, favicon, fontes, CSS versionado | `head()` |
| `build:header` | link "pular para o conteúdo", cabeçalho, menu, drawer, abertura de `.wiki-shell` | `header()` |
| `build:breadcrumbs` | Início / Seção / Página | `breadcrumbs()` |
| `build:footer` | anterior/próximo, rodapé, scripts globais versionados | `footer()` |
| `build:home` | grade de sistemas e listas da home (só `index.html`) | `homeSections()` |

Tudo fora desses blocos é conteúdo da página e o build não toca. O `?v=` dos arquivos é um hash
do conteúdo: muda sozinho quando o arquivo muda, e o navegador nunca usa versão velha.

## CSS (`src/styles/` → `assets/css/wiki.css`)

Os módulos são concatenados em ordem numérica:

| Faixa | Conteúdo |
|---|---|
| `01–02` | tokens (cores, espaçamentos, chanfro) e base (tipografia, links, `code`) |
| `10–19` | cabeçalho e menu, layout e breadcrumbs, hero, títulos, Fenrir, componentes, tabelas, rodapé |
| `21–25` | responsivo, recursos de página (voltar ao topo, toasts, âncoras), paleta Ctrl+K, home |
| `30` | `@layer legacy`: regras do tema antigo ainda usadas por páginas de conteúdo. Fica numa camada de prioridade baixa, então qualquer regra nova vence sem `!important` |
| `42` | janela do changelog |
| `50` | ajustes de consistência entre páginas antigas |
| `60` | conteúdo: lista de comandos, busca, filtros, 404, transições entre páginas |

Estilos exclusivos de uma página ficam em `assets/css/pages/<pagina>.css`, carregados só nela.

## JavaScript (`src/scripts/` → `assets/js/wiki.js`)

Os módulos são concatenados dentro de uma única função (escopo compartilhado, nada vaza para
`window` sem querer). O build injeta `ICON_DATA` (ícones de `src/config/icons.mjs`) e `THUMBS`.

| Módulo | Responsabilidade |
|---|---|
| `00-core` | utilitários (`$`, `$$`, `icon`, `store`, `toast`), `allPages`, redirecionamentos antigos |
| `10-header` | cabeçalho ao rolar, menus suspensos, drawer do celular |
| `20-online-count` | contador de jogadores online (`assets/data/online-count.json`) |
| `30-changelog` | janela de atualizações do Discord e o ponto de "não lido" |
| `40-command-palette` | paleta Ctrl+K / "/", histórico de páginas vistas, `window.AvaloriumSearch` |
| `50-page-ui` | progresso de leitura, voltar ao topo, índice ativo, âncoras de títulos, links externos |
| `60-content-widgets` | filtros, lightbox, lista de comandos, seções recolhíveis, carrossel |
| `70-home` | destaque da última atualização e contagem de guias na home |

Scripts exclusivos de uma página ficam em `assets/js/pages/<pagina>.js`.

`localStorage` usa sempre o prefixo `avalorium-` (via `store`).

## Automação

| Arquivo | O que faz |
|---|---|
| `.github/workflows/check.yml` | a cada push/PR: `build --check` e validação |
| `.github/workflows/update-changelog.yml` | de hora em hora: lê o canal do Discord e grava `assets/data/changelog.json` |
| `.github/workflows/update-online-count.yml` | a cada 5 min: grava `assets/data/online-count.json` |
| `scripts/optimize-media.mjs` | WebP da marca e do fundo, miniaturas 128px em `assets/media/thumbs/` |
| `scripts/serve.mjs` | servidor local com build automático e live reload |
| `scripts/validate-wiki.mjs` | referências locais, páginas do `pages.js`, `<title>`, ids duplicados |

## Compatibilidade

- As URLs das páginas não mudaram (todas na raiz).
- Páginas antigas que foram fundidas em outras redirecionam via `legacyRedirects`
  (`src/config/site.mjs`).
- As páginas de itens e colecionáveis (`ammo.html`, `mounts.html`, …) existem mas não estão no
  `pages.js`. A validação lista quais são; para publicá-las, basta cadastrá-las.
