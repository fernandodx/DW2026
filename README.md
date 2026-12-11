# TechStore — loja virtual acadêmica

Projeto de comércio eletrônico de eletrônicos, evoluído do frontend Vue
existente para incluir API REST própria, autenticação, CRUD, PostgreSQL,
documentação OpenAPI e testes. Catálogo, preços e imagens são fictícios.

## Funcionalidades

- Catálogo público pesquisável por produto, categoria e descrição.
- Cadastro e login com senha armazenada como hash bcrypt e token JWT.
- Rotas de checkout e pedidos protegidas por autenticação.
- CRUD completo de produtos, categorias e pedidos na API.
- Pedidos associados ao usuário; preço e total são calculados no servidor.
- Reserva de estoque e criação do pedido na mesma transação PostgreSQL.
- Status sequencial administrado por usuário com papel `ADMIN`.
- Swagger UI, validação de payload e erros JSON consistentes.

## Tecnologias e arquitetura

- **Frontend:** Vue 3, Vue Router 4, Bootstrap e serviço HTTP centralizado.
- **Backend:** Node.js 22, Express, Zod, JWT e bcrypt.
- **Banco/ORM:** PostgreSQL 16 em Docker Compose e Prisma.
- **Qualidade:** Node Test Runner, Supertest e build/lint do Vue CLI.
- **Documentos:** BRD, ERS/SRS, diagramas Mermaid, cronograma e relatório HTML.

O protótipo JSON Server permanece apenas como referência dos dados de catálogo.
A aplicação atual usa `api/` e PostgreSQL. Veja
[`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md).

## Pré-requisitos

- Node.js 22 (ou compatível com Vue CLI/Prisma) e npm.
- Docker Desktop com Docker Compose disponível para API + PostgreSQL.

## Início rápido com Docker

Na raiz do projeto:

```bash
docker compose up --build
```

O serviço `db` inicia PostgreSQL; o serviço `api` aplica o schema Prisma,
carrega as categorias e produtos do catálogo fictício e cria um administrador
local. Endereços:

- Frontend (iniciado separadamente): `http://localhost:8080`
- API e health check: `http://localhost:3001/api/health`
- Swagger UI: `http://localhost:3001/api/docs`
- OpenAPI JSON: `http://localhost:3001/api/docs.json`
- PostgreSQL: `localhost:5432`

Para a credencial de demonstração local, use `admin@techstore.local` e
`ChangeMe!2026` (ou configure `ADMIN_EMAIL` e `ADMIN_PASSWORD`). **Esses valores
são somente para demonstração local. Troque as senhas, segredo JWT e senha do
banco antes de qualquer implantação.**

Em outro terminal:

```bash
npm install
npm run serve
```

O frontend usa por padrão `/api` em produção e na raiz do projeto. Para apontar
para outra API, crie
`.env.local` na raiz:

```env
VUE_APP_API_URL=http://localhost:3001/api
```

Reinicie o servidor Vue após alterar variáveis `VUE_APP_*`.

## Execução local da API sem Docker

1. Inicie um PostgreSQL local e crie o banco `techstore`.
2. Copie `api/.env.example` para `api/.env` e ajuste as credenciais.
3. Configure `ADMIN_PASSWORD` com no mínimo 12 caracteres e
   `JWT_SECRET` com pelo menos 32 caracteres aleatórios.
4. Execute:

```bash
npm --prefix api install
npm --prefix api run db:generate
npm --prefix api run db:push
npm --prefix api run db:seed
npm --prefix api run dev
```

Nunca versionar `api/.env`. A carga inicial usa
[`banco_mock/db.json`](banco_mock/db.json) apenas como fonte dos produtos e
categorias da demonstração.

## API REST

Todas as rotas abaixo são prefixadas por `/api`. Operações administrativas
exigem `Authorization: Bearer <JWT>`.

| Recurso | Operações | Permissão |
|---|---|---|
| `/auth/register`, `/auth/login`, `/auth/me` | Cadastro, login, perfil | Público / autenticado |
| `/categories`, `/categories/:id` | GET, POST, GET, PUT, DELETE | Leitura pública; escrita ADMIN |
| `/products`, `/products/:id` | GET, POST, GET, PUT, DELETE | Leitura pública; escrita ADMIN |
| `/orders`, `/orders/:id` | GET, POST, GET, PATCH, DELETE | Cliente autenticado; escopo próprio; transição ADMIN |
| `/health` | GET | Público |

O Swagger documenta payloads, parâmetros, respostas, autenticação e erros.
Consulte a documentação interativa em `/api/docs`.

## Testes e validação

Os testes de rota usam repositório isolado e não precisam iniciar o PostgreSQL:

```bash
npm --prefix api test
```

Validações do frontend:

```bash
npm run lint
npm run build
```

Os 11 testes cobrem health, documentação Swagger, JSON malformado, catálogo
público, login, credenciais inválidas, autorização administrativa, isolamento
de pedidos, validação de quantidade, cálculo/reserva de estoque e rejeição de
token ausente.

## Repositório e entrega

- Repositório oficial: https://github.com/fernandodx/DW2026
- Fork do projeto: https://github.com/Pedro2405004/DW2026
- Branch da entrega: `projeto-techstore-final-v2`
- Pull Request: https://github.com/fernandodx/DW2026/pull/27

## Documentação da entrega

- [BRD — Requisitos de negócio](docs/BRD.md)
- [ERS/SRS — Requisitos funcionais e não funcionais](docs/SRS.md)
- [Arquitetura e diagramas](docs/ARCHITECTURE.md)
- [Planejamento e registro de execução](docs/EXECUTION-PLAN.md)
- [Relatório profissional de evidências (imprimir para PDF)](docs/EVIDENCIAS.html)

O relatório HTML contém cabeçalho, rodapé, rastreabilidade e uma captura real
da tela de login. O Pull Request contém o código completo da entrega.

### Verificação realizada

- Build de produção do frontend concluído com sucesso.
- 11 testes da API concluídos com sucesso.
- Catálogo, login, compra e criação de pedido demonstrados no frontend local.
- Docker Desktop não estava disponível no ambiente usado para a demonstração
  final; o Compose permanece configurado e validável com `docker compose up --build`.

Para executar todas as verificações disponíveis:

```bash
npm run check
```

## Encerramento do ambiente

```bash
docker compose down
```

Para remover também os dados persistidos do banco local, execute
`docker compose down -v` deliberadamente. Não use essa opção se quiser manter
os pedidos cadastrados.

## Escopo e implantação

Este projeto possui configuração pronta para GitHub, Docker, Render e Vercel.
Os links públicos de implantação dependem da aprovação do Pull Request e da
configuração das variáveis de ambiente em cada plataforma. Não há processamento
de pagamentos nem dados comerciais reais.
