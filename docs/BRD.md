# TechStore — Documento de Requisitos de Negócio (BRD)

| Controle | Informação |
|---|---|
| Versão | 1.0 |
| Situação | Baseline acadêmico |
| Produto | TechStore — loja virtual de eletrônicos |
| Data da baseline | 03/12/2026 |
| Responsável | Equipe do projeto / estudante |

## 1. Resumo executivo

A TechStore é uma aplicação web acadêmica para catálogo de eletrônicos,
autenticação de clientes, registro e acompanhamento de pedidos. A solução
evolui o protótipo Vue já existente para uma arquitetura com API REST própria,
persistência PostgreSQL em container e documentação OpenAPI. O sistema não
processa pagamentos nem representa uma operação comercial real.

## 2. Contexto e problema

O protótipo permitia consultar produtos e registrar pedidos em um JSON Server,
sem identidade de usuário, isolamento de dados ou persistência relacional.
Isso impedia demonstrar autenticação, autorização, consistência de estoque,
contratos de API e tratamento de falhas de forma representativa.

## 3. Objetivos de negócio

1. Permitir que visitantes descubram produtos e categorias.
2. Permitir que clientes criem conta, entrem e acompanhem somente seus pedidos.
3. Permitir que administradores mantenham produtos, categorias e status dos
   pedidos por uma API documentada.
4. Calcular o preço no servidor e reservar estoque de forma transacional ao
   criar um pedido.
5. Tornar a solução reproduzível para avaliação acadêmica via Docker Compose.
6. Entregar documentação suficiente para instalação, demonstração e avaliação.

## 4. Partes interessadas e perfis

| Perfil | Necessidade / interesse |
|---|---|
| Visitante | Consultar catálogo e categorias sem criar conta |
| Cliente autenticado | Criar pedido, consultar e cancelar pedido próprio |
| Administrador | Manter catálogo e avançar status dos pedidos |
| Avaliador / docente | Verificar requisitos, arquitetura, testes, documentação e execução |
| Desenvolvedor | Executar, testar e evoluir a aplicação com configuração documentada |

## 5. Escopo

### Dentro do escopo

- Frontend Vue 3 responsivo reaproveitado do projeto TechStore.
- Cadastro e login com senha armazenada como hash bcrypt.
- Sessão JWT com validade definida e autorização por papel.
- CRUD REST de produtos e categorias.
- CRUD REST de pedidos, isolamento por cliente e status sequencial.
- PostgreSQL com Prisma ORM e execução containerizada.
- Swagger UI / OpenAPI, testes automatizados e respostas de erro consistentes.
- Documentação de requisitos, arquitetura e planejamento.

### Fora do escopo

- Pagamentos reais, emissão fiscal, frete, logística e comunicação com ERP.
- Recuperação de senha por e-mail, MFA, SSO e gestão avançada de papéis.
- Garantia de disponibilidade de produção, monitoramento ou suporte comercial.
- Hospedagem pública só está incluída quando o ambiente externo e suas
  credenciais forem informados; o repositório GitHub é parte da entrega.

## 6. Regras de negócio

| Código | Regra |
|---|---|
| RN-01 | Produtos e categorias podem ser consultados sem autenticação. |
| RN-02 | Criar conta pública concede somente o papel `CUSTOMER`; o cliente não pode atribuir a si mesmo o papel `ADMIN`. |
| RN-03 | Alterar ou remover produtos e categorias requer usuário autenticado com papel `ADMIN`. |
| RN-04 | Um pedido pertence ao usuário autenticado. O servidor ignora identidade, preço, total e status enviados pelo cliente e deriva esses dados da sessão/catálogo. |
| RN-05 | Um cliente consulta, detalha e remove apenas seus próprios pedidos; administrador pode consultar e remover qualquer pedido. |
| RN-06 | Quantidade solicitada deve ser inteira, positiva e não pode exceder o estoque disponível. |
| RN-07 | Criação de pedido e redução do estoque são atômicas; falha em qualquer operação não pode deixar estoque parcialmente alterado. |
| RN-08 | Ao excluir pedido no status “Recebido”, a quantidade reservada retorna ao estoque. Pedidos em etapas posteriores não devolvem estoque automaticamente. |
| RN-09 | Status do pedido inicia em “Recebido” e somente pode avançar uma etapa: “Em separação”, “Enviado” e “Entregue”. A atualização é administrativa. |
| RN-10 | Categoria associada a produto não pode ser excluída; conflito de integridade é informado ao cliente da API. |
| RN-11 | Pedido conserva uma fotografia dos dados de produto (nome, imagem e preço unitário) para manter o histórico. |
| RN-12 | Senhas nunca são armazenadas ou retornadas em texto puro. |

## 7. Premissas, dependências e restrições

- Node.js 22 ou compatível, npm e Docker com Docker Compose disponíveis.
- O conteúdo do JSON de produtos fornecido é fictício e serve como catálogo de
  carga inicial.
- A configuração padrão do Compose é exclusivamente local/demonstração; segredos
  e senhas devem ser substituídos antes de qualquer publicação.
- A entrega do código ao GitHub e a apresentação em sala dependem de ações do
  estudante, acesso à conta e captura de evidências do ambiente final.

## 8. Critérios de sucesso

- Visitante consegue consultar catálogo e documentação Swagger.
- Conta de cliente autentica; endpoints privados rejeitam token ausente/inválido.
- Cliente não acessa pedido de outra conta e não altera catálogo/status.
- Administrador executa CRUD de produtos/categorias e atualiza status permitido.
- Estoque e total do pedido são determinados pelo servidor.
- `npm test` na API e build do frontend terminam sem erros.
- Uma pessoa avaliadora consegue seguir o README para iniciar e validar o projeto.

## 9. Aprovação

Este BRD registra uma baseline funcional do projeto acadêmico. Ajustes de
prioridade ou regras comerciais devem ser aprovados pelo responsável do
trabalho e refletidos na ERS antes de ampliar o escopo.
