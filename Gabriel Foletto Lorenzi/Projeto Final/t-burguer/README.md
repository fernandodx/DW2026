# Fornly - Projeto Final (T-Burguer adaptado)

Projeto final da disciplina. Peguei o T-Burguer feito em sala e transformei em um **cardápio digital** chamado **Fornly**, pensado para pizzarias, com cardápio, carrinho de pedidos e acompanhamento de status. As pizzas do cardápio são uma demonstração.

- **Site:** https://dw2026-t-burguer-three.vercel.app/
- **API (json-server):** https://fornly-api.onrender.com/ (exemplo: [/menu](https://fornly-api.onrender.com/menu))

> A API fica no plano gratuito do Render e "dorme" depois de um tempo sem uso. O primeiro acesso pode demorar cerca de 1 minuto. Os pedidos ficam no `db.json` do servidor, então voltam ao estado original quando ele reinicia.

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
- Validação do nome do cliente, do tamanho e da borda, com aviso na tela.
- Botão de cancelar ou remover pedido.

### 3. Publicação
- Site no **Vercel** (arquivo `vercel.json` com rewrite para o Vue Router funcionar ao recarregar as páginas).
- API com **json-server** no **Render** (`npm start`). A URL da API é definida pela variável `VUE_APP_API_BASE_URL`.

## Decisões técnicas
- **Vue 3 + Vue Router + Bootstrap (CDN):** a base já vinha da aula, então mantive a stack e só reorganizei as telas.
- **Carrinho em um módulo próprio** (`src/carrinho.js`) com `reactive` do Vue. Como o estado é pequeno, não achei necessário usar Vuex ou Pinia.
- **URL da API em variável de ambiente:** removi todas as URLs `localhost:3000` do código. Em desenvolvimento ela vem de `.env.development` e em produção de `.env.production`.
- **json-server:** serve para a entrega e permite trocar o backend depois, desde que as rotas e o formato do JSON sejam os mesmos.
- **Modal feito com Vue e classes do Bootstrap**, sem carregar o JavaScript do Bootstrap, que o projeto não usa.

## O que não foi feito
- Loading nas requisições (2.1).
- Componente de alerta dinâmico por tipo, e seu uso nos campos obrigatórios e nas notificações de criar, deletar e alterar pedido (2.2, 2.3 e 2.4). Hoje existe só um aviso simples de erro.
- Destaque visual de itens "limitados" no cardápio (1.2). Tirei os itens limitados do tema.
- Backend próprio (item 5).

## Como rodar
```
npm install
npm run bancojson   # API em http://localhost:3000
npm run serve       # site em http://localhost:8080
```

## Uso de IA
Usei o Claude (assistente de IA) como apoio durante o desenvolvimento: para planejar as etapas,auxilio para verificação do código no front-end e no `db.json`. Todo o projeto esta devidamente testado em deploy.
