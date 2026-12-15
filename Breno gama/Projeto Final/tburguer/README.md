# T-Gelato — Gelateria Artesanal

## 1. Nome e Descrição do Sistema

**T-Gelato** é uma aplicação web SPA (Single Page Application) para pedidos de uma gelateria artesanal, desenvolvida como evolução completa do projeto base `T-Burguer` para a Avaliação Final da disciplina de Desenvolvimento Web.

A aplicação permite visualizar o cardápio de gelatos clássicos, especiais, sorbets veganos e edições limitadas, personalizar pedidos com recipiente/casquinha, coberturas, bebidas e observações, além de acompanhar, atualizar o status e excluir pedidos em tempo real junto à API.

---

## 2. Objetivo da Aplicação

Oferecer uma experiência digital completa, intuitiva e responsiva para clientes e atendentes de uma gelateria artesanal, aplicando na prática os conceitos de componentização em Vue 3, roteamento SPA com Vue Router 4, consumo de API REST com Fetch API, validação de formulários, feedback visual de carregamento/alertas e preparação para deploy em produção.

---

## 3. Funcionalidades Implementadas

- **Cardápio dinâmico (`/`):** listagem de gelatos consultada no endpoint `/menu`, com filtro por categorias (`Todos`, `Edição Limitada`, `Clássicos`, `Especiais`, `Sorbet (Vegano)`).
- **Destaque real para Edições Limitadas:** itens retornados em `menu.limitado` ou marcados com `limitado: true` pela API recebem destaque visual exclusivo (borda dourada/framboesa, selo `Edição Limitada` e botão diferenciado), sem destacar itens regulares.
- **Personalização do pedido (`/config-pedido`):**
  - Seleção obrigatória de **Nome do Cliente** e **Recipiente / Casquinha** (com exibição de custo adicional quando houver).
  - Seleção opcional de **Coberturas e Toppings**, **Bebidas & Cafés** e **Observações**.
  - Cálculo em tempo real do **Total Estimado do Pedido**.
  - Validação antes do envio com indicação clara dos campos obrigatórios e alerta dinâmico em caso de pendências.
  - Redirecionamento automático para `/pedidos` somente após confirmação de sucesso (`POST /pedidos`).
- **Gerenciamento de pedidos (`/pedidos`):**
  - Listagem completa dos pedidos com cliente, sabor, recipiente, adicionais, observações e total.
  - Atualização de status (`PATCH /pedidos/:id`) com notificação imediata.
  - Exclusão de pedidos (`DELETE /pedidos/:id`) com remoção da listagem e notificação.
- **Usabilidade e resiliência:**
  - Indicador de carregamento (`LoadingComponent`) vinculado ao estado real das requisições HTTP.
  - Componente reutilizável de alerta dinâmico (`AlertMessageComponent`) com 4 tipos visuais distintos (`success`, `info`, `warning`, `error`).

---

## 4. Tecnologias Utilizadas

- **JavaScript (ES6+)**
- **Vue.js 3** (`^3.2.13`)
- **Vue Router 4** (`^4.0.3`)
- **Vue CLI 5** (`~5.0.0`) e **Babel**
- **Bootstrap 5.3.8** e **Bootstrap Icons 1.13.1** (via CDN)
- **Fetch API** nativa do navegador
- **JSON Server** (`^0.17.4`) para API REST mockada
- **Node.js** e **npm**

---

## 5. Arquitetura do Sistema

A aplicação segue o modelo **SPA (Client-Server desacoplado)**:

```text
[ Navegador / Vue 3 SPA (porta 8080) ]
          │
          │ HTTP / JSON (Fetch API via src/services/api.js)
          ▼
[ API REST JSON Server (porta 3000 local / URL pública em produção) ]
          │
          ▼
[ Persistência em banco_mock/db.json ]
```

- **Camada de apresentação:** Views (`src/views`) e componentes reutilizáveis (`src/components`).
- **Camada de comunicação HTTP:** `src/services/api.js`, centralizando `VUE_APP_API_BASE_URL`, cabeçalhos JSON e tratamento uniforme de erros de rede e HTTP.
- **Camada de notificações:** `src/services/alertStore.js` integrada ao `AlertMessageComponent.vue` para exibir alertas dentro dos formulários e entre navegações de rotas.

---

## 6. Organização das Pastas

