# 🍇 Roxo Açaí: Projeto Final de Desenvolvimento Web

Projeto final da disciplina, feito a partir do **T-Burguer**. A hamburgueria virou uma **açaiteria**: o cliente escolhe um açaí no cardápio, monta o copo (tamanho, complementos e coberturas) e acompanha os pedidos.

| | Link |
|---|---|
| 🌐 Site publicado (Vercel) | **https://SEU-SITE.vercel.app** |
| 🧪 API mock (json-server publicado) | **https://roxo-acai-mock.onrender.com** |
| ⚙️ Backend próprio (Item 5) | **https://roxo-acai-api.onrender.com** |

> Troque os links acima pelos endereços reais depois do deploy.

---

## ✅ O que foi feito (item por item)

### 1. Troca de tema: hamburgueria → açaiteria

**1.1 Troca completa**
- **Visual e cores:** paleta roxo açaí (`#5b1f6b` / `#2d0a37`) com verde (`#8cc63f`), definida como variáveis CSS em `App.vue` (`--acai-roxo`, `--acai-verde`...). Navbar, banner, botões, tabela e rodapé usam essas variáveis.
- **Imagens:** as fotos de hambúrguer foram removidas. Coloquei **fotos reais de açaí** (gratuitas, do Unsplash) para cada sabor e para o banner, salvas em `public/img/acai/` e `public/img/banner.jpg`. Os ícones dos complementos, a logo e o favicon são SVGs feitos para o projeto.
- **Campos:** o "ponto da carne" virou **Tamanho** (300 ml, 500 ml, 700 ml, 1 L, cada um com acréscimo no preço). "Bebidas" e "complementos" viraram **Complementos** (granola, paçoca, frutas...) e **Coberturas** (leite condensado, mel, caldas...). O pedido agora mostra o **valor total** calculado.
- **Banco/API (`banco_mock/db.json`):** novas coleções `tamanhos`, `opcionais.complementos`, `opcionais.coberturas`, `menu.acais`, `menu.limitado` e `status_pedido` adaptado (Em preparo, Saiu para entrega...).

**1.2 Itens limitados em destaque:** os itens de `/menu` → `limitado` aparecem numa seção própria **"Edição limitada"** no topo do cardápio, com fundo em gradiente roxo, borda verde com brilho animado, faixa diagonal "LIMITADO" e botão diferente. O destaque continua na tela de montar o pedido e na lista de pedidos (badge "Limitado").

### 2. Usabilidade

| Item | Como foi feito |
|---|---|
| **2.1 Loading** | `LoadingComponent.vue` (spinner) aparece enquanto o cardápio, as opções e os pedidos carregam. Os botões de enviar e excluir também mostram spinner e ficam desabilitados durante a requisição, o que evita cliques duplos. |
| **2.2 Alerta dinâmico** | `AlertaComponent.vue` recebe a prop `tipo` (`erro`, `alerta`, `info`, `sucesso`), e cada tipo tem **layout próprio**: ícone, cor, borda (cheia, lateral ou tracejada) e estilo de título. Aceita lista de itens e um slot (por exemplo, o botão "Tentar novamente"). |
| **2.3 Campos obrigatórios** | No formulário, um alerta `info` avisa quais campos são obrigatórios (marcados com `*`). Ao enviar sem preencher, um alerta `alerta` lista exatamente o que falta e os campos ficam com a borda vermelha. |
| **2.4 Notificações de CRUD** | Toasts no canto da tela: **criar** (sucesso), **modificar status** (info), **deletar** (alerta) e qualquer **erro** (erro). Ficam numa store reativa simples (`src/store/notificacoes.js`), por isso sobrevivem à troca de rota. |
| **2.5 Redirecionamento** | Depois de criar o pedido, o app vai para `/pedidos` e mostra a notificação de sucesso. |

Também corrigi o que estava incompleto no projeto base: a tabela de pedidos não listava nada, e o `criarPedido` mandava os dados em `headers` em vez de `body`. Agora a tela de pedidos lista, altera o status e exclui.

### 3. Deploy
- **3: Frontend no Vercel:** o `vercel.json` configura o build (`dist/`) e o *rewrite* para `index.html`. Sem ele, recarregar a página em `/pedidos` dá 404, porque o Vue Router usa o modo *history*.
- **3.1: json-server publicado:** o `mock-server.js` sobe o json-server usando a porta da variável `PORT` da hospedagem (`npm run mock`).

### 4. README
Este arquivo, que também é a descrição do Pull Request.

### 5. Desafio: backend próprio (`/backend`)
API REST em **Node.js + Express** que substitui o json-server com as **mesmas rotas**. Para o frontend trocar de API basta mudar `VUE_APP_API_BASE_URL`.

| Método | Rota | Descrição |
|---|---|---|
| GET | `/menu`, `/opcionais`, `/tamanhos`, `/status_pedido` | Catálogo |
| GET | `/pedidos`, `/pedidos/:id` | Lista ou busca pedidos |
| POST | `/pedidos` | Cria pedido (com validação) |
| PATCH | `/pedidos/:id` | Altera **somente** o status |
| DELETE | `/pedidos/:id` | Exclui pedido |

