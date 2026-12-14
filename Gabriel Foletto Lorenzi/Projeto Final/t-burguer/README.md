# Fornly - Projeto Final (T-Burguer adaptado)

Projeto final da disciplina. Peguei o T-Burguer feito em sala e transformei em um **cardápio digital** chamado **Fornly**, pensado para pizzarias, com cardápio, carrinho de pedidos e acompanhamento de status. As pizzas do cardápio são uma demonstração.

- **Site:** https://dw2026-t-burguer-three.vercel.app/
- **API (backend próprio, Node + Express + SQLite):** https://fornly-api.onrender.com/ (exemplo: [/menu](https://fornly-api.onrender.com/menu))

> A API fica no plano gratuito do Render e "dorme" depois de um tempo sem uso. O primeiro acesso pode demorar cerca de 1 minuto. Os pedidos ficam em um arquivo SQLite no servidor; como o disco do plano gratuito é temporário, eles podem ser apagados quando o servidor reinicia ou é publicado de novo.

## O que foi feito

### 1. Troca de tema (hambúrguer para pizzas)
- Novo nome, logo (SVG) e visual **minimalista** em verde-oliva e creme, com as fontes DM Serif Display (títulos) e DM Sans (textos). Tirei o banner e coloquei uma frase de abertura no topo do cardápio e um rodapé.
- `db.json` refeito: cardápio dividido em **Tradicionais** (sabores comuns no Brasil: calabresa, frango com catupiry, portuguesa, margherita, quatro queijos) e **Pizzas doces** (chocolate com confete, banana com doce de leite, chocolate com morango).
- **Tamanhos** (`tamanhos`): broto, média, grande e família. O preço do cardápio é o da média, e os outros tamanhos aplicam um multiplicador (0,6; 1; 1,25; 1,5).
- O campo "ponto da carne" virou **borda** (`tipos_bordas`), agora com valor extra (por exemplo, catupiry + R$ 8), e os opcionais viraram **adicionais** e **bebidas**.
- Fotos das pizzas em `public/img/pizzas`. Os créditos estão em [CREDITOS_IMAGENS.md](CREDITOS_IMAGENS.md).

### 2. Usabilidade
- **Carrinho com várias pizzas.** Ao montar uma pizza (tamanho, borda, adicionais, bebidas, com o subtotal atualizado na tela) o cliente a adiciona ao pedido e escolhe entre "Adicionar mais pizzas" ou "Finalizar na aba Pedidos". O carrinho é guardado no `localStorage` e a navbar mostra a quantidade de itens.
- **Aba Pedidos.** Mostra o pedido em andamento (com opção de remover itens), pede o nome do cliente e abre um **modal com o valor total** para confirmar a compra. Depois de confirmado, o pedido aparece na lista da própria aba.
- **Acompanhamento do pedido** em etapas (recebido, em preparo, saiu para entrega, entregue), com o status alterável por um seletor.
- **Componente de alerta dinâmico** (`AlertaComponent.vue`): muda de cor e ícone conforme o tipo (`sucesso`, `erro`, `aviso`, `info`), pode ser fechado e some sozinho quando recebe uma duração.
- **Campos obrigatórios pelo alerta:** nome do cliente (aba Pedidos), tamanho e borda (tela da pizza) mostram um alerta do tipo `aviso`.
- **Notificações do pedido** pelo mesmo componente: pedido criado (sucesso), status alterado (sucesso), pedido cancelado ou removido (info) e falhas de conexão ou do servidor (erro).
- **Loading** (`LoadingComponent.vue`) enquanto o cardápio, as opções da pizza e a lista de pedidos são carregados. Nas ações de alterar status e cancelar, os botões ficam desabilitados até a resposta chegar, e o botão de confirmar o pedido mostra "Enviando...".
- Depois de criar o pedido, o cliente fica na aba Pedidos, com a lista de acompanhamento e o alerta no topo.
- Botão de cancelar ou remover pedido.

### 3. Publicação
- Site no **Vercel** (arquivo `vercel.json` com rewrite para o Vue Router funcionar ao recarregar as páginas).
- API (pasta `backend/`) no **Render**, com `npm start`. A URL da API é definida pela variável `VUE_APP_API_BASE_URL`.

### 5. Backend próprio (desafio)
Substituí o json-server por uma API em **Node + Express** com banco **SQLite** (módulo `node:sqlite` do Node 22+), na pasta [backend/](backend). As rotas e o formato das respostas continuam os mesmos de antes, então o front quase não mudou.

