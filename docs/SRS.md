# TechStore — Especificação de Requisitos de Software (ERS / SRS)

| Controle | Informação |
|---|---|
| Versão | 1.0 |
| Base | BRD TechStore v1.0 |
| Interface | Português brasileiro |
| API | REST JSON, prefixo `/api` |
| Estado | Especificação da versão acadêmica |

## 1. Propósito

Esta ERS descreve os requisitos funcionais, de qualidade, interfaces e
restrições da aplicação TechStore. Ela serve como referência de implementação,
teste e avaliação.

## 2. Visão geral da solução

Aplicação web Vue 3 consumindo uma API Node.js/Express. O backend usa Prisma ORM
com PostgreSQL em container Docker. O catálogo é público; pedidos e operações
administrativas usam JWT bearer.

## 3. Atores

- **Visitante:** consulta produtos e categorias; pode cadastrar-se ou entrar.
- **Cliente:** capacidades de visitante, cria e acompanha pedidos próprios.
- **Administrador:** mantém produtos e categorias, consulta pedidos e avança o
  status na sequência definida.

## 4. Requisitos funcionais

| ID | Requisito | Prioridade |
|---|---|---|
| RF-01 | O sistema deve listar e detalhar produtos e categorias sem exigir login. | Alta |
| RF-02 | O sistema deve permitir cadastrar conta de cliente com nome, e-mail único e senha de pelo menos 8 caracteres. | Alta |
| RF-03 | O sistema deve permitir autenticar por e-mail/senha e retornar JWT com expiração. | Alta |
| RF-04 | O sistema deve identificar o usuário da sessão e rejeitar tokens inválidos/expirados. | Alta |
| RF-05 | Administrador deve criar, consultar, atualizar e excluir produtos. | Alta |
| RF-06 | Administrador deve criar, consultar, atualizar e excluir categorias. | Alta |
| RF-07 | Cliente autenticado deve criar pedido indicando produto e quantidade; servidor deriva identidade, preço, total e estado inicial. | Alta |
| RF-08 | O sistema deve reservar estoque atomicamente e impedir pedidos acima do saldo disponível. | Alta |
| RF-09 | Cliente deve listar, detalhar e excluir apenas os próprios pedidos; administrador pode listar todos. | Alta |
| RF-10 | Administrador deve avançar o status do pedido uma etapa por requisição. | Alta |
| RF-11 | Exclusão de pedido “Recebido” deve devolver ao estoque as unidades reservadas. | Média |
| RF-12 | API deve disponibilizar contrato OpenAPI e interface Swagger navegável. | Alta |
| RF-13 | API deve retornar erro JSON com código e mensagem para validação, autenticação, autorização, conflito e falha interna. | Alta |
| RF-14 | O frontend deve apresentar tela de login/cadastro, saída de sessão e redirecionamento para rota protegida após login. | Alta |
| RF-15 | O sistema deve expor health check e carregar dados iniciais fictícios para demonstração. | Média |

## 5. Requisitos não funcionais

| ID | Requisito verificável |
|---|---|
| RNF-01 Segurança | Senhas são derivadas por bcrypt (custo 12); API não retorna hash nem aceita papel ADMIN no cadastro público. |
| RNF-02 Segurança | Endpoints protegidos validam JWT bearer; endpoints administrativos verificam papel. |
| RNF-03 Segurança | Segredos são fornecidos por variáveis de ambiente e não devem ser versionados. O Compose padrão é apenas local. |
| RNF-04 Integridade | PostgreSQL aplica chaves primárias/estrangeiras, unicidade de e-mail/nome de categoria e transação de pedido/estoque. |
| RNF-05 Desempenho | Operações de listagem devem responder sem paginação para o conjunto pequeno de demonstração; paginação é evolução prevista. |
| RNF-06 Compatibilidade | Frontend deve compilar com a versão Vue CLI configurada e backend executar em Node 22. |
| RNF-07 Usabilidade | Formulários devem usar rótulos, validação, feedback de erro/sucesso e layout adaptável a celular. |
| RNF-08 Manutenibilidade | Código deve separar interface, API, middleware, validação, ORM e documentação. |
| RNF-09 Observabilidade | Erros inesperados são registrados no servidor e retornam mensagem genérica sem stack trace ao consumidor. |
| RNF-10 Proteção contra abuso | Cadastro e login limitam tentativas por endereço de origem a 10 por janela de 15 minutos. |
| RNF-11 Testabilidade | `npm test` da API deve executar ao menos cinco casos automatizados sem depender de serviço Docker ativo. |
| RNF-12 Documentação | README deve explicar requisitos, configuração, execução, credencial local e endereços de Swagger. |

