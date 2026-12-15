# Fornly - Projeto Final (T-Burguer adaptado)

Projeto final da disciplina. Peguei o T-Burguer feito em sala e transformei em um **cardápio digital** chamado **Fornly**, com cardápio, carrinho de pedidos e acompanhamento de status. As pizzas são uma demonstração.

- **Site:** https://dw2026-t-burguer-three.vercel.app/
- **API:** https://fornly-api.onrender.com/ (exemplo: [/menu](https://fornly-api.onrender.com/menu))

> A API fica no plano gratuito do Render e "dorme" sem uso. O primeiro acesso pode levar cerca de 1 minuto. Os pedidos ficam em um arquivo SQLite e podem ser apagados quando o servidor reinicia.

## O que foi feito

### 1. Troca de tema (hambúrguer para pizzas)
- Novo nome, logo e visual minimalista em verde-oliva e creme.
- Cardápio com **Tradicionais** (calabresa, frango com catupiry, portuguesa, margherita, quatro queijos) e **Pizzas doces** (chocolate com confete, banana com doce de leite, chocolate com morango).
- **Tamanhos** (broto, média, grande, família): o preço do cardápio é o da média e os outros aplicam um multiplicador.
- "Ponto da carne" virou **borda**, com valor extra. Os opcionais viraram **adicionais** e **bebidas**.
- Fotos em `public/img/pizzas` (créditos em [CREDITOS_IMAGENS.md](CREDITOS_IMAGENS.md)).

### 2. Usabilidade
- **Carrinho com várias pizzas:** depois de montar a pizza, o cliente escolhe entre "Adicionar mais pizzas" ou "Finalizar na aba Pedidos".
- **Aba Pedidos:** pede o nome, mostra um **modal com o valor total** para confirmar e depois lista o pedido com o andamento (recebido, em preparo, saiu para entrega, entregue). O status pode ser alterado e o pedido cancelado.
- **Alerta dinâmico** (`AlertaComponent.vue`): muda de cor e ícone conforme o tipo (`sucesso`, `erro`, `aviso`, `info`).
- **Campos obrigatórios** (nome, tamanho e borda) avisam pelo alerta.
- **Notificações** de pedido criado, status alterado, pedido cancelado e erros de conexão.
- **Loading** (`LoadingComponent.vue`) ao carregar cardápio, opções e pedidos.
- Depois de criar o pedido, o cliente fica na aba Pedidos, que mostra a lista.

### 3. Publicação
- Site no **Vercel** (`vercel.json` com rewrite para o Vue Router).
- API no **Render**, com a URL definida pela variável `VUE_APP_API_BASE_URL`.

### 5. Backend próprio (desafio)
Troquei o json-server por uma API em **Node + Express + SQLite**, na pasta [backend/](backend), com as mesmas rotas de antes.

| Método | Rota | O que faz |
| --- | --- | --- |
| GET | `/menu`, `/tamanhos`, `/tipos_bordas`, `/opcionais`, `/status_pedido` | Dados do cardápio |
| GET | `/pedidos` e `/pedidos/:id` | Lista ou busca pedidos |
| POST | `/pedidos` | Cria um pedido |
| PATCH | `/pedidos/:id` | Altera o status |
| DELETE | `/pedidos/:id` | Cancela ou remove |

- **O total é calculado no servidor.** O front envia só o nome e os ids (`pizzaId`, `tamanhoId`, `bordaId`, `adicionaisIds`, `bebidasIds`), e o servidor busca os preços no banco.
- **Validação:** nome obrigatório, pelo menos uma pizza, ids existentes e status válido. Erros voltam como `400` ou `404`, com `{ "erro": "mensagem" }`, que o front mostra no alerta.
- O PATCH só altera o status, então o total e os itens não mudam depois de criados.
- **11 testes automatizados** (`npm test` dentro de `backend`).
- No Render: diretório raiz `backend`, build `npm install`, start `npm start`.

## Decisões técnicas
- **Vue 3 + Vue Router + Bootstrap (CDN):** a base já vinha da aula, então mantive a stack.
- **Carrinho em `src/carrinho.js`** com `reactive` do Vue, sem Vuex ou Pinia, porque o estado é pequeno.
- **URL da API em variável de ambiente** (`.env.development` e `.env.production`), sem `localhost` fixo no código.
- **SQLite:** é um arquivo só, sem servidor de banco para configurar. O custo é que o Render gratuito não guarda o arquivo entre reinícios.
- **Modal feito com Vue e classes do Bootstrap**, sem o JavaScript do Bootstrap.

## O que não foi feito
- Destaque visual de itens "limitados" no cardápio (1.2). Tirei os itens limitados do tema.

## Como rodar
```
npm install
npm run serve       # site em http://localhost:8080
```
Em outro terminal, a API (precisa de Node 22.13 ou mais novo):
```
cd backend
npm install
npm start           # API em http://localhost:3000
npm test            # testes da API
```
