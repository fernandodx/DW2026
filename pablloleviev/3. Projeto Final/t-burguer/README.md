> ⚠️ **AVISO AO PROFESSOR:** a API está no plano gratuito do Render, que "dorme" após alguns minutos sem uso. **Na primeira abertura do site o cardápio pode levar cerca de 1 minuto para aparecer.** Não é erro: aguarde e atualize a página. Depois disso funciona normalmente.

# Grão Raro — cafeteria de especialidade

Projeto Final (N2) de Desenvolvimento Web. Partiu do **T-Burguer** feito em sala e foi convertido em um site para uma cafeteria de especialidade, a **Grão Raro**.

- **Site publicado (Vercel):** https://grao-raro-eta.vercel.app
- **API publicada (Render):** https://api-tburguer-4pqi.onrender.com (repo: https://github.com/pablloleviev/api-tburguer)

## O que foi feito

| Item | Entrega |
|---|---|
| 1 / 1.1 | Troca completa de tema: hambúrguer virou café. Novas cores (café, creme e dourado), logo e textos, ilustrações SVG próprias, campos novos (origem, torra, notas, moagem, tamanho, adicionais) e novo `db.json`. |
| 1.2 | Itens `limitado` de `/menu` aparecem no topo, com borda e brilho dourados, fita "LIMITADO" e contador de estoque. |
| 2.1 | Loading global (`LoadingComponent`) ligado a todas as requisições HTTP pelo wrapper `api()`. |
| 2.2 | `AlertComponent` com 4 tipos (erro, alerta, info e sucesso), cada um com cor, ícone e título próprios. |
| 2.3 | Campos obrigatórios (nome, moagem, tamanho) são listados num alerta quando faltam. |
| 2.4 | Alertas ao criar, alterar o status e excluir um pedido. |
| 2.5 | Depois de criar um pedido, o usuário é redirecionado para `/pedidos`. |

## Escolhas técnicas

- **Cafeteria:** já existia cardápio e pedido, então o tema se encaixa sem forçar. O item "limitado" ficou natural como microlote raro.
- **Ilustrações em SVG:** são geradas localmente e não dependem de imagens externas que podem sair do ar.
- **`src/services/ui.js`:** um único ponto concentra a URL da API, o loading e os alertas. Usa `reactive` do Vue 3, sem biblioteca extra.
- **Variável `VUE_APP_API_URL`:** troca a API local pela de produção sem mexer no código.
- **`vercel.json`:** reescreve as rotas para o `index.html`, porque o router usa o modo history.

## Como rodar

```
npm install
npm run bancojson   # API em http://localhost:3000
npm run serve       # site em http://localhost:8080
```

## Publicação

1. **Site (Vercel):** importar o repositório e definir `VUE_APP_API_URL` com a URL da API.
2. **API (Render):** repositório `api-tburguer` (Express), Build `npm install` e Start `npm start`.

## Desafio 5 — backend próprio

O json-server foi substituído por uma API própria em Node + Express (repositório `api-tburguer`), com as mesmas rotas e validação dos campos obrigatórios no servidor.
