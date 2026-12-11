# TechStore

Loja virtual responsiva de produtos de tecnologia adaptada a partir do projeto Vue do repositório `fernandodx/DW2026`.

## Objetivo e justificativa

O objetivo é apresentar notebooks, componentes, periféricos e acessórios com pesquisa, filtros, carrinho e pedidos. Vue foi reutilizado da base original por já fornecer SPA, Router e organização de componentes. A API própria utiliza Express e SQLite para persistência independente dos dados.

## Funcionalidades

- Catálogo de produtos e produtos em oferta.
- Produtos com `tipo: "limitado"` recebem dinamicamente a etiqueta **OFERTA LIMITADA**.
- Pesquisa por nome, filtro por categoria e faixa de preço.
- Carrinho com quantidade, subtotal, total, remoção e persistência no `localStorage`.
- Cadastro de pedido com nome do cliente obrigatório.
- Consulta, edição de status e exclusão de pedidos.
- Alertas centralizados de sucesso, erro, aviso e informação.
- Loading em operações de consulta, criação, atualização e exclusão.
- Layout responsivo.

## Tecnologias

- Vue.js 3
- Vue Router
- Bootstrap Icons
- SQLite
- Express
- JavaScript
- localStorage

## Estrutura

```text
src/
  components/  Alertas e cards de produto
  views/       Catálogo, carrinho e pedidos
  router/      Rotas da aplicação
  store/       Estado centralizado do carrinho e alertas
database/      Inicialização e banco SQLite
banco_mock/    Dados iniciais usados para popular o SQLite
server.js      Servidor publicável da API
```

## Banco de dados

O banco SQLite possui tabelas `produtos` e `pedidos`. A coleção `produtos` contém `id`, `nome`, `descricao`, `preco`, `categoria`, `imagem`, `estoque`, `promocao` e `tipo`.

`tipo: "limitado"` é usado dinamicamente para diferenciar produtos limitados.

Os pedidos contêm `id`, `cliente`, `produtos`, `quantidade`, `valorTotal`, `data` e `status`.

## Endpoints

- `GET /produtos`
- `GET /pedidos`
- `POST /pedidos`
- `PUT/PATCH /pedidos/:id`
- `DELETE /pedidos/:id`

## Alertas e validação

`AlertComponent.vue` centraliza sucesso, erro, aviso e informação com ícones, cores, fechamento manual e temporização automática.

Os campos obrigatórios são destacados visualmente. O carrinho exige nome do cliente. A edição exige status válido. A operação é bloqueada antes da requisição.

## Loading

O catálogo possui loading durante o GET de produtos. O carrinho desabilita o botão de finalização durante o POST. Pedidos exibem loading na consulta e desabilitam atualização/exclusão durante PATCH e DELETE.

## Execução local

```bash
npm install
npm run bancojson
npm run serve
npm run build
```

- Aplicação: `http://localhost:8080`
- API local: `http://localhost:3000`

## Publicação

### Frontend

O projeto inclui `vercel.json` para compatibilidade das rotas SPA.

Na Vercel, configure:

```text
Install Command: npm install
Build Command: npm run build
Output Directory: dist
Environment Variable: VUE_APP_API_BASE_URL=<URL pública da API>
```

### API

`server.js` executa a API própria com Express e SQLite em um serviço Node contínuo. `database/init.js` cria o banco e importa os dados iniciais. `render.yaml` fornece uma configuração inicial para o Render.

Na hospedagem da API:

```text
Build Command: npm install
Start Command: npm run api
```

Teste os endpoints públicos antes de informar a URL no frontend.

## Links de publicação

- Site Vercel: https://techstorepg.vercel.app
- API publicada: https://techstorepg.vercel.app/api

Capturas de tela: podem ser adicionadas após a publicação.

## Pull Request

Resumo sugerido:

- Tema completo convertido para TechStore.
- Catálogo, categorias, filtros e pesquisa adaptados.
- Produtos limitados identificados dinamicamente por `tipo`.
- Carrinho persistente e pedidos integrados ao SQLite.
- CRUD de pedidos com loading, validação e alertas centralizados.
- Configuração preparada para Vercel e Render.
