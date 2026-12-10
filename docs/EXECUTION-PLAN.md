# TechStore — Planejamento e Registro de Execução

| Controle | Informação |
|---|---|
| Versão | 1.0 |
| Data da revisão | 03/12/2026 |
| Tipo de plano | Plano-base acadêmico de 10 dias úteis |
| Estado do registro | Plano proposto; preencher datas reais e responsáveis da turma |

## 1. Estratégia

Execução incremental: primeiro requisitos e dados; depois API/modelo; em seguida
autenticação e interface; por último testes, integração, documentação e ensaio.
Cada etapa gera um artefato verificável. O plano abaixo é uma linha de base
estimada e **não afirma datas de execução ou participação de pessoas que não
foram fornecidas**.

## 2. Cronograma estimado

| Dia útil | Atividade | Responsável sugerido | Evidência / critério de saída |
|---|---|---|---|
| D1 | Inspecionar protótipo, inventário de telas e dados; confirmar escopo | Requisitos | Inventário, BRD e riscos revisados |
| D2 | Escrever ERS, regras de negócio e critérios de aceitação | Requisitos + docente | ERS aprovada como baseline |
| D3 | Definir modelo de dados, endpoints e diagramas | Arquitetura / dados | ER, classes, casos de uso e sequência |
| D4 | Criar Prisma, PostgreSQL Compose, seed e health check | Backend / dados | Banco saudável e seed repetível |
| D5 | Implementar autenticação, validação e erros | Backend | Login/cadastro e testes de acesso |
| D6 | Implementar CRUD de catálogo e pedidos, transação de estoque | Backend | Rotas documentadas e chamadas testáveis |
| D7 | Integrar login, sessão, rotas protegidas e checkout Vue | Frontend | Fluxo visual autenticado funcionando |
| D8 | Executar testes, corrigir regressões e validar build | QA + equipe | Resultados registrados, sem falhas bloqueantes |
| D9 | Finalizar README/evidências, capturas reais e ensaio | Documentação / apresentação | Guia reproduzível e apresentação ensaiada |
| D10 | Revisão final, empacotamento e entrega no GitHub | Líder / estudante | Repositório conferido e entrega acessível |

**Dependências:** D3 depende do levantamento D1–D2; D4–D6 dependem do modelo
D3; D7 depende do contrato de API D5–D6; D8 depende da integração; D9–D10
dependem de evidências e validação.

## 3. Divisão de trabalho sugerida

Para equipe de quatro pessoas, ajustar os nomes e carga ao tamanho real do
grupo. Em execução individual, uma pessoa pode assumir os quatro chapéus.

| Frente | Responsabilidades | Entregáveis |
|---|---|---|
| Produto / requisitos | Entrevista, BRD, ERS, critérios e riscos | BRD, SRS, aceite |
| Backend / dados | API REST, JWT, Prisma, banco, seed e Swagger | `api/`, schema, endpoints |
| Frontend | Vue, login, guards, integração de pedidos e feedback | `src/`, telas e fluxo |
| QA / documentação | Casos automatizados, execução, evidências e apresentação | testes, relatório, README |

## 4. Registro de execução (preencher com dados reais)

| Data | Atividade executada | Responsável real | Resultado / link / captura | Pendência |
|---|---|---|---|---|
| 03/12/2026 | Levantamento, BRD e ERS; modelo, arquitetura e backend | Pedro Henrique Rodrigues Costa | Artefatos `docs/` e `api/` concluídos |
| 10/12/2026 | Integração Vue, autenticação, pedidos e validações | Pedro Henrique Rodrigues Costa | Frontend compilado; API com 11 testes aprovados |
| 10/12/2026 | Evidências locais, branch, fork e Pull Request | Pedro Henrique Rodrigues Costa | PR fernandodx/DW2026#27 criado |

Não substituir esta tabela com estimativas apresentadas como execução real.
Incluir commits, capturas do terminal e screenshots identificados no relatório
de evidências.

## 5. Riscos e respostas

| Risco | Probabilidade / impacto | Resposta preventiva |
|---|---|---|
| Docker indisponível durante apresentação | Média / alta | Instalar/testar previamente; manter evidência de build e instrução alternativa local |
| API fora do ar ou variável de ambiente incorreta | Média / alta | Health check, README e ensaio completo no mesmo equipamento |
| Estoque ou pedidos inconsistentes | Baixa / alta | Transação, testes de validação e cenário de concorrência em evolução |
| Evidências ou entrega fora do prazo | Média / alta | Reservar D9–D10 para captura, revisão e cópia de segurança |
| Credencial local exposta em ambiente público | Média / alta | Trocar valores de demonstração e nunca usar seed padrão em produção |

## 6. Plano de teste e demonstração

1. Executar `docker compose up --build` e aguardar health check.
2. Abrir `/api/docs` e demonstrar endpoints autenticados com credencial de
   demonstração somente em ambiente local.
3. Abrir o frontend, consultar produtos e criar conta de cliente.
4. Tentar pedido sem login e demonstrar redirecionamento; autenticar e concluir
   pedido válido.
5. Verificar lista isolada, pedido acima do estoque, tentativa de acesso
   indevido e CRUD administrativo via Swagger.
6. Executar `npm --prefix api test` e `npm run build`.
7. Registrar resultado, horário, commit e capturas reais no [relatório de evidências](./EVIDENCIAS.html).

## 7. Checklist de encerramento

- [ ] Repositório GitHub e URL confirmados pelo estudante.
- [ ] Credenciais e segredos de implantação substituídos.
- [ ] Docker Compose inicia banco e API a partir do zero.
- [ ] Swagger, frontend, testes e build verificados.
- [ ] Capturas sem dados pessoais reais e com data/identificação.
- [ ] README e relatório de evidências revisados.
- [ ] Apresentação ensaiada e duração conferida.
