# Avalorium OT Wiki

Wiki estática do servidor [Avalorium OT](https://avaloriumot.com/), publicada pelo GitHub Pages
em <https://fabiorockeiro.github.io/avaloriumwiki/>.

O site continua sendo HTML, CSS e JavaScript puros, sem framework. Um build pequeno, sem
dependências, gera as partes repetidas (cabeçalho, menu, rodapé, home), junta os estilos e
scripts e versiona os arquivos para evitar cache velho.

## Começando

Requer Node.js 20 ou superior.

```bash
npm install      # só necessário para otimizar imagens (sharp)
npm run dev      # http://localhost:5173 com recarregamento automático
```

Com `npm run dev` aberto, qualquer alteração em `src/`, no `pages.js` ou nos HTMLs reconstrói a
wiki e atualiza o navegador sozinha.

| Comando | O que faz |
|---|---|
| `npm run dev` | Servidor local com build e live reload |
| `npm run build` | Gera `assets/css/wiki.css`, `assets/js/wiki.js` e atualiza os blocos dos HTMLs |
| `npm run check` | Confere se o build está em dia e valida links, imagens e páginas (roda no GitHub) |
| `npm run media` | Converte imagens grandes para WebP e cria miniaturas (`-- --force` refaz tudo) |

**Sempre rode `npm run build` antes de enviar para o GitHub.** O `npm run check` falha se você
esquecer.

## Onde fica cada coisa

```
*.html                    páginas (na raiz, para manter os links antigos)
404.html                  página de erro usada pelo GitHub Pages
assets/js/data/pages.js   lista única de páginas: menu, home, busca e paleta Ctrl+K
assets/css/pages/         estilo próprio de cada página
assets/js/pages/          script próprio de cada página
assets/media/             imagens e GIFs (brand/ = logo, favicon, capa de compartilhamento)
assets/data/              JSON atualizados pelas Actions (changelog e jogadores online)
assets/promo/packs/       popup promocional de pacotes da Store
src/styles/               CSS global, em módulos numerados (vira assets/css/wiki.css)
src/scripts/              JS global, em módulos numerados (vira assets/js/wiki.js)
src/templates/layout.mjs  cabeçalho, menu, breadcrumbs, rodapé e seções da home
src/config/               links do servidor, redes sociais e ícones SVG
scripts/                  build, servidor local, validação, mídia e automações
docs/                     documentação (veja docs/README.md)
```

Não edite à mão `assets/css/wiki.css`, `assets/js/wiki.js` nem o conteúdo entre os marcadores
`<!-- build:... -->` dos HTMLs: o build sobrescreve.

## Adicionando uma página ou sistema novo

Veja o passo a passo em [docs/NOVA-PAGINA.md](docs/NOVA-PAGINA.md). Em resumo: copie uma página
existente, troque o conteúdo, cadastre-a no `assets/js/data/pages.js` e rode `npm run build`.

## Changelog do Discord

O botão **Atualizações** abre as novidades do canal `#atualizações`. Um ponto azul indica que há
novidade ainda não vista. Os dados ficam em `assets/data/changelog.json`, atualizado a cada hora
pela Action **Update Discord changelog**.

Para funcionar, o repositório precisa do segredo `DISCORD_BOT_TOKEN`: um bot com as permissões
**View Channel** e **Read Message History** no canal e o **Message Content Intent** ativado.
Nunca coloque o token em arquivos da wiki.

## Popup de pacotes (Store)

O popup da home lê `assets/promo/packs/packs-data.js`. Ele só abre sozinho dentro do período
definido em `campaign.startsAt` / `campaign.endsAt`, no máximo uma vez por dia. Para uma nova
campanha, troque os pacotes e as datas nesse arquivo.

## Publicação

GitHub Pages → **Deploy from a branch** → `main` / `(root)`. O arquivo `.nojekyll` mantém as
pastas servidas como estão.
