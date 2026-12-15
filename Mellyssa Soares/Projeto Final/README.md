# Loja de Cookies

Projeto de desenvolvimento web para consultar um cardápio de cookies e registrar pedidos. A loja usa uma identidade rosa e vinho e reúne seis sabores. Pistache e Ferrero Rocher aparecem como edições limitadas.

## Funcionalidades

- Cardápio com fotos e destaque para os itens limitados da API.
- Cookies pequenos por R$ 7,90 e grandes por R$ 14,50. O pedido mostra o total conforme o tamanho e a quantidade escolhidos.
- Formulário com validação de nome do cliente, tamanho e quantidade. Após a criação, o site abre a lista de pedidos com a confirmação.
- Consulta, atualização de status e exclusão de pedidos, com indicadores de carregamento e avisos de sucesso ou erro.

## Arquitetura e decisões técnicas

- O frontend em `tburguer/src` usa Vue 3 com Options API. As telas ficam em `views`, a navegação usa Vue Router e a interface mantém os componentes e as classes do Bootstrap.
- Os componentes de alerta e carregamento são usados em várias telas para manter as mensagens e os indicadores consistentes.
- O json-server usa `tburguer/banco_mock/db.json` para servir `/menu`, `/tamanhos`, `/status_pedido` e `/pedidos`. Os preços são armazenados em centavos para calcular os totais com números inteiros.
- A variável `VUE_APP_API_BASE_URL` permite usar a mesma aplicação localmente e com uma API publicada. O arquivo `vercel.json` direciona as rotas do Vue Router ao frontend.

## Execução local

Com Node.js e npm instalados, execute no primeiro terminal:

```sh
cd tburguer
npm ci
npm run bancojson
```

Em outro terminal, execute:

```sh
cd tburguer
npm run serve
```

Abra a URL exibida pelo terminal do Vue CLI. A API local usa `http://localhost:3000`.

## Publicação

- [Site publicado na Vercel](https://dw2026-tburguer-psi.vercel.app/)
- [API pública no Render](https://loja-de-cookies-api.onrender.com/menu) (rota do cardápio)
