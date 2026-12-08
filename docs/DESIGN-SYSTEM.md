# Avalorium Codex — sistema visual premium

## Conceito

A nova direção transforma a wiki em um **arquivo arcano de alta fantasia com precisão técnica**. O conteúdo do jogo continua sendo o protagonista, mas agora vive em uma interface editorial, densa e deliberada — não em uma coleção genérica de caixas arredondadas.

Três ideias orientam a linguagem:

1. **Codex:** tipografia Cinzel, títulos monumentais, dourado e ritmo de publicação editorial.
2. **Interface de RPG:** recortes diagonais, trilhos luminosos, ícones de itens e cores elementais.
3. **Arquivo técnico:** grid sutil, microtipografia em caixa alta, índices, diretórios e tabelas precisas.

## Princípios

- Cantos retos ou chanfrados; círculos ficam restritos a indicadores naturalmente circulares.
- Poucas superfícies, com hierarquia criada por luz, contraste, recortes e espaçamento.
- Azul-ciano representa energia e interação; dourado representa autoridade e navegação.
- Os GIFs e PNGs do jogo recebem molduras discretas e sombra própria, sem competir com o conteúdo.
- Animações são curtas e funcionais. `prefers-reduced-motion` desativa movimento não essencial.

## Tokens principais

| Token | Valor | Uso |
|---|---|---|
| Fundo | `#05070d` | Base noturna |
| Superfície | `#0d1320` | Conteúdo e painéis |
| Texto | `#f3f6fb` | Leitura principal |
| Ciano | `#43d9ff` | Energia, foco e progresso |
| Dourado | `#d7af61` | Navegação e prestígio |
| Dourado claro | `#ffe3a2` | Destaques importantes |
| Verde | `#68d7a0` | Estado online |
| Corte padrão | `--chamfer` com `--c: 18px` | Geometria dos painéis (`clip-path`) |

Os tokens ficam em `src/styles/01-tokens.css`. Use as variáveis (`--gold`, `--cyan`, `--line`,
`--surface`, `--ease-out`…) em vez de repetir valores.

## Tipografia

- **Cinzel:** marca, títulos, cards, seções e elementos de lore.
- **Inter:** navegação, descrições, tabelas e interface.
- Microtextos usam caixa alta e tracking amplo para criar sensação de arquivo técnico.

## Componentes

- **Cabeçalho:** barra translúcida com logo, busca (abre a paleta), jogadores online, redes e CTAs
  Download/Doar. Abaixo, o menu principal com painéis suspensos; o de Sistemas é um mega menu em
  três colunas. A seção atual fica marcada com um sublinhado ciano.
- **Paleta de comandos (Ctrl+K ou "/"):** busca instantânea com resultados da página atual,
  páginas vistas recentemente e navegação por teclado.
- **Atualizações:** botão com ponto azul quando há changelog novo; a janela nunca abre sozinha.
- **Breadcrumbs e anterior/próximo:** gerados pelo build a partir do `pages.js`.
- **Home:** hero com o Fenrir, indicadores ao vivo (online, guias, última atualização), grade de
  sistemas 5 × 4 com brilho por card e listas de guias com atalhos do servidor.
- **Lista de comandos:** cada comando é um chip que copia ao clicar, com toast de confirmação.
- **Toasts:** confirmações curtas no canto inferior (`toast(mensagem, ícone)` no JS).
- **Heroes:** composição panorâmica chanfrada, grid técnico e título em escala editorial.
- **Cards:** módulos recortados com acentos alternados, sem bordas arredondadas.
- **Seções:** título com índice visual, linha de progressão e ícone destacado.
- **Tabelas:** cabeçalho técnico, linhas densas e leitura horizontal preservada.
- **Hunts:** herdam o sistema base, mas mantêm a cor elemental de cada área.
- **Galerias e lightbox:** moldura escura, recortes diagonais e foco visível.
- **Mobile:** drawer com seções recolhíveis, busca e atalhos; conteúdo em uma coluna.
- **Progresso de leitura:** linha de 2px no topo que acompanha a página.
- **Âncoras de títulos:** botão "#" ao passar o mouse em cada título com `id`; copia o link.
- **Transição entre páginas:** `@view-transition` (Chrome/Edge), desligada com movimento reduzido.

## Fenrir guardião da página inicial

O personagem é deliberadamente dividido em duas camadas para permitir evolução visual sem recriar a arte inteira:

- `assets/media/brand/fenrir-guardian-clean-v2.png` (publicado como `fenrir-guardian.webp` via `npm run media`): raster estático com apenas o lobo e a pedra da testa. Não deve receber colar, pingente ou partículas incorporadas.
- `index.html` (`.fenrir-collar-magic`): SVG alinhado ao mesmo `viewBox` 1254 × 1254 do PNG. Desenha raios irregulares que envolvem o pescoço, ramificações elétricas conectadas à pedra e o pingente facetado.
- `.fenrir-ice-particles`: pequenos cristais e estrelas vetoriais com tempos e trajetórias independentes; aparecem, ascendem e desaparecem ao redor do colar.
- `src/styles/14-fenrir.css`: controla brilho, fluxo, pulsação e intensidade. O Fenrir permanece imóvel; somente energia e partículas são animadas.
- `prefers-reduced-motion`: interrompe o fluxo e remove as partículas não essenciais para usuários que solicitam movimento reduzido.

Ao alterar o PNG, preserve canvas, enquadramento e registro 1254 × 1254. Caso contrário, os paths do colar deixarão de coincidir com o pescoço.

## Arquivos responsáveis

- `src/styles/*.css`: tokens, componentes e responsividade (geram `assets/css/wiki.css`).
  `30-legacy-layer.css` guarda o tema anterior numa `@layer` de baixa prioridade.
- `src/config/icons.mjs`: todos os ícones SVG de interface, usados pelo build e pelo JS.
- Detalhes em [ARQUITETURA.md](ARQUITETURA.md).

## Regras para evolução

1. Não introduzir `border-radius` em painéis ou cards; use a geometria chanfrada existente.
2. Não criar uma nova cor sem vinculá-la a uma função ou tema elemental.
3. Não colar SVG de interface no HTML: adicione o ícone em `src/config/icons.mjs` e use `svgIcon()` / `icon()`.
4. Manter contraste, foco por teclado e alternativa a movimento.
5. Testar qualquer componente novo em 390px, 768px, 1024px e 1440px.
6. Preservar a legibilidade de tabelas extensas por rolagem horizontal, sem comprimir dados.
