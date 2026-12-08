# Como adicionar uma página ou sistema novo

## 1. Crie o HTML

O jeito mais rápido é copiar a página existente mais parecida (por exemplo `dark-totem-daily.html`
para um sistema, ou `sanctum-of-fire-ice.html` para uma hunt) e trocar o conteúdo dentro de
`<main>`.

Para começar do zero, use este esqueleto. Os blocos `build:` podem ficar vazios: o build os preenche.

```html
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<!-- build:head -->
<!-- /build:head -->
    <title>Meu Sistema | Avalorium OT Wiki</title>
    <meta name="description" content="Uma frase que resume a página (aparece no Google e no Discord).">
    <!-- opcional: imagem do card ao compartilhar o link -->
    <meta name="build:og-image" content="assets/media/meu-sistema/capa.png">
    <!-- opcional: CSS só desta página -->
    <link rel="stylesheet" href="assets/css/pages/meu-sistema.css">
</head>
<body class="layout-standard">
<!-- build:header -->
<!-- /build:header -->
<main class="wiki-main" id="conteudo">
<!-- build:breadcrumbs -->
<!-- /build:breadcrumbs -->

    <!-- conteúdo da página -->

</main>
<!-- build:footer -->
<!-- /build:footer -->
<!-- opcional: JS só desta página -->
<script src="assets/js/pages/meu-sistema.js"></script>
</body>
</html>
```

Salve o arquivo na raiz do projeto, com nome em minúsculas e hífens (`meu-sistema.html`).
Imagens vão em `assets/media/meu-sistema/`.

## 2. Cadastre no `assets/js/data/pages.js`

Adicione uma entrada na seção certa (`sistemas`, `server-info`, `hunts` ou `scripts`):

```js
{
    "url": "meu-sistema.html",
    "title": "Meu Sistema",
    "summary": "Frase curta para o card da home",
    "description": "Resumo de uma frase para a busca e a paleta Ctrl+K.",
    "image": "assets/media/meu-sistema/icone.gif",
    "keywords": "termos extras sem acento que as pessoas podem buscar",
    "badge": "novo"
}
```

- `summary` aparece no card da home: curto (até ~45 caracteres) e sem repetir o título.
- `badge` é opcional (`"novo"` ou `"atualizado"`): destaca o item no menu e na home. Remova depois
  de algumas semanas.
- `meta` é opcional e substitui o resumo nas listas (usado nas hunts: `"Level 800 · Hazard 10"`).
- A ordem dentro da seção é a ordem do menu, da home e do "anterior/próximo" no fim das páginas.

Só com isso a página já aparece no menu, no drawer do celular, na home, na busca, na paleta
Ctrl+K, nos breadcrumbs e na navegação anterior/próximo.

## 3. Rode o build e confira

```bash
npm run dev     # abre em http://localhost:5173 e reconstrói sozinho
npm run check   # antes de enviar: valida links, imagens e o build
```

Se o ícone (`image`) for um GIF ou PNG grande, rode `npm run media` para gerar a miniatura WebP
usada na home e no menu. O GIF original continua sendo usado dentro da página.

## Componentes prontos para o conteúdo

Estas classes e atributos já funcionam em qualquer página, sem CSS ou JS extra:

| Recurso | Como usar |
|---|---|
| Filtro de lista/tabela | `<input data-filter-input>` + container `data-filter-scope` com itens `data-filter-row` |
| Ampliar imagem | `data-image-lightbox` na imagem ou no link |
| Lista de comandos copiáveis | `<div data-command-list>` com `<li>!comando - descrição</li>` |
| Tabela larga com indicador de rolagem | automático para toda `<table>` dentro do conteúdo |
| Índice da página com destaque da seção atual | `<nav class="cv-section-nav">` com links `#id` |
| Carrossel | atributos `data-carousel-*` (veja `golden-raid-event.html`) |

Cada `<h2 id="...">` e `<h3 id="...">` recebe automaticamente um botão de link (#) que copia o
endereço da seção.