```
backend/
  seed.json            cardápio (pizzas, tamanhos, bordas, adicionais, bebidas, status)
  src/index.js         sobe o servidor
  src/app.js           rotas e validações
  src/db.js            tabelas do SQLite e carga do cardápio
  test/api.test.js     testes automatizados
```

#### Rotas

| Método | Rota | O que faz |
| --- | --- | --- |
| GET | `/menu` | Pizzas separadas em `tradicionais` e `doces` |
| GET | `/tamanhos` | Tamanhos e multiplicadores de preço |
| GET | `/tipos_bordas` | Tipos de borda com valor extra |
| GET | `/opcionais` | `adicionais` e `bebidas` |
| GET | `/status_pedido` | Etapas do pedido (1 a 4) |
| GET | `/pedidos` | Lista todos os pedidos |
| GET | `/pedidos/:id` | Busca um pedido |
| POST | `/pedidos` | Cria um pedido |
| PATCH | `/pedidos/:id` | Altera o status do pedido |
| DELETE | `/pedidos/:id` | Cancela ou remove o pedido |

#### Criar pedido (`POST /pedidos`)
O front envia só o nome e os **ids** das escolhas. Os preços e o total **não** vêm do cliente: o servidor busca tudo no banco e calcula.
```json
{
  "nome": "Maria",
  "itens": [
    {
      "pizzaId": 1,
      "tamanhoId": 3,
      "bordaId": 2,
      "adicionaisIds": [1],
      "bebidasIds": [1]
    }
  ]
}
```
Resposta `201` com o pedido completo (`id`, `nome`, `itens` com os dados e o subtotal de cada pizza, `total`, `statusId` e `criadoEm`). O pedido nasce com `statusId` 1.

O preço de cada pizza é `valor da pizza × multiplicador do tamanho` (arredondado) `+ valor da borda + adicionais + bebidas`, a mesma regra de `src/carrinho.js`.

#### Alterar status (`PATCH /pedidos/:id`)
Corpo: `{ "statusId": 2 }`. Só o status pode ser alterado; qualquer outro campo enviado é ignorado, então não dá para mudar o total ou os itens depois de criado.

#### Validações e códigos de resposta
| Código | Quando acontece |
| --- | --- |
| 200 | Leitura, alteração e remoção com sucesso |
| 201 | Pedido criado |
| 400 | Nome vazio ou com mais de 60 caracteres; pedido sem pizza ou com mais de 30; pizza, tamanho, borda, adicional ou bebida inexistente; `statusId` inválido; JSON malformado |
| 404 | Pedido ou rota inexistente |

Os erros voltam em JSON no formato `{ "erro": "mensagem" }`, e o front mostra essa mensagem no componente de alerta.

#### Persistência e testes
- Os pedidos ficam no arquivo `fornly.db`. O cardápio é regravado a partir do `seed.json` a cada inicialização, sem apagar os pedidos.
- **11 testes automatizados** (`npm test` dentro de `backend`): rotas de leitura, criação com cálculo do total (inclusive ignorando um total forjado pelo cliente), 12 casos de pedido inválido, alteração de status, remoção e códigos 404.
- No Render, o diretório raiz do serviço é `backend` (Build `npm install`, Start `npm start`).

## Decisões técnicas
- **Vue 3 + Vue Router + Bootstrap (CDN):** a base já vinha da aula, então mantive a stack e só reorganizei as telas.
- **Carrinho em um módulo próprio** (`src/carrinho.js`) com `reactive` do Vue. Como o estado é pequeno, não achei necessário usar Vuex ou Pinia.
- **URL da API em variável de ambiente:** removi todas as URLs `localhost:3000` do código. Em desenvolvimento ela vem de `.env.development` e em produção de `.env.production`.
- **Backend no mesmo formato do json-server:** comecei com o json-server e depois troquei por um backend próprio mantendo as rotas, para não precisar refazer o front.
- **SQLite em vez de Postgres:** é um arquivo só, sem servidor de banco para configurar. O custo é que o Render gratuito não guarda o arquivo entre reinícios.
- **Modal feito com Vue e classes do Bootstrap**, sem carregar o JavaScript do Bootstrap, que o projeto não usa.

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
O `npm run bancojson` (json-server com `banco_mock/db.json`) continua disponível como alternativa.

## Uso de IA
Usei o Claude (assistente de IA) como apoio durante o desenvolvimento: para planejar as etapas,auxilio para verificação do código no front-end e no `db.json`. Todo o projeto esta devidamente testado em deploy.
