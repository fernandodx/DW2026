# Shaker Bar · Projeto Final de Desenvolvimento Web

Projeto final da disciplina de Desenvolvimento Web (UniCEUB), feito a partir do **T-Burguer** construído em sala. A hamburgueria virou o **Shaker Bar**, um bar de drinks: o cliente escolhe um drink no cardápio, monta o pedido (intensidade, adicionais, petiscos e observação) e o bar acompanha os pedidos, mudando o status ou excluindo.

- **Site publicado (Vercel):** https://shaker-bar.vercel.app

- **API publicada (Render):** https://shaker-bar-api.onrender.com

**Aluno:** Miguel Lira Miranda

---

## O que foi feito

### 1. Troca de tema: hamburgueria → bar de drinks

A troca foi completa, em todas as camadas:

| | T-Burguer (sala) | Shaker Bar |
|---|---|---|
| Nome e identidade | T-Burguer, preto e amarelo | Shaker Bar, roxo-escuro com menta e âmbar, fontes Pacifico e Poppins |
| Imagens | fotos de hambúrguer, logo e banner da hamburgueria | ilustrações SVG próprias de cada drink, logo, banner e favicon novos |
| Cardápio (`/menu`) | `burgues` e `limitado` | `drinks` e `limitado`, com campo novo `copo` |
| Escolha principal | `tipos_pontos` (ponto da carne) | `intensidades` (Suave, Equilibrado, Forte, Sem álcool) |
| Opcionais | `complemento` e `bebidas` | `adicionais` e `petiscos`, com preço |
| Pedido | nome, ponto, bebidas, complemento | nome, **mesa**, drink, intensidade, adicionais, petiscos, **observação** e **valor total** |
| Status | 6 status de entrega | 5 status de bar (recebido, em preparo, pronto, entregue na mesa, cancelado) |

**Itens limitados com destaque (1.2):** os drinks de `menu.limitado` aparecem primeiro, numa seção "Edição limitada", com borda e brilho âmbar, faixa "Só por tempo limitado" e botão de cor diferente.

### 2. Usabilidade

- **2.1 Loading:** o `LoadingComponent` (copo chacoalhando + spinner) aparece enquanto o cardápio, as opções do formulário e os pedidos são buscados. O botão de confirmar mostra "Enviando pedido..." e fica desabilitado durante o envio, para não criar pedido duplicado.
- **2.2 Alerta dinâmico:** o `AlertComponent` recebe o `tipo` por prop (`sucesso`, `erro`, `alerta` ou `info`), e cada tipo tem ícone, título padrão e layout próprios: o de erro tem fundo vermelho sólido, o de aviso tem borda tracejada, o de sucesso tem barra lateral e o de informação é discreto. Ele também aceita uma lista de itens e conteúdo extra por slot (ex.: botão "Tentar de novo").
- **2.3 Campos obrigatórios:** o formulário mostra um alerta `info` dizendo quais campos são obrigatórios (marcados com `*`). Se o usuário tentar enviar com algo faltando, aparece um alerta `alerta` listando exatamente o que falta, e os campos ficam em vermelho.
- **2.4 Notificações de CRUD:** criar, alterar status e excluir pedido mostram uma notificação no canto da tela, que some sozinha em 5 segundos. Erros da API também viram notificação.
- **2.5 Redirecionamento:** depois de criar o pedido, o usuário vai direto para `/pedidos`. A notificação de sucesso continua aparecendo na tela nova.

Outras melhorias: exclusão em dois cliques (Confirmar/Cancelar), botão "Atualizar" na lista, pedidos mais novos primeiro, mensagem quando não há pedidos, aviso quando a API está fora do ar, rota inexistente redireciona para o cardápio, layout responsivo.

### 3. Deploy

- **Front-end** publicado na **Vercel** (passo a passo abaixo). O `vercel.json` redireciona todas as rotas para o `index.html`, para que abrir `/pedidos` direto pelo link não dê erro 404 (o Vue Router usa `createWebHistory`).
- **API** publicada no **Render** usando o backend próprio (item 5), que tem as mesmas rotas do json-server.

### 4. README

Este arquivo. O mesmo texto foi usado na descrição do Pull Request.

### 5. Desafio: backend próprio

A pasta `backend/` tem uma API em **Node.js + Express** que substitui o json-server. As rotas são as mesmas, então o front funciona com os dois sem mudar nada. A diferença é que o backend faz o que o json-server não faz:

- **Valida o pedido:** recusa com erro 400 se faltar nome, mesa (1 a 99), intensidade ou drink, e a mensagem de erro aparece no front.
- **Calcula o valor total no servidor:** procura o drink, os adicionais e os petiscos pelo `id` no próprio banco e soma os preços de lá. Se alguém alterar o preço pelo navegador, não adianta.
- **Valida o status** no `PATCH` e responde 404 quando o pedido não existe.

---

## Decisões técnicas

