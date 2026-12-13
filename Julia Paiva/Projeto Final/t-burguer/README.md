# Forno da Vila — Projeto Final

Neste projeto, parti do T-Burguer iniciado em sala e transformei a aplicação em uma pizzaria artesanal chamada **Forno da Vila**. A aplicação permite consultar o cardápio, personalizar uma pizza, criar pedidos e acompanhar seus status.

## Acesso

- **Site publicado no Vercel:** [https://forno-da-vila-julia.vercel.app](https://forno-da-vila-julia.vercel.app)
- **API pública:** [https://forno-da-vila-api.onrender.com](https://forno-da-vila-api.onrender.com)

## O que desenvolvi

- Adaptei a identidade visual, os textos, o cardápio, as opções de personalização e os dados da API para uma pizzaria.
- Criei uma seção destacada para a pizza de edição limitada.
- Adicionei estados de carregamento durante as consultas à API e alertas visuais para informações, erros, avisos e confirmações.
- Identifiquei os campos obrigatórios e validei os dados do pedido no formulário e na API.
- Adicionei notificações para criação, atualização de status e exclusão de pedidos.
- Após a criação de um pedido, a aplicação redireciona para a lista de pedidos.
- Substituí o json-server por uma API própria em Node.js, que valida os pedidos e calcula o total no servidor.

## Arquitetura e tecnologias

- **Frontend:** Vue 3, Vue Router e Bootstrap.
- **Backend:** API REST implementada em Node.js com os módulos nativos `http`, `fs` e `path`.
- **Dados:** arquivo JSON em `banco_mock/db.json`, usado para armazenar o cardápio, as opções e os pedidos.
- **Configuração da API no frontend:** variável de ambiente `VUE_APP_API_URL`.

```text
src/
  components/       Navegação, alertas, carregamento e formulário de pedido
  views/            Cardápio, personalização e lista de pedidos
  router/           Rotas da aplicação
backend/
  server.js         API REST própria
banco_mock/
  db.json           Cardápio, opções, status e pedidos
```

### Rotas da API

| Método | Rota | Uso |
| --- | --- | --- |
| GET | `/` | Verificar se a API está disponível |
| GET | `/menu` | Consultar pizzas e edição limitada |
| GET | `/tamanhos`, `/bordas`, `/opcionais` | Consultar opções de personalização |
| GET | `/status_pedido`, `/pedidos` | Consultar status e pedidos |
| POST | `/pedidos` | Criar pedido e calcular o total |
| PATCH | `/pedidos/:id` | Atualizar o status de um pedido |
| DELETE | `/pedidos/:id` | Excluir um pedido |

## Como executar localmente

**Requisitos:** Node.js 18 ou superior e npm.

1. Abra um terminal na pasta `Julia Paiva/Projeto Final/t-burguer` e instale as dependências:

   ```bash
   npm install
   ```

2. Em um terminal, inicie a API:

   ```bash
   npm run api
   ```

   A API ficará disponível em `http://localhost:3000`.

3. Em outro terminal, inicie a aplicação Vue:

   ```bash
   npm run serve
   ```

   Em desenvolvimento, o frontend usa a API em `http://localhost:3000`, configurada em `.env.development`.

4. Para gerar os arquivos de produção do frontend:

   ```bash
   npm run build
   ```

Os pedidos criados localmente são gravados em `banco_mock/db.json`.

## Publicação

### Frontend no Vercel

1. Importe o repositório no Vercel e defina `Julia Paiva/Projeto Final/t-burguer` como **Root Directory**.
2. Configure `npm run build` como **Build Command** e `dist` como **Output Directory**. Essas configurações também estão em `vercel.json`.
3. Nas variáveis de ambiente do projeto, configure `VUE_APP_API_URL` com a URL HTTPS pública da API.
4. Publique o site e teste o carregamento do cardápio e o fluxo de criação e manutenção dos pedidos.

### API Node.js no Render

1. Crie um serviço **Web Service** conectado ao repositório e defina `Julia Paiva/Projeto Final/t-burguer` como **Root Directory**.
2. Configure `npm install` como comando de build e `npm run api` como comando de inicialização.
3. No plano Free, não configure `DATABASE_PATH`: a API usa `banco_mock/db.json` incluído no projeto. Os pedidos podem ser apagados quando o serviço reiniciar ou for publicado novamente. Para mantê-los, use um plano com disco persistente, monte-o em `/var/data` e configure `DATABASE_PATH=/var/data/db.json`. Se o arquivo não existir, a API cria uma cópia inicial dos dados de demonstração.
4. Configure `VUE_APP_API_URL` no Vercel com a URL HTTPS gerada para a API e publique novamente o frontend.
5. Teste os endpoints da API e confirme que o site consegue consultar o cardápio e criar, atualizar e excluir pedidos.

## Decisões técnicas e limitações

- Usei os módulos nativos do Node.js para implementar a API sem adicionar dependências ao backend e para explicitar as operações HTTP e as validações dos pedidos.
- O arquivo JSON mantém a configuração simples para execução e demonstração. Em um serviço sem disco persistente, os pedidos podem ser perdidos após reinicializações; com um disco persistente, `DATABASE_PATH` permite armazená-los no volume montado.
- A API é destinada à demonstração do projeto: não possui autenticação e não deve ser usada para armazenar dados sensíveis ou atender pedidos reais sem controles adicionais.
- As imagens do cardápio são carregadas do Unsplash e dependem da disponibilidade desse serviço.
- Mantive a estrutura do projeto iniciado em sala como base; não criei uma aplicação do zero.
