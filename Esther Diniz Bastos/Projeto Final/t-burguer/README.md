# DM Distribuidor — Projeto Final (T-Burguer adaptado)

> Projeto Final (N2) — adaptação do **T-Burguer** (iniciado em sala) para um novo negócio: a **DM Distribuidor** (@dm_shopstore1), loja de eletrônicos, receptores, smartwatches, acessórios e variedades com preço de atacado, em Brasília/DF.

**Aluna:** Esther Diniz Bastos

🔗 **Site publicado (Vercel):** https://loja-dm.vercel.app
🔗 **API publicada (json-server):** https://loja-dm.vercel.app/api/menu

---

## 1. Objetivo

Finalizar e melhorar o projeto T-Burguer (Vue 3 + Vue Router + json-server): trocar o tema para outro negócio, melhorar a usabilidade e publicar o site e a API na internet.

O projeto **não foi criado do zero**: ele parte da estrutura base do T-Burguer (views, componentes, rotas e API mock), e todas as alterações foram feitas em cima dela.

## 2. O que foi feito (item a item)

### Item 1 — Troca de tema (T-Burguer → DM Distribuidor)

- **Visual:** interface limpa e responsiva, com a paleta azul da logo oficial da DM, tipografia Bricolage Grotesque e Figtree (instaladas via npm), cantos arredondados e nenhum emoji.
- **Logo e identidade:** logo oficial (lobo azul) na navbar e como favicon; título da aba, idioma `pt-BR` e rodapé da loja.
- **Imagens:** fotos dos produtos em `public/img/produtos`. Se uma imagem não carregar, o site mostra uma imagem padrão no lugar.
- **Campos e banco/API:** `banco_mock/db.json` reescrito para o novo negócio:
  - `menu.produtos` e `menu.limitado` (catálogo da loja);
  - `opcionais.acessorios` e `opcionais.cabos_energia` (itens extras do pedido);
  - `tipos_entrega` (retirada na loja, motoboy DF/Entorno e atacado);
  - `status_pedido` (da confirmação do pagamento até a entrega);
  - `pedidos` (um pedido de exemplo).
- **Textos:** rótulos, mensagens, placeholders e títulos reescritos para a loja.
- **1.2 — Itens "limitado" em destaque:** os itens de `menu.limitado` ficam em um painel azul-escuro no topo do `/menu`, separado do restante do catálogo, com selo **"Edição limitada"** e **"Últimas unidades"**. Produtos com `eh_novidade: true` recebem o selo **"Novo"**.
- **Extra:** busca por nome e filtros (Todos, Lotes limitados e Novidades) no catálogo.

### Item 2 — Usabilidade

| Subitem | Como foi feito |
|---|---|
| **2.1 Loading** | O `LoadingComponent` (spinner e mensagem) aparece enquanto o catálogo, a lista de pedidos e as opções do pedido são consultados. O botão de finalizar também fica desabilitado durante o envio. |
| **2.2 Alerta dinâmico** | O `AlertaComponent` tem três layouts conforme o tipo: **erro**, **alerta** e **informação**. Recebe título e mensagem e pode ser fechado. |
| **2.3 Campos obrigatórios** | Ao finalizar o pedido, se faltar produto, nome do cliente ou forma de entrega, o `AlertaComponent` lista exatamente o que falta. |
| **2.4 Notificações de CRUD** | Há notificação ao **criar**, **alterar** (mudança de status) e **excluir** um pedido, e alerta de erro se a API falhar. A exclusão pede confirmação. |
| **2.5 Redirecionamento** | Depois de criar um pedido, o usuário vai para `/pedidos`, onde aparece a notificação de sucesso. |

### Item 3 — Deploy

- **Site:** publicado no **Vercel**.
- **API (json-server):** publicada **no mesmo projeto**, como função serverless (`api/index.js`), acessível em `/api/...` (por exemplo `/api/menu` e `/api/pedidos`).
- O `vercel.json` encaminha `/api/*` para a função e as demais rotas para o `index.html`. Assim, atualizar a página (F5) em `/pedidos` funciona com o Vue Router em modo `history`.

### Item 4 — README + Pull Request

Este documento. O mesmo texto é usado como descrição do Pull Request.

### Item 5 — Desafio (backend próprio)

**Não realizado.** A API continua sendo o json-server.

## 3. Decisões técnicas (e por quê)

