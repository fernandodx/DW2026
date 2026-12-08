# Monteiro Pizzaria — Projeto Final (Avaliação 04)

Aplicação web completa para gestão de cardápio e pedidos de uma pizzaria artesanal (**Monteiro Pizzaria**), desenvolvida a partir do projeto base *T-Burguer* com foco em **identidade visual completa**, **melhorias de usabilidade**, **publicação em nuvem** e **backend próprio com banco de dados relacional**.

> **Links da Entrega:**
> - **Site publicado (Vercel):** https://dw2026-tburguer-two.vercel.app
> - **API publicada (Backend próprio no Render):** https://monteiro-pizzaria.onrender.com

---

## 1. Objetivos do Projeto

- **Troca completa de tema (Item 1):** transformar a hamburgueria original em uma pizzaria artesanal (**Monteiro Pizzaria**), adaptando identidade visual, paleta de cores, tipografia, imagens locais, campos de pedido (massa, tamanho, bordas e bebidas), status de preparo e base de dados.
- **Destaque para itens limitados (Item 1.2):** exibir os itens da categoria `limitado` retornados por `GET /menu` em uma seção especial com destaque visual no cardápio.
- **Melhorias de usabilidade (Item 2):** incluir feedback visual de carregamento (`LoadingComponent`), componente de alerta dinâmico por tipo (`AlertaComponent`), validação clara de campos obrigatórios, notificações nas operações CRUD de pedidos e redirecionamento automático após criar um pedido.
- **Deploy público (Item 3):** disponibilizar frontend na Vercel e API acessível publicamente.
- **Backend próprio — Desafio (Item 5):** substituir o mock estático `json-server` por uma API REST real em **Node.js + Express + SQLite**, com validação de entrada, cálculo de total no servidor e persistência em banco relacional.

---

## 2. O que foi feito e o porquê das escolhas técnicas

### 2.1 Troca Completa de Tema (`Monteiro Pizzaria`)
- **Identidade visual:** foi adotada uma paleta inspirada em pizzarias tradicionais no forno a lenha (vermelho tomate `#b91c1c`, verde manjericão `#15803d`, dourado `#d97706`, fundo creme `#fdf8f3` e espresso `#1e1614`), combinada com as fontes *Playfair Display* (títulos) e *Plus Jakarta Sans* (interface) sobre o **Bootstrap 5**.
- **Imagens locais (`public/img/`):** o banner, o logotipo e as fotos de cada sabor foram salvos localmente em `public/img/` para evitar quebras por links externos expirados ou bloqueios de CORS em produção.
- **Domínio adaptado:**
  - *Ponto da carne* $\rightarrow$ **Tipo da Massa** (`Tradicional Italiana`, `Fina e Crocante`, `Massa Pan`, `Fermentação Natural 48h`, `Massa Integral`) e **Tamanho da Pizza** (`Broto`, `Média`, `Grande`, `Família`).
  - *Complementos* $\rightarrow$ **Bordas Recheadas & Finalizações** e **Bebidas**.
  - *Status* $\rightarrow$ `Pedido realizado`, `Em espera`, `Preparando massa`, `No forno a lenha`, `Saiu para entrega` e `Entregue`.
- **Itens limitados com destaque (`MenuView.vue`):** a API retorna `{ limitado, pizzas }` em `/menu`. Os itens de `limitado` são renderizados no topo em um bloco visual destacado (borda dourada, fundo em degradê suave, fita *Edição Limitada* e botão de ação principal).

### 2.2 Usabilidade (Loading, Alertas, Validação e Notificações)
- **Loading nas requisições (`LoadingComponent.vue`):** toda consulta HTTP (`GET /menu`, `GET /tipos_massas`, `GET /tamanhos`, `GET /opcionais`, `GET /pedidos`, `GET /status_pedido`) exibe um indicador de carregamento, enquanto ações de escrita (`POST`, `PATCH`, `DELETE`) exibem spinner no botão/linha e bloqueiam cliques duplicados.
- **Alerta dinâmico por tipo (`AlertaComponent.vue`):** componente reutilizável com quatro layouts distintos (`erro`, `alerta`, `info` e `sucesso`), variando cor, borda lateral, ícone do Bootstrap Icons e selo de identificação.
- **Validação e indicação de campos obrigatórios (`PedidoComponent.vue`):**
  - Um alerta do tipo `info` informa antecipadamente os campos obrigatórios (`Nome do Cliente`, `Tamanho da Pizza` e `Tipo da Massa`).
  - Ao tentar enviar sem preencher algum campo obrigatório, um alerta do tipo `alerta` lista exatamente os campos pendentes e destaca os inputs inválidos (`is-invalid`).
- **Notificações CRUD + Redirecionamento (`src/utils/notificacao.js` + `App.vue`):**
  - Foi criada uma store reativa simples com `reactive()` do Vue 3 para manter a notificação visível mesmo após a troca de rota.
  - Ao criar um pedido (`POST /pedidos`), o usuário é redirecionado automaticamente para `/pedidos` (`this.$router.push('/pedidos')`) e visualiza o alerta de sucesso no topo da página.
  - Ao atualizar o status (`PATCH /pedidos/:id`) ou remover um pedido (`DELETE /pedidos/:id`), a lista em tela é atualizada imediatamente e uma notificação correspondente (ou de erro, caso falhe) é exibida.
