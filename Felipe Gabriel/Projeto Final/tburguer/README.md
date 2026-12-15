# T-Açaí 🍇

Cardápio e pedidos de uma açaiteria, feito em **Vue 3** com uma API mock em **json-server**.
O projeto parte do `tburguer` (hamburgueria) e foi **totalmente convertido** para o tema de açaí.

| | Link |
|---|---|
| 🌐 Site (Vercel) | **`https://dw2026-tburguer-52z4.vercel.app`** |
| 🗄️ API mock (json-server) | **`https://t-burguer-seven.vercel.app`**  |


---

## O que foi feito

### 1. Troca completa de tema (hamburgueria → açaiteria)

| Antes (T-Burguer) | Agora (T-Açaí) |
|---|---|
| Visual escuro com amarelo | Paleta roxa (açaí) + rosa-berry + verde-folha; fontes Fredoka e Nunito |
| Fotos de hambúrguer em CDN externo | Ilustrações SVG próprias (logo, banner, 8 copos, 9 adicionais, 4 bebidas) em `public/img` |
| `menu.burgues` / `menu.limitado` | `menu.acais` / `menu.limitado` |
| "Ponto da carne" (select) | **Tamanho do copo** (Pequeno 300 ml → Família 1 L, com acréscimo de preço) |
| Opcionais: complementos + bebidas | **Adicionais** (leite Ninho, paçoca, morango…) + bebidas (água de coco, suco…) |
| Pedido sem valor | Pedido com **total calculado** (base + tamanho + adicionais + bebidas), observações e data |
| Status: espera/produção/caminho/entregue/pendente/realizado | Recebido → Em preparo → A caminho → Entregue |

### 2. Itens `limitado` em destaque no cardápio
Os itens de `/menu → limitado` agora aparecem numa seção própria, **"Edição limitada"**, no topo da página, com fundo
degradê, borda dourada/rosa, fita "Edição limitada" sobre a foto, prazo ("Disponível só até 31/12") e botão em rosa.
Os itens normais seguem logo abaixo, em cartões mais discretos.

### 3. Usabilidade
- Navegação clara (ícones + rótulos), layout responsivo; no celular a lista de pedidos vira **cartões** (sem rolagem lateral).
- Tamanho, adicionais e bebidas viram **cartões clicáveis** com foto e preço; **resumo do pedido com total em tempo real**.
- A tela de personalização busca o item por `?id=` na URL: funciona ao recarregar a página e mostra um aviso se o usuário
  chegar sem escolher nada (antes quebrava em silêncio).
- Lista de pedidos com **filtro por status** (com contagem), mais recentes primeiro e status colorido.
- **Confirmação antes de excluir** um pedido (modal), em vez de apagar com um clique.
- Estados vazios e de erro com botão **"Tentar novamente"**.
- Correções do projeto original: o botão "Voltar" apontava para `/menu` (rota inexistente), a lista não atualizava após excluir,
  as URLs da API estavam fixas em `localhost:3000` em duas telas e havia rotas desconhecidas sem tratamento.

### 4. Loading nas requisições HTTP
Toda chamada passa por `src/services/api.js`, que mantém um contador de requisições pendentes.
- **Barra de progresso no topo** da página sempre que houver requisição em andamento.
- **Spinner** (`LoadingComponent`) no lugar do conteúdo enquanto cada tela carrega; depois de 4 s ele avisa que a API
  gratuita pode estar "acordando".
- Botões de envio ficam **desabilitados com spinner** durante o POST/DELETE para evitar cliques duplos.

### 5. Componente de alerta dinâmico (`AlertComponent`)
Um único componente com 4 tipos, cada um com **layout próprio** (não só cor):

| Tipo | Layout |
|---|---|
| `erro` | bloco sólido vermelho com coluna lateral de ícone e leve "tremida" |
| `alerta` | fundo âmbar com faixa grossa à esquerda |
| `info` | contorno tracejado com ícone em círculo |
| `sucesso` | cartão claro com barra de destaque na base |

Aceita `titulo`, `mensagem`, `itens` (lista), `fechavel` e um *slot* para ações (ex.: botão "Tentar novamente").