O que ele faz a mais que o json-server:
- **Validação:** sem nome, açaí ou tamanho, a API responde `400` com a lista de erros, e o frontend mostra essa mensagem no alerta.
- **Preço calculado no servidor:** o backend ignora o `valorTotal` enviado pelo navegador e recalcula com os preços do banco. No json-server, qualquer pessoa poderia mandar um pedido com preço falso.
- **Status válido:** o `PATCH` só aceita um status que existe e não deixa alterar outros campos.
- **Erros padronizados** (`404`, `400`, `500`) em JSON: `{ "erro": "mensagem" }`.
- **Persistência** em arquivo JSON (`backend/data/db.json`, criado a partir de `seed.json`), com escrita atômica (arquivo temporário + renomear) para não corromper os dados.

---

## 🧠 Decisões técnicas (e por quê)

- **`src/services/api.js` centralizado:** antes cada tela tinha `http://localhost:3000` fixo. Agora todas as chamadas passam por um só lugar, que lê a URL do `.env`, trata erro de rede e erro HTTP, e devolve mensagens em português para o alerta.
- **Store de notificações com `reactive()` do Vue:** não precisei instalar Pinia/Vuex para uma única informação global. Um objeto reativo exportado resolve e é fácil de entender.
- **Pedido guarda um "resumo" dos itens** (id, nome, valor): o pedido registra o preço do momento da compra, mesmo que o cardápio mude depois.
- **Fotos salvas no projeto (e não linkadas de fora):** as imagens do projeto base vinham de um CDN de terceiros. Baixei as fotos já recortadas e comprimidas (800×600, ~100 KB cada) para `public/img`, então o site não quebra se algum link sair do ar e carrega rápido.
- **Express em vez de algo mais complexo:** é o padrão mais comum em Node, tem pouco código e deixa claro o que cada rota faz. Usei arquivo JSON em vez de um banco de dados porque o projeto é pequeno e assim fica fácil de rodar em qualquer máquina.

## 🗂️ Estrutura

```
├── banco_mock/db.json          # banco do json-server
├── mock-server.js              # json-server pronto para deploy
├── vercel.json                 # config do deploy no Vercel
├── backend/                    # Item 5: API própria (Express)
│   ├── data/seed.json          # dados iniciais
│   └── src/ (server.js, banco.js)
├── public/img/                 # fotos dos açaís, banner, ícones e logo
└── src/
    ├── components/  AlertaComponent, LoadingComponent, NotificacoesComponent,
    │                PedidoComponent, NavBarComponent, BannerComponent
    ├── views/       MenuView, ConfiguracaoPedidoView, PedidosView
    ├── services/api.js
    ├── store/notificacoes.js
    └── utils/formatar.js
```

## ▶️ Como rodar localmente

```bash
npm install

# Opção A: com json-server (porta 3000, já configurada em .env.development)
npm run bancojson
npm run serve

# Opção B: com o backend próprio (porta 3001)
cd backend && npm install && npm start
# em .env.development: VUE_APP_API_BASE_URL=http://localhost:3001
npm run serve
```

Acesse http://localhost:8080.

## 🚀 Como publicar

1. **Backend ou json-server (Render):** New → Web Service → este repositório.
   - Backend próprio: *Root Directory* `backend`, *Build* `npm install`, *Start* `npm start`.
   - json-server: *Build* `npm install`, *Start* `npm run mock`.
   - No plano gratuito do Render o disco é temporário: os pedidos voltam ao seed quando o serviço reinicia.
2. **Frontend (Vercel):** importar o repositório. Se o projeto estiver em subpasta, configurar o *Root Directory*. Em *Environment Variables*, criar `VUE_APP_API_BASE_URL` com a URL do passo 1. Deploy.

## 📸 Créditos das fotos

Todas as fotos são do [Unsplash](https://unsplash.com) e usadas sob a [Licença Unsplash](https://unsplash.com/license), que é gratuita e não exige atribuição. Os créditos ficam aqui mesmo assim:

| Arquivo | Foto original |
|---|---|
| `acai/tradicional.jpg` | https://unsplash.com/photos/22wc2_XjB7o |
| `acai/tropical.jpg` | https://unsplash.com/photos/pH5iJPNf6zA |
| `acai/trufado.jpg` | https://unsplash.com/photos/43VMTJ1WfsM |
| `acai/pacoca.jpg` | https://unsplash.com/photos/AqlcqCzF3aQ |
| `acai/fit.jpg` | https://unsplash.com/photos/NI8MeJiAN3I |
| `acai/morango.jpg` | https://unsplash.com/photos/uzdfBCKwKTk |
| `acai/supremo.jpg` | https://unsplash.com/photos/W5uhTCfY3Mc |
| `acai/natalino.jpg` | https://unsplash.com/photos/t-WTa6EVeDo |
| `banner.jpg` | https://unsplash.com/photos/ErG9KJUoSME |

## 🤖 Uso de IA

Usei IA (Claude) como apoio no desenvolvimento deste projeto. Por isso também fiz o Item 5 (backend próprio), conforme os critérios de avaliação.