- **Centralização da URL da API (`this.$apiUrl`):** todas as views e componentes passaram a usar `${this.$apiUrl}` (configurado via `VUE_APP_API_BASE_URL`), eliminando URLs fixas de `localhost` espalhadas pelo código.

### 2.3 Backend Próprio (Item 5 — Node.js + Express + SQLite)
- **Por que Express + `node:sqlite`?**
  - Em vez de manter apenas o `json-server`, foi implementado um servidor REST real na pasta `backend/` com **Express 4**, **CORS** e **SQLite** usando o módulo nativo `node:sqlite` (`DatabaseSync`, disponível nativamente no Node.js 22.13+ / 26), eliminando dependências de compilação nativa (`node-gyp`) e garantindo portabilidade no Windows e em servidores Linux.
  - O banco é inicializado e populado automaticamente (`seedInitialData`) na primeira execução caso as tabelas (`pizzas`, `tipos_massas`, `tamanhos_pizza`, `opcionais`, `status_pedido`, `pedidos`) estejam vazias.
  - O endpoint `POST /pedidos` valida os campos obrigatórios no servidor (retornando HTTP `400` com `camposFaltantes` quando inválido) e recalcula o `valorTotal` com base nos registros oficiais do banco antes de salvar no SQLite.
  - O arquivo `banco_mock/db.json` também foi atualizado para o tema da pizzaria caso seja necessário testar via `json-server`.

---

## 3. Arquitetura do Projeto

```text
tburguer/
├── backend/                     # Backend próprio (Item 5)
│   ├── package.json             # Dependências Express + CORS (Node >= 22.13)
│   ├── vercel.json              # Configuração opcional para deploy serverless
│   └── src/
│       ├── database.js          # Conexão SQLite, criação de tabelas e seed inicial
│       └── server.js            # API REST (/menu, /tipos_massas, /tamanhos, /opcionais, /status_pedido, /pedidos)
├── banco_mock/
│   └── db.json                  # Dados mock atualizados para Monteiro Pizzaria
├── public/
│   ├── index.html               # Título, fontes Google Fonts e CDNs Bootstrap 5 + Icons
│   └── img/                     # Banner, logo e fotos exclusivas das pizzas
├── src/
│   ├── components/
│   │   ├── AlertaComponent.vue  # Alerta dinâmico (erro, alerta, info, sucesso)
│   │   ├── BannerComponent.vue  # Cabeçalho temático da Monteiro Pizzaria
│   │   ├── LoadingComponent.vue # Indicador reutilizável de carregamento HTTP
│   │   ├── NavBarComponent.vue  # Navegação principal (Cardápio e Pedidos)
│   │   └── PedidoComponent.vue  # Formulário de personalização, validação e envio do pedido
│   ├── router/
│   │   └── index.js             # Rotas /, /menu -> /, /config-pedido e /pedidos
│   ├── utils/
│   │   └── notificacao.js       # Estado reativo global de notificações CRUD
│   ├── views/
│   │   ├── MenuView.vue         # Cardápio com seção destacada de Edição Limitada
│   │   ├── ConfiguracaoPedidoView.vue
│   │   └── PedidosView.vue      # Listagem, alteração de status e remoção de pedidos
│   ├── App.vue                  # Layout global, tema CSS e exibição de notificações
│   └── main.js                  # Configuração do Vue e variável global $apiUrl
├── .env.development             # VUE_APP_API_BASE_URL=http://localhost:3000
├── .env.production              # URL da API em produção
└── vercel.json                  # Rewrite para Vue Router (history mode) na Vercel
```

---

## 4. Instruções de Execução Local

### Pré-requisitos
- **Node.js v22.13+** (testado em Node v26.1.0) e **npm**.

### Passo 1 — Subir o Backend Próprio (porta `3000`)
```bash
cd backend
npm install
npm start
```
A API ficará disponível em `http://localhost:3000` (healthcheck em `http://localhost:3000/health`).

> *Alternativa de mock:* caso queira executar apenas o `json-server`, na raiz do projeto rode `npm run bancojson`.

### Passo 2 — Subir o Frontend Vue (em outro terminal, na raiz `tburguer/`)
```bash
npm install
npm run serve
```
Acesse no navegador o endereço exibido pelo Vue CLI (geralmente `http://localhost:8080`).

### Build de Produção
```bash
npm run build
```

---

## 5. Guia Rápido de Deploy (Item 3 + Item 5)

1. **Publicar o Backend (Render ou Vercel):**
   - **No Render (Web Service gratuito):** aponte o *Root Directory* para `Sarah/Projeto Final/tburguer/backend`, *Build Command* `npm install`, *Start Command* `npm start`.
   - **Na Vercel (opcional):** crie um projeto apontando o *Root Directory* para `Sarah/Projeto Final/tburguer/backend`.
   - Copie a URL pública gerada para a API (ex.: `https://monteiro-pizzaria-api.onrender.com`).

2. **Publicar o Frontend (Vercel):**
   - Crie um projeto na Vercel com *Root Directory* em `Sarah/Projeto Final/tburguer`.
   - Em *Environment Variables*, adicione `VUE_APP_API_BASE_URL` com a URL pública do backend criado no passo anterior (e atualize `.env.production` se preferir).
   - *Build Command:* `npm run build` | *Output Directory:* `dist`.
   - Após o deploy, atualize os links no topo deste `README.md` e use o mesmo conteúdo deste README na descrição do **Pull Request**.

Usei IA (Antigravit) como apoio e desenvolvinmento deste projeto. Por isso também fiz o Item 5, conforme os critérios de avaliação.