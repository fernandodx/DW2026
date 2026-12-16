# T-Donuts 🍩

Cardápio e pedidos de uma donuteria, feito em **Vue 3** com **backend próprio em Node.js + Express** (substituindo o `json-server`).
O projeto parte do `tburguer` (hamburgueria) e foi **totalmente convertido** para o tema de donuts, com melhorias de usabilidade, deploy configurado e API própria.

| | Link |
|---|---|
| 🌐 Site (Vercel) | https://tdonuts.vercel.app |
| 🗄️ API (Backend próprio) | https://tdonuts-api.vercel.app (ex.: `/health`, `/menu`, `/pedidos`) |

> Ambos publicados na Vercel (veja [Publicação](#publicação)).

---

## O que foi feito

### 1. Troca completa de tema (hamburgueria → donuteria)

| Antes (T-Burguer) | Agora (T-Donuts) |
|---|---|
| Visual escuro com amarelo | Paleta rosa-morango + chocolate + menta; fontes Fredoka e Nunito |
| Fotos de hambúrguer em CDN externo | Ilustrações SVG próprias (logo, banner, 8 donuts, 8 coberturas, 4 bebidas) em `public/img` |
| `menu.burgues` / `menu.limitado` | `menu.donuts` / `menu.limitado` |
| "Ponto da carne" (select) | **Embalagem**: unidade, caixa com 4, meia dúzia ou dúzia, com **desconto progressivo** (0%, 5%, 10%, 15%) |
| Opcionais: complementos + bebidas | **Coberturas extras** (calda, granulado, doce de leite…) + bebidas (café, chocolate quente…) |
| Pedido sem valor | Pedido com **total calculado**: `preço × quantidade − desconto + extras + bebidas`, mais observações e data |
| Status: espera/produção/caminho/entregue/pendente/realizado | Recebido → Em preparo → A caminho → Entregue |

### 1.2 Itens `limitado` em destaque no cardápio
Os itens de `/menu → limitado` aparecem numa seção própria, **"Edição limitada"**, no topo, com fundo degradê, borda
dourada/rosa/menta, fita "Edição limitada" sobre a foto e prazo ("Disponível só até 31/12"). Os itens normais ficam logo abaixo.

### 2. Usabilidade
- Navegação clara (ícones + rótulos) e layout responsivo; no celular a lista de pedidos vira **cartões** (sem rolagem lateral).
- Embalagem, coberturas e bebidas são **cartões clicáveis** com foto e preço; o **resumo mostra quantidade, desconto e total em tempo real**.
- A tela de montar o pedido busca o item por `?id=` na URL: funciona ao recarregar, reage a mudanças na query e avisa se o usuário chegar sem escolher nada.
- Lista de pedidos com **filtro por status** (com contagem), mais recentes primeiro e status colorido.
- **Confirmação antes de excluir** (modal) e estados vazios/erro com botão **"Tentar novamente"**.
- Correções do projeto base: botão "Voltar" apontava para rota inexistente, a lista não atualizava após excluir,
  URLs da API fixas em `localhost` e rotas desconhecidas sem tratamento.

### 2.1 Loading nas requisições HTTP
Toda chamada passa por `src/services/api.js`, que conta as requisições pendentes:
- **barra de progresso no topo** enquanto houver requisição;
- **spinner** no lugar do conteúdo em cada tela (com aviso se a API gratuita demorar para "acordar");
- botões de envio **desabilitados com spinner** durante POST/DELETE e indicador ao lado do select durante PATCH de status.

### 2.2 Componente de alerta dinâmico (`AlertComponent`)
Um componente, 4 tipos, **layout diferente por tipo** (não só cor):

| Tipo | Layout |
|---|---|
| `erro` | bloco sólido vermelho com coluna lateral de ícone e leve "tremida" |
| `alerta` | fundo âmbar com faixa grossa à esquerda |
| `info` | contorno tracejado com ícone em círculo |
| `sucesso` | cartão claro com barra de destaque na base |

Aceita `titulo`, `mensagem`, `itens` (lista), `fechavel` e *slot* para ações (ex.: "Tentar novamente").

### 2.3 Campos obrigatórios informados com o alerta
- Um alerta **`info`** permanente lista os obrigatórios (**Nome do cliente** e **Embalagem**), também marcados com `*`.
- Ao confirmar com campos faltando, um alerta **`alerta`** lista exatamente o que falta, a tela rola até ele, os campos
  ficam em vermelho e o foco vai para o primeiro inválido.

### 2.4 Notificações de pedido
`src/services/notificacao.js` guarda uma fila global exibida por `ToastContainer` (que reutiliza o `AlertComponent`):
**criar** → sucesso; **modificar** (status) → informativo; **deletar** → sucesso; falha de API → erro exibindo a mensagem retornada pelo servidor (e a troca de status é desfeita na tela).

### 2.5 Redirecionamento
Após criar o pedido o usuário vai para `/pedidos`. Como as notificações são globais, o aviso continua visível lá.

### 5. Desafio: Backend próprio (`backend/`)
O `json-server` (`banco_mock/`) foi substituído por um backend próprio em **Node.js + Express** na pasta `backend/`:
- **Rotas organizadas por domínio**: `src/routes/catalogo.js` (`/menu`, `/menu/:id`, `/embalagens`, `/opcionais`, `/status_pedido`) e `src/routes/pedidos.js` (`/pedidos` com GET/POST/PATCH/DELETE e filtro `?statusId=`), além de `GET /` e `GET /health`.
- **Validação no servidor (`src/validators.js`)**: valida nome (2–60 caracteres), existência do donut, embalagem, adicionais, bebidas e status antes de gravar, retornando erros `400`/`404` claros em JSON (`{ "erro": "..." }`).
- **Cálculo autoritativo do total no servidor**: o backend consulta os preços e descontos oficiais do catálogo e recalcula `total`, evitando adulteração pelo cliente.
- **Persistência atômica (`src/storage.js`)**: fila sequencial de escrita com gravação atômica via arquivo temporário (`store.json` local, ou `/tmp/tdonuts-store.json` na Vercel a partir de `seed.json`).

---

## Por que essas escolhas técnicas

- **Vue CLI + Vue Router + Options API (mantidos):** é a stack do projeto base; o diff fica focado no que foi pedido.
- **Bootstrap e fontes via npm (sem CDN):** build autossuficiente, versões travadas no `package-lock.json`. A identidade
  visual fica em variáveis CSS (`src/assets/styles.css`): trocar a paleta é mudar poucas linhas.
- **`services/api.js` único:** centraliza URL base (`VUE_APP_API_BASE_URL`), tratamento de erros HTTP (incluindo mensagens JSON do backend e respostas 204), e o contador global de loading.
- **Estado global mínimo com `reactive()`:** loading e notificações são estado simples e compartilhado; não justificam Vuex/Pinia.
- **Desconto por embalagem no front e no back:** o front exibe prévia em tempo real (`PedidoComponent`), mas o backend valida os IDs e recalcula o `total` oficial antes de persistir.
- **Ilustrações SVG geradas e armazenadas em `public/img`:** originais, leves, nítidas em qualquer tela e sem links externos que podem quebrar.
- **Express sem dependências nativas no backend:** facilita rodar em qualquer ambiente Node >= 18 e publicar tanto na Vercel (Serverless) quanto em Render/Railway (`npm start`), mantendo compatibilidade total com o contrato da API anterior.

---

## Como rodar localmente

```bash
# 1. Instale as dependências do frontend e do backend
npm install
cd backend && npm install && cd ..

# 2. Terminal 1 – backend próprio em http://localhost:3000
npm run backend        # ou: npm run api
# (Opcional: para rodar o mock antigo em json-server, use `npm run bancojson`)

# 3. Terminal 2 – site Vue em http://localhost:8080
npm run serve
```

A URL da API vem de `VUE_APP_API_BASE_URL` (`.env.development` já aponta para `http://localhost:3000`).

Endpoints da API:
- `GET /health`
- `GET /menu`, `GET /menu/:id`
- `GET /embalagens`, `GET /opcionais`, `GET /status_pedido`
- `GET /pedidos`, `GET /pedidos/:id`, `POST /pedidos`, `PATCH /pedidos/:id`, `DELETE /pedidos/:id`

---

## Publicação

São **dois projetos na Vercel** a partir de um repositório GitHub com este projeto na raiz (evite espaços no caminho do repositório na Vercel, pois a Vercel recusa pastas com espaço em Serverless Functions):

1. **API (Backend próprio):** *Add New → Project* → importe o repositório → **Root Directory** = `backend` → **Framework Preset** = *Other* → Deploy.
   Teste `https://SUA-API.vercel.app/health` e `https://SUA-API.vercel.app/menu`.
   *(Se preferir usar o mock antigo com `json-server`, use Root Directory = `banco_mock`.)*
2. **Site (Frontend):** novo projeto no mesmo repositório → **Root Directory** = raiz (`.`). Em **Environment Variables** crie
   `VUE_APP_API_BASE_URL` = URL da API **sem barra no final** → Deploy. *(Se criar a variável depois do primeiro deploy, faça **Redeploy**.)*
3. Atualize a tabela do topo deste `README.md` (e opcionalmente `.env.production`) com as duas URLs publicadas.

> ⚠️ Na Vercel o disco é somente-leitura: o `backend/src/storage.js` copia `seed.json` para `/tmp/tdonuts-store.json`. Pedidos criados duram enquanto a instância estiver ativa e voltam ao estado inicial em cold starts. Para persistência contínua em disco, o mesmo `backend/` roda em Render/Railway com `npm start`.

---

## Estrutura

```
backend/               Backend próprio (Node.js + Express, validação, persistência e Vercel handler)
banco_mock/            API mock original em json-server (mantida para referência)
public/img/            Logo, banner e ilustrações (SVG)
src/components/        AlertComponent, ToastContainer, LoadingComponent, ConfirmModal,
                       DonutCardComponent, PedidoComponent, NavBarComponent, BannerComponent
src/services/          api.js (HTTP + loading) e notificacao.js (toasts)
src/views/             MenuView, ConfiguracaoPedidoView, PedidosView
vercel.json            Rewrite do SPA Vue
```
