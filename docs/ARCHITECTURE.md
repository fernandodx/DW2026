# TechStore — Arquitetura e Diagramas

## 1. Decisões arquiteturais

O frontend Vue existente é preservado. O backend foi separado em `api/` com
Express, validação Zod, middleware de autenticação/autorização, Prisma ORM e
PostgreSQL. Os handlers HTTP ficam em `api/src/app.js`, a inicialização e
recursos de ambiente em `api/src/server.js`, e o contrato OpenAPI em
`api/src/openapi.js`.

Essa solução mantém o projeto simples o suficiente para avaliação de disciplina,
mas separa responsabilidades e mantém regras de integridade no servidor e no
banco. A transação da compra evita confiar no preço enviado pelo navegador e
protege o estoque contra pedidos concorrentes.

## 2. Componentes e fluxo de dependências

```mermaid
flowchart LR
  Browser[Vue 3 / Vue Router] -->|HTTPS em produção; JSON + JWT| REST[Express REST API]
  REST --> SEC[Middleware JWT / autorização]
  REST --> VAL[Validação Zod]
  REST --> ORM[Prisma ORM]
  REST --> DOC[Swagger UI / OpenAPI]
  ORM --> DB[(PostgreSQL)]
  SEED[Seed de demonstração] --> ORM
  DB -. container Docker Compose .- DOCKER[Docker]
```

## 3. Diagrama de casos de uso

```mermaid
flowchart LR
  visitor((Visitante))
  customer((Cliente))
  admin((Administrador))
  catalog[Consultar catálogo]
  account[Criar conta / entrar]
  order[Realizar pedido]
  own[Consultar / cancelar pedido próprio]
  manage[Gerenciar produtos]
  categories[Gerenciar categorias]
  all[Consultar pedidos]
  status[Avançar status do pedido]
  docs[Consultar Swagger]
  visitor --> catalog
  visitor --> account
  visitor --> docs
  customer --> catalog
  customer --> order
  customer --> own
  admin --> catalog
  admin --> manage
  admin --> categories
  admin --> all
  admin --> status
  admin --> docs
```

## 4. Diagrama de classes / domínio

```mermaid
classDiagram
  class User {
    +UUID id
    +string name
    +string email
    +string passwordHash
    +Role role
    +DateTime createdAt
  }
  class Category {
    +UUID id
    +string name
    +DateTime createdAt
  }
  class Product {
    +UUID id
    +string name
    +UUID categoryId
    +decimal price
    +decimal oldPrice
    +int stock
    +bool limited
    +bool isNew
  }
  class Order {
    +UUID id
    +UUID userId
    +UUID productId
    +string productName
    +decimal unitPrice
    +int quantity
    +decimal total
    +OrderStatus status
    +DateTime createdAt
  }
  Category "1" --> "0..*" Product : classifica
  User "1" --> "0..*" Order : realiza
  Product "0..1" --> "0..*" Order : snapshot de compra
```

## 5. Diagrama entidade-relacionamento

```mermaid
erDiagram
  USER ||--o{ ORDER : places
  CATEGORY ||--o{ PRODUCT : classifies
  PRODUCT o|--o{ ORDER : snapshots
  USER {
    uuid id PK
    varchar name
    varchar email UK
    varchar password_hash
    varchar role
  }
  CATEGORY {
    uuid id PK
    varchar name UK
    datetime created_at
  }
  PRODUCT {
    uuid id PK
    uuid category_id FK
    varchar name
    decimal price
    decimal old_price
    integer stock
    boolean limited
    boolean is_new
  }
  ORDER {
    uuid id PK
    uuid user_id FK
    uuid product_id FK
    varchar product_name
    decimal unit_price
    integer quantity
    decimal total
    varchar status
    datetime created_at
  }
```

`Order.productId` aceita nulo: remover um produto mantém os dados históricos do
pedido (`productName`, `productImage` e preços), sem impedir a exclusão do
catálogo. Categorias com produtos não podem ser removidas por integridade
referencial (`onDelete: Restrict`).

## 6. Sequência de autenticação

```mermaid
sequenceDiagram
  actor Cliente
  participant Vue as Frontend Vue
  participant API as Express API
  participant DB as PostgreSQL
  Cliente->>Vue: Envia e-mail e senha
  Vue->>API: POST /api/auth/login
  API->>DB: Busca usuário pelo e-mail
  DB-->>API: Hash bcrypt e perfil
  API->>API: Compara senha e assina JWT (8h)
  API-->>Vue: Token + perfil público
  Vue->>Vue: Guarda sessão na aba atual
  Vue-->>Cliente: Acesso autenticado
```

## 7. Sequência de criação de pedido

```mermaid
sequenceDiagram
  actor Cliente
  participant Vue as Frontend Vue
  participant API as Express API
  participant DB as PostgreSQL via Prisma
  Cliente->>Vue: Escolhe produto e quantidade
  Vue->>API: POST /api/orders + Bearer JWT
  API->>API: Valida JWT e payload
  API->>DB: Inicia transação
  API->>DB: Lê produto e preço atuais
  API->>DB: Reserva estoque se stock >= quantidade
  API->>DB: Cria pedido com dados do usuário e snapshot
  alt Operações concluídas
    DB-->>API: Commit da transação
    API-->>Vue: 201 + pedido calculado
  else Produto inexistente / estoque insuficiente
    DB-->>API: Rollback
    API-->>Vue: Erro JSON 404/409
  end
```

## 8. Estrutura de pastas

```text
src/                  Frontend Vue (views, componentes, roteador e serviços)
api/src/              API Express, autenticação, validação e OpenAPI
api/prisma/           Modelo relacional e carga inicial
api/test/             Testes automatizados HTTP com Supertest
docs/                 Requisitos, arquitetura, plano e evidências
docker-compose.yml    PostgreSQL e API para execução local
```

## 9. Segurança e consistência

- Hash de senha bcrypt com custo 12, sem retorno ao cliente.
- JWT assinado e limitado a oito horas; papéis ADMIN/CUSTOMER.
- Dados do pedido e preço são derivados no backend.
- `updateMany` condicional ao saldo, dentro de transação Prisma.
- Schemas Zod limitam tamanho, tipo, formato e valores numéricos.
- Helmet habilita cabeçalhos de segurança; CORS usa origem configurada.
- Erros inesperados são registrados no servidor e não expõem stack trace.

## 10. Decisões e limitações

Esta é uma arquitetura modular de aplicação única, não uma arquitetura de
microserviços. O acesso ao banco ocorre via Prisma; camadas de domínio separadas
seriam apropriadas se o escopo comercial crescesse. O token no `sessionStorage`
é uma opção didática; cookies HttpOnly com proteção CSRF e refresh token devem
ser avaliados para um produto público.
