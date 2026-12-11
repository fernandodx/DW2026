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

> **Limitações do mock:** os dados e pedidos são de demonstração. O serviço de
> hospedagem pode apagar alterações no arquivo JSON ao reiniciar ou redeployar;
> não use dados pessoais reais. A API mock não substitui autenticação nem um
> banco persistente.

### Links publicados

- **Site:** ainda não publicado — requer acesso autenticado à conta Vercel.
- **API:** ainda não publicada — requer criação do serviço de hospedagem Node.

Após a publicação, substitua os dois itens acima pelas URLs públicas finais.
