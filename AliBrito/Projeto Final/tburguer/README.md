# Forno & Fatia

Projeto acadêmico de uma pizzaria artesanal, desenvolvido em Vue 3 com uma API
mockada em `json-server`.

## O que foi feito

- Substituição do tema de hamburgueria por uma pizzaria: nome, identidade visual
  em tons de tomate, creme e manjericão, banner, favicon, cardápio, imagens e
  opções de personalização.
- Destaque para pizzas de edição limitada, com seção exclusiva, selo e borda
  diferenciada no cardápio.
- Formulário de pedido com tamanho, borda, adicionais, bebidas, dados de entrega
  e cálculo do total. Os campos obrigatórios são identificados no formulário e
  explicados por alerta.
- Lista de pedidos com atualização de status e exclusão. A criação redireciona
  para essa lista; as operações exibem notificações de sucesso ou erro.
- Indicadores de carregamento durante consultas e operações da API e alertas
  dinâmicos para erros, avisos e confirmações.
- API configurável por variável de ambiente e inicialização compatível com
  provedores Node que definem a porta em `PORT`.

## Escolhas técnicas

- **Vue 3 e Vue Router:** preservam a estrutura original e organizam o cardápio,
  a personalização e o acompanhamento dos pedidos como telas distintas.
- **json-server:** fornece endpoints REST de leitura e gravação sem exigir um
  backend real para este protótipo. O arquivo `banco_mock/db.json` concentra o
  cardápio e as opções da pizzaria.
- **Fetch API:** mantém as chamadas HTTP sem dependências extras; o endereço da
  API pode ser configurado para desenvolvimento e produção.
- **Bootstrap 5:** reaproveita o CSS já presente no projeto, com componentes e
  comportamento responsivo; estilos próprios aplicam a identidade da pizzaria.
- **Imagens do Unsplash:** usadas como imagens remotas de demonstração. Uma
  conexão com a internet é necessária para carregá-las.

## Executar localmente

Requer Node.js e npm.

```bash
npm install
npm run bancojson
```

Em outro terminal, dentro desta pasta:

```bash
npm run serve
```

A aplicação fica em `http://localhost:8080` e a API em `http://localhost:3000`.
Para apontar para outra API, copie `.env.example` para `.env.local` e altere
`VUE_APP_API_URL`. Reinicie o servidor de desenvolvimento depois de mudar essa
variável.

Para validar a versão de produção:

```bash
npm run build
```

## Publicação

O front-end está configurado para hospedagem estática na Vercel (`vercel.json`),
incluindo fallback para as rotas do Vue Router. A API precisa ser publicada
separadamente: a Vercel não mantém as gravações de um `json-server` em disco.
O `server.js` inicia o mock em `PORT` e pode ser usado em um serviço Node, como
Render.

1. Publique o repositório no GitHub, se ainda não estiver disponível nele.
2. Crie um Web Service Node no Render para o repositório e use o diretório raiz
   `AliBrito/Projeto Final/tburguer`, comando de build `npm install` e comando
   de início `npm start`. Copie a URL pública gerada para a etapa seguinte.
3. Na Vercel, importe o repositório e defina o diretório raiz como
   `AliBrito/Projeto Final/tburguer`. Configure `VUE_APP_API_URL` com a URL do
   Render antes do build e publique o site.
4. Se mudar o endereço da API depois, atualize `VUE_APP_API_URL` na Vercel e
   faça um novo deploy do front-end.

### Corrigir `Failed to fetch` na Vercel

O front-end estático não executa o `json-server`; ele precisa de uma API
publicada separadamente. `localhost:3000` só funciona durante o desenvolvimento
na própria máquina e não é um endereço acessível aos visitantes do site.

1. Publique/inicie o serviço `server.js` em um host Node e copie a URL pública
   HTTPS, por exemplo `https://minha-api.onrender.com`.
2. Abra essa URL seguida de `/pizzas` no navegador. A resposta precisa ser uma
   lista JSON; se não abrir, confira se o serviço está ativo e os logs do host.
3. Na Vercel, abra o projeto em **Settings → Environment Variables** e adicione
   `VUE_APP_API_URL` com somente a origem da API, como
   `https://minha-api.onrender.com` (sem `/pizzas`), para o ambiente **Production**.
4. Salve a variável e faça **Redeploy** do último deploy. Variáveis `VUE_APP_*`
   são incluídas no build do Vue: salvar a variável sem reconstruir o site não
   altera o bundle já publicado.
5. Se o endpoint `/pizzas` responder, mas o site ainda falhar, confira se a API
   permite CORS e se a URL configurada usa HTTPS.

> **Limitações do mock:** os dados e pedidos são de demonstração. O serviço de
> hospedagem pode apagar alterações no arquivo JSON ao reiniciar ou redeployar;
> não use dados pessoais reais. A API mock não substitui autenticação nem um
> banco persistente.

### Links publicados

- **Site:** [Forno & Fatia na Vercel](https://pizzaria-bay-seven.vercel.app/)
- **API:** adicione aqui a URL pública do serviço Node quando for publicada.
