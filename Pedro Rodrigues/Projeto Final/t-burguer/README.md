# Camisa 10

Loja de camisas de futebol feita como projeto final da disciplina de Desenvolvimento Web.

**Site publicado:** https://camisa10-shop.vercel.app

**API:** https://camisa10-api.onrender.com

## Objetivo

O projeto foi desenvolvido a partir do T-Burguer, a hamburgueria construída nas aulas. A base foi mantida e o segmento mudou para uma loja de camisas de futebol. Além da troca de tema, foram feitas melhorias de usabilidade, a publicação do sistema e um backend próprio no lugar do json-server.

## Tecnologias utilizadas

- Vue 3 com Options API, Vue Router e Bootstrap: as mesmas do T-Burguer, para manter o projeto como uma evolução do que foi feito em aula.
- Node.js com Express: uma forma simples de criar uma API com poucas rotas.
- PostgreSQL com a biblioteca pg: banco relacional gratuito, onde os pedidos ficam salvos.
- Vercel, Render e Neon: hospedagem gratuita do site, da API e do banco.

## Alterações realizadas

- Tema: nome, logo, banner, cores, textos, imagens e dados agora são da Camisa 10. No lugar de ponto da carne, complementos e bebidas, o pedido tem tamanho, nome e número na camisa, patches e acessórios.
- As camisas da chave `limitado` do `/menu` aparecem em destaque, em uma seção própria com borda dourada e selo. O catálogo também ganhou filtro por categoria.
- Usabilidade:
  - indicador de carregamento em todas as requisições;
  - componente de alerta reutilizável para sucesso, erro, aviso e informação;
  - aviso dos campos obrigatórios que faltam antes de enviar o pedido;
  - notificação ao criar, alterar e excluir pedidos;
  - redirecionamento para a tela de pedidos depois de criar um pedido, com a mensagem de confirmação.
- O endereço da API saiu do código e passou para uma variável de ambiente.
- O json-server foi substituído por um backend próprio, explicado na seção seguinte.

## Arquitetura

O site em Vue faz as requisições para a API em Express, que grava os pedidos no PostgreSQL.

O json-server apenas simula uma API: não valida os dados e grava tudo em um arquivo. No backend próprio, que fica na pasta `backend`:

- os endpoints continuam os mesmos, incluindo o `/menu` com a chave `limitado`;
- o catálogo fica no arquivo `dados.json` e os pedidos ficam no PostgreSQL;
- a tabela de pedidos é criada automaticamente quando o servidor inicia;
- os dados do pedido são validados, e se houver erro a API devolve a lista de problemas, que aparece no alerta;
- o valor total é calculado no servidor, com os preços do catálogo.

O endereço da API fica na variável `VUE_APP_API_BASE_URL`. O arquivo `.env.development` aponta para `localhost:3000` e o `.env.production` aponta para a API publicada.

## Como executar

É preciso ter o Node.js 20.12 ou mais recente e um banco PostgreSQL.

**Backend:**

```bash
cd backend
npm install
```

Copie o arquivo `.env.example` para `.env`, preencha a `DATABASE_URL` com os dados do banco e inicie a API, que roda na porta 3000:

```bash
npm start
```

**Frontend**, em outro terminal, na pasta `t-burguer`:

```bash
npm install
npm run serve
```

Para gerar a versão de produção, use:

```bash
npm run build
```

## Publicação

- Frontend na Vercel: https://camisa10-shop.vercel.app. O arquivo `vercel.json` faz as rotas do Vue Router funcionarem ao atualizar a página.
- Backend no Render: https://camisa10-api.onrender.com. O build usa `npm ci` e o início usa `npm start`.
- Banco PostgreSQL no Neon. A conexão com o banco (`DATABASE_URL`) e o endereço do site liberado no CORS (`FRONTEND_URL`) são configurados como variáveis no Render.

## Observações

- O Render gratuito desliga a API quando ela fica parada, então o primeiro acesso pode demorar cerca de um minuto.
- É um projeto acadêmico, sem login de usuários. Use apenas dados fictícios nos pedidos.
- O desenvolvimento teve o apoio de uma ferramenta de inteligência artificial. Por isso, seguindo a orientação do professor, foi feito o backend próprio no lugar do json-server.

Pedro Rodrigues