### 6. Campos obrigatórios informados com o alerta
Na personalização do pedido:
- um alerta **`info`** permanente lista os campos obrigatórios (**Nome do cliente** e **Tamanho do copo**), que também levam `*`;
- ao tentar confirmar com campos faltando, um alerta **`alerta`** lista exatamente o que falta, a tela rola até ele,
  os campos ficam destacados em vermelho e o foco vai para o primeiro inválido.

### 7. Notificações de pedido
`src/services/notificacao.js` guarda uma fila global de notificações, exibida por `ToastContainer` (que reutiliza o `AlertComponent`):
- **criar** → toast de sucesso ("Pedido #3 de Camila enviado para a cozinha");
- **modificar** (trocar o status) → toast informativo ("O pedido #3 agora está como 'A caminho'");
- **deletar** → toast de sucesso;
- falhas de API em qualquer uma dessas ações → toast de erro (e a troca de status é desfeita na tela).

### 8. Redirecionamento
Depois de criar um pedido com sucesso, o usuário é levado para `/pedidos`. Como a fila de notificações é global,
o toast de confirmação continua visível na página de destino.

### 9. Uso de Ia

No desenvolvimento dessa atividade foi se utilizado IA para a conclusão do trabalho tanto na geração de imagens quanto na programação do codigo auxiliando o desenvolvimento da atividade

---

## Por que essas escolhas técnicas

- **Vue CLI + Vue Router + Options API (mantidos):** o projeto base já usava essa stack; mantê-la evitou reescrever o que
  funcionava e deixou o diff focado no que foi pedido.
- **Bootstrap e fontes via npm (não via CDN):** o build fica autossuficiente, funciona offline/em redes restritas e as
  versões ficam travadas no `package-lock.json`. O Bootstrap cuida de grid e formulários; a identidade visual fica em
  variáveis CSS (`src/assets/styles.css`), então trocar a paleta é mudar poucas linhas.
- **Camada `services/api.js` única:** centraliza a URL base (`VUE_APP_API_BASE_URL`), o tratamento de erro (mensagens em
  português) e o contador de loading. As telas só chamam `api.get/post/patch/delete`, sem repetir `fetch` e sem URL fixa.
- **Estado global mínimo com `reactive()` do Vue:** loading e notificações são estado compartilhado e simples; não
  justificam Vuex/Pinia.
- **Ilustrações SVG geradas por script:** imagens originais, leves, nítidas em qualquer tela e sem depender de links
  externos que podem quebrar ou ter direitos de uso incertos.
- **`/menu` com `limitado` e `acais` num só objeto:** é o formato do projeto original (o json-server expõe como rota
  singular). Os IDs são únicos entre os dois grupos (limitados começam em 101), então `?id=` identifica qualquer item.
- **O pedido guarda um "retrato" do açaí, tamanho e extras** (e o total) no momento da compra, para que mudanças futuras no
  cardápio não alterem pedidos antigos.
- **`server.js` próprio em vez de só `json-server --watch`:** permite ler a porta de `PORT` (exigida por hospedagens) e
  também rodar como Serverless Function na Vercel.

---

## Como rodar localmente

```bash
npm install

# terminal 1 – API mock em http://localhost:3000
npm run bancojson        # ou: npm run api

# terminal 2 – site em http://localhost:8080
npm run serve
```

A URL da API vem de `VUE_APP_API_BASE_URL` (`.env.development` já aponta para `http://localhost:3000`).

Endpoints principais: `GET /menu`, `GET /tamanhos`, `GET /opcionais`, `GET /status_pedido`,
`GET|POST /pedidos`, `PATCH|DELETE /pedidos/:id`.

## Estrutura

```
banco_mock/            API mock (db.json, server.js, api/index.js, vercel.json)
public/img/            logo, banner e ilustrações dos itens (SVG)
src/components/        AlertComponent, ToastContainer, LoadingComponent, ConfirmModal,
                       AcaiCardComponent, PedidoComponent, NavBar, Banner
src/services/          api.js (HTTP + loading) e notificacao.js (toasts)
src/views/             MenuView, ConfiguracaoPedidoView, PedidosView
vercel.json            rewrite do SPA
```
