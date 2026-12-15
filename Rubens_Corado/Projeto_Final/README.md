# 🌸 Sakura Sushi — Projeto Final DW 2026

Adaptação do projeto **T-Burguer** (hamburgueria) para um **restaurante de comida japonesa**.
O cliente escolhe um prato no cardápio, personaliza o pedido (preparo, acompanhamentos, bebidas e observação) e acompanha o status na lista de pedidos.

| | Link |
|---|---|
| 🌐 Site publicado | **https://sakura-sushi-phi.vercel.app** |
| 🔌 API (json-server) | **https://sakura-sushi-api.vercel.app/menu** |
| ⚙️ Backend próprio (desafio) | roda localmente com `npm start` (pasta `backend`) |


---

## Estrutura do repositório

```
Rubens_Corado/Projeto_Final/
├── sakura-sushi/  → site em Vue 3 (Vue CLI), antiga pasta tburguer
│   ├── banco_mock/db.json   → banco do json-server para rodar localmente
│   ├── public/img/          → logo, banner e ilustrações dos pratos (SVG)
│   └── src/
│       ├── components/      → NavBar, Banner, PratoCard, Pedido, Alerta, Notificacoes, Loading
│       ├── views/           → MenuView, ConfiguracaoPedidoView, PedidosView
│       ├── services/api.js  → todas as chamadas HTTP passam por aqui
│       ├── stores/          → estado global de loading e de notificações
│       └── utils/formatar.js→ formatação de R$ e cálculo do total
├── api-mock/      → json-server pronto para publicar no Vercel (item 3.1)
└── backend/       → backend próprio em Node + Express (item 5, desafio)
```

---

## O que foi feito (item por item)

### 1 — Troca de tema: T-Burguer → Sakura Sushi

**1.1 Troca completa**

| Parte | T-Burguer | Sakura Sushi |
|---|---|---|
| Nome e logo | T-Burguer | Sakura Sushi (logo de flor de cerejeira) |
| Cores | preto + amarelo (`warning`) | sumi (preto quente), vermelho japonês `#c8102e`, rosa sakura, papel washi e dourado para itens especiais |
| Fontes | Avenir/Helvetica | *Shippori Mincho B1* (títulos) e *Zen Kaku Gothic New* (texto), as duas com estilo japonês e acentos do português |
| Imagens | fotos de hambúrguer de um site externo | 21 ilustrações próprias em SVG (sushi, temaki, ramen, gyoza, bebidas…) + banner com sol vermelho, galho de cerejeira e ondas *seigaiha* |
| Campos do pedido | `burguer`, `ponto`, `complemento`, `bebidas` | `prato`, `preparo`, `acompanhamentos`, `bebidas`, `observacao` (novo) e `total` (novo) |
| Banco/API | `tipos_pontos`, `menu.burgues`, `opcionais.complemento` | `tipos_preparo`, `menu.pratos`, `opcionais.acompanhamentos`, status adaptados ("Na fila do sushiman", "Saiu para entrega"…) |

Cada prato também ganhou o campo `categoria` (Combinados, Sushis, Temakis, Cozinha), que vira um **filtro** no cardápio.

**1.2 Itens `limitado` em destaque.** Os itens de `menu.limitado` aparecem numa seção própria **antes** do cardápio, com:
- cartão escuro com **borda dourada** e brilho;
- **fita diagonal "Edição limitada"** e o aviso "Só enquanto durar";
- botão dourado ("Quero experimentar") diferente do botão normal;
- foto maior e um reflexo animado que passa sobre a imagem.

O destaque continua no resto do fluxo: a tela de pedido mostra o selo dourado, e a lista de pedidos marca o prato como "Edição limitada".

### 2 — Usabilidade

**2.1 Loading em requisições HTTP.** Há dois níveis:
- uma **barra animada no topo da página** aparece em *qualquer* requisição. Ela é controlada pelo `services/api.js`, então nenhuma tela precisa lembrar de ligar ou desligar;
- dentro das telas, um **bloco de carregamento** (três "sushis" pulando) substitui o conteúdo enquanto os dados chegam. Os botões também ganham spinner e ficam desabilitados enquanto o pedido é enviado, alterado ou excluído.

> Dica para ver o loading rodando localmente (o json-server responde rápido demais): DevTools → aba *Network* → *Slow 3G*.