- **Partir do projeto de sala, não do zero:** mantive a estrutura do T-Burguer (Vue CLI, Vue Router, as 3 telas, `PedidoComponent`, envio do item escolhido pela query da rota, Bootstrap via CDN) e fui trocando e melhorando por cima.
- **Camada de serviço (`src/services/api.js`):** no projeto de sala cada tela chamava `fetch("http://localhost:3000/...")`. Juntei todas as chamadas num arquivo só, que lê a URL do `.env`. Assim a mesma build funciona local e publicada, e o tratamento de erro (API fora do ar, resposta com erro) fica num lugar só.
- **Variáveis de ambiente:** `.env.development` aponta para `http://localhost:3000` e `.env.production` para a API no Render. Na Vercel, a variável `VUE_APP_API_BASE_URL` também pode ser definida no painel.
- **Notificações globais (`src/services/notificacoes.js`):** uma lista `reactive` do Vue fora dos componentes. Qualquer tela chama `notificar(tipo, mensagem)` e o `NotificacoesComponent` (no `App.vue`) mostra. Como não depende da tela atual, a notificação sobrevive ao redirecionamento depois de criar o pedido. Para algo tão pequeno não precisei do Pinia.
- **Reaproveitamento:** o mesmo `AlertComponent` é usado nos alertas da página e nas notificações.
- **Imagens em SVG próprias:** leves, nítidas em qualquer tela e sem depender de link externo que pode sair do ar.
- **Tema escuro do Bootstrap (`data-bs-theme="dark"`) + variáveis CSS** (`--bar-menta`, `--bar-ambar`...) no `App.vue`, para manter as cores iguais em todos os componentes.
- **Backend com arquivo JSON:** o Express lê e grava `backend/dados/db.json` com o módulo `fs`, para ser fácil de entender e de conferir. No plano gratuito do Render os dados voltam ao estado inicial quando o servidor reinicia, o que é aceitável para um projeto acadêmico.

---

## Estrutura

```
t-burguer/
├── backend/                  # API própria (Node + Express)
│   ├── dados/db.json         # dados iniciais da API
│   ├── banco.js              # leitura e gravação do JSON
│   └── server.js             # rotas e validações
├── banco_mock/db.json        # mesmo banco, para o json-server
├── public/
│   ├── img/                  # logo, banner e drinks (SVG)
│   └── index.html
├── src/
│   ├── components/
│   │   ├── AlertComponent.vue        # alerta dinâmico (sucesso/erro/alerta/info)
│   │   ├── BannerComponent.vue
│   │   ├── LoadingComponent.vue
│   │   ├── NavBarComponent.vue
│   │   ├── NotificacoesComponent.vue # notificações no canto da tela
│   │   └── PedidoComponent.vue       # formulário do pedido
│   ├── services/
│   │   ├── api.js                    # todas as chamadas HTTP
│   │   └── notificacoes.js
│   ├── views/
│   │   ├── MenuView.vue              # cardápio
│   │   ├── ConfiguracaoPedidoView.vue
│   │   └── PedidosView.vue           # lista, status e exclusão
│   ├── router/index.js
│   └── App.vue
├── .env.development
├── .env.production
└── vercel.json
```

---

## Como rodar localmente

Requisito: Node.js 18 ou mais novo.

```bash
npm install
```

Em um terminal, suba **uma** das APIs (as duas usam a porta 3000):

```bash
# opção 1: json-server, como em sala
npm run bancojson

# opção 2: backend próprio
npm --prefix backend install   # só na primeira vez
npm run backend
```

Em outro terminal, suba o site:

```bash
npm run serve
```

O site abre em `http://localhost:8080`.

---

## Rotas da API

| Método | Rota | O que faz |
|---|---|---|
| GET | `/menu` | drinks e itens de edição limitada |
| GET | `/opcionais` | adicionais e petiscos |
| GET | `/intensidades` | opções de intensidade |
| GET | `/status_pedido` | status possíveis |
| GET | `/pedidos` | lista os pedidos |
| GET | `/pedidos/:id` | um pedido |
| POST | `/pedidos` | cria um pedido (valida e calcula o total) |
| PATCH | `/pedidos/:id` | altera o status (`{ "statusId": 2 }`) |
| DELETE | `/pedidos/:id` | exclui o pedido |

---

## Deploy

### API no Render

1. Em [render.com](https://render.com), **New → Web Service** e conecte o repositório `miranda024/DW2026`.
2. **Root Directory:** `Miguel Miranda/Projeto Final/t-burguer/backend`
3. **Build Command:** `npm install` · **Start Command:** `npm start` · plano **Free**.
4. Depois do deploy, abra a URL gerada: deve aparecer `{"api":"Shaker Bar", ...}`.

No plano gratuito o servidor "dorme" depois de um tempo sem uso, e a primeira requisição pode levar quase um minuto. O loading do site cobre essa espera.

### Front-end na Vercel

1. Em [vercel.com](https://vercel.com), **Add New → Project** e importe o repositório `miranda024/DW2026`.
2. **Root Directory:** `Miguel Miranda/Projeto Final/t-burguer` (a Vercel detecta o Vue CLI; build `npm run build`, saída `dist`).
3. Em **Environment Variables**, crie `VUE_APP_API_BASE_URL` com a URL da API no Render, sem barra no final.
4. **Deploy.**
