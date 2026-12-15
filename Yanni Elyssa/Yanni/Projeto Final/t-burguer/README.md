# T-Gloss (projeto T-Burguer com novo tema)

Aplicação Vue 3 onde o cliente **monta o seu próprio gloss labial**: escolhe o gloss base, o acabamento, os aromas e os extras. O projeto partiu do T-Burguer feito em sala e mantém o mesmo formato do site (navbar, banner, cardápio em cards, configuração de pedido e lista de pedidos).

- **Site publicado (Vercel):** https://t-gloss.vercel.app
- **API publicada (json-server no Render):** https://api-tgloss.onrender.com
- **Repositório da API:** https://github.com/YanniMaia/api-tgloss

## O que foi feito

### Item 1 - Troca de tema
- Hambúrguer virou gloss; ponto da carne virou **acabamento** (brilho intenso, acetinado, glitter, holográfico, volume); bebidas viraram **aromas**; complementos viraram **extras**.
- Visual novo: paleta ameixa e rosa, fontes Bricolage Grotesque e Nunito, banner e favicon novos.
- Imagens novas (SVG feitas para o projeto) para banner, glosses, aromas e extras.
- Banco/API refeitos: `acabamentos`, `status_pedido`, `opcionais` (aromas e extras), `menu` (glosses e limitado) e `pedidos`.
- **Itens limitados:** a lista `menu.limitado` aparece no topo do cardápio em cards maiores, com borda degradê, sombra rosa e faixa "Edição limitada".
- Correção: o navbar apontava para `/menu`, rota que não existia. Agora `/menu` redireciona para `/`.

### Item 2 - Usabilidade
- **2.1 Loading:** todas as requisições passam por `src/services/api.js`, que liga e desliga um loading global (`LoadingComponent`). Usa um contador, então requisições simultâneas não desligam o loading cedo demais.
- **2.2 Alerta dinâmico:** `AlertaComponent` recebe `tipo` (`sucesso`, `erro`, `alerta`, `info`). Cada tipo tem cor, ícone e estilo de borda próprios.
- **2.3 Campos obrigatórios:** nome e acabamento são marcados com `*`. Ao enviar com campo vazio, o `AlertaComponent` do tipo alerta lista o que falta e os campos ficam destacados.
- **2.4 Notificações:** criar, modificar (edição e troca de status) e excluir pedido mostram um aviso (toast) de sucesso. Falhas de rede mostram um aviso de erro.
- **2.5 Redirecionamento:** depois de criar (ou editar) um pedido, o app vai para `/pedidos`.
- A tela de pedidos, que era só um título, agora lista os pedidos com status, edição e exclusão (CRUD completo).

### Item 3 - Deploy
- Front-end na **Vercel**, com `vercel.json` para as rotas do vue-router funcionarem ao recarregar a página.
- API com **json-server** no **Render**, seguindo o guia da disciplina (pasta `api-tgloss`, com `index.js`, `package.json` e `db.json`).
- A URL da API vem da variável `VUE_APP_API_URL`; sem ela, usa `http://localhost:3000`.

### Item 5 - Backend próprio
- A pasta `backend-proprio` tem um servidor Node + Express com as mesmas rotas do json-server. Persiste em `db.json` e valida o pedido no servidor (retorna 400 com a lista de erros). Para usar, basta apontar `VUE_APP_API_URL` para ele.

## Decisões técnicas
- **Vue 3 com Options API e Bootstrap**, como no projeto de sala, para manter o formato do site.
- **Estado global mínimo** (`src/store/feedback.js`, com `reactive` do Vue) em vez de Vuex/Pinia: só precisamos de loading e alertas, então uma dependência a mais não se justificava.
- **Um único serviço de API:** loading e tratamento de erro ficam em um só lugar, e as telas não repetem `fetch`.
- **Alerta presentacional + container:** o mesmo `AlertaComponent` serve para avisos dentro do formulário e para os toasts globais.
- **Pedido guarda cópia** do gloss, acabamento, aromas, extras e total, para o histórico não mudar se o cardápio mudar.
- **Imagens em SVG:** leves, sem problema de direitos autorais e na cor de cada produto.
- **Rotas:** `/` (menu), `/config-pedido` (novo pedido ou `?editar=ID`), `/pedidos`.

## Estrutura
```
t-burguer/
  banco_mock/db.json      banco do json-server local
  backend-proprio/        backend Express (item 5)
  public/                 index.html, favicon e imagens
  src/
    components/           NavBar, Banner, Alerta, AlertaContainer, Loading, Pedido
    views/                MenuView, ConfiguracaoPedidoView, PedidosView
    services/api.js       acesso à API (loading + erros)
    store/feedback.js     estado de loading e alertas
    router/index.js
  vercel.json
api-tgloss/               repositório separado da API (json-server para o Render)
```

## Como executar
```
npm install
npm run bancojson     # API local em http://localhost:3000
npm run serve         # site em http://localhost:8080 (outro terminal)
```
Para usar o backend próprio no lugar do json-server:
```
cd backend-proprio
npm install
npm start
```

## Como publicar
1. **API:** crie o repositório `api-tgloss` com o conteúdo da pasta `api-tgloss`, publique no Render (Build `npm install`, Start `npm start`) e copie a URL.
2. **Site:** no projeto Vue, crie a variável `VUE_APP_API_URL` com a URL do Render (sem barra no final) e importe o repositório na Vercel.
3. Atenção: no plano gratuito do Render a API "dorme" após 15 minutos e o primeiro acesso demora até 50 segundos. O banco volta ao `db.json` do GitHub quando a máquina reinicia.