## 6. Interfaces externas

### 6.1 HTTP e autenticação

- Base local: `http://localhost:3001/api`.
- Conteúdo JSON em solicitações/respostas; exceção para respostas `204`.
- Token: `Authorization: Bearer <JWT>`.
- Swagger UI: `http://localhost:3001/api/docs`.
- Especificação em JSON: `http://localhost:3001/api/docs.json`.

### 6.2 Endpoints

| Recurso | Operações | Acesso |
|---|---|---|
| `/auth/register`, `/auth/login`, `/auth/me` | POST, POST, GET | cadastro/login públicos; `me` autenticado |
| `/categories`, `/categories/{id}` | GET, POST, GET, PUT, DELETE | leitura pública; gravação ADMIN |
| `/products`, `/products/{id}` | GET, POST, GET, PUT, DELETE | leitura pública; gravação ADMIN |
| `/orders`, `/orders/{id}` | GET, POST, GET, PATCH, DELETE | cliente autenticado, escopo próprio; transições ADMIN |
| `/health` | GET | público |

## 7. Modelo de dados

- **User:** identidade, e-mail único, hash de senha e papel.
- **Category:** nome único e coleção de produtos.
- **Product:** categoria, preço decimal, estoque e atributos de catálogo.
- **Order:** cliente, snapshot de produto/preço, quantidade, total e status.

Relações, cardinalidades e diagrama ER estão em [ARCHITECTURE.md](./ARCHITECTURE.md).

## 8. Fluxos principais

### Compra

1. Visitante seleciona produto e é direcionado à autenticação se não houver
   sessão.
2. Cliente informa quantidade e observações.
3. API valida o token e a quantidade, consulta preço/estoque atuais e executa
   reserva + criação de pedido numa transação.
4. Cliente acompanha o pedido na lista própria; apenas ADMIN pode avançar status.

### Manutenção do catálogo

1. Administrador entra com credencial provisionada pelo responsável do ambiente.
2. Envia operações CRUD a `/products` ou `/categories` com JWT.
3. API valida payload e relações; erros de unicidade/referência retornam `409`.

## 9. Validação e erros

Formato padrão:

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Os dados enviados são inválidos.",
    "details": [{ "field": "quantity", "message": "Number must be greater than or equal to 1" }]
  }
}
```

Status HTTP usados: `400` validação/identificador, `401` autenticação,
`403` autorização, `404` inexistente, `409` unicidade/estoque/estado e `500`
erro inesperado.

## 10. Casos de aceitação

- **CA-01:** `GET /api/products` sem token retorna `200` e `categoryName`.
- **CA-02:** credenciais válidas retornam `token` e perfil sem hash.
- **CA-03:** tentativa de escrita de catálogo por cliente retorna `403`.
- **CA-04:** histórico de cliente não inclui pedido de outro usuário.
- **CA-05:** criação válida deriva total do preço no banco e reduz estoque.
- **CA-06:** quantidade zero ou maior que estoque é rejeitada sem gravar pedido.
- **CA-07:** endpoints protegidos sem bearer retornam `401`.

## 11. Limites conhecidos e evolução

O sistema é acadêmico: não inclui rate limiting, recuperação de senha,
paginação, trilha de auditoria, MFA, integração de pagamentos ou gestão de
segredos em cofre. O token fica em `sessionStorage` (escopo da aba) e deve ser
protegido por práticas de produção, especialmente política CSP e prevenção XSS.
Antes de produção, configurar HTTPS, origem CORS restrita, segredos fortes e
políticas de backup/monitoramento.