**2.2 Componente de alerta dinâmico** (`AlertaComponent.vue`). É um único componente, e o layout muda pela prop `tipo`:

| Tipo | Cor | Ícone | Uso |
|---|---|---|---|
| `erro` | vermelho | ⛔ | API fora do ar, falha ao salvar |
| `alerta` | amarelo | ⚠️ | campos obrigatórios faltando |
| `info` | azul | ℹ️ | orientações, lista vazia |
| `sucesso` | verde | ✅ | pedido criado, alterado ou excluído |

Ele aceita título, mensagem, lista de itens, botão de fechar e tempo de exibição (com barrinha de progresso). Também tem `role="alert"`/`aria-live` para leitores de tela. O mesmo componente é usado **dentro das telas** e nas **notificações flutuantes** (`NotificacoesComponent`).

**2.3 Campos obrigatórios.** No formulário:
- um alerta `info` explica que *Nome do cliente* e *Preparo* são obrigatórios, e esses campos têm `*`;
- ao tentar enviar sem preencher, o alerta vira `alerta` (amarelo) e **lista exatamente o que falta**, a tela rola até ele e os campos ficam em vermelho;
- conforme o usuário corrige, a lista diminui sozinha.

**2.4 Notificações.** Um toast aparece ao **criar** ("Pedido #3 criado!", com o total), ao **alterar o status** ("Status alterado para *Em preparo*") e ao **excluir** um pedido. Se a API falhar, aparece um toast de erro e o select de status volta ao valor anterior. Para evitar exclusão sem querer, o botão de lixeira pede confirmação no segundo clique ("Confirmar?").

**2.5 Redirecionamento.** Depois de criar o pedido, o usuário vai para `/pedidos`, e o pedido novo aparece **no topo e destacado** em rosa por alguns segundos.

#### Correções do projeto original encontradas no caminho
- As URLs estavam fixas em `http://localhost:3000` em vários arquivos, o que quebraria o site publicado. Agora tudo usa `VUE_APP_API_BASE_URL`.
- O botão "Voltar" apontava para `/menu`, rota que não existia. Agora vai para `/`, e `/menu` redireciona para lá.
- A exclusão não atualizava a lista, e o pedido "sumia" só ao recarregar a página.
- O typo `form-selec` no select de status deixava o campo sem estilo.
- O prato era passado inteiro em JSON pela URL. Agora vai só o `?id=` e a tela busca o prato na API, então o link funciona mesmo recarregando, e um id inexistente volta ao cardápio com um aviso.
- O site agora é responsivo: a tabela de pedidos rola no celular, e o formulário e o cabeçalho se reorganizam.

### 3 — Publicação no Vercel
O `sakura-sushi/vercel.json` redireciona todas as rotas para o `index.html`. Sem ele, ao recarregar `/pedidos` no Vercel aparece erro 404, porque o Vue Router usa *history mode*.

### 3.1 — Mock de API com json-server
A pasta `api-mock/` publica o json-server como função *serverless* no Vercel (`api/server.js` + `vercel.json`).
⚠️ **Limitação do Vercel:** o disco é somente leitura, então o banco fica em memória. Os pedidos criados duram enquanto a função estiver ativa e voltam ao `db.json` original quando o Vercel recicla a instância. Para um mock de sala de aula isso é aceitável. Por isso existe o item 5.

### 4 — Este README ✅

### 5 — Desafio: backend próprio
A pasta `backend/` tem uma API em **Node + Express** com **as mesmas rotas e o mesmo formato do json-server**. Basta trocar a variável `VUE_APP_API_BASE_URL` e o front funciona igual.

| Método | Rota | O que faz |
|---|---|---|
| GET | `/menu`, `/opcionais`, `/tipos_preparo`, `/status_pedido` | catálogo |
| GET | `/pedidos`, `/pedidos/:id` | lista / detalhe |
| POST | `/pedidos` | cria (201) |
| PATCH | `/pedidos/:id` | altera **só** o `statusId` |
| DELETE | `/pedidos/:id` | exclui (204) |
| GET | `/saude` | verificação de que está no ar |