```text
tburguer/
├── banco_mock/
│   ├── db.json                  # Dados da gelateria (menu, recipientes, opcionais, pedidos, status)
│   └── server.js                # Servidor Node/JSON Server pronto para hospedagem externa (CORS + PORT)
├── public/
│   ├── img/
│   │   ├── banner_gelateria.jpg # Banner principal da gelateria
│   │   ├── logo_tgelato.jpg     # Logotipo T-Gelato
│   │   └── produtos/            # Fotos locais dos gelatos
│   └── index.html               # HTML principal com Bootstrap, Bootstrap Icons e título T-Gelato
├── src/
│   ├── components/
│   │   ├── AlertMessageComponent.vue  # Alerta dinâmico reutilizável (success, info, warning, error)
│   │   ├── BannerComponent.vue        # Banner temático da gelateria
│   │   ├── LoadingComponent.vue       # Spinner de carregamento para requisições HTTP
│   │   ├── NavBarComponent.vue        # Barra de navegação com logo e rotas
│   │   └── PedidoComponent.vue        # Formulário de montagem e validação de pedido
│   ├── router/
│   │   └── index.js             # Configuração do Vue Router 4
│   ├── services/
│   │   ├── alertStore.js        # Estado reativo global para alertas entre rotas
│   │   └── api.js               # Cliente HTTP centralizado com Fetch API
│   ├── views/
│   │   ├── ConfiguracaoPedidoView.vue # Tela de personalização do gelato
│   │   ├── MenuView.vue               # Tela de cardápio com destaque de limitados
│   │   └── PedidosView.vue            # Tela de listagem e gestão de pedidos
│   ├── App.vue                  # Layout raiz, alerta global e tema visual
│   └── main.js                  # Inicialização da aplicação Vue
├── .env.development             # Variável da API para desenvolvimento local
├── .env.production              # Configuração de produção (substituir na Vercel)
├── .env.example                 # Modelo de variáveis de ambiente
├── package.json                 # Dependências e scripts npm
├── vercel.json                  # Regra de reescrita SPA para rotas do Vue Router no Vercel
└── vue.config.js                # Configuração do Vue CLI
```

---

## 7. Principais Decisões Técnicas

- **Preservação da stack original:** manteve-se Vue 3, Vue Router 4, Vue CLI 5, Bootstrap e JSON Server 0.17.4 conforme a base do projeto, sem migrações desnecessárias.
- **Centralização da Fetch API (`src/services/api.js`):** eliminou URLs `http://localhost:3000` espalhadas nos componentes (`PedidoComponent.vue` e `PedidosView.vue`) e garantiu fallback para `localhost:3000` apenas em desenvolvimento (`NODE_ENV === "development"`).
- **Store reativo leve para alertas (`alertStore.js`):** permitiu exibir a notificação de sucesso após o `POST /pedidos` mesmo depois do redirecionamento automático para `/pedidos`, além de manter o `AlertMessageComponent.vue` utilizável localmente via props na validação do formulário.
- **Assets locais em `public/img/`:** evita quebra de imagens por CORS ou indisponibilidade de links externos antigos.
- **Script `banco_mock/server.js` sem novas dependências:** usa o próprio pacote `json-server` já instalado para escutar em `0.0.0.0` e `process.env.PORT` com CORS habilitado, facilitando a publicação da API em plataformas como Render ou Railway.

---

## 8. Melhorias Implementadas e Correções Técnicas

1. **Troca completa de tema e dados:** substituição integral do tema hambúrguer pelo universo de gelateria artesanal (`T-Gelato`), atualizando marca, paleta de cores, imagens, categorias, recipientes, coberturas, bebidas de cafeteria/gelateria, status e pedidos.
2. **Correção da rota do botão Voltar:** alterado `<router-link to="/menu">` para `to="/"` em `ConfiguracaoPedidoView.vue` (além de adicionar redirecionamento de `/menu` para `/` no `router/index.js`).
3. **Destaque real de itens limitados:** `MenuView.vue` passou a consumir `menu.limitado` e a propriedade `limitado` retornada pela API, que anteriormente eram ignoradas.
4. **Loading e tratamento de erros:** inclusão de `LoadingComponent` e blocos `try/catch/finally` em todas as consultas e mutações HTTP, evitando travamentos silenciosos.
5. **Validação de campos obrigatórios:** campos obrigatórios sinalizados com `*` e validação antes do envio usando `AlertMessageComponent`.
6. **Atualização imediata da tabela de pedidos:** `PedidosView.vue` agora remove imediatamente o pedido excluído e sincroniza o status após confirmação da API.
7. **Ajuste de script no README:** removido o comando inexistente `npm run lint` que constava no README original sem pacotes ESLint instalados no `package.json`.

---

## 9. Como Instalar as Dependências

```bash
npm install
```

---

## 10. Como Executar o Frontend (Desenvolvimento)

```bash
npm run serve
```

Por padrão, o frontend ficará disponível em `http://localhost:8080`.

---

## 11. Como Executar o JSON Server (Desenvolvimento)

Em outro terminal, execute:

```bash
npm run bancojson
```

Ou utilize o servidor preparado para produção localmente:

```bash
npm run api
```

---

## 12. Endereço da API

- **Desenvolvimento local:** `http://localhost:3000`
- **Endpoints disponíveis:**
  - `GET /menu`
  - `GET /tipos_recipientes`
  - `GET /opcionais`
  - `GET /status_pedido`
  - `GET /pedidos`
  - `POST /pedidos`
  - `PATCH /pedidos/:id`
  - `DELETE /pedidos/:id`

---

## 13. Variáveis de Ambiente Necessárias

Consulte [.env.example](.env.example):

```env
VUE_APP_API_BASE_URL=http://localhost:3000
```

- Em **desenvolvimento** (`.env.development`), aponta para `http://localhost:3000`.
- Em **produção** (Vercel), configure `VUE_APP_API_BASE_URL` nas **Environment Variables** do projeto apontando para a URL pública da API JSON Server publicada (sem barra `/` no final).

---

## 14. Como Gerar o Build de Produção

```bash
npm run build
```

Os arquivos otimizados serão gerados na pasta `dist/`.

---

## 15. Link do Frontend Publicado

- **Vercel:** https://tbgelato.vercel.app

---

## 16. Link da API Publicada

- **JSON Server (Render):** https://tgelato-api.onrender.com