- **Vue 3, Vue Router e Bootstrap 5 (base da sala):** mantidos porque o projeto precisava partir do T-Burguer.
- **Configuração única da API (`src/config.js`):** a URL `http://localhost:3000` estava escrita em vários arquivos, o que impedia o deploy. Agora ela vem de um só lugar: em desenvolvimento usa `http://localhost:3000`; em produção usa `/api` (mesma origem do site, sem CORS); e pode ser trocada pela variável `VUE_APP_API_URL`.
- **json-server como função serverless:** permite publicar site e API em um único deploy gratuito. O Vercel não permite gravar arquivos, então o `db.json` é carregado em memória: criar, alterar e excluir pedidos funciona, mas os dados podem voltar ao estado inicial quando a função reinicia. Para um mock isso é aceitável.
- **`json-server` em `dependencies`:** a função serverless precisa dele em produção.
- **Componentes reutilizáveis:** um único `AlertaComponent` (com `props` de tipo, título e mensagem) atende todos os avisos do sistema, e o `LoadingComponent` é usado em todas as consultas.
- **Notificação após redirecionamento:** ao criar um pedido, `/pedidos` recebe `?notificacao=criado`, mostra o alerta e limpa a URL.
- **Proteções simples:** confirmação antes de excluir um pedido e tratamento de erro ao ler os dados da URL do pedido, para evitar exclusões acidentais e tela em branco.

## 4. Arquitetura

```
t-burguer/
├── api/index.js            # json-server como função serverless (Vercel)
├── banco_mock/db.json      # menu, opcionais, entregas, status e pedidos
├── public/                 # index.html, favicon, logo e fotos dos produtos
├── src/
│   ├── config.js           # URL base da API e imagem padrão
│   ├── theme.css           # tema visual (cores, tipografia, cantos)
│   ├── main.js
│   ├── App.vue
│   ├── router/index.js     # /, /menu, /config-pedido, /pedidos
│   ├── views/
│   │   ├── MenuView.vue               # catálogo, busca, filtros e itens limitados
│   │   ├── ConfiguracaoPedidoView.vue # montagem do pedido
│   │   └── PedidosView.vue            # lista, mudança de status e exclusão
│   └── components/
│       ├── NavBarComponent.vue
│       ├── BannerComponent.vue
│       ├── PedidoComponent.vue        # formulário do pedido e validação
│       ├── AlertaComponent.vue        # alerta dinâmico (erro / alerta / info)
│       └── LoadingComponent.vue       # spinner de carregamento
├── vercel.json             # /api/* para a função; demais rotas para o index.html
└── package.json
```

**Fluxo:** `/menu` (escolhe o produto) → `/config-pedido` (nome, entrega, acessórios e cabos) → `POST /pedidos` → redireciona para `/pedidos` (lista, muda status, cancela).

### Endpoints da API

| Método | Rota | Uso |
|---|---|---|
| GET | `/menu` | `{ limitado: [...], produtos: [...] }` |
| GET | `/opcionais` | `{ acessorios: [...], cabos_energia: [...] }` |
| GET | `/tipos_entrega` | formas de entrega e retirada |
| GET | `/status_pedido` | status possíveis do pedido |
| GET / POST | `/pedidos` | listar / criar pedido |
| PATCH / DELETE | `/pedidos/:id` | alterar status / excluir pedido |

## 5. Como executar localmente

Pré-requisito: Node.js 18 ou superior.

```bash
npm install            # 1. instalar as dependências
npm run bancojson      # 2. terminal 1: API em http://localhost:3000
npm run serve          # 3. terminal 2: site em http://localhost:8080
```

Build de produção: `npm run build` (gera a pasta `dist/`).

## 6. Como publicar (Vercel)

1. Importar o repositório no Vercel (em **Root Directory**, a pasta do projeto).
2. O Vercel detecta o Vue CLI (build `npm run build`, saída `dist`); não é preciso configurar variáveis de ambiente.
3. Depois do deploy, o site fica em `https://<projeto>.vercel.app` e a API em `https://<projeto>.vercel.app/api/menu`.

## 7. Declaração de uso de IA

Usei o **Claude (Anthropic)** como assistente neste projeto, para:

- avaliar o projeto contra os critérios do professor;
- configurar o deploy (API como função serverless, `vercel.json` e `src/config.js`);
- ajudar em detalhes do visual do site;
- organização deste README;
- me orientar no Vercel.

**O que eu fiz:** reuni os requisitos do professor e conduzi o trabalho; rodei o projeto no meu computador (instalação das dependências, API e site) e fui testando cada tela, apontando os problemas que encontrei (como a logo que não aparecia, o cancelamento de pedido sem confirmação e as fotos erradas dos produtos); escolhi e adicionei as fotos dos produtos na pasta `public/img/produtos`; atualizei o Instagram da loja para @dm_shopstore1; corrigi o problema de Git no meu computador e enviei o projeto para o GitHub; criei o projeto no Vercel, conectei o repositório e publiquei o site; e conferi o funcionamento do site publicado.

**Outras ferramentas de IA:** Nenhuma.

Como o item 5 (backend próprio) não foi feito, o projeto não busca a menção SS.