O que ele faz e o json-server não faz:
- **Validação de verdade:** recusa pedido sem nome ou preparo, com prato inexistente ou com status inválido. Responde `400` com `{ mensagem, campos }` e `404` quando o pedido não existe.
- **Segurança de preço:** o servidor ignora o preço que vem do navegador, busca os itens no cardápio e **calcula o total ele mesmo**. Pelo DevTools ninguém consegue pedir um Omakase por R$ 1.
- **Persistência em arquivo** com gravação atômica e fila de escrita, para duas requisições ao mesmo tempo não corromperem o banco.
- **Camadas separadas:** `app.js` (rotas), `validacao.js` (regras) e `repositorio.js` (dados). Para trocar o arquivo JSON por PostgreSQL ou MongoDB, só o repositório muda.
- **CORS configurável** (`CORS_ORIGIN`) e **testes automáticos** (`npm test`, com o test runner nativo do Node, sem dependências extras).

---

## Por que essas escolhas técnicas?

- **Manter Vue 3 + Vue CLI + Bootstrap via CDN:** é a base que a turma já conhece. Mudar de stack não era o objetivo e deixaria a correção mais difícil.
- **Um `services/api.js` central:** o loading, a URL da API e o tratamento de erro ficam num só lugar. Antes cada tela repetia `fetch("http://localhost:3000/...")`.
- **Stores com `reactive()` do Vue em vez de Vuex/Pinia:** o estado global aqui é pequeno (um contador de requisições e uma lista de toasts), e uma biblioteca nova seria peso sem ganho.
- **Contador em vez de booleano no loading:** a tela de pedido faz duas requisições em paralelo (`Promise.all`). Com um booleano, a primeira que terminasse esconderia o loading antes da hora.
- **Ilustrações em SVG próprias em vez de fotos da internet:** não têm problema de direitos autorais, não quebram se o site de origem sair do ar, pesam poucos KB e ficam nítidas em qualquer tela.
- **Total calculado no front e no back:** no front, para o cliente ver o valor mudando enquanto escolhe; no back, porque é o único valor confiável.
- **Mesmas rotas no backend próprio:** o front não precisou mudar nada para trocar json-server por Express.

---

## Como rodar localmente

Requisito: Node.js 18 ou superior.

```bash
# 1) Front-end
cd "Rubens_Corado/Projeto_Final/sakura-sushi"
npm install
npm run bancojson     # terminal 1: json-server em http://localhost:3000
npm run serve         # terminal 2: site em http://localhost:8080
```

Para usar o **backend próprio** no lugar do json-server (também na porta 3000):

```bash
cd "Rubens_Corado/Projeto_Final/backend"
npm install
npm start             # ou: npm run dev (reinicia ao salvar)
npm test              # roda os testes da API
```

---

## Passo a passo da publicação no Vercel

> Siga também o guia do slide de entrega. O resumo abaixo mostra o que configurar em cada projeto.
>
> As pastas usam `_` em vez de espaço (`Rubens_Corado/Projeto_Final`) porque o Vercel recusa funções serverless com espaço no caminho.

1. O código já está no repositório `Rubensscorado/DW2026`, dentro de `Rubens_Corado/Projeto_Final/` (os `.gitignore` ignoram `node_modules`).
2. **API (json-server):** no Vercel, *Add New → Project*, escolha o repositório e em **Root Directory** selecione `Rubens_Corado/Projeto_Final/api-mock`. Clique em *Deploy*. Teste abrindo `https://SEU-PROJETO.vercel.app/menu`.
3. **Front-end:** crie outro projeto no Vercel com o mesmo repositório e **Root Directory** `Rubens_Corado/Projeto_Final/sakura-sushi`. O Vercel detecta o Vue CLI (build `npm run build`, saída `dist`). Antes do deploy, em **Environment Variables**, cadastre:
   - `VUE_APP_API_BASE_URL` = URL da API do passo 2, **sem barra no final**.
   (Ou edite o arquivo `sakura-sushi/.env.production`.)
4. **Backend próprio (opcional):** crie um terceiro projeto com **Root Directory** `Rubens_Corado/Projeto_Final/backend` e use a URL dele no `VUE_APP_API_BASE_URL`. No Vercel os dados ficam em `/tmp`, que também é temporário. Para guardar os pedidos de forma permanente, publique o backend num serviço com disco (ex.: Render com *persistent disk*) ou troque o `repositorio.js` por um banco de dados.

---

Feito por **Rubens Corado** · Desenvolvimento Web 2026
